import * as THREE from 'three';
import type { WorldRegistry } from '../types';
import {
  createArchwayWall,
  createBronzeBrazier,
  createEntablature,
  createPediment,
  createSarcophagus,
  createTerracedStaircase,
  placeInstancedColonnade,
  type ColumnSpec,
} from '../core/architectureKit';
import { getMaterialLibrary, type MaterialLibrary } from '../core/materials';
import { getTerrainHeight } from '../core/terrain';

let cachedInscriptionMat: THREE.MeshStandardMaterial | null = null;
function getRomanInscriptionMaterial(): THREE.MeshStandardMaterial {
  if (cachedInscriptionMat) return cachedInscriptionMat;

  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas context unavailable');

  // Warm marble background
  ctx.fillStyle = '#ede3d1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle carved frame
  ctx.strokeStyle = '#9e8b6f';
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);
  ctx.strokeStyle = '#c4b193';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, canvas.width - 52, canvas.height - 52);

  // Incised Roman lapidary inscription
  ctx.fillStyle = '#4e3f2c';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('IMP · CAESARI · DIVI · TRAIANI · FIL', canvas.width / 2, 86);
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('HADRIANO · AVG · CIBYRA · DEDICAVIT', canvas.width / 2, 138);
  ctx.font = '600 22px Georgia, serif';
  ctx.fillStyle = '#6f5c43';
  ctx.fillText('S · P · Q · R  ·  CIVITAS · GLADIATORVM', canvas.width / 2, 188);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;

  cachedInscriptionMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.55,
    metalness: 0.04,
  });
  return cachedInscriptionMat;
}

function buildSacredRoadPaving(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const xMin = 96;
  const xMax = 160;
  const zMin = 4.2;
  const zMax = 15.8;
  const len = xMax - xMin;
  const wid = zMax - zMin;
  const cx = (xMin + xMax) * 0.5;
  const cz = (zMin + zMax) * 0.5;

  const roadGeo = new THREE.PlaneGeometry(len, wid, 40, 8);
  roadGeo.rotateX(-Math.PI / 2);
  const pos = roadGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const wx = cx + pos.getX(i);
    const wz = cz + pos.getZ(i);
    pos.setY(i, getTerrainHeight(wx, wz) + 0.045);
  }
  roadGeo.computeVertexNormals();

  const roadMesh = new THREE.Mesh(roadGeo, mats.romanPaving);
  roadMesh.position.set(cx, 0, cz);
  roadMesh.receiveShadow = true;
  roadMesh.matrixAutoUpdate = false;
  roadMesh.updateMatrix();
  group.add(roadMesh);

  // Limestone kerbstones flanking both sides of the Sacred Road
  const kerbPerSide = 26;
  const kerbGeo = new THREE.BoxGeometry(2.38, 0.36, 0.45);
  const kerbInst = new THREE.InstancedMesh(kerbGeo, mats.weatheredLimestone, kerbPerSide * 2);
  const dummy = new THREE.Object3D();
  let idx = 0;

  for (const kz of [zMin - 0.2, zMax + 0.2]) {
    for (let i = 0; i < kerbPerSide; i++) {
      const kx = xMin + (i + 0.5) * (len / kerbPerSide);
      const ky = getTerrainHeight(kx, kz);
      const nextY = getTerrainHeight(kx + 1.0, kz);
      const slopePitch = Math.atan2(nextY - ky, 1.0);
      dummy.position.set(kx, ky + 0.14, kz);
      dummy.rotation.set(0, 0, slopePitch);
      dummy.updateMatrix();
      kerbInst.setMatrixAt(idx++, dummy.matrix);
    }
  }
  kerbInst.castShadow = true;
  kerbInst.receiveShadow = true;
  kerbInst.instanceMatrix.needsUpdate = true;
  kerbInst.computeBoundingSphere();
  group.add(kerbInst);

  registry.addWalkable({
    minX: xMin,
    maxX: xMax,
    minZ: zMin,
    maxZ: zMax,
    priority: 2,
    getHeight: (px, pz) => getTerrainHeight(px, pz) + 0.05,
  });
}

