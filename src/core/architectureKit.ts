import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WorldRegistry } from '../types';
import { createFlameMaterial, type MaterialLibrary } from './materials';

export type ColumnOrder = 'corinthian' | 'ionic' | 'doric';

export interface ColumnSpec {
  x: number;
  y: number;
  z: number;
  scale?: number;
  rotationY?: number;
}

export interface ColumnGeometries {
  base: THREE.BufferGeometry;
  shaft: THREE.BufferGeometry;
  capital: THREE.BufferGeometry;
}

const columnCache = new Map<string, ColumnGeometries>();

/**
 * Builds normalized (height = 1.0) modular column parts or exact-height geometries.
 * Origin sits cleanly at y = 0 (bottom of plinth).
 */
export function createColumnGeometrySet(
  order: ColumnOrder,
  height: number,
  radius: number
): ColumnGeometries {
  const key = `${order}_${height.toFixed(2)}_${radius.toFixed(2)}`;
  const cached = columnCache.get(key);
  if (cached) return cached;

  const baseH = order === 'doric' ? height * 0.04 : height * 0.07;
  const capH = order === 'corinthian' ? height * 0.13 : order === 'ionic' ? height * 0.09 : height * 0.08;
  const shaftH = Math.max(0.5, height - baseH - capH);

  // Attic base (plinth + double torus)
  const baseParts: THREE.BufferGeometry[] = [];
  if (order !== 'doric') {
    const plinth = new THREE.BoxGeometry(radius * 2.8, baseH * 0.45, radius * 2.8);
    plinth.translate(0, baseH * 0.225, 0);
    const torusLower = new THREE.CylinderGeometry(radius * 1.28, radius * 1.36, baseH * 0.3, 16);
    torusLower.translate(0, baseH * 0.6, 0);
    const torusUpper = new THREE.CylinderGeometry(radius * 1.08, radius * 1.22, baseH * 0.25, 16);
    torusUpper.translate(0, baseH * 0.875, 0);
    baseParts.push(plinth.toNonIndexed(), torusLower.toNonIndexed(), torusUpper.toNonIndexed());
  } else {
    const plinth = new THREE.CylinderGeometry(radius * 1.15, radius * 1.22, baseH, 16);
    plinth.translate(0, baseH * 0.5, 0);
    baseParts.push(plinth.toNonIndexed());
  }
  const baseGeo = BufferGeometryUtils.mergeGeometries(baseParts) ?? new THREE.BoxGeometry(radius * 2.5, baseH, radius * 2.5);

  // Fluted shaft with classical entasis taper (16 flutes)
  const shaftGeo = new THREE.CylinderGeometry(radius * 0.86, radius, shaftH, 18, 1);
  const sPos = shaftGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < sPos.count; i++) {
    const vx = sPos.getX(i);
    const vy = sPos.getY(i);
    const vz = sPos.getZ(i);
    const r = Math.hypot(vx, vz);
    if (r > radius * 0.4) {
      const ang = Math.atan2(vz, vx);
      const flute = Math.cos(ang * 16) * (radius * 0.032);
      const factor = (r + flute) / r;
      sPos.setX(i, vx * factor);
      sPos.setZ(i, vz * factor);
      // Slight convex entasis curve
      const ny = (vy + shaftH * 0.5) / shaftH;
      const entasis = 1 + Math.sin(ny * Math.PI) * 0.025;
      sPos.setX(i, sPos.getX(i) * entasis);
      sPos.setZ(i, sPos.getZ(i) * entasis);
    }
  }
  shaftGeo.computeVertexNormals();
  shaftGeo.translate(0, baseH + shaftH * 0.5, 0);

  // Capital per architectural order
  const capParts: THREE.BufferGeometry[] = [];
  const capBottom = baseH + shaftH;

  if (order === 'corinthian') {
    const bell = new THREE.CylinderGeometry(radius * 1.28, radius * 0.86, capH * 0.78, 16);
    bell.translate(0, capBottom + capH * 0.39, 0);
    capParts.push(bell.toNonIndexed());

    // Sculpted acanthus leaf crown ring
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const leaf = new THREE.BoxGeometry(radius * 0.42, capH * 0.48, radius * 0.24);
      leaf.rotateX(-0.28);
      leaf.rotateY(a);
      leaf.translate(
        Math.sin(a) * radius * 0.96,
        capBottom + capH * 0.42,
        Math.cos(a) * radius * 0.96
      );
      capParts.push(leaf.toNonIndexed());
    }

    const abacus = new THREE.BoxGeometry(radius * 2.75, capH * 0.22, radius * 2.75);
    abacus.translate(0, capBottom + capH * 0.89, 0);
    capParts.push(abacus.toNonIndexed());
  } else if (order === 'ionic') {
    const echinus = new THREE.CylinderGeometry(radius * 1.18, radius * 0.88, capH * 0.55, 16);
    echinus.translate(0, capBottom + capH * 0.28, 0);
    capParts.push(echinus.toNonIndexed());

    // Twin volute scrolls
    [-1, 1].forEach((side) => {
      const volute = new THREE.CylinderGeometry(radius * 0.42, radius * 0.42, radius * 2.0, 12);
      volute.rotateX(Math.PI / 2);
      volute.translate(side * radius * 1.05, capBottom + capH * 0.58, 0);
      capParts.push(volute.toNonIndexed());
    });

    const abacus = new THREE.BoxGeometry(radius * 2.6, capH * 0.24, radius * 2.2);
    abacus.translate(0, capBottom + capH * 0.88, 0);
    capParts.push(abacus.toNonIndexed());
  } else {
    const echinus = new THREE.CylinderGeometry(radius * 1.32, radius * 0.86, capH * 0.58, 16);
    echinus.translate(0, capBottom + capH * 0.29, 0);
    const abacus = new THREE.BoxGeometry(radius * 2.68, capH * 0.42, radius * 2.68);
    abacus.translate(0, capBottom + capH * 0.79, 0);
    capParts.push(echinus.toNonIndexed(), abacus.toNonIndexed());
  }

  const capGeo = BufferGeometryUtils.mergeGeometries(capParts) ?? new THREE.BoxGeometry(radius * 2.6, capH, radius * 2.6);

  const set = { base: baseGeo, shaft: shaftGeo, capital: capGeo };
  columnCache.set(key, set);
  return set;
}

