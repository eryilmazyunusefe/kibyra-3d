import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import type { QualityLevel, WorldRegistry } from '../types';
import { getTerrainHeight, isInsideBuiltArea } from '../core/terrain';
import { getGroundTextures } from '../core/textures';

export interface AtmosphereController {
  setTimeOfDay: (hour: number) => void;
  getTimeOfDay: () => number;
  getSunElevation: () => number;
  getSunDirection: () => THREE.Vector3;
  update: (elapsed: number, delta: number) => void;
  setQuality: (quality: QualityLevel) => void;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function getTerrainSlope(x: number, z: number): number {
  const h = getTerrainHeight(x, z);
  const hx = getTerrainHeight(x + 1.5, z);
  const hz = getTerrainHeight(x, z + 1.5);
  return Math.hypot(hx - h, hz - h) / 1.5;
}

function applyWindSway(
  material: THREE.MeshStandardMaterial,
  windUniform: { value: number },
  swayScale = 0.038
): void {
  material.customProgramCacheKey = () => `kibyra-wind-${swayScale.toFixed(3)}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = windUniform;
    shader.vertexShader = 'uniform float uWindTime;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      #ifdef USE_INSTANCING
        float windPhase = instanceMatrix[3].x * 0.21 + instanceMatrix[3].z * 0.17;
      #else
        float windPhase = 0.0;
      #endif
      float windH = max(0.0, transformed.y - 1.1);
      float gust = sin(uWindTime * 1.45 + windPhase) * 0.65 + cos(uWindTime * 2.25 + windPhase * 1.6) * 0.35;
      transformed.x += gust * ${swayScale.toFixed(4)} * windH;
      transformed.z += cos(uWindTime * 1.12 + windPhase * 1.3) * ${(swayScale * 0.7).toFixed(4)} * windH;`
    );
  };
}

/**
 * Builds instanced Anatolian Mediterranean flora (Cypress, Umbrella Pine, Olive, Maquis)
 * and weathered limestone hillside boulders. Strictly excludes all built areas.
 */