function buildTriumphalArch(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const ax = 105;
  const az = 10;
  const baseY = getTerrainHeight(ax, az); // ~4.5m

  // Sub-group rotated PI/2 so arch faces West-East (-X / +X) and spans across Z
  const archGroup = new THREE.Group();
  archGroup.position.set(ax, baseY, az);
  archGroup.rotation.y = Math.PI * 0.5;
  group.add(archGroup);

  // Note: inside archGroup (rotation.y = PI/2):
  // local +X maps to World -Z, local -X maps to World +Z.
  // Central wide carriage arch (5.2m wide, 7.5m tall) at local x = 0 (world z = 10)
  const centralBay = createArchwayWall(6.6, 9.0, 3.6, 5.2, 7.5, mats.limestone);
  centralBay.position.set(0, 0, 0);
  archGroup.add(centralBay);

  // Two flanking pedestrian arches (2.8m wide, 5.3m tall) at local x = +-5.4 (world z = 4.6 and 15.4)
  for (const side of [-1, 1] as const) {
    const pedBay = createArchwayWall(4.2, 9.0, 3.4, 2.8, 5.3, mats.limestone);
    pedBay.position.set(side * 5.4, 0, 0);
    archGroup.add(pedBay);

    // Outer solid corner pier buttress extending outward to +-8.3m
    const outerPier = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 9.3, 3.55),
      mats.limestone
    );
    outerPier.position.set(side * 7.95, 4.35, 0);
    outerPier.castShadow = true;
    outerPier.receiveShadow = true;
    archGroup.add(outerPier);
  }

  // Pier foundation plinths sunk below terrain for zero gaps (local x = +-7.55, +-3.3)
  const pierLocalX = [-7.55, -3.3, 3.3, 7.55];
  const pierWidths = [1.55, 1.4, 1.4, 1.55];

  pierLocalX.forEach((lx, i) => {
    const pw = pierWidths[i];
    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(pw + 0.35, 0.9, 4.1),
      mats.weatheredLimestone
    );
    foot.position.set(lx, -0.25, 0);
    foot.receiveShadow = true;
    archGroup.add(foot);

    // Projecting column pedestals on both West (-Z local? wait: local Z = +-2.15 maps to World X = +-2.15)
    for (const fz of [-2.25, 2.25]) {
      const ped = new THREE.Mesh(
        new THREE.BoxGeometry(1.22, 1.5, 1.22),
        mats.weatheredLimestone
      );
      ped.position.set(lx, 0.7, fz);
      ped.castShadow = true;
      ped.receiveShadow = true;
      archGroup.add(ped);

      const pedCap = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 0.2, 1.36),
        mats.marble
      );
      pedCap.position.set(lx, 1.52, fz);
      pedCap.castShadow = true;
      archGroup.add(pedCap);
    }

    // Impost moldings on piers at arch spring height
    const impost = new THREE.Mesh(
      new THREE.BoxGeometry(pw + 0.18, 0.28, 3.8),
      mats.marble
    );
    impost.position.set(lx, 3.9, 0);
    archGroup.add(impost);
  });

  // 4 Engaged Corinthian Columns on high pedestals on BOTH West and East facades
  const colSpecs: ColumnSpec[] = [];
  for (const wx of [ax - 2.25, ax + 2.25]) {
    for (const lx of pierLocalX) {
      // rotation.y = PI/2 maps local x -> world z = az - lx
      colSpecs.push({ x: wx, y: baseY + 1.62, z: az - lx });
    }
  }
  placeInstancedColonnade(
    group,
    colSpecs,
    'corinthian',
    7.38,
    0.34,
    mats.marble,
    registry,
    false
  );

  // Layered Entablature crowning the triple-arch story (y = baseY + 9.0 .. +10.3)
  const mainEnt = createEntablature(17.2, 4.2, 1.32, mats.marble);
  mainEnt.position.set(0, 9.0, 0);
  archGroup.add(mainEnt);

  // Resaulted entablature breaks projecting over each engaged column
  const resaultGeo = new THREE.BoxGeometry(1.35, 1.34, 0.95);
  const resaultInst = new THREE.InstancedMesh(resaultGeo, mats.marble, 8);
  const dummy = new THREE.Object3D();
  let rIdx = 0;
  for (const fz of [-2.25, 2.25]) {
    for (const lx of pierLocalX) {
      dummy.position.set(lx, 9.67, fz);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      resaultInst.setMatrixAt(rIdx++, dummy.matrix);
    }
  }
  resaultInst.castShadow = true;
  resaultInst.receiveShadow = true;
  resaultInst.instanceMatrix.needsUpdate = true;
  resaultInst.computeBoundingSphere();
  archGroup.add(resaultInst);

  // Attic Story with Carved Roman Inscription Frieze & Bronze Laurel Wreaths
  const attic = new THREE.Mesh(
    new THREE.BoxGeometry(16.6, 2.6, 3.7),
    mats.limestone
  );
  attic.position.set(0, 11.6, 0);
  attic.castShadow = true;
  attic.receiveShadow = true;
  archGroup.add(attic);

  const atticCornice = new THREE.Mesh(
    new THREE.BoxGeometry(17.4, 0.45, 4.35),
    mats.marble
  );
  atticCornice.position.set(0, 13.05, 0);
  atticCornice.castShadow = true;
  archGroup.add(atticCornice);

  // Carved Roman Inscription Frieze & Bronze Laurel Wreaths on both West & East faces
  const inscMat = getRomanInscriptionMaterial();
  const wreathTorusGeo = new THREE.TorusGeometry(0.56, 0.085, 10, 24);
  const leafGeo = new THREE.BoxGeometry(0.14, 0.24, 0.04);
  const keystoneGeo = new THREE.BoxGeometry(0.52, 0.72, 0.24);

  for (const faceSide of [-1, 1] as const) {
    const faceZ = faceSide * 1.88;
    const rotY = faceSide === 1 ? 0 : Math.PI;

    // Marble framing slab + incised inscription tablet
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 1.9, 0.14),
      mats.marble
    );
    frame.position.set(0, 11.6, faceZ);
    archGroup.add(frame);

    const tablet = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.65),
      inscMat
    );
    tablet.position.set(0, 11.6, faceZ + faceSide * 0.08);
    tablet.rotation.y = rotY;
    archGroup.add(tablet);

    // Bronze Laurel Wreath crowning the central carriage arch spandrel
    const wreathGroup = new THREE.Group();
    wreathGroup.position.set(0, 8.22, faceZ + faceSide * 0.06);
    const torus = new THREE.Mesh(wreathTorusGeo, mats.agedBronze);
    wreathGroup.add(torus);
    for (let k = 0; k < 14; k++) {
      const ang = (k / 14) * Math.PI * 2;
      const leaf = new THREE.Mesh(leafGeo, mats.goldTrim);
      leaf.position.set(Math.cos(ang) * 0.58, Math.sin(ang) * 0.58, 0.03 * faceSide);
      leaf.rotation.z = ang + 0.4;
      wreathGroup.add(leaf);
    }
    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16), mats.goldTrim);
    boss.rotation.x = Math.PI * 0.5;
    wreathGroup.add(boss);
    archGroup.add(wreathGroup);

    // Sculpted Keystones over all 3 arches
    const centralKey = new THREE.Mesh(keystoneGeo, mats.marble);
    centralKey.position.set(0, 7.55, faceZ);
    archGroup.add(centralKey);

    for (const side of [-1, 1] as const) {
      const sideKey = new THREE.Mesh(keystoneGeo, mats.marble);
      sideKey.scale.set(0.8, 0.78, 1);
      sideKey.position.set(side * 5.4, 5.35, faceZ);
      archGroup.add(sideKey);
    }
  }

  // 4 Bronze Braziers flanking the Triumphal Arch entrances
  for (const bx of [ax - 3.6, ax + 3.6]) {
    for (const bz of [az - 3.3, az + 3.3]) {
      createBronzeBrazier(
        new THREE.Vector3(bx, getTerrainHeight(bx, bz), bz),
        1.15,
        mats,
        registry,
        group
      );
    }
  }

  // CRITICAL: Colliders ONLY on the 4 stone piers!
  // Arch openings z ∈ [3.2, 6.0], z ∈ [7.4, 12.6], z ∈ [14.0, 16.8] remain 100% passable.
  const worldPierBounds: Array<[number, number]> = [
    [1.55, 3.25],
    [5.95, 7.45],
    [12.55, 14.05],
    [16.75, 18.45],
  ];
  for (const [zMin, zMax] of worldPierBounds) {
    registry.addBoxCollider(ax - 2.8, ax + 2.8, baseY - 0.5, baseY + 12.5, zMin, zMax);
  }
}

