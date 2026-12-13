import * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ExplorationMode, LandmarkId, LandmarkInfo, WorldRegistry } from '../types';
import { getTerrainHeight, getWalkableHeight } from '../core/terrain';
import { KIBYRA_LANDMARKS, getLandmarkById } from '../data/landmarks';

export interface NavigationCallbacks {
  onModeChange?: (mode: ExplorationMode) => void;
  onPointerLockChange?: (locked: boolean) => void;
  onLandmarkSelect?: (landmark: LandmarkInfo) => void;
}

interface PinEntry {
  landmark: LandmarkInfo;
  el: HTMLButtonElement;
}

interface TourWaypoint {
  pos: [number, number, number];
  look: [number, number, number];
  landmarkId: LandmarkId;
}

const EYE_HEIGHT = 1.72;
const PLAYER_RADIUS = 0.45;
const WALK_SPEED = 6.5;
const SPRINT_SPEED = 13.0;
const JUMP_VELOCITY = 8.2;
const GRAVITY = 22.0;
const WORLD_BOUND = 210;
const TOUR_CYCLE_SECONDS = 78;

const TOUR_WAYPOINTS: TourWaypoint[] = [
  { pos: [148, 17, 26], look: [105, 6.5, 10], landmarkId: 'necropolis' },
  { pos: [98, 13, 18], look: [48, 8.5, 10], landmarkId: 'street' },
  { pos: [48, 24, 34], look: [-8, 12.5, 10], landmarkId: 'agora' },
  { pos: [-4, 19.5, 22], look: [-22, 15.5, 10], landmarkId: 'fountain' },
  { pos: [34, 21, -6], look: [18, 12, -22], landmarkId: 'basilica' },
  { pos: [18, 34, -162], look: [-20, 13, -102], landmarkId: 'stadium' },
  { pos: [-2, 30, -48], look: [-22, 14, 15], landmarkId: 'stadium' },
  { pos: [-9, 24.5, 68], look: [-22, 15.05, 68], landmarkId: 'odeion' },
  { pos: [34, 33, 152], look: [-14, 19, 135], landmarkId: 'theater' },
  { pos: [90, 25, 108], look: [68, 8, 78], landmarkId: 'bath' },
  { pos: [126, 62, 86], look: [2, 12, 10], landmarkId: 'overview' },
];

/**
 * Manages Walk (PointerLock + drag-look + physics/collisions), Orbit (OrbitControls + fly-to),
 * Tour (Catmull-Rom cinematic glide), and 3D projected monument badge pins.
 */
export class NavigationController {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly domElement: HTMLElement;
  private readonly registry: WorldRegistry;
  private readonly callbacks: NavigationCallbacks;

  private readonly pointerControls: PointerLockControls;
  private readonly orbitControls: OrbitControls;
  private readonly fallbackTimer: THREE.Timer;

  private mode: ExplorationMode;
  private activeLandmarkId: LandmarkId = 'overview';
  private pinsVisible = true;
  private disposed = false;

  // Walk physics state
  private feetY = 10;
  private verticalVel = 0;
  private isGrounded = true;
  private readonly walkVel = new THREE.Vector2(0, 0);
  private readonly keys = new Set<string>();

  // Un-locked drag-to-look state for touch / preview environments
  private dragPointerId: number | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragLastX = 0;
  private dragLastY = 0;
  private hasDragged = false;

  // Orbit fly-to tween state
  private flyActive = false;
  private flyElapsed = 0;
  private readonly flyDuration = 0.9;
  private readonly flyStartPos = new THREE.Vector3();
  private readonly flyEndPos = new THREE.Vector3();
  private readonly flyStartTarget = new THREE.Vector3();
  private readonly flyEndTarget = new THREE.Vector3();

  // Tour spline state
  private readonly tourPosCurve: THREE.CatmullRomCurve3;
  private readonly tourLookCurve: THREE.CatmullRomCurve3;
  private tourProgress = 0;
  private tourBlendElapsed = 0;
  private readonly tourBlendStartPos = new THREE.Vector3();
  private readonly tourBlendStartLook = new THREE.Vector3();
  private lastTourLandmarkId: LandmarkId | null = null;