function buildAnatolianFloraAndRocks(
  scene: THREE.Scene,
  registry: WorldRegistry,
  windUniform: { value: number }
): void {
  const floraGroup = new THREE.Group();
  floraGroup.name = 'AnatolianFloraAndRocks';
  const rand = createSeededRandom(202607);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  // Helper to sample valid terrain positions strictly outside all built areas
  const sampleValidPoint = (
    xMin: number,
    xMax: number,
    zMin: number,
    zMax: number,
    builtMargin: number,
    minSlope: number,
    maxSlope: number,
    existing: Array<{ x: number; z: number; r: number }>,
    minSpacing: number
  ): { x: number; y: number; z: number; slope: number } | null => {
    for (let attempt = 0; attempt < 48; attempt++) {
      const x = xMin + rand() * (xMax - xMin);
      const z = zMin + rand() * (zMax - zMin);
      // Mandatory strict built-area exclusion (>= 3.2m)
      if (isInsideBuiltArea(x, z, Math.max(3.2, builtMargin))) continue;

      const slope = getTerrainSlope(x, z);
      if (slope < minSlope || slope > maxSlope) continue;

      let tooClose = false;
      for (let i = 0; i < existing.length; i++) {
        const e = existing[i];
        const minDist = minSpacing + e.r;
        const dx = x - e.x;
        const dz = z - e.z;
        if (dx * dx + dz * dz < minDist * minDist) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      const y = getTerrainHeight(x, z);
      return { x, y, z, slope };
    }
    return null;
  };

  const occupiedTrees: Array<{ x: number; z: number; r: number }> = [];

  // ---------------------------------------------------------------------------
  // 1. MEDITERRANEAN CYPRESSES (~140 instances)
  // ---------------------------------------------------------------------------
  const cypCount = 140;
  const cypTrunkGeo = new THREE.CylinderGeometry(0.11, 0.25, 3.6, 7);
  cypTrunkGeo.translate(0, 1.6, 0);

  const cypCrownParts: THREE.BufferGeometry[] = [];
  const cypTiers: Array<[number, number, number]> = [
    [0.92, 3.8, 3.4],
    [0.82, 4.0, 5.5],
    [0.64, 3.6, 7.6],
    [0.38, 3.0, 9.6],
  ];
  cypTiers.forEach(([r, h, cy]) => {
    const cone = new THREE.ConeGeometry(r, h, 8, 1);
    cone.translate(0, cy, 0);
    cypCrownParts.push(cone.toNonIndexed());
  });
  const cypCrownGeo = BufferGeometryUtils.mergeGeometries(cypCrownParts) ?? new THREE.ConeGeometry(0.9, 9.0, 8);

  const barkMat = new THREE.MeshStandardMaterial({
    color: 0x523f2e,
    roughness: 0.94,
    metalness: 0.0,
  });
  const cypFoliageMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.88,
    metalness: 0.0,
  });
  applyWindSway(cypFoliageMat, windUniform, 0.032);

  const cypTrunkInst = new THREE.InstancedMesh(cypTrunkGeo, barkMat, cypCount);
  const cypCrownInst = new THREE.InstancedMesh(cypCrownGeo, cypFoliageMat, cypCount);

  let placedCyp = 0;
  for (let i = 0; i < cypCount; i++) {
    const pt = sampleValidPoint(-175, 170, -220, 195, 3.8, 0.0, 0.72, occupiedTrees, 3.6);
    if (!pt) continue;
    occupiedTrees.push({ x: pt.x, z: pt.z, r: 1.5 });

    const sc = 0.78 + rand() * 0.62;
    const xzScale = sc * (0.88 + rand() * 0.22);
    dummy.position.set(pt.x, pt.y - 0.2, pt.z);
    dummy.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 2, (rand() - 0.5) * 0.05);
    dummy.scale.set(xzScale, sc, xzScale);
    dummy.updateMatrix();

    cypTrunkInst.setMatrixAt(placedCyp, dummy.matrix);
    cypCrownInst.setMatrixAt(placedCyp, dummy.matrix);
    color.setHSL(0.32 + (rand() - 0.5) * 0.04, 0.34 + rand() * 0.1, 0.16 + rand() * 0.07);
    cypCrownInst.setColorAt(placedCyp, color);

    if (Math.abs(pt.x) < 140 && Math.abs(pt.z) < 195) {
      registry.addCylCollider(pt.x, pt.z, 0.36 * xzScale, pt.y, pt.y + 4.0 * sc);
    }
    placedCyp++;
  }
  cypTrunkInst.count = placedCyp;
  cypCrownInst.count = placedCyp;
  [cypTrunkInst, cypCrownInst].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
    floraGroup.add(m);
  });

  // ---------------------------------------------------------------------------
  // 2. ANATOLIAN UMBRELLA PINES (Pinus pinea, ~90 instances)
  // ---------------------------------------------------------------------------
  const pineCount = 90;
  const pineTrunkParts: THREE.BufferGeometry[] = [];
  const mainBole = new THREE.CylinderGeometry(0.2, 0.34, 6.2, 7);
  mainBole.rotateZ(0.06);
  mainBole.translate(0.15, 3.0, 0);
  pineTrunkParts.push(mainBole.toNonIndexed());
  [
    [0.7, 0.45, 0.4, 0.45, 0],
    [-0.65, 0.38, -0.35, -0.35, 0.5],
    [0.1, 0.42, 0.75, 0.1, -0.55],
  ].forEach(([tx, tz, rz, rx, offY]) => {
    const fork = new THREE.CylinderGeometry(0.11, 0.18, 2.5, 6);
    fork.rotateZ(rz);
    fork.rotateX(rx);
    fork.translate(tx, 5.8 + offY * 0.2, tz);
    pineTrunkParts.push(fork.toNonIndexed());
  });
  const pineTrunkGeo = BufferGeometryUtils.mergeGeometries(pineTrunkParts) ?? new THREE.CylinderGeometry(0.2, 0.35, 6.5, 7);

  const pineCrownParts: THREE.BufferGeometry[] = [];
  const pineLobes: Array<[number, number, number, number, number]> = [
    [0.0, 7.6, 0.0, 2.8, 1.05],
    [1.4, 7.2, 0.7, 1.9, 0.85],
    [-1.35, 7.15, 0.65, 1.85, 0.85],
    [0.5, 7.25, -1.45, 1.95, 0.88],
    [-0.85, 7.35, -1.1, 1.75, 0.82],
    [0.0, 8.2, 0.0, 2.0, 0.75],
  ];
  pineLobes.forEach(([lx, ly, lz, rx, ry]) => {
    const lobe = new THREE.DodecahedronGeometry(1.0, 1);
    lobe.scale(rx, ry, rx * 0.92);
    lobe.translate(lx, ly, lz);
    pineCrownParts.push(lobe.toNonIndexed());
  });
  const pineCrownGeo = BufferGeometryUtils.mergeGeometries(pineCrownParts) ?? new THREE.SphereGeometry(2.8, 10, 6);

  const pineBarkMat = new THREE.MeshStandardMaterial({
    color: 0x67452e,
    roughness: 0.92,
    metalness: 0.0,
  });
  const pineFoliageMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.0,
  });
  applyWindSway(pineFoliageMat, windUniform, 0.024);

  const pineTrunkInst = new THREE.InstancedMesh(pineTrunkGeo, pineBarkMat, pineCount);
  const pineCrownInst = new THREE.InstancedMesh(pineCrownGeo, pineFoliageMat, pineCount);

  let placedPines = 0;
  for (let i = 0; i < pineCount; i++) {
    const pt = sampleValidPoint(-178, 168, -222, 196, 4.4, 0.0, 0.65, occupiedTrees, 5.2);
    if (!pt) continue;
    occupiedTrees.push({ x: pt.x, z: pt.z, r: 2.8 });

    const sc = 0.82 + rand() * 0.48;
    dummy.position.set(pt.x, pt.y - 0.25, pt.z);
    dummy.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 2, (rand() - 0.5) * 0.05);
    dummy.scale.set(sc, sc * (0.92 + rand() * 0.16), sc);
    dummy.updateMatrix();

    pineTrunkInst.setMatrixAt(placedPines, dummy.matrix);
    pineCrownInst.setMatrixAt(placedPines, dummy.matrix);
    color.setHSL(0.28 + (rand() - 0.5) * 0.04, 0.36 + rand() * 0.1, 0.22 + rand() * 0.08);
    pineCrownInst.setColorAt(placedPines, color);

    if (Math.abs(pt.x) < 140 && Math.abs(pt.z) < 195) {
      registry.addCylCollider(pt.x, pt.z, 0.45 * sc, pt.y, pt.y + 4.5 * sc);
    }
    placedPines++;
  }
  pineTrunkInst.count = placedPines;
  pineCrownInst.count = placedPines;
  [pineTrunkInst, pineCrownInst].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
    floraGroup.add(m);
  });

  // ---------------------------------------------------------------------------
  // 3. GNARLED OLIVE TREES & MAQUIS SHRUBS (~190 instances total)
  // ---------------------------------------------------------------------------
  const oliveCount = 72;
  const oliveTrunkParts: THREE.BufferGeometry[] = [];
  const oStem1 = new THREE.CylinderGeometry(0.14, 0.24, 2.2, 6);
  oStem1.rotateZ(0.24);
  oStem1.translate(-0.18, 1.05, 0);
  oliveTrunkParts.push(oStem1.toNonIndexed());
  const oStem2 = new THREE.CylinderGeometry(0.12, 0.2, 2.0, 6);
  oStem2.rotateZ(-0.28);
  oStem2.rotateX(0.18);
  oStem2.translate(0.22, 1.0, 0.1);
  oliveTrunkParts.push(oStem2.toNonIndexed());
  const oliveTrunkGeo = BufferGeometryUtils.mergeGeometries(oliveTrunkParts) ?? new THREE.CylinderGeometry(0.16, 0.25, 2.2, 6);

  const oliveCrownParts: THREE.BufferGeometry[] = [];
  [
    [0.0, 2.65, 0.0, 1.55, 0.95],
    [0.85, 2.45, 0.5, 1.15, 0.78],
    [-0.9, 2.5, -0.35, 1.2, 0.82],
    [0.15, 2.55, -0.85, 1.1, 0.75],
  ].forEach(([ox, oy, oz, rx, ry]) => {
    const puff = new THREE.IcosahedronGeometry(1.0, 1);
    puff.scale(rx, ry, rx * 0.95);
    puff.translate(ox, oy, oz);
    oliveCrownParts.push(puff.toNonIndexed());
  });
  const oliveCrownGeo = BufferGeometryUtils.mergeGeometries(oliveCrownParts) ?? new THREE.IcosahedronGeometry(1.6, 1);

  const oliveBarkMat = new THREE.MeshStandardMaterial({
    color: 0x5c5042,
    roughness: 0.95,
    metalness: 0.0,
  });
  const oliveFoliageMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.0,
  });
  applyWindSway(oliveFoliageMat, windUniform, 0.036);

  const oliveTrunkInst = new THREE.InstancedMesh(oliveTrunkGeo, oliveBarkMat, oliveCount);
  const oliveCrownInst = new THREE.InstancedMesh(oliveCrownGeo, oliveFoliageMat, oliveCount);

  let placedOlives = 0;
  for (let i = 0; i < oliveCount; i++) {
    const pt = sampleValidPoint(-172, 172, -218, 195, 3.8, 0.0, 0.68, occupiedTrees, 3.8);
    if (!pt) continue;
    occupiedTrees.push({ x: pt.x, z: pt.z, r: 1.9 });

    const sc = 0.8 + rand() * 0.55;
    dummy.position.set(pt.x, pt.y - 0.18, pt.z);
    dummy.rotation.set(0, rand() * Math.PI * 2, 0);
    dummy.scale.set(sc, sc * (0.9 + rand() * 0.2), sc);
    dummy.updateMatrix();

    oliveTrunkInst.setMatrixAt(placedOlives, dummy.matrix);
    oliveCrownInst.setMatrixAt(placedOlives, dummy.matrix);
    color.setHSL(0.24 + (rand() - 0.5) * 0.04, 0.2 + rand() * 0.09, 0.38 + rand() * 0.09);
    oliveCrownInst.setColorAt(placedOlives, color);

    if (Math.abs(pt.x) < 135 && Math.abs(pt.z) < 190) {
      registry.addCylCollider(pt.x, pt.z, 0.38 * sc, pt.y, pt.y + 3.0 * sc);
    }
    placedOlives++;
  }
  oliveTrunkInst.count = placedOlives;
  oliveCrownInst.count = placedOlives;
  [oliveTrunkInst, oliveCrownInst].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
    floraGroup.add(m);
  });

  // Maquis & Mediterranean Garrigue Shrubs (118 instances => 190 olive+shrubs total)
  const shrubCount = 118;
  const shrubParts: THREE.BufferGeometry[] = [];
  [
    [0.0, 0.42, 0.0, 0.78, 0.52],
    [0.45, 0.34, 0.28, 0.56, 0.42],
    [-0.42, 0.36, -0.25, 0.58, 0.44],
  ].forEach(([sx, sy, sz, rx, ry]) => {
    const s = new THREE.DodecahedronGeometry(1.0, 1);
    s.scale(rx, ry, rx * 0.92);
    s.translate(sx, sy, sz);
    shrubParts.push(s.toNonIndexed());
  });
  const shrubGeo = BufferGeometryUtils.mergeGeometries(shrubParts) ?? new THREE.DodecahedronGeometry(0.8, 1);
  const shrubMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0.0,
  });
  applyWindSway(shrubMat, windUniform, 0.045);

  const shrubInst = new THREE.InstancedMesh(shrubGeo, shrubMat, shrubCount);
  let placedShrubs = 0;
  for (let i = 0; i < shrubCount; i++) {
    const pt = sampleValidPoint(-178, 174, -222, 198, 3.3, 0.0, 0.85, occupiedTrees, 0.9);
    if (!pt) continue;

    const sc = 0.68 + rand() * 0.82;
    dummy.position.set(pt.x, pt.y - 0.14, pt.z);
    dummy.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    dummy.scale.set(sc * (0.9 + rand() * 0.3), sc * (0.8 + rand() * 0.3), sc * (0.9 + rand() * 0.3));
    dummy.updateMatrix();
    shrubInst.setMatrixAt(placedShrubs, dummy.matrix);
    color.setHSL(0.22 + (rand() - 0.5) * 0.06, 0.25 + rand() * 0.14, 0.27 + rand() * 0.11);
    shrubInst.setColorAt(placedShrubs, color);
    placedShrubs++;
  }
  shrubInst.count = placedShrubs;
  shrubInst.castShadow = true;
  shrubInst.receiveShadow = true;
  shrubInst.instanceMatrix.needsUpdate = true;
  if (shrubInst.instanceColor) shrubInst.instanceColor.needsUpdate = true;
  shrubInst.computeBoundingSphere();
  floraGroup.add(shrubInst);

  // ---------------------------------------------------------------------------
  // 4. WEATHERED LIMESTONE BOULDERS (~160 instances along hillside slopes)
  // ---------------------------------------------------------------------------
  const rockCount = 160;
  const rockGeo = new THREE.DodecahedronGeometry(1.0, 1);
  const rPos = rockGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < rPos.count; i++) {
    let vx = rPos.getX(i);
    let vy = rPos.getY(i);
    let vz = rPos.getZ(i);
    // Stratified Anatolian karst limestone deformation
    const strata = 0.88 + 0.22 * Math.sin(vx * 3.1 + vz * 2.4 + vy * 4.5);
    vx *= strata;
    vz *= 0.9 + 0.18 * Math.cos(vx * 2.7 - vy * 3.2);
    vy = vy < 0 ? vy * 0.62 : vy * (0.78 + 0.16 * Math.sin(vx * 4.0 + vz * 3.5));
    rPos.setXYZ(i, vx, vy, vz);
  }
  rockGeo.computeVertexNormals();

  const groundTex = getGroundTextures();
  const rockMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    bumpMap: groundTex.bump,
    bumpScale: 0.18,
    roughness: 0.93,
    metalness: 0.02,
  });

  const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  const occupiedRocks: Array<{ x: number; z: number; r: number }> = [];
  let placedRocks = 0;
  for (let i = 0; i < rockCount; i++) {
    // Prefer hillsides & limestone ridges (x in [-180, 175], z in [-225, 200])
    const minSlopePref = i < 110 ? 0.08 : 0.01;
    const pt = sampleValidPoint(-180, 175, -225, 200, 3.2, minSlopePref, 1.35, occupiedRocks, 1.6);
    if (!pt) continue;

    const sx = 0.75 + rand() * 1.85;
    const sy = 0.48 + rand() * 1.15;
    const sz = 0.75 + rand() * 1.75;
    occupiedRocks.push({ x: pt.x, z: pt.z, r: Math.max(sx, sz) * 0.8 });

    dummy.position.set(pt.x, pt.y - sy * 0.28, pt.z);
    dummy.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    rockInst.setMatrixAt(placedRocks, dummy.matrix);

    const shade = 0.62 + rand() * 0.22;
    color.setRGB(shade * 1.04, shade * 0.96, shade * 0.84);
    rockInst.setColorAt(placedRocks, color);

    const rad = Math.max(sx, sz) * 0.78;
    if (rad > 1.0 && Math.abs(pt.x) < 145 && Math.abs(pt.z) < 200) {
      registry.addCylCollider(pt.x, pt.z, rad, pt.y - 0.5, pt.y + sy * 1.1);
    }
    placedRocks++;
  }
  rockInst.count = placedRocks;
  rockInst.castShadow = true;
  rockInst.receiveShadow = true;
  rockInst.instanceMatrix.needsUpdate = true;
  if (rockInst.instanceColor) rockInst.instanceColor.needsUpdate = true;
  rockInst.computeBoundingSphere();
  floraGroup.add(rockInst);

  scene.add(floraGroup);
}