function buildHeroon(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const hx = 132;
  const hz = -10;
  const baseY = getTerrainHeight(hx, hz); // ~3.16m
  const podiumH = 1.65;
  const podiumTopY = baseY + podiumH;

  // 3-stepped limestone crepidoma podium (sunk 0.6m into ground)
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(11.0, 1.0, 14.2), mats.weatheredLimestone);
  step1.position.set(hx, baseY - 0.05, hz);
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(10.3, 0.65, 13.4), mats.weatheredLimestone);
  step2.position.set(hx, baseY + 0.72, hz);
  const step3 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.62, 12.6), mats.limestone);
  step3.position.set(hx, baseY + 1.34, hz);

  [step1, step2, step3].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    group.add(m);
  });

  // Front monumental staircase ascending from Sacred Road side (+Z) onto porch
  const stairStartZ = -0.3;
  const stairStartY = Math.min(baseY + 0.25, getTerrainHeight(hx, stairStartZ) - 0.08);
  createTerracedStaircase(group, registry, {
    startX: hx,
    startY: stairStartY,
    startZ: stairStartZ,
    endX: hx,
    endY: podiumTopY + 0.02,
    endZ: -3.8,
    width: 5.6,
    stepCount: 8,
    material: mats.limestone,
    cheeksMaterial: mats.weatheredLimestone,
    priority: 3,
  });

  // 4-Column Ionic Tetrastyle Porch along South front (z = -4.6)
  const porchColX = [hx - 3.6, hx - 1.2, hx + 1.2, hx + 3.6];
  const colSpecs: ColumnSpec[] = porchColX.map((cx) => ({
    x: cx,
    y: podiumTopY,
    z: -4.6,
  }));
  placeInstancedColonnade(group, colSpecs, 'ionic', 5.4, 0.3, mats.marble, registry, true);

  // Cella enclosing walls (x = 128.0 .. 136.0, z = -15.8 .. -8.0) with open marble doorway
  const cellaH = 5.4;
  const wallY = podiumTopY + cellaH * 0.5;
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.75, cellaH, 8.2), mats.limestone);
  leftWall.position.set(hx - 3.8, wallY, -11.9);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.75, cellaH, 8.2), mats.limestone);
  rightWall.position.set(hx + 3.8, wallY, -11.9);
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(8.35, cellaH, 0.8), mats.limestone);
  rearWall.position.set(hx, wallY, -15.7);

  // Front cella wall segments flanking carved marble doorway (2.4m wide x 3.8m tall)
  const frontL = new THREE.Mesh(new THREE.BoxGeometry(2.65, cellaH, 0.75), mats.limestone);
  frontL.position.set(hx - 2.65, wallY, -8.1);
  const frontR = new THREE.Mesh(new THREE.BoxGeometry(2.65, cellaH, 0.75), mats.limestone);
  frontR.position.set(hx + 2.65, wallY, -8.1);
  const frontLintelWall = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.6, 0.75), mats.limestone);
  frontLintelWall.position.set(hx, podiumTopY + 4.6, -8.1);

  [leftWall, rightWall, rearWall, frontL, frontR, frontLintelWall].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    group.add(m);
  });

  // Carved Marble Cella Doorway Frame (jambs, molded architrave lintel & console brackets)
  const jambGeo = new THREE.BoxGeometry(0.32, 3.8, 0.95);
  const jambL = new THREE.Mesh(jambGeo, mats.marble);
  jambL.position.set(hx - 1.25, podiumTopY + 1.9, -8.08);
  const jambR = new THREE.Mesh(jambGeo, mats.marble);
  jambR.position.set(hx + 1.25, podiumTopY + 1.9, -8.08);
  const doorLintel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 1.05), mats.marble);
  doorLintel.position.set(hx, podiumTopY + 3.95, -8.05);
  const doorCornice = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.25, 1.22), mats.polishedMarble);
  doorCornice.position.set(hx, podiumTopY + 4.28, -8.0);
  [jambL, jambR, doorLintel, doorCornice].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  });

  // Interior dark cella floor & funerary hero altar inside the sanctuary
  const cellaDarkBack = new THREE.Mesh(new THREE.BoxGeometry(6.6, cellaH - 0.3, 0.3), mats.darkStone);
  cellaDarkBack.position.set(hx, wallY, -15.2);
  group.add(cellaDarkBack);
  createSarcophagus(hx, podiumTopY, -13.0, 0, mats, group);

  // Entablature, Front & Rear Pediments, and Terracotta Temple Roof
  const ent = createEntablature(9.0, 12.2, 0.95, mats.marble);
  ent.position.set(hx, podiumTopY + cellaH, -10.1);
  group.add(ent);

  const frontPed = createPediment(9.4, 0.9, 2.15, mats.marble, mats.limestone);
  frontPed.position.set(hx, podiumTopY + cellaH + 0.95, -4.45);
  group.add(frontPed);

  const rearPed = createPediment(9.4, 0.9, 2.15, mats.marble, mats.limestone);
  rearPed.position.set(hx, podiumTopY + cellaH + 0.95, -15.75);
  group.add(rearPed);

  // Sloped terracotta temple roof slabs
  const roofSlopeAngle = Math.atan2(2.15, 4.7);
  const slopeLen = Math.hypot(4.7, 2.15) + 0.35;
  const roofLenZ = 12.4;
  for (const side of [-1, 1] as const) {
    const roofSlab = new THREE.Mesh(
      new THREE.BoxGeometry(slopeLen, 0.26, roofLenZ),
      mats.terracotta
    );
    roofSlab.position.set(
      hx + side * 2.38,
      podiumTopY + cellaH + 2.02,
      -10.1
    );
    roofSlab.rotation.z = -side * roofSlopeAngle;
    roofSlab.castShadow = true;
    roofSlab.receiveShadow = true;
    group.add(roofSlab);
  }

  // Heroon flanking braziers at staircase foot
  for (const bx of [hx - 3.6, hx + 3.6]) {
    createBronzeBrazier(
      new THREE.Vector3(bx, getTerrainHeight(bx, -0.2), -0.2),
      0.95,
      mats,
      registry,
      group
    );
  }

  // Walkable podium porch & cella interior; colliders on cella walls & podium sides
  registry.addFlatWalkable(hx - 4.4, hx + 4.4, -15.2, -3.7, podiumTopY + 0.02, 2);
  registry.addBoxCollider(hx - 4.3, hx - 3.3, baseY, podiumTopY + cellaH, -16.1, -7.8);
  registry.addBoxCollider(hx + 3.3, hx + 4.3, baseY, podiumTopY + cellaH, -16.1, -7.8);
  registry.addBoxCollider(hx - 4.2, hx + 4.2, baseY, podiumTopY + cellaH, -16.2, -15.1);
  registry.addBoxCollider(hx - 4.2, hx - 1.3, baseY, podiumTopY + cellaH, -8.5, -7.7);
  registry.addBoxCollider(hx + 1.3, hx + 4.2, baseY, podiumTopY + cellaH, -8.5, -7.7);
}