export function placeInstancedColonnade(
  parent: THREE.Object3D,
  specs: ColumnSpec[],
  order: ColumnOrder,
  height: number,
  radius: number,
  material: THREE.Material,
  registry?: WorldRegistry,
  addColliders = true
): THREE.InstancedMesh[] {
  if (specs.length === 0) return [];
  const geos = createColumnGeometrySet(order, height, radius);

  const baseMesh = new THREE.InstancedMesh(geos.base, material, specs.length);
  const shaftMesh = new THREE.InstancedMesh(geos.shaft, material, specs.length);
  const capMesh = new THREE.InstancedMesh(geos.capital, material, specs.length);

  const dummy = new THREE.Object3D();
  specs.forEach((s, i) => {
    const sc = s.scale ?? 1;
    dummy.position.set(s.x, s.y, s.z);
    dummy.rotation.set(0, s.rotationY ?? 0, 0);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    baseMesh.setMatrixAt(i, dummy.matrix);
    shaftMesh.setMatrixAt(i, dummy.matrix);
    capMesh.setMatrixAt(i, dummy.matrix);

    if (registry && addColliders) {
      registry.addCylCollider(s.x, s.z, radius * 1.3 * sc, s.y, s.y + height * sc);
    }
  });

  [baseMesh, shaftMesh, capMesh].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    parent.add(m);
  });

  return [baseMesh, shaftMesh, capMesh];
}

/**
 * Builds a Roman masonry block pierced by a semicircular arch.
 * Origin at center-bottom (x=0, y=0 bottom, z=0).
 */
export function createArchwayWall(
  width: number,
  height: number,
  depth: number,
  archWidth: number,
  archHeight: number,
  material: THREE.Material
): THREE.Mesh {
  const halfW = width * 0.5;
  const r = Math.min(archWidth * 0.5, halfW - 0.35);
  const springY = Math.max(0.2, archHeight - r);

  const shape = new THREE.Shape();
  shape.moveTo(-halfW, 0);
  shape.lineTo(-r, 0);
  shape.lineTo(-r, springY);
  shape.absarc(0, springY, r, Math.PI, 0, true);
  shape.lineTo(r, 0);
  shape.lineTo(halfW, 0);
  shape.lineTo(halfW, height);
  shape.lineTo(-halfW, height);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.translate(0, 0, -depth * 0.5);

  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds a multi-tiered classical entablature (architrave + frieze + overhanging cornice).
 * Origin sits at bottom-center (y=0..height).
 */
export function createEntablature(
  width: number,
  depth: number,
  height: number,
  material: THREE.Material
): THREE.Group {
  const g = new THREE.Group();

  const architrave = new THREE.Mesh(
    new THREE.BoxGeometry(width, height * 0.32, depth),
    material
  );
  architrave.position.y = height * 0.16;

  const frieze = new THREE.Mesh(
    new THREE.BoxGeometry(width * 1.01, height * 0.36, depth * 1.02),
    material
  );
  frieze.position.y = height * 0.5;

  const cornice = new THREE.Mesh(
    new THREE.BoxGeometry(width * 1.05, height * 0.32, depth * 1.18),
    material
  );
  cornice.position.y = height * 0.84;

  [architrave, frieze, cornice].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  });

  return g;
}

