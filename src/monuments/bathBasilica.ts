import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WorldRegistry } from '../types';
import { getMaterialLibrary, createWaterMaterial, createFlameMaterial, type MaterialLibrary } from '../core/materials';
import {
  placeInstancedColonnade,
  createArchwayWall,
  createEntablature,
  createPediment,
  createTerracedStaircase,
  createBronzeBrazier,
  createAmphoraBatch,
  createStatuePlinth,
  type ColumnSpec,
} from '../core/architectureKit';

function addStaticBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  castShadow = true,
  receiveShadow = true
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  parent.add(mesh);
  return mesh;
}

function freezeMesh(mesh: THREE.Object3D, parent: THREE.Object3D): void {
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  parent.add(mesh);
}

/**
 * Adds alternating rusticated limestone corner quoins along vertical masonry corners.
 */
function buildCornerQuoins(
  parent: THREE.Object3D,
  corners: Array<{ x: number; z: number; sx: number; sz: number }>,
  yStart: number,
  yEnd: number,
  mat: THREE.Material
): void {
  const blockH = 0.44;
  const rows = Math.max(1, Math.floor((yEnd - yStart) / blockH));
  const geoA = new THREE.BoxGeometry(0.92, blockH * 0.92, 0.56);
  const geoB = new THREE.BoxGeometry(0.56, blockH * 0.92, 0.92);
  const total = corners.length * rows;

  const instA = new THREE.InstancedMesh(geoA, mat, Math.ceil(total / 2) + corners.length);
  const instB = new THREE.InstancedMesh(geoB, mat, Math.ceil(total / 2) + corners.length);
  const dummy = new THREE.Object3D();
  let idxA = 0;
  let idxB = 0;

  for (const c of corners) {
    for (let r = 0; r < rows; r++) {
      const cy = yStart + (r + 0.5) * blockH;
      if (r % 2 === 0) {
        dummy.position.set(c.x + c.sx * 0.14, cy, c.z);
        dummy.updateMatrix();
        instA.setMatrixAt(idxA++, dummy.matrix);
      } else {
        dummy.position.set(c.x, cy, c.z + c.sz * 0.14);
        dummy.updateMatrix();
        instB.setMatrixAt(idxB++, dummy.matrix);
      }
    }
  }

  instA.count = idxA;
  instB.count = idxB;
  [instA, instB].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    parent.add(m);
  });
}

/**
 * Creates a soft rising steam particle system using custom GLSL shader points.
 */