function buildGladiatorMemorialWall(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const wx = 122;
  const wz = 25;
  const baseY = getTerrainHeight(wx, wz); // ~3.55m

  // Stepped limestone terrace base (18.4m x 4.6m, facing -Z toward Sacred Road)
  const step1 = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.9, 4.8), mats.weatheredLimestone);
  step1.position.set(wx, baseY - 0.05, wz - 0.3);
  const step2 = new THREE.Mesh(new THREE.BoxGeometry(17.8, 0.45, 3.8), mats.limestone);
  step2.position.set(wx, baseY + 0.62, wz + 0.05);
  [step1, step2].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    group.add(m);
  });

  // Main stepped backdrop wall
  const wallTopBase = baseY + 0.84;
  const wallH = 4.4;
  const mainWall = new THREE.Mesh(new THREE.BoxGeometry(17.2, wallH, 1.5), mats.limestone);
  mainWall.position.set(wx, wallTopBase + wallH * 0.5, wz + 0.55);
  mainWall.castShadow = true;
  mainWall.receiveShadow = true;
  mainWall.matrixAutoUpdate = false;
  mainWall.updateMatrix();
  group.add(mainWall);

  // Entablature & central memorial pediment
  const ent = createEntablature(17.8, 1.9, 0.85, mats.marble);
  ent.position.set(wx, wallTopBase + wallH, wz + 0.55);
  group.add(ent);

  const ped = createPediment(7.4, 1.85, 1.45, mats.marble, mats.limestone);
  ped.position.set(wx, wallTopBase + wallH + 0.85, wz + 0.55);
  group.add(ped);

  // 4 Corinthian Pilasters / Engaged Columns framing the 3 Bas-Relief Panels
  const pilasterX = [wx - 7.8, wx - 2.6, wx + 2.6, wx + 7.8];
  const colSpecs: ColumnSpec[] = pilasterX.map((cx) => ({
    x: cx,
    y: wallTopBase,
    z: wz - 0.35,
  }));
  placeInstancedColonnade(group, colSpecs, 'corinthian', wallH, 0.28, mats.marble, registry, true);

  // 3 Large mats.gladiatorRelief Bas-Relief Panels (2:1 aspect ratio: 4.2m x 2.1m) facing -Z
  const panelCenters = [wx - 5.2, wx, wx + 5.2];
  for (const px of panelCenters) {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 2.4, 0.16),
      mats.marble
    );
    frame.position.set(px, wallTopBase + 2.25, wz - 0.22);
    frame.castShadow = true;
    group.add(frame);

    const relief = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 2.1),
      mats.gladiatorRelief
    );
    relief.position.set(px, wallTopBase + 2.25, wz - 0.31);
    relief.rotation.y = Math.PI; // face -Z toward Sacred Road
    relief.receiveShadow = true;
    group.add(relief);
  }

  // Flanking bronze braziers illuminating the Gladiator Reliefs
  for (const bx of [wx - 8.9, wx + 8.9]) {
    createBronzeBrazier(
      new THREE.Vector3(bx, getTerrainHeight(bx, wz - 2.1), wz - 2.1),
      1.05,
      mats,
      registry,
      group
    );
  }

  registry.addFlatWalkable(wx - 8.8, wx + 8.8, wz - 2.3, wz - 0.5, wallTopBase + 0.02, 2);
  registry.addBoxCollider(wx - 8.7, wx + 8.7, baseY - 0.4, wallTopBase + wallH + 1.0, wz - 0.25, wz + 1.35);
}