/**
 * Classical triangular temple pediment along X axis, extruded along Z.
 */
export function createPediment(
  width: number,
  depth: number,
  peakHeight: number,
  material: THREE.Material,
  tympanumMaterial?: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const hw = width * 0.5;

  const outerShape = new THREE.Shape();
  outerShape.moveTo(-hw, 0);
  outerShape.lineTo(hw, 0);
  outerShape.lineTo(0, peakHeight);
  outerShape.closePath();

  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 1,
  });
  outerGeo.translate(0, 0, -depth * 0.5);
  const frameMesh = new THREE.Mesh(outerGeo, material);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  g.add(frameMesh);

  if (tympanumMaterial) {
    const innerShape = new THREE.Shape();
    innerShape.moveTo(-hw * 0.84, peakHeight * 0.12);
    innerShape.lineTo(hw * 0.84, peakHeight * 0.12);
    innerShape.lineTo(0, peakHeight * 0.82);
    innerShape.closePath();

    const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
      depth: depth * 0.9,
      bevelEnabled: false,
    });
    innerGeo.translate(0, 0, -depth * 0.45);
    const tymp = new THREE.Mesh(innerGeo, tympanumMaterial);
    tymp.receiveShadow = true;
    g.add(tymp);
  }

  return g;
}

export interface StaircaseOptions {
  startX: number;
  startY: number;
  startZ: number;
  endX: number;
  endY: number;
  endZ: number;
  width: number;
  stepCount: number;
  material: THREE.Material;
  cheeksMaterial?: THREE.Material;
  priority?: number;
}

/**
 * Creates a stepped Roman monumental staircase between two world endpoints
 * and registers a smooth ramp WalkableSurface for effortless player ascent/descent.
 */
export function createTerracedStaircase(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  opts: StaircaseOptions
): THREE.Group {
  const g = new THREE.Group();
  const dx = opts.endX - opts.startX;
  const dy = opts.endY - opts.startY;
  const dz = opts.endZ - opts.startZ;
  const horizLen = Math.hypot(dx, dz);
  const yaw = Math.atan2(dx, dz);

  const stepDepth = horizLen / opts.stepCount;
  const stepRise = dy / opts.stepCount;

  const stepGeo = new THREE.BoxGeometry(opts.width, Math.abs(stepRise) + 0.18, stepDepth + 0.08);
  const inst = new THREE.InstancedMesh(stepGeo, opts.material, opts.stepCount);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < opts.stepCount; i++) {
    const t = (i + 0.5) / opts.stepCount;
    const sx = opts.startX + dx * t;
    const sz = opts.startZ + dz * t;
    const sy = opts.startY + dy * t - Math.abs(stepRise) * 0.35;
    dummy.position.set(sx, sy, sz);
    dummy.rotation.set(0, yaw, 0);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  }
  inst.instanceMatrix.needsUpdate = true;
  inst.computeBoundingSphere();
  inst.castShadow = true;
  inst.receiveShadow = true;
  g.add(inst);

  // Side masonry cheeks (parapets)
  if (opts.cheeksMaterial) {
    const cheekGeo = new THREE.BoxGeometry(0.65, Math.abs(dy) + 1.2, horizLen + 0.4);
    [-1, 1].forEach((side) => {
      const cheek = new THREE.Mesh(cheekGeo, opts.cheeksMaterial);
      const midX = (opts.startX + opts.endX) * 0.5;
      const midZ = (opts.startZ + opts.endZ) * 0.5;
      const perpX = Math.cos(yaw) * side * (opts.width * 0.5 + 0.32);
      const perpZ = -Math.sin(yaw) * side * (opts.width * 0.5 + 0.32);
      cheek.position.set(midX + perpX, (opts.startY + opts.endY) * 0.5, midZ + perpZ);
      cheek.rotation.y = yaw;
      cheek.castShadow = true;
      cheek.receiveShadow = true;
      g.add(cheek);
    });
  }

  // Register smooth walkable ramp covering rotated rectangle
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const hw = opts.width * 0.5 + 0.3;
  const corners = [
    [opts.startX - cos * hw, opts.startZ + sin * hw],
    [opts.startX + cos * hw, opts.startZ - sin * hw],
    [opts.endX - cos * hw, opts.endZ + sin * hw],
    [opts.endX + cos * hw, opts.endZ - sin * hw],
  ];
  const minX = Math.min(...corners.map((c) => c[0])) - 0.5;
  const maxX = Math.max(...corners.map((c) => c[0])) + 0.5;
  const minZ = Math.min(...corners.map((c) => c[1])) - 0.5;
  const maxZ = Math.max(...corners.map((c) => c[1])) + 0.5;

  const dirX = dx / (horizLen || 1);
  const dirZ = dz / (horizLen || 1);
  const perpDirX = -dirZ;
  const perpDirZ = dirX;

  registry.addWalkable({
    minX,
    maxX,
    minZ,
    maxZ,
    priority: opts.priority ?? 3,
    getHeight: (px, pz) => {
      const rx = px - opts.startX;
      const rz = pz - opts.startZ;
      const along = rx * dirX + rz * dirZ;
      const across = Math.abs(rx * perpDirX + rz * perpDirZ);
      if (along < -0.35 || along > horizLen + 0.35 || across > hw) {
        return null;
      }
      const t = Math.max(0, Math.min(1, along / (horizLen || 1)));
      return opts.startY + dy * t;
    },
  });

  parent.add(g);
  return g;
}