  // 3D Landmark Pins
  private pinOverlay: HTMLElement;
  private readonly pinEntries: PinEntry[] = [];

  // Reusable scratch math objects
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private readonly tmpVecC = new THREE.Vector3();
  private readonly tmpForward = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpMove = new THREE.Vector2();
  private readonly tmpCamSpace = new THREE.Vector3();
  private readonly tmpProj = new THREE.Vector3();

  constructor(
    camera: THREE.PerspectiveCamera,
    domElement: HTMLElement,
    registry: WorldRegistry,
    callbacks: NavigationCallbacks = {},
    initialMode: ExplorationMode = 'orbit'
  ) {
    this.camera = camera;
    this.domElement = domElement;
    this.registry = registry;
    this.callbacks = callbacks;
    this.mode = initialMode;

    this.fallbackTimer = new THREE.Timer();
    this.fallbackTimer.connect(document);

    this.camera.rotation.order = 'YXZ';

    // PointerLockControls for Walk Mode
    this.pointerControls = new PointerLockControls(camera, domElement);
    this.pointerControls.minPolarAngle = 0.1;
    this.pointerControls.maxPolarAngle = Math.PI - 0.1;
    this.pointerControls.pointerSpeed = 0.95;

    // OrbitControls for Bird's-Eye / Free Orbit Mode
    this.orbitControls = new OrbitControls(camera, domElement);
    this.orbitControls.enableDamping = true;
    this.orbitControls.dampingFactor = 0.065;
    this.orbitControls.minPolarAngle = 0.06;
    this.orbitControls.maxPolarAngle = Math.PI * 0.492;
    this.orbitControls.minDistance = 4;
    this.orbitControls.maxDistance = 260;
    this.orbitControls.panSpeed = 0.85;
    this.orbitControls.rotateSpeed = 0.78;
    this.orbitControls.screenSpacePanning = false;

    // Cinematic Tour splines
    this.tourPosCurve = new THREE.CatmullRomCurve3(
      TOUR_WAYPOINTS.map((w) => new THREE.Vector3(...w.pos)),
      true,
      'centripetal',
      0.5
    );
    this.tourLookCurve = new THREE.CatmullRomCurve3(
      TOUR_WAYPOINTS.map((w) => new THREE.Vector3(...w.look)),
      true,
      'centripetal',
      0.5
    );

    // Ensure .pin-overlay exists and populate monument badges
    this.pinOverlay = this.resolveOrCreatePinOverlay();
    this.buildPins();

    // Wire events
    this.pointerControls.addEventListener('lock', this.onPointerLock);
    this.pointerControls.addEventListener('unlock', this.onPointerUnlock);
    this.orbitControls.addEventListener('start', this.onOrbitInteractionStart);

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onWindowBlur);
    this.domElement.addEventListener('pointerdown', this.onCanvasPointerDown);
    window.addEventListener('pointermove', this.onWindowPointerMove);
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerUp);

    // Apply initial mode and snap immediately to Overview
    this.applyModeEnableFlags();
    this.teleportTo(getLandmarkById('overview'), true);
  }

  public getMode(): ExplorationMode {
    return this.mode;
  }

  public setMode(mode: ExplorationMode, options?: { lockPointer?: boolean }): void {
    if (this.disposed) return;

    const prevMode = this.mode;
    if (prevMode !== mode) {
      if (prevMode === 'walk' && this.pointerControls.isLocked) {
        this.pointerControls.unlock();
      }
      this.mode = mode;
      this.flyActive = false;
      this.dragPointerId = null;
      this.walkVel.set(0, 0);
      this.keys.clear();

      if (mode === 'walk') {
        // Land player cleanly from current XZ or active landmark when coming from high altitude
        const curX = THREE.MathUtils.clamp(this.camera.position.x, -WORLD_BOUND, WORLD_BOUND);
        const curZ = THREE.MathUtils.clamp(this.camera.position.z, -WORLD_BOUND, WORLD_BOUND);
        const curGround = getWalkableHeight(curX, curZ, this.registry, this.camera.position.y - EYE_HEIGHT);

        if (prevMode === 'orbit' && this.camera.position.y - curGround > 28) {
          // High bird's-eye view: place user at the active landmark's walk spot
          const lm = getLandmarkById(this.activeLandmarkId);
          this.snapWalkToLandmark(lm);
        } else {
          const resolved = this.resolveCollisions(curX, curZ, curGround);
          this.feetY = getWalkableHeight(resolved.x, resolved.z, this.registry, curGround);
          this.verticalVel = 0;
          this.isGrounded = true;
          this.camera.position.set(resolved.x, this.feetY + EYE_HEIGHT, resolved.z);
          this.zeroCameraRoll();
        }
      } else if (mode === 'orbit') {
        // Point OrbitControls target comfortably ahead of current camera view
        this.camera.getWorldDirection(this.tmpForward);
        const dist = prevMode === 'walk' ? 22 : 28;
        this.orbitControls.target
          .copy(this.camera.position)
          .addScaledVector(this.tmpForward, dist);
        if (prevMode === 'walk') {
          this.camera.position.y += 6;
        }
        this.clampOrbitAboveTerrain();
      } else if (mode === 'tour') {
        this.tourBlendElapsed = 0;
        this.tourBlendStartPos.copy(this.camera.position);
        this.camera.getWorldDirection(this.tmpForward);
        this.tourBlendStartLook.copy(this.camera.position).addScaledVector(this.tmpForward, 20);
        this.lastTourLandmarkId = null;
      }

      this.applyModeEnableFlags();
      this.callbacks.onModeChange?.(mode);
    }

    if (mode === 'walk' && options?.lockPointer) {
      this.lockPointer();
    }
  }

  public teleportTo(landmarkOrId: LandmarkInfo | LandmarkId, instant = false): void {
    const landmark =
      typeof landmarkOrId === 'string' ? getLandmarkById(landmarkOrId) : landmarkOrId;
    this.activeLandmarkId = landmark.id;
    this.updateActivePinClass();

    if (this.mode === 'tour') {
      this.mode = 'orbit';
      this.applyModeEnableFlags();
      this.callbacks.onModeChange?.('orbit');
    }

    if (this.mode === 'walk') {
      this.snapWalkToLandmark(landmark);
      return;
    }

    // Orbit mode fly-to or instant snap
    if (instant) {
      this.flyActive = false;
      this.camera.position.set(...landmark.orbitPos);
      this.orbitControls.target.set(...landmark.orbitTarget);
      this.clampOrbitAboveTerrain();
      this.orbitControls.update();
    } else {
      this.flyStartPos.copy(this.camera.position);
      this.flyEndPos.set(...landmark.orbitPos);
      this.flyStartTarget.copy(this.orbitControls.target);
      this.flyEndTarget.set(...landmark.orbitTarget);
      this.flyElapsed = 0;
      this.flyActive = true;
    }
  }

  public teleportToPosition(worldX: number, worldZ: number): void {
    const x = THREE.MathUtils.clamp(worldX, -WORLD_BOUND, WORLD_BOUND);
    const z = THREE.MathUtils.clamp(worldZ, -WORLD_BOUND, WORLD_BOUND);

    if (this.mode === 'tour') {
      this.mode = 'orbit';
      this.applyModeEnableFlags();
      this.callbacks.onModeChange?.('orbit');
    }

    if (this.mode === 'walk') {
      const groundY = getWalkableHeight(x, z, this.registry);
      const resolved = this.resolveCollisions(x, z, groundY);
      this.feetY = getWalkableHeight(resolved.x, resolved.z, this.registry, groundY);
      this.verticalVel = 0;
      this.isGrounded = true;
      this.walkVel.set(0, 0);
      this.camera.position.set(resolved.x, this.feetY + EYE_HEIGHT, resolved.z);
      this.zeroCameraRoll();
      return;
    }

    // Orbit mode: smoothly fly above clicked point while maintaining viewing angle
    const groundY = getTerrainHeight(x, z);
    const offset = this.tmpVecA.copy(this.camera.position).sub(this.orbitControls.target);
    if (offset.length() < 14) {
      offset.set(22, 18, 22);
    } else if (offset.length() > 85) {
      offset.setLength(55);
      offset.y = Math.max(offset.y, 22);
    }

    this.flyStartPos.copy(this.camera.position);
    this.flyStartTarget.copy(this.orbitControls.target);
    this.flyEndTarget.set(x, groundY + 2.5, z);
    this.flyEndPos.copy(this.flyEndTarget).add(offset);
    const minCamY = getTerrainHeight(this.flyEndPos.x, this.flyEndPos.z) + 2.5;
    if (this.flyEndPos.y < minCamY) this.flyEndPos.y = minCamY;
    this.flyElapsed = 0;
    this.flyActive = true;
  }

  public lockPointer(): void {
    if (this.mode !== 'walk') return;
    try {
      this.pointerControls.lock();
    } catch {
      // Headless or restricted iframe contexts may reject Pointer Lock silently; drag-look remains active
    }
  }

  public unlockPointer(): void {
    if (this.pointerControls.isLocked) {
      try {
        this.pointerControls.unlock();
      } catch {
        // Ignore unlock errors if document already lost lock
      }
    }
  }

  public isPointerLocked(): boolean {
    return this.pointerControls.isLocked;
  }

  public setPinsVisible(visible: boolean): void {
    this.pinsVisible = visible;
    this.pinOverlay.style.display = visible ? 'block' : 'none';
  }

  public getPinsVisible(): boolean {
    return this.pinsVisible;
  }

  public getPlayerPosition(target = new THREE.Vector3()): THREE.Vector3 {
    return target.copy(this.camera.position);
  }

  /**
   * Returns camera horizontal look angle in radians matching Canvas 2D atan2(dz, dx):
   * 0 = East (+X), +PI/2 = South (+Z), PI = West (-X), -PI/2 = North (-Z).
   */
  public getPlayerYaw(): number {
    this.camera.getWorldDirection(this.tmpForward);
    return Math.atan2(this.tmpForward.z, this.tmpForward.x);
  }

  public update(delta?: number): void {
    if (this.disposed) return;

    let dt: number;
    if (delta === undefined) {
      this.fallbackTimer.update();
      dt = this.fallbackTimer.getDelta();
    } else {
      dt = delta;
    }
    const safeDelta = Math.min(Math.max(dt, 0), 0.05);

    if (this.mode === 'walk') {
      this.updateWalk(safeDelta);
    } else if (this.mode === 'orbit') {
      this.updateOrbit(safeDelta);
    } else {
      this.updateTour(safeDelta);
    }

    this.updatePins();
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.pointerControls.removeEventListener('lock', this.onPointerLock);
    this.pointerControls.removeEventListener('unlock', this.onPointerUnlock);
    this.orbitControls.removeEventListener('start', this.onOrbitInteractionStart);

    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onWindowBlur);
    this.domElement.removeEventListener('pointerdown', this.onCanvasPointerDown);
    window.removeEventListener('pointermove', this.onWindowPointerMove);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerUp);

    this.pointerControls.dispose();
    this.orbitControls.dispose();
    this.fallbackTimer.dispose();

    for (const entry of this.pinEntries) {
      entry.el.remove();
    }
    this.pinEntries.length = 0;
  }

  private applyModeEnableFlags(): void {
    this.pointerControls.enabled = this.mode === 'walk';
    this.orbitControls.enabled = this.mode === 'orbit';
  }

  private snapWalkToLandmark(landmark: LandmarkInfo): void {
    const targetX = THREE.MathUtils.clamp(landmark.walkPos[0], -WORLD_BOUND, WORLD_BOUND);
    const targetZ = THREE.MathUtils.clamp(landmark.walkPos[2], -WORLD_BOUND, WORLD_BOUND);
    const hintY = landmark.walkPos[1];
    const sampledGround = getWalkableHeight(targetX, targetZ, this.registry, hintY);
    const baseFeetY = Math.abs(sampledGround - hintY) <= 0.85 ? sampledGround : hintY;

    const resolved = this.resolveCollisions(targetX, targetZ, baseFeetY);
    this.feetY = getWalkableHeight(resolved.x, resolved.z, this.registry, baseFeetY);
    if (Math.abs(this.feetY - hintY) > 1.2) {
      this.feetY = baseFeetY;
    }

    this.verticalVel = 0;
    this.isGrounded = true;
    this.walkVel.set(0, 0);

    this.camera.position.set(resolved.x, this.feetY + EYE_HEIGHT, resolved.z);
    this.camera.lookAt(landmark.walkLookAt[0], landmark.walkLookAt[1], landmark.walkLookAt[2]);
    this.zeroCameraRoll();
  }

  private zeroCameraRoll(): void {
    this.tmpEuler.setFromQuaternion(this.camera.quaternion, 'YXZ');
    this.tmpEuler.x = THREE.MathUtils.clamp(this.tmpEuler.x, -Math.PI * 0.45, Math.PI * 0.45);
    this.tmpEuler.z = 0;
    this.camera.quaternion.setFromEuler(this.tmpEuler);
  }

  private updateWalk(delta: number): void {
    const forwardInput =
      Number(this.keys.has('KeyW') || this.keys.has('ArrowUp')) -
      Number(this.keys.has('KeyS') || this.keys.has('ArrowDown'));
    const rightInput =
      Number(this.keys.has('KeyD') || this.keys.has('ArrowRight')) -
      Number(this.keys.has('KeyA') || this.keys.has('ArrowLeft'));
    const sprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    this.tmpForward.set(0, 0, -1).applyQuaternion(this.camera.quaternion);
    this.tmpForward.y = 0;
    if (this.tmpForward.lengthSq() > 1e-6) {
      this.tmpForward.normalize();
    } else {
      this.tmpEuler.setFromQuaternion(this.camera.quaternion, 'YXZ');
      this.tmpForward.set(-Math.sin(this.tmpEuler.y), 0, -Math.cos(this.tmpEuler.y)).normalize();
    }

    this.tmpRight.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
    this.tmpRight.y = 0;
    if (this.tmpRight.lengthSq() > 1e-6) {
      this.tmpRight.normalize();
    } else {
      this.tmpRight.crossVectors(this.tmpForward, this.camera.up).normalize();
    }

    this.tmpMove.set(
      this.tmpForward.x * forwardInput + this.tmpRight.x * rightInput,
      this.tmpForward.z * forwardInput + this.tmpRight.z * rightInput
    );
    if (this.tmpMove.lengthSq() > 1e-6) {
      this.tmpMove.normalize();
    }

    const targetSpeed = sprinting ? SPRINT_SPEED : WALK_SPEED;
    this.walkVel.x = THREE.MathUtils.damp(this.walkVel.x, this.tmpMove.x * targetSpeed, 14, delta);
    this.walkVel.y = THREE.MathUtils.damp(this.walkVel.y, this.tmpMove.y * targetSpeed, 14, delta);

    let px = this.camera.position.x;
    let pz = this.camera.position.z;

    const dxTotal = this.walkVel.x * delta;
    const dzTotal = this.walkVel.y * delta;
    const stepDist = Math.hypot(dxTotal, dzTotal);
    const substeps = Math.max(1, Math.ceil(stepDist / 0.3));

    for (let s = 0; s < substeps; s++) {
      px += dxTotal / substeps;
      pz += dzTotal / substeps;
      const resolved = this.resolveCollisions(px, pz, this.feetY);
      px = resolved.x;
      pz = resolved.z;
    }

    const groundY = getWalkableHeight(px, pz, this.registry, this.feetY);
    if (this.isGrounded) {
      if (this.feetY - groundY > 0.65) {
        this.isGrounded = false;
        this.verticalVel = 0;
      } else {
        this.feetY = THREE.MathUtils.damp(this.feetY, groundY, 22, delta);
        this.verticalVel = 0;
      }
    }

    if (!this.isGrounded) {
      this.verticalVel -= GRAVITY * delta;
      this.feetY += this.verticalVel * delta;
      const landedY = getWalkableHeight(px, pz, this.registry, this.feetY);
      if (this.feetY <= landedY) {
        this.feetY = landedY;
        this.verticalVel = 0;
        this.isGrounded = true;
      }
    }

    this.camera.position.set(px, this.feetY + EYE_HEIGHT, pz);
  }

  private resolveCollisions(
    x: number,
    z: number,
    feetY: number
  ): { x: number; z: number } {
    let px = THREE.MathUtils.clamp(x, -WORLD_BOUND, WORLD_BOUND);
    let pz = THREE.MathUtils.clamp(z, -WORLD_BOUND, WORLD_BOUND);

    const playerMinY = feetY + 0.28;
    const playerMaxY = feetY + 1.72;
    const radiusSq = PLAYER_RADIUS * PLAYER_RADIUS;

    for (let iter = 0; iter < 2; iter++) {
      for (const box of this.registry.collidersBox) {
        if (playerMaxY <= box.minY || playerMinY >= box.maxY) continue;

        const closestX = Math.max(box.minX, Math.min(px, box.maxX));
        const closestZ = Math.max(box.minZ, Math.min(pz, box.maxZ));
        const dx = px - closestX;
        const dz = pz - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < radiusSq) {
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            const push = PLAYER_RADIUS - dist;
            px += (dx / dist) * push;
            pz += (dz / dist) * push;
          } else {
            const penLeft = px - box.minX;
            const penRight = box.maxX - px;
            const penBack = pz - box.minZ;
            const penFront = box.maxZ - pz;
            const minPen = Math.min(penLeft, penRight, penBack, penFront);
            if (minPen === penLeft) px = box.minX - PLAYER_RADIUS;
            else if (minPen === penRight) px = box.maxX + PLAYER_RADIUS;
            else if (minPen === penBack) pz = box.minZ - PLAYER_RADIUS;
            else pz = box.maxZ + PLAYER_RADIUS;
          }
        }
      }

      for (const cyl of this.registry.collidersCyl) {
        if (playerMaxY <= cyl.minY || playerMinY >= cyl.maxY) continue;

        const dx = px - cyl.x;
        const dz = pz - cyl.z;
        const minDist = cyl.radius + PLAYER_RADIUS;
        const distSq = dx * dx + dz * dz;

        if (distSq < minDist * minDist) {
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            const push = (minDist - dist) / dist;
            px += dx * push;
            pz += dz * push;
          } else {
            px += minDist;
          }
        }
      }

      px = THREE.MathUtils.clamp(px, -WORLD_BOUND, WORLD_BOUND);
      pz = THREE.MathUtils.clamp(pz, -WORLD_BOUND, WORLD_BOUND);
    }

    return { x: px, z: pz };
  }

  private updateOrbit(delta: number): void {
    if (this.flyActive) {
      this.flyElapsed += delta;
      const t = Math.min(1, this.flyElapsed / this.flyDuration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      this.camera.position.lerpVectors(this.flyStartPos, this.flyEndPos, eased);
      this.orbitControls.target.lerpVectors(this.flyStartTarget, this.flyEndTarget, eased);
      this.clampOrbitAboveTerrain();
      this.orbitControls.update(delta);

      if (t >= 1) {
        this.flyActive = false;
      }
      return;
    }

    this.orbitControls.update(delta);
    this.clampOrbitAboveTerrain();
  }

  private clampOrbitAboveTerrain(): void {
    const target = this.orbitControls.target;
    target.x = THREE.MathUtils.clamp(target.x, -220, 220);
    target.z = THREE.MathUtils.clamp(target.z, -220, 220);
    const minTargetY = getTerrainHeight(target.x, target.z) + 0.6;
    if (target.y < minTargetY) {
      target.y = minTargetY;
    }

    const pos = this.camera.position;
    pos.x = THREE.MathUtils.clamp(pos.x, -340, 340);
    pos.z = THREE.MathUtils.clamp(pos.z, -340, 340);
    const minCamY = getTerrainHeight(pos.x, pos.z) + 0.6;
    if (pos.y < minCamY) {
      pos.y = minCamY;
      this.camera.lookAt(target);
    }
  }

  private updateTour(delta: number): void {
    this.tourProgress = (this.tourProgress + delta / TOUR_CYCLE_SECONDS) % 1;
    this.tourBlendElapsed += delta;

    this.tourPosCurve.getPointAt(this.tourProgress, this.tmpVecA);
    this.tourLookCurve.getPointAt(this.tourProgress, this.tmpVecB);

    const blend = Math.min(1, this.tourBlendElapsed / 1.4);
    const smoothBlend = blend * blend * (3 - 2 * blend);
    if (smoothBlend < 1) {
      this.tmpVecA.lerpVectors(this.tourBlendStartPos, this.tmpVecA, smoothBlend);
      this.tmpVecB.lerpVectors(this.tourBlendStartLook, this.tmpVecB, smoothBlend);
    }

    const minY = getTerrainHeight(this.tmpVecA.x, this.tmpVecA.z) + 1.5;
    if (this.tmpVecA.y < minY) this.tmpVecA.y = minY;

    this.camera.position.copy(this.tmpVecA);
    this.camera.lookAt(this.tmpVecB);
    this.zeroCameraRoll();

    // Update active info drawer highlight gently as tour sweeps past monuments
    const segIdx =
      Math.round(this.tourProgress * TOUR_WAYPOINTS.length) % TOUR_WAYPOINTS.length;
    const wpLandmarkId = TOUR_WAYPOINTS[segIdx].landmarkId;
    if (wpLandmarkId !== this.lastTourLandmarkId) {
      this.lastTourLandmarkId = wpLandmarkId;
      if (wpLandmarkId !== this.activeLandmarkId) {
        this.activeLandmarkId = wpLandmarkId;
        this.updateActivePinClass();
        this.callbacks.onLandmarkSelect?.(getLandmarkById(wpLandmarkId));
      }
    }
  }

  private resolveOrCreatePinOverlay(): HTMLElement {
    const existing = document.querySelector<HTMLElement>('.pin-overlay');
    if (existing) {
      existing.innerHTML = '';
      return existing;
    }
    const overlay = document.createElement('div');
    overlay.className = 'pin-overlay';
    const hudRoot = document.getElementById('hud-root');
    if (hudRoot) {
      hudRoot.prepend(overlay);
    } else {
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  private buildPins(): void {
    for (const landmark of KIBYRA_LANDMARKS) {
      if (landmark.id === 'overview') continue;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'landmark-pin';
      btn.textContent = landmark.shortLabel;
      btn.title = landmark.name;
      btn.dataset.landmarkId = landmark.id;

      btn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.teleportTo(landmark);
        this.callbacks.onLandmarkSelect?.(landmark);
        btn.blur();
      });

      this.pinOverlay.appendChild(btn);
      this.pinEntries.push({ landmark, el: btn });
    }
  }

  private updateActivePinClass(): void {
    for (const entry of this.pinEntries) {
      entry.el.classList.toggle('active', entry.landmark.id === this.activeLandmarkId);
    }
  }

  private updatePins(): void {
    if (!this.pinOverlay.isConnected) {
      this.pinOverlay = this.resolveOrCreatePinOverlay();
      for (const entry of this.pinEntries) {
        this.pinOverlay.appendChild(entry.el);
      }
    }

    if (!this.pinsVisible) {
      if (this.pinOverlay.style.display !== 'none') {
        this.pinOverlay.style.display = 'none';
      }
      return;
    }

    if (this.pinOverlay.style.display !== 'block') {
      this.pinOverlay.style.display = 'block';
    }

    const rect = this.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    this.camera.updateMatrixWorld();

    for (const entry of this.pinEntries) {
      const regPin = this.registry.landmarkPins[entry.landmark.id];
      if (regPin) {
        this.tmpVecC.copy(regPin);
      } else {
        this.tmpVecC.set(...entry.landmark.pinPos);
      }

      // Cull points behind the camera before projecting
      this.tmpCamSpace.copy(this.tmpVecC).applyMatrix4(this.camera.matrixWorldInverse);
      if (this.tmpCamSpace.z >= -0.6) {
        entry.el.style.display = 'none';
        continue;
      }

      const dist = this.camera.position.distanceTo(this.tmpVecC);
      if (dist > 450) {
        entry.el.style.display = 'none';
        continue;
      }

      this.tmpProj.copy(this.tmpVecC).project(this.camera);
      if (
        this.tmpProj.z < -1 ||
        this.tmpProj.z > 1 ||
        this.tmpProj.x < -1.08 ||
        this.tmpProj.x > 1.08 ||
        this.tmpProj.y < -1.08 ||
        this.tmpProj.y > 1.08
      ) {
        entry.el.style.display = 'none';
        continue;
      }

      const sx = rect.left + (this.tmpProj.x * 0.5 + 0.5) * rect.width;
      const sy = rect.top + (-this.tmpProj.y * 0.5 + 0.5) * rect.height;

      entry.el.style.display = 'block';
      entry.el.style.left = `${sx.toFixed(1)}px`;
      entry.el.style.top = `${sy.toFixed(1)}px`;
      entry.el.style.opacity = dist > 230 ? '0.72' : '1';
    }
  }

  private readonly onPointerLock = (): void => {
    this.dragPointerId = null;
    this.callbacks.onPointerLockChange?.(true);
  };

  private readonly onPointerUnlock = (): void => {
    this.keys.clear();
    this.callbacks.onPointerLockChange?.(false);
  };

  private readonly onOrbitInteractionStart = (): void => {
    this.flyActive = false;
  };

  private readonly onWindowBlur = (): void => {
    this.keys.clear();
    this.dragPointerId = null;
  };

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable ||
        (target.tagName === 'INPUT' && (target as HTMLInputElement).type !== 'range'))
    ) {
      return;
    }

    this.keys.add(event.code);

    if (this.mode === 'walk') {
      if (
        event.code === 'Space' ||
        event.code === 'ArrowUp' ||
        event.code === 'ArrowDown' ||
        event.code === 'ArrowLeft' ||
        event.code === 'ArrowRight'
      ) {
        event.preventDefault();
      }

      if (event.code === 'Space' && !event.repeat && this.isGrounded) {
        this.verticalVel = JUMP_VELOCITY;
        this.isGrounded = false;
      }
    }
  };

  private readonly onKeyUp = (event: KeyboardEvent): void => {
    this.keys.delete(event.code);
  };

  private readonly onCanvasPointerDown = (event: PointerEvent): void => {
    if (this.mode !== 'walk' || this.pointerControls.isLocked) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    this.dragPointerId = event.pointerId;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.dragLastX = event.clientX;
    this.dragLastY = event.clientY;
    this.hasDragged = false;
  };

  private readonly onWindowPointerMove = (event: PointerEvent): void => {
    if (
      this.mode !== 'walk' ||
      this.pointerControls.isLocked ||
      this.dragPointerId !== event.pointerId
    ) {
      return;
    }

    const dx = event.clientX - this.dragLastX;
    const dy = event.clientY - this.dragLastY;
    this.dragLastX = event.clientX;
    this.dragLastY = event.clientY;

    if (Math.hypot(event.clientX - this.dragStartX, event.clientY - this.dragStartY) > 4) {
      this.hasDragged = true;
    }

    this.tmpEuler.setFromQuaternion(this.camera.quaternion, 'YXZ');
    this.tmpEuler.y -= dx * 0.0034;
    this.tmpEuler.x -= dy * 0.0034;
    this.tmpEuler.x = THREE.MathUtils.clamp(this.tmpEuler.x, -Math.PI * 0.45, Math.PI * 0.45);
    this.tmpEuler.z = 0;
    this.camera.quaternion.setFromEuler(this.tmpEuler);
  };

  private readonly onWindowPointerUp = (event: PointerEvent): void => {
    if (this.dragPointerId !== event.pointerId) return;
    const wasClick =
      !this.hasDragged &&
      event.pointerType === 'mouse' &&
      event.button === 0 &&
      this.mode === 'walk' &&
      !this.pointerControls.isLocked;
    this.dragPointerId = null;

    if (wasClick) {
      this.lockPointer();
    }
  };
}