function buildVaultedChamberTomb(
  x: number,
  z: number,
  rotY: number,
  mats: MaterialLibrary,
  registry: WorldRegistry,
  parent: THREE.Object3D
): void {
  const baseY = getTerrainHeight(x, z);
  const tomb = new THREE.Group();
  tomb.position.set(x, baseY, z);
  tomb.rotation.y = rotY;
  parent.add(tomb);

  // Level stone terrace plinth sunk into terrain slope
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.2, 6.2), mats.weatheredLimestone);
  plinth.position.y = -0.35;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  tomb.add(plinth);

  const floorY = 0.25;
  const wallH = 3.2;

  // Front arched portal wall at local z = +2.2 (facing local +Z)
  const frontPortal = createArchwayWall(5.6, wallH, 0.85, 2.3, 2.8, mats.limestone);
  frontPortal.position.set(0, floorY, 2.2);
  tomb.add(frontPortal);

  // Side walls & rear wall
  const sideGeo = new THREE.BoxGeometry(0.8, wallH, 4.6);
  const leftW = new THREE.Mesh(sideGeo, mats.weatheredLimestone);
  leftW.position.set(-2.4, floorY + wallH * 0.5, -0.3);
  const rightW = new THREE.Mesh(sideGeo, mats.weatheredLimestone);
  rightW.position.set(2.4, floorY + wallH * 0.5, -0.3);
  const rearW = new THREE.Mesh(new THREE.BoxGeometry(5.6, wallH, 0.8), mats.weatheredLimestone);
  rearW.position.set(0, floorY + wallH * 0.5, -2.5);

  [leftW, rightW, rearW].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    tomb.add(m);
  });

  // Classical eaves cornice
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.35, 5.6), mats.marble);
  cornice.position.set(0, floorY + wallH + 0.15, -0.15);
  cornice.castShadow = true;
  tomb.add(cornice);

  // Barrel-vaulted semicircular stone roof aligned along local Z
  const vaultGeo = new THREE.CylinderGeometry(2.85, 2.85, 5.3, 18, 1, false, 0, Math.PI);
  // Rotate so cylinder axis runs along Z and semicircular arch curves upward (+Y)
  vaultGeo.rotateZ(Math.PI * 0.5);
  vaultGeo.rotateY(Math.PI * 0.5);
  const vault = new THREE.Mesh(vaultGeo, mats.weatheredLimestone);
  vault.position.set(0, floorY + wallH + 0.25, -0.15);
  vault.castShadow = true;
  vault.receiveShadow = true;
  tomb.add(vault);

  // Dark interior chamber backing & interior funerary sarcophagus bench
  const darkBack = new THREE.Mesh(new THREE.BoxGeometry(3.8, wallH - 0.3, 0.3), mats.darkStone);
  darkBack.position.set(0, floorY + wallH * 0.5, -1.95);
  tomb.add(darkBack);

  const innerLoculus = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.95, 1.15), mats.marble);
  innerLoculus.position.set(0, floorY + 0.48, -1.1);
  innerLoculus.receiveShadow = true;
  tomb.add(innerLoculus);

  registry.addCenteredBoxCollider(x, baseY + 2.2, z, 6.0, 5.0, 5.6);
}