let sharedFlameMat: THREE.ShaderMaterial | null = null;
function getSharedFlameMaterial(registry: WorldRegistry): THREE.ShaderMaterial {
  if (!sharedFlameMat) {
    sharedFlameMat = createFlameMaterial();
    registry.flameMaterials.push(sharedFlameMat);
  }
  return sharedFlameMat;
}

export function createBronzeBrazier(
  position: THREE.Vector3,
  scale: number,
  mats: MaterialLibrary,
  registry: WorldRegistry,
  parent: THREE.Object3D
): THREE.Group {
  const g = new THREE.Group();
  g.position.copy(position);
  g.scale.setScalar(scale);

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.32, 12), mats.limestone);
  plinth.position.y = 0.16;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  g.add(plinth);

  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 0.85, 10), mats.agedBronze);
  stand.position.y = 0.74;
  stand.castShadow = true;
  g.add(stand);

  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.22, 0.32, 14), mats.agedBronze);
  bowl.position.y = 1.28;
  bowl.castShadow = true;
  g.add(bowl);

  const embers = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5),
    new THREE.MeshBasicMaterial({ color: 0xff5511 })
  );
  embers.position.y = 1.38;
  g.add(embers);

  // Crossed animated flame quads
  const flameMat = getSharedFlameMaterial(registry);
  const fGeo = new THREE.PlaneGeometry(0.65, 1.05, 2, 6);
  fGeo.translate(0, 0.52, 0);
  const f1 = new THREE.Mesh(fGeo, flameMat);
  f1.position.y = 1.36;
  const f2 = new THREE.Mesh(fGeo, flameMat);
  f2.position.y = 1.36;
  f2.rotation.y = Math.PI * 0.5;
  g.add(f1, f2);

  registry.addTorch({
    position: new THREE.Vector3(position.x, position.y + 1.75 * scale, position.z),
    intensity: 45 * scale,
    radius: 18,
  });

  parent.add(g);
  return g;
}

let amphoraGeoCache: THREE.BufferGeometry | null = null;
export function createAmphoraBatch(
  parent: THREE.Object3D,
  placements: Array<{ x: number; y: number; z: number; scale?: number; rotY?: number }>,
  material: THREE.Material
): THREE.InstancedMesh | null {
  if (placements.length === 0) return null;
  if (!amphoraGeoCache) {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.07, 0.02),
      new THREE.Vector2(0.18, 0.28),
      new THREE.Vector2(0.24, 0.56),
      new THREE.Vector2(0.14, 0.78),
      new THREE.Vector2(0.08, 0.92),
      new THREE.Vector2(0.13, 0.99),
      new THREE.Vector2(0.09, 1.0),
    ];
    amphoraGeoCache = new THREE.LatheGeometry(pts, 12);
  }
  const inst = new THREE.InstancedMesh(amphoraGeoCache, material, placements.length);
  const dummy = new THREE.Object3D();
  placements.forEach((p, idx) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, p.rotY ?? idx * 0.9, 0);
    dummy.scale.setScalar(p.scale ?? 1);
    dummy.updateMatrix();
    inst.setMatrixAt(idx, dummy.matrix);
  });
  inst.instanceMatrix.needsUpdate = true;
  inst.computeBoundingSphere();
  inst.castShadow = true;
  inst.receiveShadow = true;
  parent.add(inst);
  return inst;
}