/**
 * Creates a starry night dome that fades smoothly into view after sunset.
 */
function createStarfieldDome(scene: THREE.Scene): {
  points: THREE.Points;
  material: THREE.ShaderMaterial;
} {
  const starCount = 1600;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const sizes = new Float32Array(starCount);
  const phases = new Float32Array(starCount);
  const rand = createSeededRandom(889911);
  const col = new THREE.Color();

  for (let i = 0; i < starCount; i++) {
    const u = rand();
    const v = rand();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(0.03 + 0.97 * v); // upper hemisphere above horizon
    const r = 3400;

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const temp = rand();
    if (temp < 0.25) col.setRGB(0.76, 0.85, 1.0);
    else if (temp < 0.82) col.setRGB(0.98, 0.97, 0.94);
    else col.setRGB(1.0, 0.87, 0.72);
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;

    sizes[i] = 1.6 + Math.pow(rand(), 3.0) * 4.4;
    phases[i] = rand() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute float aSize;
      attribute float aPhase;
      attribute vec3 color;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vColor = color;
        vTwinkle = 0.72 + 0.28 * sin(uTime * 1.9 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float glow = pow(1.0 - d, 1.8);
        gl_FragColor = vec4(vColor * glow * vTwinkle, glow * uOpacity);
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = -1;
  scene.add(points);
  return { points, material: mat };
}

/**
 * Creates gently drifting golden Anatolian dust motes across the ruins.
 */
function createDustMotes(scene: THREE.Scene): {
  points: THREE.Points;
  material: THREE.ShaderMaterial;
} {
  const count = 360;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3);
  const rand = createSeededRandom(445566);

  for (let i = 0; i < count; i++) {
    const x = -55 + rand() * 170;
    const z = -165 + rand() * 340;
    const baseY = getTerrainHeight(x, z);
    positions[i * 3] = x;
    positions[i * 3 + 1] = baseY + 0.8 + rand() * 11.5;
    positions[i * 3 + 2] = z;

    seeds[i * 3] = rand() * Math.PI * 2;
    seeds[i * 3 + 1] = 0.4 + rand() * 0.9;
    seeds[i * 3 + 2] = 0.6 + rand() * 0.9;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.45 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec3 aSeed;
      varying float vAlpha;

      void main() {
        vec3 pos = position;
        float t = uTime * 0.32 * aSeed.y + aSeed.x;
        pos.x += sin(t) * 2.2;
        pos.y += cos(t * 0.73 + aSeed.x) * 0.95;
        pos.z += cos(t * 0.88) * 2.2;

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((24.0 * aSeed.z) / max(2.0, -mv.z), 1.5, 8.5);
        float distFade = smoothstep(130.0, 20.0, -mv.z);
        vAlpha = distFade * (0.45 + 0.55 * sin(uTime * 1.4 + aSeed.x));
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vAlpha;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float soft = pow(1.0 - d, 2.0);
        gl_FragColor = vec4(1.0, 0.89, 0.64, soft * vAlpha * uOpacity);
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);
  return { points, material: mat };
}

interface SoaringBird {
  root: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  centerX: number;
  centerZ: number;
  baseY: number;
  radiusX: number;
  radiusZ: number;
  angularSpeed: number;
  phase: number;
  flapOffset: number;
  flapSpeed: number;
}

/**
 * Creates 14 animated Anatolian birds circling majestically above Theater, Agora, and Gölhisar valley.
 */
function createSoaringBirds(scene: THREE.Scene): {
  group: THREE.Group;
  updateBirds: (elapsed: number) => void;
} {
  const group = new THREE.Group();
  group.name = 'AnatolianBirds';

  // Sleek avian body + fan tail merged geometry
  const bodyGeoParts: THREE.BufferGeometry[] = [];
  const torso = new THREE.ConeGeometry(0.11, 0.85, 6);
  torso.rotateX(Math.PI * 0.5);
  bodyGeoParts.push(torso.toNonIndexed());
  const tail = new THREE.BoxGeometry(0.32, 0.03, 0.36);
  tail.translate(0, 0, -0.46);
  bodyGeoParts.push(tail.toNonIndexed());
  const bodyGeo = BufferGeometryUtils.mergeGeometries(bodyGeoParts) ?? new THREE.BoxGeometry(0.16, 0.1, 0.85);

  // Tapered swept wing geometry anchored at x = 0 (shoulder hinge) extending along +X
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.18);
  wingShape.lineTo(0.65, 0.24);
  wingShape.lineTo(1.18, 0.04);
  wingShape.lineTo(1.12, -0.14);
  wingShape.lineTo(0.45, -0.12);
  wingShape.lineTo(0, -0.16);
  wingShape.closePath();

  const leftWingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.03, bevelEnabled: false });
  leftWingGeo.rotateX(Math.PI * 0.5);

  const rightWingGeo = leftWingGeo.clone();
  rightWingGeo.scale(-1, 1, 1);

  const birdMat = new THREE.MeshStandardMaterial({
    color: 0x2a241f,
    roughness: 0.85,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  const thermals: Array<{ cx: number; cz: number; y: number; rx: number; rz: number }> = [
    { cx: -12, cz: 132, y: 42, rx: 32, rz: 26 }, // Above Theater
    { cx: 18, cz: 8, y: 38, rx: 38, rz: 30 }, // Above Agora & Basilica
    { cx: 88, cz: 48, y: 36, rx: 42, rz: 36 }, // Above Bath & Gölhisar valley
    { cx: -22, cz: -105, y: 46, rx: 36, rz: 44 }, // Above Stadium
  ];

  const birds: SoaringBird[] = [];
  const rand = createSeededRandom(918273);

  for (let i = 0; i < 14; i++) {
    const t = thermals[i % thermals.length];
    const root = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, birdMat);
    const leftWing = new THREE.Mesh(leftWingGeo, birdMat);
    const rightWing = new THREE.Mesh(rightWingGeo, birdMat);
    root.add(body, leftWing, rightWing);
    const sc = 0.85 + rand() * 0.45;
    root.scale.setScalar(sc);
    group.add(root);

    birds.push({
      root,
      leftWing,
      rightWing,
      centerX: t.cx + (rand() - 0.5) * 14,
      centerZ: t.cz + (rand() - 0.5) * 14,
      baseY: t.y + (rand() - 0.5) * 10,
      radiusX: t.rx * (0.75 + rand() * 0.5),
      radiusZ: t.rz * (0.75 + rand() * 0.5),
      angularSpeed: (0.14 + rand() * 0.09) * (i % 2 === 0 ? 1 : -1),
      phase: rand() * Math.PI * 2,
      flapOffset: rand() * Math.PI * 2,
      flapSpeed: 5.8 + rand() * 2.2,
    });
  }

  scene.add(group);

  const updateBirds = (elapsed: number): void => {
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i];
      const ang = elapsed * b.angularSpeed + b.phase;
      const x = b.centerX + Math.cos(ang) * b.radiusX;
      const z = b.centerZ + Math.sin(ang) * b.radiusZ;
      const y = b.baseY + Math.sin(ang * 2.0 + b.flapOffset) * 2.4;

      const vx = -Math.sin(ang) * b.radiusX * b.angularSpeed;
      const vz = Math.cos(ang) * b.radiusZ * b.angularSpeed;

      b.root.position.set(x, y, z);
      b.root.rotation.set(0, Math.atan2(vx, vz), Math.sign(b.angularSpeed) * 0.24);

      // Alternating soaring glide & periodic slow flapping bursts
      const burst = Math.max(0, Math.sin(elapsed * 0.55 + b.flapOffset));
      const flapAngle =
        0.08 + Math.sin(elapsed * b.flapSpeed + b.flapOffset) * 0.52 * burst;
      b.leftWing.rotation.z = flapAngle;
      b.rightWing.rotation.z = -flapAngle;
    }
  };

  return { group, updateBirds };
}