function buildSarcophagiAndChamberTombs(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  // 10 Carved Roman Garland Sarcophagi on stone terraces along North & South sides of Sacred Road
  const sarcophagusSites: Array<{ x: number; z: number; yaw: number }> = [
    // North side (z = -14 .. -2, x = 112 .. 156)
    { x: 114.5, z: -5.5, yaw: 0.08 },
    { x: 119.2, z: -11.5, yaw: -0.18 },
    { x: 143.5, z: -4.8, yaw: 0.12 },
    { x: 148.5, z: -10.2, yaw: -0.24 },
    { x: 154.5, z: -5.2, yaw: 0.35 },
    // South side (z = 22 .. 35, x = 112 .. 156, clear of Gladiator Wall x=113.5..130.5, z=22.5..26.5)
    { x: 112.4, z: 29.2, yaw: 0.22 },
    { x: 119.0, z: 33.4, yaw: -0.06 },
    { x: 136.5, z: 23.2, yaw: 0.15 },
    { x: 142.8, z: 31.2, yaw: -0.25 },
    { x: 152.0, z: 24.2, yaw: 0.1 },
  ];

  // Instanced stone terrace slabs beneath each sarcophagus so none float on the terrain slope
  const padGeo = new THREE.BoxGeometry(3.8, 1.0, 2.5);
  const padInst = new THREE.InstancedMesh(padGeo, mats.weatheredLimestone, sarcophagusSites.length);
  const dummy = new THREE.Object3D();

  sarcophagusSites.forEach((site, idx) => {
    const ty = getTerrainHeight(site.x, site.z);
    const terraceTopY = ty + 0.16;

    dummy.position.set(site.x, terraceTopY - 0.5, site.z);
    dummy.rotation.set(0, site.yaw, 0);
    dummy.updateMatrix();
    padInst.setMatrixAt(idx, dummy.matrix);

    createSarcophagus(site.x, terraceTopY, site.z, site.yaw, mats, group, registry);
  });

  padInst.castShadow = true;
  padInst.receiveShadow = true;
  padInst.instanceMatrix.needsUpdate = true;
  padInst.computeBoundingSphere();
  group.add(padInst);

  // Two Vaulted Stone Tomb Chambers with arched portals facing the Sacred Road
  buildVaultedChamberTomb(150.5, -14.2, 0, mats, registry, group);
  buildVaultedChamberTomb(151.5, 32.8, Math.PI, mats, registry, group);
}

export function buildNecropolis(scene: THREE.Scene, registry: WorldRegistry): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KibyraNecropolis';
  const mats = getMaterialLibrary();

  buildSacredRoadPaving(group, mats, registry);
  buildTriumphalArch(group, mats, registry);
  buildHeroon(group, mats, registry);
  buildGladiatorMemorialWall(group, mats, registry);
  buildSarcophagiAndChamberTombs(group, mats, registry);

  registry.landmarkPins.necropolis = new THREE.Vector3(122, 12, 10);
  scene.add(group);
  return group;
}