export function createMarketStall(
  x: number,
  y: number,
  z: number,
  yaw: number,
  mats: MaterialLibrary,
  parent: THREE.Object3D,
  registry?: WorldRegistry
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;

  const postGeo = new THREE.CylinderGeometry(0.07, 0.08, 2.7, 8);
  [
    [-1.4, -0.9],
    [1.4, -0.9],
    [-1.4, 0.9],
    [1.4, 0.9],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(postGeo, mats.darkWood);
    post.position.set(px, 1.35, pz);
    post.castShadow = true;
    g.add(post);
  });

  // Sloped linen awning
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 2.2), mats.linenAwning);
  canopy.position.set(0, 2.65, 0);
  canopy.rotation.x = 0.14;
  canopy.castShadow = true;
  canopy.receiveShadow = true;
  g.add(canopy);

  // Stone counter
  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.92, 0.78), mats.limestone);
  counter.position.set(0, 0.46, 0.3);
  counter.castShadow = true;
  counter.receiveShadow = true;
  g.add(counter);

  if (registry) {
    registry.addCylCollider(x, z, 1.5, y, y + 2.8);
  }

  parent.add(g);
  return g;
}

export function createSarcophagus(
  x: number,
  y: number,
  z: number,
  yaw: number,
  mats: MaterialLibrary,
  parent: THREE.Object3D,
  registry?: WorldRegistry
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;

  // Stepped limestone krepis base
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, 1.85), mats.weatheredLimestone);
  step1.position.y = 0.175;
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.3, 1.55), mats.weatheredLimestone);
  step2.position.y = 0.5;

  // Main carved marble/limestone chest
  const chest = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.12, 1.25), mats.limestone);
  chest.position.y = 1.21;

  // Carved garland & tabula ansata front relief accents
  const tabula = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.08), mats.marble);
  tabula.position.set(0, 1.24, 0.64);
  g.add(tabula);

  // Pitched temple-roof lid
  const lidShape = new THREE.Shape();
  lidShape.moveTo(-0.72, 0);
  lidShape.lineTo(0.72, 0);
  lidShape.lineTo(0, 0.55);
  lidShape.closePath();
  const lidGeo = new THREE.ExtrudeGeometry(lidShape, { depth: 2.6, bevelEnabled: false });
  lidGeo.rotateY(Math.PI / 2);
  lidGeo.translate(-1.3, 1.77, 0);
  const lid = new THREE.Mesh(lidGeo, mats.limestone);

  // Corner acroteria
  const acroGeo = new THREE.BoxGeometry(0.22, 0.32, 0.22);
  [
    [-1.2, 0.58],
    [1.2, 0.58],
    [-1.2, -0.58],
    [1.2, -0.58],
  ].forEach(([ax, az]) => {
    const acro = new THREE.Mesh(acroGeo, mats.marble);
    acro.position.set(ax, 1.93, az);
    g.add(acro);
  });

  [step1, step2, chest, lid].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  });

  if (registry) {
    registry.addCenteredBoxCollider(x, y + 1.1, z, 2.9, 2.3, 1.7);
  }

  parent.add(g);
  return g;
}

export function createStatuePlinth(
  x: number,
  y: number,
  z: number,
  scale: number,
  mats: MaterialLibrary,
  parent: THREE.Object3D,
  withTogaStatue = true,
  registry?: WorldRegistry
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.32, 1.4), mats.marble);
  base.position.y = 0.16;
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.45, 1.05), mats.marble);
  shaft.position.y = 1.045;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.24, 1.32), mats.marble);
  cap.position.y = 1.89;

  [base, shaft, cap].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  });

  if (withTogaStatue) {
    const plinthS = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 0.14, 12), mats.polishedMarble);
    plinthS.position.y = 2.08;
    const robes = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 1.25, 12), mats.polishedMarble);
    robes.position.y = 2.78;
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.56, 12), mats.polishedMarble);
    chest.position.y = 3.55;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), mats.polishedMarble);
    head.position.y = 4.02;
    [plinthS, robes, chest, head].forEach((m) => {
      m.castShadow = true;
      g.add(m);
    });
  }

  if (registry) {
    registry.addCylCollider(x, z, 0.85 * scale, y, y + 4.2 * scale);
  }

  parent.add(g);
  return g;
}