/**
 * Builds Anatolian flora, boulders, physical sky, dynamic sun/shadows,
 * starfield, dynamic torch PointLight pool, dust motes, and soaring birds.
 */
export function buildFloraAndAtmosphere(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  registry: WorldRegistry
): AtmosphereController {
  const windUniform = { value: 0 };

  // 1. Anatolian Flora & Limestone Outcrops
  buildAnatolianFloraAndRocks(scene, registry, windUniform);

  // 2. Physical Preetham Sky + FogExp2 + Starfield
  const sky = new Sky();
  sky.scale.setScalar(4500);
  scene.add(sky);

  const fog = new THREE.FogExp2(0xd9be98, 0.00138);
  scene.fog = fog;

  const starfield = createStarfieldDome(scene);
  const dustMotes = createDustMotes(scene);
  const birds = createSoaringBirds(scene);

  // Dedicated tiny offscreen sky scene for occasional PMREM reflection baking
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const pmremScene = new THREE.Scene();
  const pmremSky = new Sky();
  pmremSky.scale.setScalar(60);
  pmremScene.add(pmremSky);
  let currentEnvRT: THREE.WebGLRenderTarget | null = null;
  let lastBakedHour = -999;

  // 3. Lights: Hemisphere + Shadow-casting Sun DirectionalLight + Torch PointLight Pool
  const hemiLight = new THREE.HemisphereLight(0x9ac6ec, 0x7e6b4f, 0.72);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xffe7bd, 2.2);
  sunLight.castShadow = true;
  sunLight.target.position.set(15, 10, -10);
  scene.add(sunLight.target);
  scene.add(sunLight);

  const shadowCam = sunLight.shadow.camera;
  shadowCam.left = -190;
  shadowCam.right = 190;
  shadowCam.top = 190;
  shadowCam.bottom = -190;
  shadowCam.near = 20;
  shadowCam.far = 520;
  shadowCam.updateProjectionMatrix();
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.normalBias = 0.03;
  sunLight.shadow.bias = -0.0002;
  sunLight.shadow.intensity = 0.88;

  // Dynamic reusable Torch PointLight Pool (up to 8 high/medium, 4 low)
  const MAX_TORCH_LIGHTS = 8;
  const torchPool: THREE.PointLight[] = [];
  for (let i = 0; i < MAX_TORCH_LIGHTS; i++) {
    const ptLight = new THREE.PointLight(0xff943a, 0, 20, 2);
    ptLight.castShadow = false;
    scene.add(ptLight);
    torchPool.push(ptLight);
  }

  // Track active camera position via Sky mesh's onBeforeRender callback (zero scene traversal)
  const cameraPos = new THREE.Vector3(15, 16, 25);
  sky.onBeforeRender = (_r, _s, cam) => {
    cameraPos.copy(cam.position);
  };

  // Pre-allocated state vectors & working buffers (zero allocations per frame)
  let timeOfDay = 17.2; // Default: Mediterranean Golden Hour
  let sunElevation = 0.37;
  let currentQuality: QualityLevel = 'high';
  const sunDirection = new THREE.Vector3(0.5, 0.4, 0.3).normalize();
  const moonDirection = new THREE.Vector3(0.45, 0.72, 0.52).normalize();
  const sunTarget = new THREE.Vector3(15, 10, -10);
  const sunColor = new THREE.Color(0xffdfa8);

  const cDawn = new THREE.Color(0xffa463);
  const cGold = new THREE.Color(0xffcf88);
  const cNoon = new THREE.Color(0xfff5e4);
  const cDusk = new THREE.Color(0xff7742);
  const cMoon = new THREE.Color(0x7c98cf);

  const cSkyDay = new THREE.Color(0x95c5ee);
  const cSkyGold = new THREE.Color(0xdba77a);
  const cSkyNight = new THREE.Color(0x16223a);
  const cGndDay = new THREE.Color(0x887458);
  const cGndGold = new THREE.Color(0x745c44);
  const cGndNight = new THREE.Color(0x131722);
  const cFogNoon = new THREE.Color(0xcbdcf0);
  const cFogGold = new THREE.Color(0xdcb98f);
  const cFogDusk = new THREE.Color(0x4b3f5e);
  const cFogNight = new THREE.Color(0x0c1324);

  const tmpSkyCol = new THREE.Color();
  const tmpGndCol = new THREE.Color();
  const tmpFogCol = new THREE.Color();

  // Fixed candidate buffers for torch selection without GC
  const bestIndices = new Int32Array(MAX_TORCH_LIGHTS);
  const bestDistSq = new Float32Array(MAX_TORCH_LIGHTS);

  const refreshPMREM = (force = false): void => {
    const hourDiff = Math.abs(timeOfDay - lastBakedHour);
    const wrapDiff = Math.min(hourDiff, 24 - hourDiff);
    if (!force && wrapDiff < 0.75) return;
    lastBakedHour = timeOfDay;

    const srcU = sky.material.uniforms;
    const dstU = pmremSky.material.uniforms;
    dstU.turbidity.value = srcU.turbidity.value;
    dstU.rayleigh.value = srcU.rayleigh.value;
    dstU.mieCoefficient.value = srcU.mieCoefficient.value;
    dstU.mieDirectionalG.value = srcU.mieDirectionalG.value;
    (dstU.sunPosition.value as THREE.Vector3).copy(srcU.sunPosition.value as THREE.Vector3);
    dstU.cloudCoverage.value = srcU.cloudCoverage.value;
    dstU.cloudDensity.value = srcU.cloudDensity.value;
    dstU.showSunDisc.value = 0;

    const nextRT = pmremGenerator.fromScene(pmremScene, 0.03, 0.1, 150);
    scene.environment = nextRT.texture;
    if (currentEnvRT) currentEnvRT.dispose();
    currentEnvRT = nextRT;
  };

  const applyTimeOfDay = (bakeEnv: boolean): void => {
    // 37 deg N Burdur summer solar cycle: sunrise ~5.9, noon ~12.35, golden hour ~17.2 (~21.4 deg), sunset ~18.8
    const phase = ((timeOfDay - 12.35) / 24.0) * Math.PI * 2.0;
    const sinElev = Math.max(-0.98, Math.min(0.98, 0.86 * Math.cos(phase) + 0.11));
    sunElevation = Math.asin(sinElev);

    const cosElev = Math.cos(sunElevation);
    const hx = -Math.sin(phase); // Morning (+X East), Evening (-X West)
    const hz = Math.cos(phase) * 0.55 + 0.22; // South bias (+Z)
    const hLen = Math.hypot(hx, hz) || 1;
    sunDirection.set((hx / hLen) * cosElev, sinElev, (hz / hLen) * cosElev).normalize();

    const dayFactor = smoothstep(-0.04, 0.25, sunElevation);
    const goldenFactor = Math.exp(-Math.pow((sunElevation - 0.24) / 0.22, 2));
    const twilightFactor = smoothstep(-0.14, 0.04, sunElevation) * (1 - smoothstep(0.04, 0.25, sunElevation));
    const nightFactor = 1 - smoothstep(-0.1, 0.06, sunElevation);

    // Physical Sky uniforms
    const skyU = sky.material.uniforms;
    (skyU.sunPosition.value as THREE.Vector3).copy(sunDirection);
    skyU.turbidity.value = 2.4 + goldenFactor * 3.1 + twilightFactor * 4.5;
    skyU.rayleigh.value = 1.15 + goldenFactor * 1.25 + twilightFactor * 1.6;
    skyU.mieCoefficient.value = 0.004 + goldenFactor * 0.0045 + twilightFactor * 0.005;
    skyU.mieDirectionalG.value = 0.8 + goldenFactor * 0.06;
    skyU.cloudCoverage.value = 0.28 - nightFactor * 0.14;
    skyU.cloudDensity.value = 0.34;
    skyU.cloudElevation.value = 0.55;
    skyU.showSunDisc.value = sunElevation > -0.04 ? 1 : 0;

    // Sun Color & DirectionalLight
    if (sunElevation > 0.02) {
      if (timeOfDay < 12.35) {
        sunColor.copy(cDawn).lerp(cNoon, smoothstep(0.02, 0.65, sunElevation));
      } else {
        sunColor.copy(cDusk).lerp(cGold, smoothstep(0.02, 0.22, sunElevation)).lerp(cNoon, smoothstep(0.32, 0.78, sunElevation));
      }
      sunLight.color.copy(sunColor);
      sunLight.intensity = 0.35 + smoothstep(0.0, 0.36, sunElevation) * 1.65 + smoothstep(0.36, 1.1, sunElevation) * 0.75;
      sunLight.position.copy(sunTarget).addScaledVector(sunDirection, 240);
      sunLight.shadow.intensity = 0.72 + dayFactor * 0.18;
    } else {
      // Smooth moonlight transition below horizon
      const duskBlend = smoothstep(-0.12, 0.02, sunElevation);
      sunColor.copy(cMoon).lerp(cDusk, duskBlend * 0.65);
      sunLight.color.copy(sunColor);
      sunLight.intensity = 0.38;
      sunLight.position.copy(sunTarget).addScaledVector(moonDirection, 240);
      sunLight.shadow.intensity = 0.45;
    }

    // Hemisphere Light
    tmpSkyCol.copy(cSkyNight).lerp(cSkyGold, twilightFactor * 0.65 + goldenFactor * 0.55).lerp(cSkyDay, dayFactor * (1 - goldenFactor * 0.45));
    tmpGndCol.copy(cGndNight).lerp(cGndGold, goldenFactor * 0.7 + twilightFactor * 0.4).lerp(cGndDay, dayFactor);
    hemiLight.color.copy(tmpSkyCol);
    hemiLight.groundColor.copy(tmpGndCol);
    hemiLight.intensity = 0.24 + dayFactor * 0.48;

    // Horizon Fog
    tmpFogCol
      .copy(cFogNight)
      .lerp(cFogDusk, twilightFactor)
      .lerp(cFogGold, goldenFactor * 0.9)
      .lerp(cFogNoon, smoothstep(0.38, 0.9, sunElevation));
    fog.color.copy(tmpFogCol);
    fog.density = 0.00108 + goldenFactor * 0.00032 + nightFactor * 0.00065;

    // Stars & Dust Motes
    starfield.material.uniforms.uOpacity.value = smoothstep(0.08, -0.1, sunElevation);
    dustMotes.material.uniforms.uOpacity.value = Math.max(0.06, 0.25 + goldenFactor * 0.38 - nightFactor * 0.22);

    // IBL Intensity
    scene.environmentIntensity = 0.12 + dayFactor * 0.32;
    if (bakeEnv) {
      refreshPMREM(true);
    }

    // Sync water shaders immediately
    const waterMats = registry.waterMaterials;
    for (let i = 0; i < waterMats.length; i++) {
      const u = waterMats[i].uniforms;
      if (u.uSunDir) (u.uSunDir.value as THREE.Vector3).copy(sunDirection);
      if (u.uSunColor) (u.uSunColor.value as THREE.Color).copy(sunColor);
    }
  };

  const updateTorchPool = (elapsed: number): void => {
    const activeLimit = currentQuality === 'low' ? 4 : MAX_TORCH_LIGHTS;
    const torches = registry.torches;
    const torchBlend = smoothstep(0.14, -0.04, sunElevation);

    // Update flame shader intensities
    const flameIntensity = 0.65 + torchBlend * 0.7;
    const flameMats = registry.flameMaterials;
    for (let i = 0; i < flameMats.length; i++) {
      const u = flameMats[i].uniforms;
      if (u.uTime) u.uTime.value = elapsed;
      if (u.uIntensity) u.uIntensity.value = flameIntensity;
    }

    if (sunElevation >= 0.14 || torches.length === 0) {
      for (let i = 0; i < MAX_TORCH_LIGHTS; i++) {
        torchPool[i].intensity = 0;
      }
      return;
    }

    const pickCount = Math.min(activeLimit, torches.length);
    for (let k = 0; k < MAX_TORCH_LIGHTS; k++) {
      bestIndices[k] = -1;
      bestDistSq[k] = Infinity;
    }

    // Insertion-select closest N torches to cameraPos without array allocation
    for (let i = 0; i < torches.length; i++) {
      const tp = torches[i].position;
      const dx = tp.x - cameraPos.x;
      const dy = tp.y - cameraPos.y;
      const dz = tp.z - cameraPos.z;
      const dSq = dx * dx + dy * dy + dz * dz;

      if (dSq >= bestDistSq[pickCount - 1]) continue;

      let insertAt = pickCount - 1;
      while (insertAt > 0 && dSq < bestDistSq[insertAt - 1]) {
        bestDistSq[insertAt] = bestDistSq[insertAt - 1];
        bestIndices[insertAt] = bestIndices[insertAt - 1];
        insertAt--;
      }
      bestDistSq[insertAt] = dSq;
      bestIndices[insertAt] = i;
    }

    for (let k = 0; k < MAX_TORCH_LIGHTS; k++) {
      const light = torchPool[k];
      const idx = k < pickCount ? bestIndices[k] : -1;
      if (idx < 0) {
        light.intensity = 0;
        continue;
      }
      const torch = torches[idx];
      light.position.copy(torch.position);
      light.color.setHex(torch.color ?? 0xff9238);
      light.distance = torch.radius ?? 20;

      const flicker =
        0.86 +
        0.10 * Math.sin(elapsed * 9.3 + idx * 2.17) +
        0.05 * Math.cos(elapsed * 15.7 + idx * 1.43);
      light.intensity = (torch.intensity ?? 45) * torchBlend * flicker;
    }
  };

  // Initialize Golden Hour lighting & PMREM environment
  applyTimeOfDay(true);

  const controller: AtmosphereController = {
    setTimeOfDay(hour: number) {
      timeOfDay = ((hour % 24) + 24) % 24;
      applyTimeOfDay(false);
      refreshPMREM(false);
    },
    getTimeOfDay() {
      return timeOfDay;
    },
    getSunElevation() {
      return sunElevation;
    },
    getSunDirection() {
      return sunDirection.clone();
    },
    update(elapsed: number, _delta: number) {
      windUniform.value = elapsed;
      sky.material.uniforms.time.value = elapsed;
      starfield.material.uniforms.uTime.value = elapsed;
      dustMotes.material.uniforms.uTime.value = elapsed;

      const waterMats = registry.waterMaterials;
      for (let i = 0; i < waterMats.length; i++) {
        const u = waterMats[i].uniforms;
        if (u.uTime) u.uTime.value = elapsed;
        if (u.uSunDir) (u.uSunDir.value as THREE.Vector3).copy(sunDirection);
        if (u.uSunColor) (u.uSunColor.value as THREE.Color).copy(sunColor);
      }

      updateTorchPool(elapsed);
      birds.updateBirds(elapsed);
    },
    setQuality(quality: QualityLevel) {
      currentQuality = quality;
      const targetSize = quality === 'high' ? 2048 : 1024;
      if (sunLight.shadow.mapSize.x !== targetSize) {
        sunLight.shadow.mapSize.set(targetSize, targetSize);
        if (sunLight.shadow.map) {
          sunLight.shadow.map.dispose();
          sunLight.shadow.map = null;
        }
      }
      dustMotes.points.visible = quality !== 'low';
    },
  };

  return controller;
}