function createSteamPlumes(
  originX: number,
  originY: number,
  originZ: number,
  radius: number,
  riseHeight: number,
  count: number
): { points: THREE.Points; material: THREE.ShaderMaterial } {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 3); // [phase, radialSpeed, scale]

  for (let i = 0; i < count; i++) {
    const a = (i * 2.399963) % (Math.PI * 2);
    const r = Math.sqrt(((i * 0.6180339) % 1)) * radius;
    positions[i * 3] = originX + Math.cos(a) * r;
    positions[i * 3 + 1] = originY;
    positions[i * 3 + 2] = originZ + Math.sin(a) * r;

    seeds[i * 3] = (i * 0.37) % 1;
    seeds[i * 3 + 1] = 0.65 + ((i * 0.29) % 0.7);
    seeds[i * 3 + 2] = 0.7 + ((i * 0.43) % 0.9);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uRise: { value: riseHeight },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uRise;
      attribute vec3 aSeed;
      varying float vAlpha;
      varying float vWarmth;

      void main() {
        float life = fract(aSeed.x + uTime * 0.085 * aSeed.y);
        vec3 pos = position;
        pos.y += life * uRise;
        float swirlAngle = uTime * 0.6 + aSeed.x * 6.2831 + life * 2.4;
        float drift = (0.25 + life * 0.85) * 0.65;
        pos.x += cos(swirlAngle) * drift;
        pos.z += sin(swirlAngle) * drift;

        // Converge gently toward the oculus near top
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float sizeScale = mix(22.0, 62.0, life) * aSeed.z;
        gl_PointSize = clamp(sizeScale / max(1.0, -mvPosition.z) * 14.0, 4.0, 96.0);

        float fadeIn = smoothstep(0.0, 0.16, life);
        float fadeOut = 1.0 - smoothstep(0.55, 1.0, life);
        vAlpha = fadeIn * fadeOut * 0.28;
        vWarmth = 1.0 - life * 0.5;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      varying float vWarmth;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float dist = length(c) * 2.0;
        if (dist > 1.0) discard;
        float soft = pow(1.0 - dist, 2.2);
        vec3 col = mix(vec3(0.92, 0.94, 0.97), vec3(1.0, 0.95, 0.86), vWarmth);
        gl_FragColor = vec4(col, soft * vAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return { points, material: mat };
}

/**
 * Builds the Roman Bath & Gymnasium (Roma Hamamı) at x=+68, z=+78, base y=5.0.
 */
function buildRomanBath(
  root: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const bath = new THREE.Group();
  bath.name = 'RomanBathComplex';
  const y0 = 5.0;
  const floorY = 5.04;

  // Double-sided brick and terracotta variants for vaulted ceilings and dome soffits
  const brickDouble = mats.romanBrick.clone();
  brickDouble.side = THREE.DoubleSide;
  const limestoneDouble = mats.limestone.clone();
  limestoneDouble.side = THREE.DoubleSide;

  // ---------------------------------------------------------------------------
  // 1. FOUNDATION SLABS & PAVING (Palaestra + East Bath Halls)
  // ---------------------------------------------------------------------------
  // Palaestra ambulatory base slab (x: 38..62, z: 54..102)
  addStaticBox(bath, 24.4, 0.44, 48.4, 50.0, y0 - 0.18, 78.0, mats.romanPaving, false, true);
  // Central Palaestra exercise court sand pit (x: 43..57.8, z: 59..97)
  addStaticBox(bath, 14.8, 0.1, 38.0, 50.4, floorY - 0.045, 78.0, mats.arenaSand, false, true);
  // North approach threshold slab connecting seamlessly to bathSpur road (z: 52.8..54.4)
  addStaticBox(bath, 10.5, 0.16, 2.0, 50.0, y0 - 0.05, 53.5, mats.romanPaving, false, true);

  // East Vaulted Bath Halls marble floor slab (x: 62..97.5, z: 54.4..70.5) & (x: 62..84.5, z: 70.5..101.8)
  addStaticBox(bath, 35.8, 0.44, 16.4, 79.8, y0 - 0.18, 62.4, mats.marble, false, true);
  addStaticBox(bath, 22.8, 0.44, 31.6, 73.2, y0 - 0.18, 86.1, mats.marble, false, true);

  // Porphyry decorative floor inlay runners in Tepidarium & Caldarium
  addStaticBox(bath, 16.0, 0.02, 1.1, 73.0, floorY + 0.004, 72.2, mats.porphyryMarble, false, true);
  addStaticBox(bath, 16.0, 0.02, 1.1, 73.0, floorY + 0.004, 83.0, mats.porphyryMarble, false, true);

  // Hypocaust Gallery viewing deck slabs around cutaway pit (x: 84..99, z: 72..92)
  addStaticBox(bath, 15.2, 0.44, 20.4, 91.5, y0 - 0.18, 82.0, mats.romanPaving, false, true);

  // ---------------------------------------------------------------------------
  // 2. WEST PALAESTRA COURTYARD (x = 38..62, z = 54..102)
  // ---------------------------------------------------------------------------
  const wallH = 6.2;
  const wallCenterY = floorY + wallH * 0.5;
  const wallTopY = floorY + wallH;

  // North Perimeter Wall (z = 54.0) with monumental central arched entrance (x = 46.5..53.5)
  addStaticBox(bath, 8.6, wallH, 0.72, 42.3, wallCenterY, 54.0, mats.romanBrick);
  addStaticBox(bath, 8.6, wallH, 0.72, 57.7, wallCenterY, 54.0, mats.romanBrick);
  const northGate = createArchwayWall(6.8, wallH, 0.78, 4.4, 4.9, mats.limestone);
  northGate.position.set(50.0, floorY, 54.0);
  freezeMesh(northGate, bath);
  const northPed = createPediment(7.4, 0.95, 1.5, mats.limestone, mats.marble);
  northPed.position.set(50.0, wallTopY, 54.0);
  freezeMesh(northPed, bath);

  // North wall colliders (leaving x=47.8..52.2 open!)
  registry.addBoxCollider(37.6, 47.7, y0, wallTopY, 53.5, 54.5);
  registry.addBoxCollider(52.3, 62.2, y0, wallTopY, 53.5, 54.5);

  // West Perimeter Wall (x = 38.0) with central arched West portal (z = 75.5..80.5)
  addStaticBox(bath, 0.72, wallH, 21.6, 38.0, wallCenterY, 64.8, mats.romanBrick);
  addStaticBox(bath, 0.72, wallH, 21.6, 38.0, wallCenterY, 91.2, mats.romanBrick);
  const westGate = createArchwayWall(5.0, wallH, 0.78, 3.4, 4.4, mats.limestone);
  westGate.position.set(38.0, floorY, 78.0);
  westGate.rotation.y = Math.PI * 0.5;
  freezeMesh(westGate, bath);

  // West wall colliders (leaving z=76.3..79.7 open!)
  registry.addBoxCollider(37.5, 38.5, y0, wallTopY, 53.8, 76.2);
  registry.addBoxCollider(37.5, 38.5, y0, wallTopY, 79.8, 102.2);

  // South Perimeter Wall (z = 102.0, x = 38..62)
  addStaticBox(bath, 24.4, wallH, 0.74, 50.0, wallCenterY, 102.0, mats.romanBrick);
  registry.addBoxCollider(37.6, 62.2, y0, wallTopY, 101.5, 102.5);

  // Palaestra corner limestone quoins
  buildCornerQuoins(
    bath,
    [
      { x: 38.0, z: 54.0, sx: 1, sz: 1 },
      { x: 38.0, z: 102.0, sx: 1, sz: -1 },
    ],
    floorY,
    wallTopY,
    mats.limestone
  );

  // Ionic Peristyle Colonnade around Palaestra courtyard
  // Symmetrical spacing leaves central N-S (x=50) and E-W (z=78) axes wide open for unobstructed vistas & walking
  const ionicSpecs: ColumnSpec[] = [];
  const westEastZ = [58.6, 62.6, 66.6, 70.6, 74.8, 81.2, 85.4, 89.4, 93.4, 97.4];
  westEastZ.forEach((cz) => {
    ionicSpecs.push({ x: 42.6, y: floorY, z: cz });
    ionicSpecs.push({ x: 58.2, y: floorY, z: cz });
  });
  [46.5, 54.3].forEach((cx) => {
    ionicSpecs.push({ x: cx, y: floorY, z: 58.6 });
    ionicSpecs.push({ x: cx, y: floorY, z: 97.4 });
  });
  placeInstancedColonnade(bath, ionicSpecs, 'ionic', 4.9, 0.33, mats.marble, registry, true);

  // Entablatures and terracotta portico roofs over Palaestra ambulatory
  const entabY = floorY + 4.9;
  const wEntab = createEntablature(40.2, 0.85, 0.72, mats.limestone);
  wEntab.rotation.y = Math.PI * 0.5;
  wEntab.position.set(42.6, entabY, 78.1);
  freezeMesh(wEntab, bath);

  const eEntab = createEntablature(40.2, 0.85, 0.72, mats.limestone);
  eEntab.rotation.y = Math.PI * 0.5;
  eEntab.position.set(58.2, entabY, 78.1);
  freezeMesh(eEntab, bath);

  const nEntab = createEntablature(16.4, 0.85, 0.72, mats.limestone);
  nEntab.position.set(50.4, entabY, 58.6);
  freezeMesh(nEntab, bath);

  const sEntab = createEntablature(16.4, 0.85, 0.72, mats.limestone);
  sEntab.position.set(50.4, entabY, 97.4);
  freezeMesh(sEntab, bath);

  // Sloped portico terracotta roofs
  const westRoof = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.24, 48.6), mats.terracotta);
  westRoof.position.set(40.3, entabY + 0.95, 78.0);
  westRoof.rotation.z = -0.14;
  westRoof.castShadow = true;
  westRoof.receiveShadow = true;
  freezeMesh(westRoof, bath);

  const eastPorticoRoof = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 48.6), mats.terracotta);
  eastPorticoRoof.position.set(60.0, entabY + 0.95, 78.0);
  eastPorticoRoof.rotation.z = 0.14;
  eastPorticoRoof.castShadow = true;
  eastPorticoRoof.receiveShadow = true;
  freezeMesh(eastPorticoRoof, bath);

  const northPorticoRoof = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.24, 5.2), mats.terracotta);
  northPorticoRoof.position.set(50.4, entabY + 0.95, 56.3);
  northPorticoRoof.rotation.x = 0.14;
  northPorticoRoof.castShadow = true;
  northPorticoRoof.receiveShadow = true;
  freezeMesh(northPorticoRoof, bath);

  const southPorticoRoof = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.24, 5.2), mats.terracotta);
  southPorticoRoof.position.set(50.4, entabY + 0.95, 99.8);
  southPorticoRoof.rotation.x = -0.14;
  southPorticoRoof.castShadow = true;
  southPorticoRoof.receiveShadow = true;
  freezeMesh(southPorticoRoof, bath);

  // Central Palaestra water trough / stone labrum fountain (x=46.1, z=78.0; keeps x=50 walk spawn clear)
  const troughX = 46.1;
  addStaticBox(bath, 3.2, 0.22, 4.4, troughX, floorY + 0.11, 78.0, mats.limestone);
  addStaticBox(bath, 2.8, 0.56, 0.32, troughX, floorY + 0.5, 76.0, mats.marble);
  addStaticBox(bath, 2.8, 0.56, 0.32, troughX, floorY + 0.5, 80.0, mats.marble);
  addStaticBox(bath, 0.32, 0.56, 3.7, troughX - 1.24, floorY + 0.5, 78.0, mats.marble);
  addStaticBox(bath, 0.32, 0.56, 3.7, troughX + 1.24, floorY + 0.5, 78.0, mats.marble);
  addStaticBox(bath, 2.2, 0.12, 3.7, troughX, floorY + 0.25, 78.0, mats.serpentineMarble, false, true);

  const troughWaterMat = createWaterMaterial({
    shallowColor: 0x5ccfd3,
    deepColor: 0x1b6d78,
    opacity: 0.85,
    waveScale: 5.5,
    rippleSpeed: 1.8,
  });
  registry.waterMaterials.push(troughWaterMat);
  const troughWater = new THREE.Mesh(new THREE.PlaneGeometry(2.16, 3.66, 8, 8), troughWaterMat);
  troughWater.rotation.x = -Math.PI * 0.5;
  troughWater.position.set(troughX, floorY + 0.68, 78.0);
  freezeMesh(troughWater, bath);
  registry.addCenteredBoxCollider(troughX, floorY + 0.5, 78.0, 3.3, 1.2, 4.5);

  // Stone benches along shaded West & South porticoes
  const benchPositions: Array<[number, number, number]> = [
    [39.5, 64.5, 0],
    [39.5, 71.5, 0],
    [39.5, 84.5, 0],
    [39.5, 91.5, 0],
    [46.5, 100.3, Math.PI * 0.5],
    [54.3, 100.3, Math.PI * 0.5],
  ];
  benchPositions.forEach(([bx, bz, rot]) => {
    const bGroup = new THREE.Group();
    bGroup.position.set(bx, floorY, bz);
    bGroup.rotation.y = rot;
    addStaticBox(bGroup, 0.68, 0.14, 2.8, 0, 0.45, 0, mats.marble);
    addStaticBox(bGroup, 0.52, 0.38, 0.32, 0, 0.19, -1.0, mats.limestone);
    addStaticBox(bGroup, 0.52, 0.38, 0.32, 0, 0.19, 1.0, mats.limestone);
    freezeMesh(bGroup, bath);
    if (rot === 0) {
      registry.addCenteredBoxCollider(bx, floorY + 0.4, bz, 0.8, 0.8, 2.9);
    } else {
      registry.addCenteredBoxCollider(bx, floorY + 0.4, bz, 2.9, 0.8, 0.8);
    }
  });

  // Olive-oil amphora clusters in Palaestra corners
  createAmphoraBatch(
    bath,
    [
      { x: 39.2, y: floorY, z: 56.2, scale: 0.95 },
      { x: 39.8, y: floorY, z: 56.8, scale: 0.85 },
      { x: 39.1, y: floorY, z: 57.5, scale: 1.02 },
      { x: 39.2, y: floorY, z: 98.8, scale: 0.92 },
      { x: 39.9, y: floorY, z: 99.6, scale: 1.05 },
      { x: 60.5, y: floorY, z: 56.3, scale: 0.9 },
      { x: 60.7, y: floorY, z: 99.1, scale: 1.0 },
      { x: 59.8, y: floorY, z: 99.7, scale: 0.88 },
    ],
    mats.terracotta
  );

  // 4 Bronze Braziers at inner peristyle corners
  [
    [44.2, 60.4],
    [56.6, 60.4],
    [44.2, 95.8],
    [56.6, 95.8],
  ].forEach(([bx, bz]) => {
    createBronzeBrazier(new THREE.Vector3(bx, floorY, bz), 1.0, mats, registry, bath);
  });

  // ---------------------------------------------------------------------------
  // 3. EAST VAULTED BATH HALLS (x = 62..98, z = 54..102)
  // ---------------------------------------------------------------------------
  const hallH = 8.4;
  const hallCenterY = floorY + hallH * 0.5;
  const hallSpringY = floorY + hallH; // 13.44

  // Spine wall between Palaestra & Bath Halls (x = 62.0) with 3 grand arched portals
  // Portals at z = 62.5 (Frigidarium), z = 77.5 (Tepidarium), z = 92.5 (Caldarium)
  const spineWallSegments: Array<[number, number]> = [
    [54.2, 59.5],
    [65.5, 74.5],
    [80.5, 89.5],
    [95.5, 101.8],
  ];
  spineWallSegments.forEach(([zA, zB]) => {
    const len = zB - zA;
    const cz = (zA + zB) * 0.5;
    addStaticBox(bath, 0.85, hallH, len, 62.0, hallCenterY, cz, mats.romanBrick);
    registry.addBoxCollider(61.45, 62.55, y0, hallSpringY, zA, zB);
  });
  [62.5, 77.5, 92.5].forEach((pz) => {
    const arch = createArchwayWall(6.0, hallH, 0.88, 3.8, 5.4, mats.limestone);
    arch.position.set(62.0, floorY, pz);
    arch.rotation.y = Math.PI * 0.5;
    freezeMesh(arch, bath);
    // Piers on each side of arch opening (3.8m wide => 1.9m half-width; pier thickness 1.1m)
    registry.addBoxCollider(61.45, 62.55, y0, hallSpringY, pz - 3.0, pz - 1.95);
    registry.addBoxCollider(61.45, 62.55, y0, hallSpringY, pz + 1.95, pz + 3.0);
  });

  // ---- A) FRIGIDARIUM (Cold Hall: x = 62..97.5, z = 54.4..70.4) ----
  // North Outer Wall (z = 54.4) with 3 upper arched clerestory windows (x = 71, 80.5, 90)
  addStaticBox(bath, 6.4, hallH, 0.85, 65.2, hallCenterY, 54.4, mats.romanBrick);
  addStaticBox(bath, 5.2, hallH, 0.85, 94.9, hallCenterY, 54.4, mats.romanBrick);
  [71.6, 80.5, 89.4].forEach((wx) => {
    addStaticBox(bath, 6.2, 4.2, 0.85, wx, floorY + 2.1, 54.4, mats.romanBrick);
    const clerestory = createArchwayWall(6.2, hallH - 4.2, 0.82, 3.2, 3.2, mats.limestone);
    clerestory.position.set(wx, floorY + 4.2, 54.4);
    freezeMesh(clerestory, bath);
  });
  addStaticBox(bath, 2.8, hallH, 0.85, 76.05, hallCenterY, 54.4, mats.romanBrick);
  addStaticBox(bath, 2.8, hallH, 0.85, 84.95, hallCenterY, 54.4, mats.romanBrick);
  registry.addBoxCollider(61.8, 97.9, y0, hallSpringY, 53.85, 54.95);

  // East Outer Wall of Frigidarium (x = 97.5, z = 54.4..72.0)
  addStaticBox(bath, 0.85, hallH, 17.6, 97.5, hallCenterY, 63.2, mats.romanBrick);
  registry.addBoxCollider(96.95, 98.05, y0, hallSpringY, 54.2, 72.2);
  createStatuePlinth(95.2, floorY, 62.5, 0.92, mats, bath, true, registry);

  // Partition wall Frigidarium <-> Tepidarium (z = 70.4) with wide arch at x = 73.0
  addStaticBox(bath, 7.6, hallH, 0.78, 66.2, hallCenterY, 70.4, mats.romanBrick);
  addStaticBox(bath, 8.2, hallH, 0.78, 80.1, hallCenterY, 70.4, mats.romanBrick);
  // North closing wall above Hypocaust North edge (x = 84..97.5, z = 71.8) with open access doorway to Hypocaust
  addStaticBox(bath, 7.2, hallH, 0.75, 93.9, hallCenterY, 71.8, mats.romanBrick);
  const hypoNorthGate = createArchwayWall(6.4, hallH, 0.78, 3.6, 4.8, mats.limestone);
  hypoNorthGate.position.set(87.2, floorY, 71.8);
  freezeMesh(hypoNorthGate, bath);

  const frigTepArch = createArchwayWall(6.2, hallH, 0.8, 4.0, 5.4, mats.limestone);
  frigTepArch.position.set(73.0, floorY, 70.4);
  freezeMesh(frigTepArch, bath);
  registry.addBoxCollider(62.2, 70.9, y0, hallSpringY, 69.9, 70.9);
  registry.addBoxCollider(75.1, 84.3, y0, hallSpringY, 69.9, 70.9);
  registry.addBoxCollider(89.1, 97.9, y0, hallSpringY, 71.3, 72.3);
  registry.addBoxCollider(84.0, 85.3, y0, hallSpringY, 71.3, 72.3);

  // Frigidarium Barrel Vault Roof (spanning z = 54.4..70.4 along x = 62..97.5)
  const frigVaultR = 8.0;
  const frigVaultInner = new THREE.Mesh(
    new THREE.CylinderGeometry(frigVaultR - 0.18, frigVaultR - 0.18, 35.4, 24, 1, true, 0, Math.PI),
    brickDouble
  );
  frigVaultInner.rotation.z = Math.PI * 0.5;
  frigVaultInner.position.set(79.75, hallSpringY, 62.4);
  frigVaultInner.castShadow = true;
  frigVaultInner.receiveShadow = true;
  freezeMesh(frigVaultInner, bath);

  const frigVaultOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(frigVaultR + 0.22, frigVaultR + 0.22, 35.8, 24, 1, true, 0, Math.PI),
    mats.terracotta
  );
  frigVaultOuter.rotation.z = Math.PI * 0.5;
  frigVaultOuter.position.set(79.75, hallSpringY, 62.4);
  frigVaultOuter.castShadow = true;
  frigVaultOuter.receiveShadow = true;
  freezeMesh(frigVaultOuter, bath);

  // Transverse stone ribs under Frigidarium vault + East gable lunette
  const frigRibGeo = new THREE.TorusGeometry(frigVaultR - 0.38, 0.26, 8, 24, Math.PI);
  for (let rx = 65.5; rx <= 94.0; rx += 6.8) {
    const rib = new THREE.Mesh(frigRibGeo, mats.limestone);
    rib.rotation.y = Math.PI * 0.5;
    rib.position.set(rx, hallSpringY, 62.4);
    rib.castShadow = true;
    freezeMesh(rib, bath);
  }
  // West & East end lunette fills for Frigidarium vault
  const frigEastLunette = new THREE.Mesh(
    new THREE.CircleGeometry(frigVaultR, 24, 0, Math.PI),
    limestoneDouble
  );
  frigEastLunette.rotation.y = -Math.PI * 0.5;
  frigEastLunette.position.set(97.45, hallSpringY, 62.4);
  freezeMesh(frigEastLunette, bath);

  const frigWestLunette = new THREE.Mesh(
    new THREE.CircleGeometry(frigVaultR, 24, 0, Math.PI),
    brickDouble
  );
  frigWestLunette.rotation.y = Math.PI * 0.5;
  frigWestLunette.position.set(62.05, hallSpringY, 62.4);
  freezeMesh(frigWestLunette, bath);

  // Frigidarium Cold Plunge Pool (x = 75.5..88.5, z = 58.6..66.2) raised slightly above y=5.0 terrain
  const poolRimTop = floorY + 0.68;
  addStaticBox(bath, 13.4, 0.68, 0.65, 82.0, floorY + 0.34, 58.6, mats.marble);
  addStaticBox(bath, 13.4, 0.68, 0.65, 82.0, floorY + 0.34, 66.2, mats.marble);
  addStaticBox(bath, 0.65, 0.68, 7.2, 88.4, floorY + 0.34, 62.4, mats.marble);
  // West marble steps leading up to plunge pool rim & down inside
  addStaticBox(bath, 0.8, 0.34, 6.8, 74.6, floorY + 0.17, 62.4, mats.marble);
  addStaticBox(bath, 0.65, 0.68, 7.2, 75.3, floorY + 0.34, 62.4, mats.marble);
  addStaticBox(bath, 0.65, 0.4, 6.4, 76.1, floorY + 0.2, 62.4, mats.marble);
  // Pool floor above terrain (y=5.06)
  addStaticBox(bath, 12.6, 0.1, 7.0, 82.0, floorY + 0.04, 62.4, mats.serpentineMarble, false, true);

  const frigWaterMat = createWaterMaterial({
    shallowColor: 0x54d4dc,
    deepColor: 0x12667a,
    opacity: 0.82,
    waveScale: 4.4,
    rippleSpeed: 1.4,
  });
  registry.waterMaterials.push(frigWaterMat);
  const frigWater = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 6.95, 16, 10), frigWaterMat);
  frigWater.rotation.x = -Math.PI * 0.5;
  frigWater.position.set(82.0, floorY + 0.56, 62.4);
  freezeMesh(frigWater, bath);

  // Pool rim colliders on N/S/E edges (West steps remain walkable!)
  registry.addBoxCollider(75.2, 88.8, y0, poolRimTop + 0.3, 58.2, 59.0);
  registry.addBoxCollider(75.2, 88.8, y0, poolRimTop + 0.3, 65.8, 66.6);
  registry.addBoxCollider(88.0, 88.8, y0, poolRimTop + 0.3, 58.6, 66.2);
  registry.addFlatWalkable(74.2, 87.9, 59.0, 65.8, floorY + 0.18, 3);

  createBronzeBrazier(new THREE.Vector3(65.5, floorY, 59.0), 0.95, mats, registry, bath);
  createBronzeBrazier(new THREE.Vector3(65.5, floorY, 65.8), 0.95, mats, registry, bath);

  // ---- B) TEPIDARIUM (Warm Hall: x = 62..84, z = 70.4..84.8) ----
  // Partition wall Tepidarium <-> Caldarium (z = 84.8) with wide central arch at x = 73.0
  addStaticBox(bath, 7.6, hallH, 0.78, 66.2, hallCenterY, 84.8, mats.romanBrick);
  addStaticBox(bath, 7.6, hallH, 0.78, 80.2, hallCenterY, 84.8, mats.romanBrick);
  const tepCalArch = createArchwayWall(6.4, hallH, 0.8, 4.0, 5.4, mats.limestone);
  tepCalArch.position.set(73.0, floorY, 84.8);
  freezeMesh(tepCalArch, bath);
  registry.addBoxCollider(62.2, 70.9, y0, hallSpringY, 84.3, 85.3);
  registry.addBoxCollider(75.1, 84.3, y0, hallSpringY, 84.3, 85.3);

  // Arched masonry niches flanking the central doorways inside Tepidarium
  [67.2, 78.8].forEach((nx) => {
    const nNiche = createArchwayWall(3.8, 4.8, 0.55, 2.3, 3.6, mats.limestone);
    nNiche.position.set(nx, floorY, 71.0);
    freezeMesh(nNiche, bath);
    addStaticBox(bath, 2.1, 0.45, 0.65, nx, floorY + 0.225, 71.15, mats.marble);

    const sNiche = createArchwayWall(3.8, 4.8, 0.55, 2.3, 3.6, mats.limestone);
    sNiche.position.set(nx, floorY, 84.2);
    freezeMesh(sNiche, bath);
    addStaticBox(bath, 2.1, 0.45, 0.65, nx, floorY + 0.225, 84.05, mats.marble);
  });

  // East wall between Tepidarium (x=84) and Hypocaust Gallery: wide open 6m arched portal at z=77.6!
  addStaticBox(bath, 0.75, hallH, 4.2, 84.0, hallCenterY, 72.5, mats.romanBrick);
  addStaticBox(bath, 0.75, hallH, 4.2, 84.0, hallCenterY, 82.7, mats.romanBrick);
  const tepHypoArch = createArchwayWall(6.0, hallH, 0.78, 4.4, 5.4, mats.limestone);
  tepHypoArch.position.set(84.0, floorY, 77.6);
  tepHypoArch.rotation.y = Math.PI * 0.5;
  freezeMesh(tepHypoArch, bath);
  registry.addBoxCollider(83.5, 84.5, y0, hallSpringY, 70.4, 75.3);
  registry.addBoxCollider(83.5, 84.5, y0, hallSpringY, 79.9, 85.0);

  // Tepidarium Warm Basin (73.0, floorY, 77.6)
  addStaticBox(bath, 5.4, 0.58, 4.2, 73.0, floorY + 0.29, 77.6, mats.porphyryMarble);
  addStaticBox(bath, 5.6, 0.14, 4.4, 73.0, floorY + 0.62, 77.6, mats.marble);
  const tepWaterMat = createWaterMaterial({
    shallowColor: 0x5cc4b8,
    deepColor: 0x1a6362,
    opacity: 0.87,
    waveScale: 4.8,
    rippleSpeed: 1.7,
  });
  registry.waterMaterials.push(tepWaterMat);
  const tepWater = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 3.5, 10, 10), tepWaterMat);
  tepWater.rotation.x = -Math.PI * 0.5;
  tepWater.position.set(73.0, floorY + 0.7, 77.6);
  freezeMesh(tepWater, bath);
  registry.addCenteredBoxCollider(73.0, floorY + 0.5, 77.6, 5.7, 1.2, 4.5);

  // Tepidarium Barrel Vault Roof (x = 62..84, z = 70.4..84.8)
  const tepVaultR = 7.25;
  const tepVaultInner = new THREE.Mesh(
    new THREE.CylinderGeometry(tepVaultR - 0.16, tepVaultR - 0.16, 22.0, 22, 1, true, 0, Math.PI),
    brickDouble
  );
  tepVaultInner.rotation.z = Math.PI * 0.5;
  tepVaultInner.position.set(73.0, hallSpringY, 77.6);
  tepVaultInner.castShadow = true;
  tepVaultInner.receiveShadow = true;
  freezeMesh(tepVaultInner, bath);

  const tepVaultOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(tepVaultR + 0.2, tepVaultR + 0.2, 22.4, 22, 1, true, 0, Math.PI),
    mats.terracotta
  );
  tepVaultOuter.rotation.z = Math.PI * 0.5;
  tepVaultOuter.position.set(73.0, hallSpringY, 77.6);
  tepVaultOuter.castShadow = true;
  tepVaultOuter.receiveShadow = true;
  freezeMesh(tepVaultOuter, bath);

  const tepRibGeo = new THREE.TorusGeometry(tepVaultR - 0.34, 0.24, 8, 22, Math.PI);
  for (let rx = 65.5; rx <= 81.5; rx += 5.2) {
    const rib = new THREE.Mesh(tepRibGeo, mats.limestone);
    rib.rotation.y = Math.PI * 0.5;
    rib.position.set(rx, hallSpringY, 77.6);
    rib.castShadow = true;
    freezeMesh(rib, bath);
  }

  // West & East end lunette fills for Tepidarium vault
  const tepWestLunette = new THREE.Mesh(
    new THREE.CircleGeometry(tepVaultR, 22, 0, Math.PI),
    brickDouble
  );
  tepWestLunette.rotation.y = Math.PI * 0.5;
  tepWestLunette.position.set(62.05, hallSpringY, 77.6);
  freezeMesh(tepWestLunette, bath);

  const tepEastLunette = new THREE.Mesh(
    new THREE.CircleGeometry(tepVaultR, 22, 0, Math.PI),
    brickDouble
  );
  tepEastLunette.rotation.y = -Math.PI * 0.5;
  tepEastLunette.position.set(83.95, hallSpringY, 77.6);
  freezeMesh(tepEastLunette, bath);

  createBronzeBrazier(new THREE.Vector3(65.5, floorY, 74.2), 0.95, mats, registry, bath);
  createBronzeBrazier(new THREE.Vector3(65.5, floorY, 81.0), 0.95, mats, registry, bath);

  // ---- C) DOMED CALDARIUM (Hot Hall: x = 62..84, z = 84.8..101.8) ----
  const calCX = 73.0;
  const calCZ = 93.3;

  // South Outer Wall (z = 101.8) with 2 tall arched thermal windows
  addStaticBox(bath, 5.2, hallH, 0.85, 64.6, hallCenterY, 101.8, mats.romanBrick);
  addStaticBox(bath, 5.2, hallH, 0.85, 81.4, hallCenterY, 101.8, mats.romanBrick);
  addStaticBox(bath, 2.6, hallH, 0.85, 73.0, hallCenterY, 101.8, mats.romanBrick);
  [69.4, 76.6].forEach((wx) => {
    addStaticBox(bath, 4.6, 3.6, 0.85, wx, floorY + 1.8, 101.8, mats.romanBrick);
    const winArch = createArchwayWall(4.6, hallH - 3.6, 0.82, 2.5, 3.6, mats.limestone);
    winArch.position.set(wx, floorY + 3.6, 101.8);
    freezeMesh(winArch, bath);
  });
  registry.addBoxCollider(61.8, 84.5, y0, hallSpringY, 101.3, 102.3);

  // East Wall of Caldarium (x = 84.0, z = 84.8..101.8): viewing window balcony into Hypocaust (z = 85.8..91.2) + solid South pier
  addStaticBox(bath, 0.78, 1.25, 6.4, 84.0, floorY + 0.625, 88.3, mats.marble);
  const calViewArch = createArchwayWall(6.2, hallH - 1.25, 0.78, 4.0, 4.4, mats.limestone);
  calViewArch.position.set(84.0, floorY + 1.25, 88.3);
  calViewArch.rotation.y = Math.PI * 0.5;
  freezeMesh(calViewArch, bath);
  addStaticBox(bath, 0.82, hallH, 10.6, 84.0, hallCenterY, 96.5, mats.romanBrick);
  registry.addBoxCollider(83.5, 84.5, y0, hallSpringY, 84.8, 101.9);

  // Corner pendentive spandrel blocks bridging square hall to octagonal dome drum
  [
    [63.8, 86.4],
    [82.2, 86.4],
    [63.8, 100.2],
    [82.2, 100.2],
  ].forEach(([px, pz]) => {
    addStaticBox(bath, 3.6, 2.2, 3.6, px, hallSpringY - 0.8, pz, mats.romanBrick);
  });

  // Circular/Polygonal Drum & Massive Brick Dome with Open Central Oculus
  const domeR = 8.4;
  const domeBaseY = hallSpringY + 0.6; // 14.04
  const oculusTheta = 0.25; // ~14.3 deg => r ≈ 2.08m opening at apex

  const drumInner = new THREE.Mesh(
    new THREE.CylinderGeometry(domeR - 0.1, domeR + 0.2, 1.5, 24, 1, true),
    brickDouble
  );
  drumInner.position.set(calCX, domeBaseY - 0.5, calCZ);
  freezeMesh(drumInner, bath);

  const drumOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(domeR + 0.35, domeR + 0.55, 1.6, 24, 1, true),
    mats.romanBrick
  );
  drumOuter.position.set(calCX, domeBaseY - 0.5, calCZ);
  drumOuter.castShadow = true;
  drumOuter.receiveShadow = true;
  freezeMesh(drumOuter, bath);

  // Inner brick soffit dome (BackSide visible from inside, DoubleSide so cast shadows work too)
  const innerDome = new THREE.Mesh(
    new THREE.SphereGeometry(domeR - 0.12, 32, 16, 0, Math.PI * 2, oculusTheta, Math.PI * 0.5 - oculusTheta),
    brickDouble
  );
  innerDome.position.set(calCX, domeBaseY, calCZ);
  innerDome.castShadow = true;
  innerDome.receiveShadow = true;
  freezeMesh(innerDome, bath);

  // Outer terracotta tiled dome cladding
  const outerDome = new THREE.Mesh(
    new THREE.SphereGeometry(domeR + 0.32, 32, 16, 0, Math.PI * 2, oculusTheta, Math.PI * 0.5 - oculusTheta),
    mats.terracotta
  );
  outerDome.position.set(calCX, domeBaseY, calCZ);
  outerDome.castShadow = true;
  outerDome.receiveShadow = true;
  freezeMesh(outerDome, bath);

  // Oculus Limestone Compression Ring at apex
  const oculusY = domeBaseY + domeR * Math.cos(oculusTheta);
  const oculusR = domeR * Math.sin(oculusTheta);
  const oculusRing = new THREE.Mesh(
    new THREE.TorusGeometry(oculusR + 0.12, 0.32, 12, 32),
    mats.limestone
  );
  oculusRing.rotation.x = Math.PI * 0.5;
  oculusRing.position.set(calCX, oculusY, calCZ);
  oculusRing.castShadow = true;
  freezeMesh(oculusRing, bath);

  // Volumetric Oculus Light Shaft Cone pouring down onto hot pool
  const beamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uSunStrength: { value: 0.35 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying float vDist;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uSunStrength;
      varying vec2 vUv;
      varying float vDist;
      void main() {
        float vertical = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
        float softEdge = sin(vUv.x * 3.14159265);
        float alpha = vertical * (0.56 + 0.44 * softEdge) * 0.14 * uSunStrength;
        gl_FragColor = vec4(1.0, 0.91, 0.72, alpha);
      }
    `,
  });
  const beamHeight = oculusY - (floorY + 0.7);
  const beamGeo = new THREE.CylinderGeometry(oculusR * 0.92, oculusR * 1.95, beamHeight, 24, 1, true);
  const sunShaft = new THREE.Mesh(beamGeo, beamMat);
  sunShaft.position.set(calCX, floorY + 0.7 + beamHeight * 0.5, calCZ);
  freezeMesh(sunShaft, bath);

  // Steaming Hot Marble Pool (Alveus) centered under Oculus
  const poolBaseRing = new THREE.Mesh(
    new THREE.CylinderGeometry(4.45, 4.65, 0.26, 28),
    mats.limestone
  );
  poolBaseRing.position.set(calCX, floorY + 0.13, calCZ);
  poolBaseRing.receiveShadow = true;
  freezeMesh(poolBaseRing, bath);

  const poolWalls = new THREE.Mesh(
    new THREE.CylinderGeometry(4.2, 4.3, 0.56, 28, 1, true),
    mats.marble
  );
  poolWalls.position.set(calCX, floorY + 0.44, calCZ);
  poolWalls.castShadow = true;
  poolWalls.receiveShadow = true;
  freezeMesh(poolWalls, bath);

  const poolCoping = new THREE.Mesh(
    new THREE.TorusGeometry(3.92, 0.32, 10, 28),
    mats.porphyryMarble
  );
  poolCoping.rotation.x = Math.PI * 0.5;
  poolCoping.position.set(calCX, floorY + 0.66, calCZ);
  poolCoping.castShadow = true;
  freezeMesh(poolCoping, bath);

  const hotWaterMat = createWaterMaterial({
    shallowColor: 0x6be0d3,
    deepColor: 0x1c7874,
    opacity: 0.88,
    waveScale: 5.8,
    rippleSpeed: 2.3,
  });
  registry.waterMaterials.push(hotWaterMat);
  const hotWater = new THREE.Mesh(new THREE.CircleGeometry(3.88, 28), hotWaterMat);
  hotWater.rotation.x = -Math.PI * 0.5;
  hotWater.position.set(calCX, floorY + 0.62, calCZ);
  freezeMesh(hotWater, bath);
  registry.addCylCollider(calCX, calCZ, 4.45, y0, floorY + 1.5);

  // Animated Rising Steam Particle Plumes from Caldarium Hot Pool
  const caldariumSteam = createSteamPlumes(calCX, floorY + 0.68, calCZ, 3.1, 13.5, 165);
  bath.add(caldariumSteam.points);

  createBronzeBrazier(new THREE.Vector3(65.5, floorY, 98.8), 1.0, mats, registry, bath);
  createBronzeBrazier(new THREE.Vector3(80.5, floorY, 98.8), 1.0, mats, registry, bath);

  // Corner quoins on Bath Hall exterior corners
  buildCornerQuoins(
    bath,
    [
      { x: 97.5, z: 54.4, sx: -1, sz: 1 },
      { x: 84.0, z: 101.8, sx: -1, sz: -1 },
    ],
    floorY,
    hallSpringY,
    mats.limestone
  );

  // ---------------------------------------------------------------------------
  // 4. ACCESSIBLE HYPOCAUST GALLERY (x = 84..99, z = 72..92)
  // ---------------------------------------------------------------------------
  // Walkable cutaway terrace along West (84..87.2), North (84..99, 72..74.8), South (84..99, 88.5..92)
  // Hypocaust recessed display bed (x = 87.6..97.4, z = 75.0..88.2) sits cleanly above terrain (y=5.06)
  const hypoFloorY = floorY + 0.04;
  addStaticBox(bath, 9.8, 0.08, 13.4, 92.5, hypoFloorY, 81.6, mats.romanBrick, false, true);

  // Low limestone viewing curb framing the cutaway display pit
  addStaticBox(bath, 0.38, 0.48, 13.6, 87.45, floorY + 0.24, 81.6, mats.limestone);
  addStaticBox(bath, 10.2, 0.48, 0.38, 92.5, floorY + 0.24, 74.9, mats.limestone);
  addStaticBox(bath, 10.2, 0.48, 0.38, 92.5, floorY + 0.24, 88.3, mats.limestone);
  registry.addBoxCollider(87.2, 97.9, y0, floorY + 1.2, 74.6, 88.6);

  // Bronze & dark timber low viewing handrail along West (x=87.45), North (z=74.9), and South (z=88.3) curb
  const curbTopY = floorY + 0.48;
  const postParts: THREE.BufferGeometry[] = [];
  const postFlange = new THREE.CylinderGeometry(0.065, 0.075, 0.04, 8);
  postFlange.translate(0, 0.02, 0);
  const postShaft = new THREE.CylinderGeometry(0.032, 0.036, 0.56, 8);
  postShaft.translate(0, 0.28, 0);
  const postFinial = new THREE.SphereGeometry(0.046, 8, 6);
  postFinial.translate(0, 0.57, 0);
  postParts.push(postFlange.toNonIndexed(), postShaft.toNonIndexed(), postFinial.toNonIndexed());
  const postGeo = BufferGeometryUtils.mergeGeometries(postParts) ?? postShaft;

  const railPosts: Array<[number, number]> = [];
  for (let i = 0; i <= 8; i++) {
    railPosts.push([87.45, 74.9 + i * (13.4 / 8)]);
  }
  for (let i = 1; i <= 6; i++) {
    const px = 87.45 + i * (9.75 / 6);
    railPosts.push([px, 74.9]);
    railPosts.push([px, 88.3]);
  }
  const railPostInst = new THREE.InstancedMesh(postGeo, mats.agedBronze, railPosts.length);
  const hDummy = new THREE.Object3D();
  railPosts.forEach(([px, pz], idx) => {
    hDummy.position.set(px, curbTopY, pz);
    hDummy.rotation.set(0, 0, 0);
    hDummy.updateMatrix();
    railPostInst.setMatrixAt(idx, hDummy.matrix);
  });
  railPostInst.instanceMatrix.needsUpdate = true;
  railPostInst.computeBoundingSphere();
  railPostInst.castShadow = true;
  railPostInst.receiveShadow = true;
  bath.add(railPostInst);

  // Timber top handrail & aged bronze mid cross-bar
  addStaticBox(bath, 0.08, 0.06, 13.48, 87.45, curbTopY + 0.52, 81.6, mats.darkWood);
  addStaticBox(bath, 9.8, 0.06, 0.08, 92.35, curbTopY + 0.52, 74.9, mats.darkWood);
  addStaticBox(bath, 9.8, 0.06, 0.08, 92.35, curbTopY + 0.52, 88.3, mats.darkWood);

  addStaticBox(bath, 0.035, 0.035, 13.4, 87.45, curbTopY + 0.27, 81.6, mats.agedBronze);
  addStaticBox(bath, 9.75, 0.035, 0.035, 92.325, curbTopY + 0.27, 74.9, mats.agedBronze);
  addStaticBox(bath, 9.75, 0.035, 0.035, 92.325, curbTopY + 0.27, 88.3, mats.agedBronze);

  // South-East open entry colonnade along z = 91.6 crowned by full classical entablature
  const hypoColH = 4.6;
  const hypoColTopY = floorY + hypoColH; // 9.64
  const hypoEntabH = 0.72;
  const hypoPavilionTopY = hypoColTopY + hypoEntabH; // 10.36
  const hypoSouthCols: ColumnSpec[] = [
    { x: 85.8, y: floorY, z: 91.6 },
    { x: 90.2, y: floorY, z: 91.6 },
    { x: 94.6, y: floorY, z: 91.6 },
    { x: 98.4, y: floorY, z: 91.6 },
  ];
  placeInstancedColonnade(bath, hypoSouthCols, 'doric', hypoColH, 0.26, mats.limestone, registry, true);

  const hypoSouthEntab = createEntablature(14.2, 0.74, hypoEntabH, mats.limestone);
  hypoSouthEntab.position.set(91.5, hypoColTopY, 91.6);
  freezeMesh(hypoSouthEntab, bath);

  // Full East outer wall (x = 97.6, z = 71.8..91.8): 3.2m lower masonry (leaving Praefurnium furnace arch open) + upper arched clerestory windows
  const hypoEastLowerH = 3.2;
  const hypoEastUpperH = hypoPavilionTopY - (floorY + hypoEastLowerH); // 2.12
  addStaticBox(bath, 0.72, hypoEastLowerH, 13.1, 97.6, floorY + hypoEastLowerH * 0.5, 78.35, mats.romanBrick);
  addStaticBox(bath, 0.72, 0.58, 1.8, 97.6, floorY + hypoEastLowerH - 0.29, 85.8, mats.romanBrick);
  addStaticBox(bath, 0.72, hypoEastLowerH, 5.1, 97.6, floorY + hypoEastLowerH * 0.5, 89.25, mats.romanBrick);

  [73.8, 77.8, 81.8, 85.8, 89.8].forEach((wz) => {
    const eastWin = createArchwayWall(4.0, hypoEastUpperH, 0.70, 2.4, 1.75, mats.limestone);
    eastWin.position.set(97.6, floorY + hypoEastLowerH, wz);
    eastWin.rotation.y = Math.PI * 0.5;
    freezeMesh(eastWin, bath);
  });
  registry.addBoxCollider(97.1, 98.2, y0, floorY + 5.6, 71.8, 91.8);

  // Complete pitched terracotta pavilion roof spanning full Hypocaust wing (x = 84..99.2, z = 71.8..92.2)
  const hypoRoofZMin = 71.8;
  const hypoRoofZMax = 92.2;
  const hypoRoofSpanZ = hypoRoofZMax - hypoRoofZMin; // 20.4
  const hypoRoofCenterZ = (hypoRoofZMin + hypoRoofZMax) * 0.5; // 82.0
  const hypoRafterBottomNorthY = 12.96; // Tucks cleanly into 13.44m North/West Bath walls
  const hypoRafterBottomSouthY = hypoPavilionTopY; // 10.36, rests flush atop South entablature & East wall
  const hypoSlope = (hypoRafterBottomNorthY - hypoRafterBottomSouthY) / (91.6 - hypoRoofZMin);
  const hypoPitch = Math.atan(hypoSlope);
  const hypoRoofSlopeLen = hypoRoofSpanZ / Math.cos(hypoPitch);
  const hypoRafterCenterAtMidZ =
    hypoRafterBottomSouthY + (91.6 - hypoRoofCenterZ) * hypoSlope + 0.12 / Math.cos(hypoPitch);

  // East wall sloped masonry rake gable closing the wedge from y=10.36 up to the sloped roof underside
  const eastRakeShape = new THREE.Shape();
  eastRakeShape.moveTo(hypoRoofZMin, hypoPavilionTopY);
  eastRakeShape.lineTo(91.6, hypoPavilionTopY);
  eastRakeShape.lineTo(91.6, hypoPavilionTopY + 0.22);
  eastRakeShape.lineTo(hypoRoofZMin, hypoRafterBottomNorthY + 0.22);
  eastRakeShape.closePath();
  const eastRakeGeo = new THREE.ExtrudeGeometry(eastRakeShape, { depth: 0.70, bevelEnabled: false });
  eastRakeGeo.translate(0, 0, -0.35);
  eastRakeGeo.rotateY(-Math.PI * 0.5);
  const eastRakeWall = new THREE.Mesh(eastRakeGeo, mats.romanBrick);
  eastRakeWall.position.set(97.6, 0, 0);
  eastRakeWall.castShadow = true;
  eastRakeWall.receiveShadow = true;
  freezeMesh(eastRakeWall, bath);

  // Exposed dark timber rafters (InstancedMesh) underneath Hypocaust pavilion roof
  const hypoRafterGeo = new THREE.BoxGeometry(0.18, 0.24, hypoRoofSlopeLen - 0.14);
  const hypoRafterCount = 10;
  const hypoRafterInst = new THREE.InstancedMesh(hypoRafterGeo, mats.darkWood, hypoRafterCount);
  for (let i = 0; i < hypoRafterCount; i++) {
    hDummy.position.set(85.0 + i * 1.5, hypoRafterCenterAtMidZ, hypoRoofCenterZ);
    hDummy.rotation.set(hypoPitch, 0, 0);
    hDummy.updateMatrix();
    hypoRafterInst.setMatrixAt(i, hDummy.matrix);
  }
  hypoRafterInst.instanceMatrix.needsUpdate = true;
  hypoRafterInst.computeBoundingSphere();
  hypoRafterInst.castShadow = true;
  hypoRafterInst.receiveShadow = true;
  bath.add(hypoRafterInst);

  // Terracotta pavilion roof resting atop rafters, North wall, West Bath wall, East wall, and South entablature
  const hypoRoof = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.24, hypoRoofSlopeLen), mats.terracotta);
  hypoRoof.position.set(91.6, hypoRafterCenterAtMidZ + 0.22 / Math.cos(hypoPitch), hypoRoofCenterZ);
  hypoRoof.rotation.x = hypoPitch;
  hypoRoof.castShadow = true;
  hypoRoof.receiveShadow = true;
  freezeMesh(hypoRoof, bath);

  // Dense grid of Fired Brick Pilae Pillars (InstancedMesh)
  const pilaParts: THREE.BufferGeometry[] = [];
  const baseTile = new THREE.BoxGeometry(0.38, 0.08, 0.38);
  baseTile.translate(0, 0.04, 0);
  pilaParts.push(baseTile.toNonIndexed());
  for (let b = 0; b < 7; b++) {
    const tile = new THREE.BoxGeometry(0.25, 0.085, 0.25);
    tile.translate(0, 0.125 + b * 0.105, 0);
    pilaParts.push(tile.toNonIndexed());
  }
  const capTile = new THREE.BoxGeometry(0.36, 0.08, 0.36);
  capTile.translate(0, 0.87, 0);
  pilaParts.push(capTile.toNonIndexed());

  const pilaGeo = BufferGeometryUtils.mergeGeometries(pilaParts) ?? new THREE.BoxGeometry(0.3, 0.9, 0.3);
  const pilaePositions: Array<[number, number]> = [];
  for (let px = 88.2; px <= 96.7; px += 0.94) {
    for (let pz = 75.6; pz <= 87.5; pz += 0.94) {
      pilaePositions.push([px, pz]);
    }
  }
  const pilaeInst = new THREE.InstancedMesh(pilaGeo, mats.romanBrick, pilaePositions.length);
  const pDummy = new THREE.Object3D();
  pilaePositions.forEach(([px, pz], idx) => {
    pDummy.position.set(px, hypoFloorY + 0.04, pz);
    pDummy.rotation.set(0, ((idx * 17) % 4) * 0.04, 0);
    pDummy.updateMatrix();
    pilaeInst.setMatrixAt(idx, pDummy.matrix);
  });
  pilaeInst.instanceMatrix.needsUpdate = true;
  pilaeInst.computeBoundingSphere();
  pilaeInst.castShadow = true;
  pilaeInst.receiveShadow = true;
  bath.add(pilaeInst);

  // Partially cutaway suspended marble suspensura floor slabs over North & West pilae
  // Stepped cutaway cross-section revealing terracotta bipedales -> opus signinum -> marble
  const suspY = hypoFloorY + 0.95;
  // Layer 1: Terracotta bridging tiles (extends farthest into cutaway)
  addStaticBox(bath, 9.2, 0.08, 6.2, 92.4, suspY + 0.04, 78.3, mats.terracotta);
  addStaticBox(bath, 4.4, 0.08, 2.6, 90.0, suspY + 0.04, 82.6, mats.terracotta);
  // Layer 2: Opus signinum brick mortar bedding (stepped back slightly)
  addStaticBox(bath, 8.8, 0.10, 5.4, 92.2, suspY + 0.13, 77.9, mats.romanBrick);
  addStaticBox(bath, 3.8, 0.10, 2.0, 89.7, suspY + 0.13, 81.6, mats.romanBrick);
  // Layer 3: Polished marble finished bath floor (stepped back cleanly)
  addStaticBox(bath, 8.4, 0.08, 4.6, 92.0, suspY + 0.22, 77.5, mats.polishedMarble);
  addStaticBox(bath, 3.2, 0.08, 1.5, 89.4, suspY + 0.22, 80.5, mats.polishedMarble);

  // Terracotta wall flues (tubuli) lining the East cutaway wall & North hypocaust wall
  const tubuliGeo = new THREE.BoxGeometry(0.18, 2.9, 0.28);
  const tubuliPositions: Array<[number, number, number]> = [];
  for (let tz = 75.6; tz <= 87.4; tz += 0.36) {
    tubuliPositions.push([97.12, tz, 0]);
  }
  for (let tx = 88.2; tx <= 96.8; tx += 0.36) {
    tubuliPositions.push([tx, 75.22, Math.PI * 0.5]);
  }
  const tubuliInst = new THREE.InstancedMesh(tubuliGeo, mats.terracotta, tubuliPositions.length);
  tubuliPositions.forEach(([tx, tz, rotY], idx) => {
    pDummy.position.set(tx, hypoFloorY + 1.48, tz);
    pDummy.rotation.set(0, rotY, 0);
    pDummy.updateMatrix();
    tubuliInst.setMatrixAt(idx, pDummy.matrix);
  });
  tubuliInst.instanceMatrix.needsUpdate = true;
  tubuliInst.computeBoundingSphere();
  tubuliInst.castShadow = true;
  tubuliInst.receiveShadow = true;
  bath.add(tubuliInst);

  // Praefurnium (Glowing Wood-Fired Furnace) at South-East bay (x = 96.2..98.6, z = 84.5..87.2)
  const furnX = 97.6;
  const furnZ = 85.8;
  const furnArch = createArchwayWall(3.2, 2.6, 1.6, 1.7, 1.85, mats.romanBrick);
  furnArch.position.set(furnX, hypoFloorY, furnZ);
  furnArch.rotation.y = Math.PI * 0.5;
  freezeMesh(furnArch, bath);
  addStaticBox(bath, 1.6, 0.22, 2.2, furnX - 0.1, hypoFloorY + 0.11, furnZ, mats.darkStone);

  // Glowing furnace embers & fuel logs
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff5a14 });
  const emberBed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 1.25), emberMat);
  emberBed.position.set(furnX - 0.35, hypoFloorY + 0.24, furnZ);
  freezeMesh(emberBed, bath);

  const logGeo = new THREE.CylinderGeometry(0.08, 0.09, 1.1, 8);
  [-0.25, 0.15].forEach((lz, li) => {
    const log = new THREE.Mesh(logGeo, mats.darkWood);
    log.rotation.z = Math.PI * 0.5;
    log.rotation.y = li * 0.35 - 0.15;
    log.position.set(furnX - 0.2, hypoFloorY + 0.34, furnZ + lz);
    freezeMesh(log, bath);
  });

  const furnFlameMat = createFlameMaterial();
  registry.flameMaterials.push(furnFlameMat);
  const fPlane = new THREE.PlaneGeometry(0.95, 1.1, 2, 5);
  fPlane.translate(0, 0.5, 0);
  const fA = new THREE.Mesh(fPlane, furnFlameMat);
  fA.position.set(furnX - 0.3, hypoFloorY + 0.26, furnZ);
  const fB = new THREE.Mesh(fPlane, furnFlameMat);
  fB.position.set(furnX - 0.3, hypoFloorY + 0.26, furnZ);
  fB.rotation.y = Math.PI * 0.5;
  bath.add(fA, fB);

  registry.addTorch({
    position: new THREE.Vector3(furnX - 0.8, hypoFloorY + 0.85, furnZ),
    intensity: 62,
    color: 0xff6b22,
    radius: 16,
  });

  // Gentle furnace heat shimmer / smoke wisps rising above Praefurnium
  const furnaceSmoke = createSteamPlumes(furnX - 0.4, hypoFloorY + 1.4, furnZ, 0.65, 5.2, 42);
  bath.add(furnaceSmoke.points);

  // ---------------------------------------------------------------------------
  // 5. BATH WALKABLE FLOORS, UPADATABLE & LANDMARK PIN
  // ---------------------------------------------------------------------------
  registry.addFlatWalkable(37.5, 62.5, 52.5, 102.2, floorY, 2); // Palaestra + North apron
  registry.addFlatWalkable(62.0, 97.6, 54.4, 71.8, floorY, 2); // Frigidarium
  registry.addFlatWalkable(62.0, 84.5, 70.4, 101.8, floorY, 2); // Tepidarium & Caldarium
  registry.addFlatWalkable(84.0, 99.0, 72.0, 92.5, floorY, 2); // Hypocaust viewing terrace

  registry.addUpdatable({
    update(elapsed, _delta, sunElevation) {
      caldariumSteam.material.uniforms.uTime.value = elapsed;
      furnaceSmoke.material.uniforms.uTime.value = elapsed * 1.15;
      beamMat.uniforms.uSunStrength.value = Math.max(0.05, Math.min(0.65, sunElevation * 0.9 + 0.12));
      const pulse = 0.88 + Math.sin(elapsed * 7.2) * 0.12;
      emberMat.color.setRGB(1.0 * pulse, 0.34 * pulse, 0.08);
    },
  });

  registry.landmarkPins.bath = new THREE.Vector3(68, 17, 78);
  root.add(bath);
}

/**
 * Builds the Civic Basilica (Bazilika) at x=+18, z=-22, base y=9.5.
 */
function buildCivicBasilica(
  root: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const basilica = new THREE.Group();
  basilica.name = 'CivicBasilica';

  const baseY = 9.5;
  const floorY = 9.55;
  const minX = 0.0;
  const maxX = 36.0;
  const minZ = -32.0;
  const maxZ = -12.0;
  const centerX = 18.0;
  const centerZ = -22.0;

  const brickDouble = mats.romanBrick.clone();
  brickDouble.side = THREE.DoubleSide;

  // ---------------------------------------------------------------------------
  // 1. STYLOBATE & MARBLE/LIMESTONE PAVING (36m x 20m)
  // ---------------------------------------------------------------------------
  addStaticBox(basilica, 36.4, 0.42, 20.4, centerX, floorY - 0.21, centerZ, mats.romanPaving, false, true);
  // Central Nave marble carpet inlay
  addStaticBox(basilica, 27.5, 0.03, 9.2, 20.2, floorY - 0.008, centerZ, mats.marble, false, true);
  addStaticBox(basilica, 28.4, 0.02, 0.65, 20.2, floorY - 0.004, -26.8, mats.porphyryMarble, false, true);
  addStaticBox(basilica, 28.4, 0.02, 0.65, 20.2, floorY - 0.004, -17.2, mats.porphyryMarble, false, true);

  // ---------------------------------------------------------------------------
  // 2. SOUTH ENTRANCE STEPS & TRIPLE ARCHED PORTALS (z = -10.5 to -12.5)
  // ---------------------------------------------------------------------------
  createTerracedStaircase(basilica, registry, {
    startX: centerX,
    startY: 9.40,
    startZ: -10.5,
    endX: centerX,
    endY: 9.47,
    endZ: -12.5,
    width: 14.0,
    stepCount: 3,
    material: mats.marble,
    cheeksMaterial: mats.limestone,
    priority: 2,
  });
  // Priority-4 smooth step ramp so walking up from 9.5 -> 9.55 is completely smooth
  registry.addWalkable({
    minX: 11.0,
    maxX: 25.0,
    minZ: -12.5,
    maxZ: -10.5,
    priority: 4,
    getHeight: (_px, pz) => {
      const t = Math.max(0, Math.min(1, (-10.5 - pz) / 2.0));
      return baseY + (floorY - baseY) * t;
    },
  });

  // Triple Arched Entrance Portals centered across x = 11..25 at z = -12.0
  const southWallH = 7.6;
  const portalW = 14.0 / 3;
  [0, 1, 2].forEach((idx) => {
    const px = 11.0 + (idx + 0.5) * portalW;
    const portal = createArchwayWall(portalW, southWallH, 0.85, 3.25, 5.5, mats.limestone);
    portal.position.set(px, floorY, maxZ);
    freezeMesh(portal, basilica);
  });
  // Narrow colliders on the two piers between the 3 portals, keeping the 3 arches wide open!
  registry.addBoxCollider(15.25, 16.05, baseY, floorY + southWallH, maxZ - 0.5, maxZ + 0.5);
  registry.addBoxCollider(19.95, 20.75, baseY, floorY + southWallH, maxZ - 0.5, maxZ + 0.5);

  // Portico Entablature & Classical Pediment crowning the South Triple Portals
  const southEntab = createEntablature(15.2, 1.15, 0.92, mats.limestone);
  southEntab.position.set(centerX, floorY + southWallH, maxZ);
  freezeMesh(southEntab, basilica);
  const southPed = createPediment(15.6, 1.05, 2.4, mats.limestone, mats.marble);
  southPed.position.set(centerX, floorY + southWallH + 0.92, maxZ);
  freezeMesh(southPed, basilica);

  // Flanking South Facade Walls (x = 0..11 and x = 25..36) with arched upper windows
  [
    [0, 11],
    [25, 36],
  ].forEach(([sxA, sxB]) => {
    const segW = sxB - sxA;
    const scx = (sxA + sxB) * 0.5;
    addStaticBox(basilica, segW, 2.8, 0.82, scx, floorY + 1.4, maxZ, mats.limestone);
    const winBay = createArchwayWall(segW * 0.5, southWallH - 2.8, 0.8, 2.2, 3.4, mats.limestone);
    winBay.position.set(sxA + segW * 0.25, floorY + 2.8, maxZ);
    freezeMesh(winBay, basilica);
    const winBay2 = createArchwayWall(segW * 0.5, southWallH - 2.8, 0.8, 2.2, 3.4, mats.limestone);
    winBay2.position.set(sxA + segW * 0.75, floorY + 2.8, maxZ);
    freezeMesh(winBay2, basilica);
    registry.addBoxCollider(sxA - 0.2, sxB + 0.2, baseY, floorY + southWallH, maxZ - 0.5, maxZ + 0.5);
  });

  // Flanking South Entrance Statues & Braziers facing Middle Agora
  createBronzeBrazier(new THREE.Vector3(9.8, baseY, -10.5), 1.0, mats, registry, basilica);
  createBronzeBrazier(new THREE.Vector3(26.2, baseY, -10.5), 1.0, mats, registry, basilica);
  createStatuePlinth(7.5, baseY, -10.4, 0.88, mats, basilica, true, registry);
  createStatuePlinth(28.5, baseY, -10.4, 0.88, mats, basilica, true, registry);

  // ---------------------------------------------------------------------------
  // 3. NORTH & EAST PERIMETER WALLS + CORNER QUOINS
  // ---------------------------------------------------------------------------
  // North Wall (z = -32.0, x = 0..36) with upper window arcade
  addStaticBox(basilica, 36.4, 3.2, 0.84, centerX, floorY + 1.6, minZ, mats.romanBrick);
  for (let wx = 3.0; wx <= 33.0; wx += 6.0) {
    const nWin = createArchwayWall(6.0, southWallH - 3.2, 0.82, 2.4, 3.4, mats.limestone);
    nWin.position.set(wx, floorY + 3.2, minZ);
    freezeMesh(nWin, basilica);
  }
  registry.addBoxCollider(minX - 0.4, maxX + 0.4, baseY, floorY + southWallH, minZ - 0.55, minZ + 0.55);

  // East Wall (x = 36.0, z = -32..-12)
  addStaticBox(basilica, 0.84, 3.2, 20.4, maxX, floorY + 1.6, centerZ, mats.romanBrick);
  [-28.67, -22.0, -15.33].forEach((ez) => {
    const eWin = createArchwayWall(6.67, southWallH - 3.2, 0.82, 2.6, 3.5, mats.limestone);
    eWin.position.set(maxX, floorY + 3.2, ez);
    eWin.rotation.y = Math.PI * 0.5;
    freezeMesh(eWin, basilica);
  });
  registry.addBoxCollider(maxX - 0.55, maxX + 0.55, baseY, floorY + southWallH, minZ - 0.3, maxZ + 0.3);

  // West Flanking Walls (x = 0.0, extending cleanly to meet curved apse cylinder)
  addStaticBox(basilica, 0.84, southWallH, 6.8, minX, floorY + southWallH * 0.5, -28.8, mats.romanBrick);
  addStaticBox(basilica, 0.84, southWallH, 6.8, minX, floorY + southWallH * 0.5, -15.2, mats.romanBrick);
  registry.addBoxCollider(minX - 0.55, minX + 0.55, baseY, floorY + southWallH, minZ - 0.3, -25.3);
  registry.addBoxCollider(minX - 0.55, minX + 0.55, baseY, floorY + southWallH, -18.7, maxZ + 0.3);

  buildCornerQuoins(
    basilica,
    [
      { x: minX, z: minZ, sx: 1, sz: 1 },
      { x: minX, z: maxZ, sx: 1, sz: -1 },
      { x: maxX, z: minZ, sx: -1, sz: 1 },
      { x: maxX, z: maxZ, sx: -1, sz: -1 },
    ],
    floorY,
    floorY + southWallH,
    mats.limestone
  );

  // ---------------------------------------------------------------------------
  // 4. THREE-AISLED INTERIOR: CORINTHIAN COLONNADES, CLERESTORY & TIMBER ROOF
  // ---------------------------------------------------------------------------
  const colH = 6.8;
  const colSpecs: ColumnSpec[] = [];
  for (let i = 0; i < 8; i++) {
    const cx = 7.6 + i * 3.7;
    colSpecs.push({ x: cx, y: floorY, z: -26.8 });
    colSpecs.push({ x: cx, y: floorY, z: -17.2 });
  }
  placeInstancedColonnade(basilica, colSpecs, 'corinthian', colH, 0.38, mats.marble, registry, true);

  // Longitudinal Nave Entablatures (extended to x = 5.8 to meet West nave clerestory & spandrel wall)
  const naveEntabY = floorY + colH; // 16.35
  const nNaveEntab = createEntablature(30.2, 0.92, 0.95, mats.limestone);
  nNaveEntab.position.set(20.9, naveEntabY, -26.8);
  freezeMesh(nNaveEntab, basilica);

  const sNaveEntab = createEntablature(30.2, 0.92, 0.95, mats.limestone);
  sNaveEntab.position.set(20.9, naveEntabY, -17.2);
  freezeMesh(sNaveEntab, basilica);

  // Tall Clerestory Arched Upper Walls along Nave (y = 17.3..21.2)
  const clereY = naveEntabY + 0.95; // 17.30
  const clereH = 3.9;
  for (let i = 0; i < 8; i++) {
    const cx = 7.6 + i * 3.7;
    const cN = createArchwayWall(3.7, clereH, 0.62, 2.2, 3.1, mats.limestone);
    cN.position.set(cx, clereY, -26.8);
    freezeMesh(cN, basilica);

    const cS = createArchwayWall(3.7, clereH, 0.62, 2.2, 3.1, mats.limestone);
    cS.position.set(cx, clereY, -17.2);
    freezeMesh(cS, basilica);
  }
  // West & East Nave Clerestory Gable End Walls (x = 6.0 and x = 35.8)
  const naveGableW = createPediment(10.4, 0.65, 3.1, mats.limestone, mats.romanBrick);
  naveGableW.rotation.y = Math.PI * 0.5;
  naveGableW.position.set(6.0, clereY + clereH, centerZ);
  freezeMesh(naveGableW, basilica);

  const naveGableE = createPediment(10.4, 0.65, 3.1, mats.limestone, mats.romanBrick);
  naveGableE.rotation.y = Math.PI * 0.5;
  naveGableE.position.set(35.8, clereY + clereH, centerZ);
  freezeMesh(naveGableE, basilica);

  // Exposed Roman King-Post Timber Roof Trusses over Central Nave
  const trussBaseY = clereY + clereH; // 21.20

  // West Nave Transition (x = 0..6): clean ashlar spandrel wall above apse opening at x = 6.0,
  // upper clerestory bridging walls (x = 3.55..6.0), and apse triumphal vault collar
  const spandrelBaseY = floorY + southWallH; // 17.15
  const spandrelH = trussBaseY - spandrelBaseY; // 4.05
  addStaticBox(basilica, 0.65, spandrelH, 10.4, 6.0, spandrelBaseY + spandrelH * 0.5, centerZ, mats.limestone);
  // Classical architrave lintel band along bottom of spandrel wall framing the apse opening
  addStaticBox(basilica, 0.80, 0.34, 10.6, 6.0, spandrelBaseY + 0.17, centerZ, mats.limestone);
  // Upper transition side walls linking apse drum (x=3.6) cleanly to nave clerestory (x=5.75..6.0)
  addStaticBox(basilica, 2.5, spandrelH, 0.62, 4.8, spandrelBaseY + spandrelH * 0.5, -26.8, mats.limestone);
  addStaticBox(basilica, 2.5, spandrelH, 0.62, 4.8, spandrelBaseY + spandrelH * 0.5, -17.2, mats.limestone);

  // Apse triumphal barrel vault collar bridging x = 3.55..5.95 seamlessly into naveGableW
  const apseSpringY = floorY + southWallH + 1.6;
  const apseVaultInner = new THREE.Mesh(
    new THREE.CylinderGeometry(5.15, 5.15, 2.35, 22, 1, true, 0, Math.PI),
    brickDouble
  );
  apseVaultInner.rotation.z = Math.PI * 0.5;
  apseVaultInner.position.set(4.72, apseSpringY, centerZ);
  apseVaultInner.castShadow = true;
  apseVaultInner.receiveShadow = true;
  freezeMesh(apseVaultInner, basilica);

  const apseVaultOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(5.52, 5.52, 2.40, 22, 1, true, 0, Math.PI),
    mats.terracotta
  );
  apseVaultOuter.rotation.z = Math.PI * 0.5;
  apseVaultOuter.position.set(4.72, apseSpringY, centerZ);
  apseVaultOuter.castShadow = true;
  apseVaultOuter.receiveShadow = true;
  freezeMesh(apseVaultOuter, basilica);

  const collarShape = new THREE.Shape();
  collarShape.absarc(0, 0, 5.48, 0, Math.PI, false);
  collarShape.closePath();
  const collarGeo = new THREE.ExtrudeGeometry(collarShape, { depth: 0.30, bevelEnabled: false, curveSegments: 22 });
  collarGeo.translate(0, 0, -0.15);
  collarGeo.rotateY(Math.PI * 0.5);
  const collarLunette = new THREE.Mesh(collarGeo, mats.limestone);
  collarLunette.position.set(5.76, apseSpringY, centerZ);
  collarLunette.castShadow = true;
  collarLunette.receiveShadow = true;
  freezeMesh(collarLunette, basilica);

  // Seal exterior corner pockets between West flanking walls (x=0..3.6), aisle roofs, and curved apse wall
  [-1, 1].forEach((side) => {
    const pocketShape = new THREE.Shape();
    pocketShape.moveTo(-0.2, -(centerZ + side * 5.0));
    pocketShape.lineTo(3.6, -(centerZ + side * 5.05));
    const endAng = side < 0 ? Math.PI + Math.acos(3.8 / 5.05) : Math.PI - Math.acos(3.8 / 5.05);
    const startAng = side < 0 ? Math.PI * 1.5 : Math.PI * 0.5;
    for (let s = 1; s <= 8; s++) {
      const a = startAng + (endAng - startAng) * (s / 8);
      const px = 3.6 + Math.cos(a) * 5.05;
      const pz = centerZ + Math.sin(a) * 5.05;
      pocketShape.lineTo(px, -pz);
    }
    pocketShape.closePath();

    const pocketWallGeo = new THREE.ExtrudeGeometry(pocketShape, { depth: 0.96, bevelEnabled: false });
    pocketWallGeo.rotateX(-Math.PI * 0.5);
    const pocketWall = new THREE.Mesh(pocketWallGeo, mats.romanBrick);
    pocketWall.position.set(0, spandrelBaseY, 0);
    pocketWall.castShadow = true;
    pocketWall.receiveShadow = true;
    freezeMesh(pocketWall, basilica);

    const pocketRoofGeo = new THREE.ExtrudeGeometry(pocketShape, { depth: 0.24, bevelEnabled: false });
    pocketRoofGeo.rotateX(-Math.PI * 0.5);
    const pocketRoof = new THREE.Mesh(pocketRoofGeo, mats.terracotta);
    pocketRoof.position.set(0, spandrelBaseY + 0.91, 0);
    pocketRoof.castShadow = true;
    pocketRoof.receiveShadow = true;
    freezeMesh(pocketRoof, basilica);
  });

  // Aisle end triangular gable wedges closing x=0 and x=36 under North & South aisle roofs
  const nWedgeShape = new THREE.Shape();
  nWedgeShape.moveTo(-31.8, spandrelBaseY);
  nWedgeShape.lineTo(-26.8, spandrelBaseY);
  nWedgeShape.lineTo(-26.8, spandrelBaseY + 0.89);
  nWedgeShape.closePath();
  const nWedgeGeo = new THREE.ExtrudeGeometry(nWedgeShape, { depth: 0.80, bevelEnabled: false });
  nWedgeGeo.translate(0, 0, -0.40);
  nWedgeGeo.rotateY(-Math.PI * 0.5);

  const sWedgeShape = new THREE.Shape();
  sWedgeShape.moveTo(-17.2, spandrelBaseY);
  sWedgeShape.lineTo(-12.2, spandrelBaseY);
  sWedgeShape.lineTo(-17.2, spandrelBaseY + 0.87);
  sWedgeShape.closePath();
  const sWedgeGeo = new THREE.ExtrudeGeometry(sWedgeShape, { depth: 0.80, bevelEnabled: false });
  sWedgeGeo.translate(0, 0, -0.40);
  sWedgeGeo.rotateY(-Math.PI * 0.5);

  [minX, maxX].forEach((wx) => {
    const nWedge = new THREE.Mesh(nWedgeGeo, mats.romanBrick);
    nWedge.position.set(wx, 0, 0);
    nWedge.castShadow = true;
    nWedge.receiveShadow = true;
    freezeMesh(nWedge, basilica);

    const sWedge = new THREE.Mesh(sWedgeGeo, mats.romanBrick);
    sWedge.position.set(wx, 0, 0);
    sWedge.castShadow = true;
    sWedge.receiveShadow = true;
    freezeMesh(sWedge, basilica);
  });
  const ridgeRise = 3.05;
  const naveSpan = 9.6;
  const rafterLen = Math.hypot(naveSpan * 0.5 + 0.4, ridgeRise);
  const rafterAngle = Math.atan2(ridgeRise, naveSpan * 0.5);

  const trussParts: THREE.BufferGeometry[] = [];
  const tie = new THREE.BoxGeometry(0.28, 0.34, naveSpan + 0.4);
  tie.translate(0, 0.17, 0);
  trussParts.push(tie.toNonIndexed());

  const king = new THREE.BoxGeometry(0.24, ridgeRise - 0.15, 0.24);
  king.translate(0, ridgeRise * 0.5, 0);
  trussParts.push(king.toNonIndexed());

  [-1, 1].forEach((side) => {
    const rafter = new THREE.BoxGeometry(0.24, 0.28, rafterLen);
    rafter.rotateX(-side * rafterAngle);
    rafter.translate(0, ridgeRise * 0.5 + 0.14, side * naveSpan * 0.25);
    trussParts.push(rafter.toNonIndexed());

    const strut = new THREE.BoxGeometry(0.18, 0.18, 2.7);
    strut.rotateX(side * 0.52);
    strut.translate(0, 1.05, side * 1.45);
    trussParts.push(strut.toNonIndexed());
  });
  const trussGeo = BufferGeometryUtils.mergeGeometries(trussParts) ?? new THREE.BoxGeometry(0.3, 0.4, naveSpan);
  const trussInst = new THREE.InstancedMesh(trussGeo, mats.darkWood, 9);
  const tDummy = new THREE.Object3D();
  for (let i = 0; i < 9; i++) {
    tDummy.position.set(6.4 + i * 3.65, trussBaseY - 0.1, centerZ);
    tDummy.updateMatrix();
    trussInst.setMatrixAt(i, tDummy.matrix);
  }
  trussInst.instanceMatrix.needsUpdate = true;
  trussInst.computeBoundingSphere();
  trussInst.castShadow = true;
  trussInst.receiveShadow = true;
  basilica.add(trussInst);

  // Pitched Terracotta Roof over Central Nave
  const roofSlopeW = Math.hypot(5.3, ridgeRise);
  const northNaveRoof = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.26, roofSlopeW), mats.terracotta);
  northNaveRoof.position.set(21.0, trussBaseY + ridgeRise * 0.5 + 0.22, centerZ - 2.55);
  northNaveRoof.rotation.x = -rafterAngle;
  northNaveRoof.castShadow = true;
  northNaveRoof.receiveShadow = true;
  freezeMesh(northNaveRoof, basilica);

  const southNaveRoof = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.26, roofSlopeW), mats.terracotta);
  southNaveRoof.position.set(21.0, trussBaseY + ridgeRise * 0.5 + 0.22, centerZ + 2.55);
  southNaveRoof.rotation.x = rafterAngle;
  southNaveRoof.castShadow = true;
  southNaveRoof.receiveShadow = true;
  freezeMesh(southNaveRoof, basilica);

  // Ridge cap beam
  addStaticBox(basilica, 30.8, 0.28, 0.48, 21.0, trussBaseY + ridgeRise + 0.24, centerZ, mats.limestone);

  // North Side Aisle Sloped Terracotta Roof (full 36.4m: x = -0.2..36.2, z = -32.2..-26.6)
  const northAisleRoof = new THREE.Mesh(new THREE.BoxGeometry(36.4, 0.24, 5.8), mats.terracotta);
  northAisleRoof.position.set(centerX, floorY + southWallH + 0.52, -29.4);
  northAisleRoof.rotation.x = -0.18;
  northAisleRoof.castShadow = true;
  northAisleRoof.receiveShadow = true;
  freezeMesh(northAisleRoof, basilica);

  // South Side Aisle: timber rafters + full continuous 36.4m terracotta roof matching northAisleRoof
  const sideRafterGeo = new THREE.BoxGeometry(0.22, 0.26, 5.6);
  const sideRafterInst = new THREE.InstancedMesh(sideRafterGeo, mats.darkWood, 10);
  for (let i = 0; i < 10; i++) {
    tDummy.position.set(1.5 + i * 3.7, floorY + southWallH + 0.42, -14.6);
    tDummy.rotation.set(0.16, 0, 0);
    tDummy.updateMatrix();
    sideRafterInst.setMatrixAt(i, tDummy.matrix);
  }
  sideRafterInst.instanceMatrix.needsUpdate = true;
  sideRafterInst.computeBoundingSphere();
  sideRafterInst.castShadow = true;
  basilica.add(sideRafterInst);

  const southAisleRoof = new THREE.Mesh(new THREE.BoxGeometry(36.4, 0.24, 5.8), mats.terracotta);
  southAisleRoof.position.set(centerX, floorY + southWallH + 0.55, -14.6);
  southAisleRoof.rotation.x = 0.16;
  southAisleRoof.castShadow = true;
  southAisleRoof.receiveShadow = true;
  freezeMesh(southAisleRoof, basilica);

  // Interior nave bronze braziers
  [
    [9.2, -25.0],
    [9.2, -19.0],
    [31.0, -25.0],
    [31.0, -19.0],
  ].forEach(([bx, bz]) => {
    createBronzeBrazier(new THREE.Vector3(bx, floorY, bz), 1.0, mats, registry, basilica);
  });

  // ---------------------------------------------------------------------------
  // 5. WEST TRIBUNAL APSE (Elevated Dais y=10.4, Steps, Magistrate Statue & Benches)
  // ---------------------------------------------------------------------------
  const daisY = 10.4;
  const apseCenterX = 3.6;
  const apseRadius = 4.6;
  const daisH = daisY - floorY; // 0.85

  // Curved Apse Backing Wall (radius ~ 5.1 centered at x=3.6, z=-22, curving West to x=-1.5)
  const apseSegs = 10;
  for (let i = 0; i < apseSegs; i++) {
    const a = Math.PI * 0.5 + ((i + 0.5) / apseSegs) * Math.PI;
    const wx = apseCenterX + Math.cos(a) * 5.05;
    const wz = centerZ + Math.sin(a) * 5.05;
    addStaticBox(basilica, 0.85, southWallH + 1.8, 1.85, wx, floorY + (southWallH + 1.8) * 0.5, wz, mats.romanBrick);
    const segMesh = basilica.children[basilica.children.length - 1] as THREE.Mesh;
    segMesh.rotation.y = -a;
    segMesh.updateMatrix();
    registry.addCylCollider(wx, wz, 0.72, baseY, floorY + southWallH + 1.8);
  }

  // Semicircular Half-Dome Conch over West Tribunal Apse (phi = -PI/2 .. +PI/2 covers -X West hemisphere)
  const apseDomeInner = new THREE.Mesh(
    new THREE.SphereGeometry(5.15, 22, 12, -Math.PI * 0.5, Math.PI, 0, Math.PI * 0.5),
    brickDouble
  );
  apseDomeInner.position.set(apseCenterX, floorY + southWallH + 1.6, centerZ);
  apseDomeInner.castShadow = true;
  apseDomeInner.receiveShadow = true;
  freezeMesh(apseDomeInner, basilica);

  const apseDomeOuter = new THREE.Mesh(
    new THREE.SphereGeometry(5.52, 22, 12, -Math.PI * 0.5, Math.PI, 0, Math.PI * 0.5),
    mats.terracotta
  );
  apseDomeOuter.position.set(apseCenterX, floorY + southWallH + 1.6, centerZ);
  apseDomeOuter.castShadow = true;
  freezeMesh(apseDomeOuter, basilica);

  // Elevated Semicircular Marble Dais (top at y = 10.4)
  const daisDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(apseRadius, apseRadius + 0.14, daisH, 24, 1, false, Math.PI, Math.PI),
    mats.marble
  );
  daisDrum.position.set(apseCenterX, floorY + daisH * 0.5, centerZ);
  daisDrum.castShadow = true;
  daisDrum.receiveShadow = true;
  freezeMesh(daisDrum, basilica);

  // Rectangular East apron of dais leading to steps (x: 3.6..4.4)
  addStaticBox(basilica, 0.9, daisH, 8.8, 4.0, floorY + daisH * 0.5, centerZ, mats.marble);

  // Wide marble steps ascending to Tribunal Dais (x: 5.9 -> 4.2, y: 9.55 -> 10.4)
  createTerracedStaircase(basilica, registry, {
    startX: 5.9,
    startY: floorY,
    startZ: centerZ,
    endX: 4.2,
    endY: daisY,
    endZ: centerZ,
    width: 6.4,
    stepCount: 5,
    material: mats.marble,
    cheeksMaterial: mats.limestone,
    priority: 3,
  });

  // Walkable surface on elevated semicircular marble dais (y = 10.4)
  registry.addWalkable({
    minX: apseCenterX - apseRadius,
    maxX: 4.45,
    minZ: centerZ - apseRadius,
    maxZ: centerZ + apseRadius,
    priority: 4,
    getHeight: (px, pz) => {
      if (px >= 3.6 && px <= 4.45 && Math.abs(pz - centerZ) <= 4.4) {
        return daisY;
      }
      if (px < 3.6 && Math.hypot(px - apseCenterX, pz - centerZ) <= apseRadius - 0.1) {
        return daisY;
      }
      return null;
    },
  });

  // Roman Magistrate Statue on Tribunal Dais
  createStatuePlinth(1.4, daisY, centerZ, 1.0, mats, basilica, true, registry);

  // Curved Carved Marble Bench Seating (subsellia) along inside of Apse
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * 0.64 + (i / 6) * (Math.PI * 0.72);
    const bx = apseCenterX + Math.cos(a) * 3.75;
    const bz = centerZ + Math.sin(a) * 3.75;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.5, 1.15), mats.marble);
    seat.position.set(bx, daisY + 0.25, bz);
    seat.rotation.y = -a;
    seat.castShadow = true;
    seat.receiveShadow = true;
    freezeMesh(seat, basilica);
    registry.addCylCollider(bx, bz, 0.55, daisY, daisY + 0.8);
  }

  // ---------------------------------------------------------------------------
  // 6. BASILICA WALKABLE FLOOR & LANDMARK PIN
  // ---------------------------------------------------------------------------
  registry.addFlatWalkable(minX, maxX, minZ, maxZ, floorY, 2);
  registry.landmarkPins.basilica = new THREE.Vector3(18, 21, -22);

  root.add(basilica);
}

/**
 * Builds both the Roman Bath & Gymnasium (Roma Hamamı) and the Civic Basilica (Bazilika).
 */
export function buildBathAndBasilica(
  scene: THREE.Scene,
  registry: WorldRegistry
): THREE.Group {
  const root = new THREE.Group();
  root.name = 'BathAndBasilicaGroup';

  const mats = getMaterialLibrary();
  buildRomanBath(root, mats, registry);
  buildCivicBasilica(root, mats, registry);

  scene.add(root);
  return root;
}
