import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WorldRegistry } from '../types';
import {
  createArchwayWall,
  createBronzeBrazier,
  createEntablature,
  createPediment,
  createTerracedStaircase,
  placeInstancedColonnade,
  type ColumnSpec,
} from '../core/architectureKit';
import { getMaterialLibrary, type MaterialLibrary } from '../core/materials';
import { getTerrainHeight } from '../core/terrain';

const STADIUM_CX = -20;
const TRACK_Y = 10.0;
const TRACK_HALF_W = 12; // x = -32 .. -8
const Z_NORTH_GATE = -196;
const Z_SPHENDONE = -40;

const KLIMAKES_Z = [-182, -156, -130, -104, -78, -52];
const CARCERES_Z = [-185, -47];

// Left-lateral seismic fault line running NW-SE across the Kibyra Stadium
function faultSignedDist(x: number, z: number): number {
  return z + 108 - (x + 20) * 0.9;
}

/**
 * Creates a radial trapezoidal wedge geometry for curved Sphendone seating tiers.
 * Local space: +Z points radially outward, +Y is up, X is tangential width.
 */
function createWedgeBlockGeometry(
  innerWidth: number,
  outerWidth: number,
  height: number,
  depth: number
): THREE.BufferGeometry {
  const halfIn = innerWidth * 0.5;
  const halfOut = outerWidth * 0.5;
  const halfD = depth * 0.5;

  const shape = new THREE.Shape();
  shape.moveTo(-halfIn, -halfD);
  shape.lineTo(halfIn, -halfD);
  shape.lineTo(halfOut, halfD);
  shape.lineTo(-halfOut, halfD);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
  });
  // Extrude runs along +Z; rotate so extrusion is along +Y and shape plane lies on XZ
  geo.rotateX(Math.PI / 2);
  geo.translate(0, height * 0.5, 0);
  geo.computeVertexNormals();
  return geo;
}

function buildArenaFloor(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  // Straight sand floor: x = -32.2 .. -7.8, z = -198 .. -40
  const straightLen = 158;
  const sandGeo = new THREE.PlaneGeometry(24.4, straightLen, 28, 96);
  sandGeo.rotateX(-Math.PI / 2);
  const pos = sandGeo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i);
    const lz = pos.getZ(i);
    const wx = STADIUM_CX + lx;
    const wz = -119 + lz;
    const d = faultSignedDist(wx, wz);

    let y = 0;
    // Left-lateral fault scarp and subtle compression ridge across the arena sand
    if (Math.abs(d) < 1.5) {
      const t = 1 - Math.abs(d) / 1.5;
      const crack = -0.14 * t * t * Math.exp(-Math.abs(d) * 2.2);
      const ridge = d < 0 ? 0.06 * t : -0.04 * t;
      const jagged = Math.sin(wx * 2.7 + wz * 1.9) * 0.025 * t;
      y += crack + ridge + jagged;
    } else if (d < 0) {
      y += 0.03;
    }
    pos.setY(i, y);
  }
  sandGeo.computeVertexNormals();

  const straightSand = new THREE.Mesh(sandGeo, mats.arenaSand);
  straightSand.position.set(STADIUM_CX, TRACK_Y, -119);
  straightSand.receiveShadow = true;
  straightSand.matrixAutoUpdate = false;
  straightSand.updateMatrix();
  group.add(straightSand);

  // Semicircular Sphendone floor curving south from z = -40 to z = -27.8
  const sphendoneFloorGeo = new THREE.CircleGeometry(12.3, 32, Math.PI, Math.PI);
  sphendoneFloorGeo.rotateX(-Math.PI / 2);
  const sphendoneFloor = new THREE.Mesh(sphendoneFloorGeo, mats.arenaSand);
  sphendoneFloor.position.set(STADIUM_CX, TRACK_Y, Z_SPHENDONE);
  sphendoneFloor.receiveShadow = true;
  sphendoneFloor.matrixAutoUpdate = false;
  sphendoneFloor.updateMatrix();
  group.add(sphendoneFloor);

  // Exposed seismic fault fracture cobbles/ridge along the diagonal fault
  const rockCount = 24;
  const rockGeo = new THREE.DodecahedronGeometry(0.42, 0);
  const faultRocks = new THREE.InstancedMesh(rockGeo, mats.weatheredLimestone, rockCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < rockCount; i++) {
    const t = i / (rockCount - 1);
    const rx = -31.2 + t * 22.4;
    const rz = -108 + (rx + 20) * 0.9 + Math.sin(i * 3.1) * 0.25;
    dummy.position.set(rx, TRACK_Y - 0.14 + (i % 3) * 0.03, rz);
    dummy.rotation.set(i * 0.7, i * 1.3, i * 0.5);
    dummy.scale.set(1.25, 0.36, 0.8);
    dummy.updateMatrix();
    faultRocks.setMatrixAt(i, dummy.matrix);
  }
  faultRocks.instanceMatrix.needsUpdate = true;
  faultRocks.computeBoundingSphere();
  faultRocks.receiveShadow = true;
  group.add(faultRocks);

  // Track walkable surface as specified
  registry.addFlatWalkable(-31, -9, -195, -22, 10.02, 1);
}

function buildPodiumAndCarceres(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const podiumH = 1.8;
  const podiumWallMat = mats.limestone;
  const copingMat = mats.marble;

  // Build straight podium wall runs with clean gaps for the 4 gladiator carceres gates
  const runs: Array<[number, number]> = [
    [-195.0, -187.1],
    [-182.9, -49.1],
    [-44.9, -40.0],
  ];

  const segGeos: THREE.BufferGeometry[] = [];
  const copingGeos: THREE.BufferGeometry[] = [];

  for (const side of [-1, 1] as const) {
    const px = STADIUM_CX + side * (TRACK_HALF_W + 0.4);
    for (const [zStart, zEnd] of runs) {
      const len = zEnd - zStart;
      const cz = (zStart + zEnd) * 0.5;
      // Apply subtle sinistral seismic offset south of the fault on the West podium
      const faultCutZ = -108 + (px + 20) * 0.9;
      if (side === -1 && zStart < faultCutZ && zEnd > faultCutZ) {
        const lenN = faultCutZ - 0.4 - zStart;
        const lenS = zEnd - (faultCutZ + 0.4);
        if (lenN > 0.5) {
          const gN = new THREE.BoxGeometry(0.8, podiumH, lenN);
          gN.translate(px, TRACK_Y + podiumH * 0.5, zStart + lenN * 0.5);
          segGeos.push(gN);
          const cN = new THREE.BoxGeometry(1.02, 0.22, lenN + 0.1);
          cN.translate(px, TRACK_Y + podiumH + 0.11, zStart + lenN * 0.5);
          copingGeos.push(cN);
          registry.addBoxCollider(px - 0.5, px + 0.5, TRACK_Y, TRACK_Y + 2.5, zStart, faultCutZ - 0.4);
        }
        if (lenS > 0.5) {
          const sx = px + 0.22; // 22cm sinistral seismic displacement
          const gS = new THREE.BoxGeometry(0.8, podiumH, lenS);
          gS.translate(sx, TRACK_Y + podiumH * 0.5, faultCutZ + 0.4 + lenS * 0.5);
          segGeos.push(gS);
          const cS = new THREE.BoxGeometry(1.02, 0.22, lenS + 0.1);
          cS.translate(sx, TRACK_Y + podiumH + 0.11, faultCutZ + 0.4 + lenS * 0.5);
          copingGeos.push(cS);
          registry.addBoxCollider(sx - 0.5, sx + 0.5, TRACK_Y, TRACK_Y + 2.5, faultCutZ + 0.4, zEnd);
        }
      } else {
        const xShift = side === -1 && zStart > faultCutZ ? 0.22 : 0;
        const gx = px + xShift;
        const g = new THREE.BoxGeometry(0.8, podiumH, len);
        g.translate(gx, TRACK_Y + podiumH * 0.5, cz);
        segGeos.push(g);
        const c = new THREE.BoxGeometry(1.02, 0.22, len + 0.1);
        c.translate(gx, TRACK_Y + podiumH + 0.11, cz);
        copingGeos.push(c);
        registry.addBoxCollider(gx - 0.5, gx + 0.5, TRACK_Y, TRACK_Y + 2.5, zStart, zEnd);
      }
    }
  }

  const mergedWallGeo = BufferGeometryUtils.mergeGeometries(segGeos);
  if (mergedWallGeo) {
    const wallMesh = new THREE.Mesh(mergedWallGeo, podiumWallMat);
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;
    wallMesh.matrixAutoUpdate = false;
    wallMesh.updateMatrix();
    group.add(wallMesh);
  }
  const mergedCopingGeo = BufferGeometryUtils.mergeGeometries(copingGeos);
  if (mergedCopingGeo) {
    const copingMesh = new THREE.Mesh(mergedCopingGeo, copingMat);
    copingMesh.castShadow = true;
    copingMesh.receiveShadow = true;
    copingMesh.matrixAutoUpdate = false;
    copingMesh.updateMatrix();
    group.add(copingMesh);
  }

  // Curved Sphendone podium wall (R = 12.4m around (-20, -40), leaving SE entrance gap open)
  const sphendoneSegs = 22;
  const sphendoneWallGeo = new THREE.BoxGeometry(1.85, podiumH, 0.85);
  const sphendoneCopGeo = new THREE.BoxGeometry(1.95, 0.22, 1.06);
  const activeIndices: number[] = [];
  for (let i = 0; i < sphendoneSegs; i++) {
    const theta = ((i + 0.5) / sphendoneSegs) * Math.PI;
    // Open SE entrance corridor (theta ~ 0.44 .. 0.96) connecting to x:-8..+4, z:-26..-18
    if (theta >= 0.44 && theta <= 0.96) continue;
    activeIndices.push(i);
  }
  const sphWallInst = new THREE.InstancedMesh(sphendoneWallGeo, podiumWallMat, activeIndices.length);
  const sphCopInst = new THREE.InstancedMesh(sphendoneCopGeo, copingMat, activeIndices.length);
  const dummy = new THREE.Object3D();
  const R_POD = 12.4;

  activeIndices.forEach((segIdx, idx) => {
    const theta = ((segIdx + 0.5) / sphendoneSegs) * Math.PI;
    const wx = STADIUM_CX + Math.cos(theta) * R_POD;
    const wz = Z_SPHENDONE + Math.sin(theta) * R_POD;
    const yaw = -theta + Math.PI * 0.5;

    dummy.position.set(wx, TRACK_Y + podiumH * 0.5, wz);
    dummy.rotation.set(0, yaw, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    sphWallInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(wx, TRACK_Y + podiumH + 0.11, wz);
    dummy.updateMatrix();
    sphCopInst.setMatrixAt(idx, dummy.matrix);

    registry.addCenteredBoxCollider(wx, TRACK_Y + 1.2, wz, 1.5, 2.5, 1.5);
  });

  [sphWallInst, sphCopInst].forEach((inst) => {
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
    group.add(inst);
  });

  // 4 Vaulted Gladiator Entrance Gates (Carceres) at North & South ends
  const archBase = createArchwayWall(4.2, 3.2, 1.2, 2.3, 2.45, mats.limestone);
  const carcerArchGeo = archBase.geometry;
  const carcerInst = new THREE.InstancedMesh(carcerArchGeo, mats.limestone, 4);
  const backGeo = new THREE.BoxGeometry(0.4, 3.1, 4.0);
  const backInst = new THREE.InstancedMesh(backGeo, mats.darkStone, 4);
  const lintelGeo = new THREE.BoxGeometry(1.5, 0.3, 4.5);
  const lintelInst = new THREE.InstancedMesh(lintelGeo, mats.marble, 4);
  const grilleGeo = new THREE.BoxGeometry(0.12, 2.1, 0.1);
  const grilleInst = new THREE.InstancedMesh(grilleGeo, mats.agedBronze, 4 * 5);

  let carcerIdx = 0;
  let barIdx = 0;
  for (const cz of CARCERES_Z) {
    for (const side of [-1, 1] as const) {
      const cx = STADIUM_CX + side * (TRACK_HALF_W + 0.55);
      const yaw = side === -1 ? Math.PI * 0.5 : -Math.PI * 0.5;
      dummy.position.set(cx, TRACK_Y, cz);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      carcerInst.setMatrixAt(carcerIdx, dummy.matrix);

      // Recessed dark gladiator chamber backing
      dummy.position.set(cx + side * 1.4, TRACK_Y + 1.55, cz);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      backInst.setMatrixAt(carcerIdx, dummy.matrix);

      // Marble cornice cap over carcer arch
      dummy.position.set(cx, TRACK_Y + 3.28, cz);
      dummy.updateMatrix();
      lintelInst.setMatrixAt(carcerIdx, dummy.matrix);

      // Bronze portcullis spears across the upper opening (half-raised for dramatic reveal)
      for (let b = -2; b <= 2; b++) {
        dummy.position.set(cx + side * 0.45, TRACK_Y + 1.55, cz + b * 0.42);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 0.65, 1);
        dummy.updateMatrix();
        grilleInst.setMatrixAt(barIdx++, dummy.matrix);
      }

      registry.addCenteredBoxCollider(cx + side * 0.7, TRACK_Y + 1.5, cz, 1.8, 3.2, 4.2);
      carcerIdx++;
    }
  }

  [carcerInst, backInst, lintelInst, grilleInst].forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    group.add(m);
  });
}

function buildSeatingAndEasternVaults(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  // Split straight runs around the 6 radial klimakes into ~3.8m ashlar bench segments
  const sections: Array<[number, number]> = [
    [-194.0, -182.8],
    [-181.2, -156.8],
    [-155.2, -130.8],
    [-129.2, -104.8],
    [-103.2, -78.8],
    [-77.2, -52.8],
    [-51.2, -40.0],
  ];

  const blockSpecs: Array<{ x: number; y: number; z: number; w: number; h: number; d: number; rotY: number }> = [];
  const WEST_TIERS = 21;
  const EAST_TIERS = 8;

  // Subdivide sections into ashlar seating blocks
  const subSegments: Array<{ cz: number; len: number }> = [];
  for (const [z0, z1] of sections) {
    const total = z1 - z0;
    const count = Math.max(2, Math.round(total / 4.2));
    const segLen = total / count;
    for (let k = 0; k < count; k++) {
      subSegments.push({ cz: z0 + (k + 0.5) * segLen, len: segLen - 0.04 });
    }
  }

  // West bank: 21 seating tiers (x = -32.8 rising to -50.8, y = 11.4 up to 22.8)
  for (let t = 0; t < WEST_TIERS; t++) {
    const bx = -33.0 - t * 0.9;
    const by = 11.4 + t * 0.57;
    const faultCutZ = -108 + (bx + 20) * 0.9;
    for (const seg of subSegments) {
      // Leave clearance right behind the 2 West carceres hoods on the lowest 2 rows
      if (t < 2 && (Math.abs(seg.cz - CARCERES_Z[0]) < 2.2 || Math.abs(seg.cz - CARCERES_Z[1]) < 2.2)) {
        continue;
      }
      const pastFault = seg.cz > faultCutZ;
      const dxFault = pastFault && t < 8 ? 0.22 * (1 - t / 8) : 0;
      const dyFault = pastFault && t < 6 ? -0.06 : 0;
      blockSpecs.push({
        x: bx + dxFault,
        y: by + dyFault,
        z: seg.cz,
        w: 0.96,
        h: 0.64,
        d: seg.len,
        rotY: pastFault && Math.abs(seg.cz - faultCutZ) < 6 ? 0.015 : 0,
      });
    }
  }

  // East bank: 8 seating tiers (x = -7.0 out to -0.6, y = 11.4 up to 15.39)
  for (let t = 0; t < EAST_TIERS; t++) {
    const bx = -7.0 + t * 0.92;
    const by = 11.4 + t * 0.57;
    for (const seg of subSegments) {
      if (t < 2 && (Math.abs(seg.cz - CARCERES_Z[0]) < 2.2 || Math.abs(seg.cz - CARCERES_Z[1]) < 2.2)) {
        continue;
      }
      blockSpecs.push({
        x: bx,
        y: by,
        z: seg.cz,
        w: 0.98,
        h: 0.64,
        d: seg.len,
        rotY: 0,
      });
    }
  }

  // Instanced limestone seat blocks + marble top seat slabs
  const unitRiserGeo = new THREE.BoxGeometry(1, 0.82, 1);
  const unitCapGeo = new THREE.BoxGeometry(1.04, 0.22, 1.01);
  const riserInst = new THREE.InstancedMesh(unitRiserGeo, mats.limestone, blockSpecs.length);
  const capInst = new THREE.InstancedMesh(unitCapGeo, mats.marble, blockSpecs.length);
  const dummy = new THREE.Object3D();

  blockSpecs.forEach((b, i) => {
    dummy.position.set(b.x, b.y - b.h * 0.45, b.z);
    dummy.rotation.set(0, b.rotY, 0);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    riserInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(b.x, b.y - 0.04, b.z);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    capInst.setMatrixAt(i, dummy.matrix);
  });

  [riserInst, capInst].forEach((inst) => {
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
    group.add(inst);
  });

  // 6 Radial Stepped Staircases (Klimakes) on West and East banks in one InstancedMesh
  const stepCountTotal = KLIMAKES_Z.length * (WEST_TIERS * 2 + EAST_TIERS * 2);
  const stepGeo = new THREE.BoxGeometry(0.5, 0.34, 1.56);
  const klimakesInst = new THREE.InstancedMesh(stepGeo, mats.weatheredLimestone, stepCountTotal);
  let sIdx = 0;

  for (const kz of KLIMAKES_Z) {
    for (let s = 0; s < WEST_TIERS * 2; s++) {
      const t = s * 0.5;
      dummy.position.set(-32.8 - t * 0.9, 11.1 + t * 0.57, kz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      klimakesInst.setMatrixAt(sIdx++, dummy.matrix);
    }
    for (let s = 0; s < EAST_TIERS * 2; s++) {
      const t = s * 0.5;
      dummy.position.set(-7.2 + t * 0.92, 11.1 + t * 0.57, kz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      klimakesInst.setMatrixAt(sIdx++, dummy.matrix);
    }
  }
  klimakesInst.castShadow = true;
  klimakesInst.receiveShadow = true;
  klimakesInst.instanceMatrix.needsUpdate = true;
  klimakesInst.computeBoundingSphere();
  group.add(klimakesInst);

  // Upper West Diazoma retaining wall behind tier 21 (x = -51.6)
  const westCrestWall = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 3.2, 155),
    mats.weatheredLimestone
  );
  westCrestWall.position.set(-51.7, 23.8, -117);
  westCrestWall.castShadow = true;
  westCrestWall.receiveShadow = true;
  westCrestWall.matrixAutoUpdate = false;
  westCrestWall.updateMatrix();
  group.add(westCrestWall);

  const westCrestCap = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 0.35, 155.4),
    mats.marble
  );
  westCrestCap.position.set(-51.7, 25.55, -117);
  westCrestCap.castShadow = true;
  westCrestCap.receiveShadow = true;
  westCrestCap.matrixAutoUpdate = false;
  westCrestCap.updateMatrix();
  group.add(westCrestCap);
  registry.addBoxCollider(-52.4, -51.0, 20.0, 26.5, -195, -40);

  // West Analemma Southern Wing Wall at z = -40 (where 21-tier West bank meets lower Sphendone)
  const westAnalemma = new THREE.Mesh(
    new THREE.BoxGeometry(19.5, 15.0, 1.1),
    mats.weatheredLimestone
  );
  westAnalemma.position.set(-42.0, 16.0, -39.6);
  westAnalemma.castShadow = true;
  westAnalemma.receiveShadow = true;
  westAnalemma.matrixAutoUpdate = false;
  westAnalemma.updateMatrix();
  group.add(westAnalemma);

  // NW & NE Analemma Retaining Walls at z = -194.5 closing off north ends against Propylon Towers
  const nwAnalemmaShape = new THREE.Shape();
  nwAnalemmaShape.moveTo(-52.2, 8.5);
  nwAnalemmaShape.lineTo(-32.5, 8.5);
  nwAnalemmaShape.lineTo(-32.5, 12.1);
  nwAnalemmaShape.lineTo(-51.1, 23.6);
  nwAnalemmaShape.lineTo(-51.1, 25.6);
  nwAnalemmaShape.lineTo(-52.2, 25.6);
  nwAnalemmaShape.closePath();
  const nwAnalemmaGeo = new THREE.ExtrudeGeometry(nwAnalemmaShape, {
    depth: 1.2,
    bevelEnabled: false,
  });
  nwAnalemmaGeo.translate(0, 0, -0.6);
  const nwAnalemma = new THREE.Mesh(nwAnalemmaGeo, mats.weatheredLimestone);
  nwAnalemma.position.set(0, 0, -194.5);
  nwAnalemma.castShadow = true;
  nwAnalemma.receiveShadow = true;
  nwAnalemma.matrixAutoUpdate = false;
  nwAnalemma.updateMatrix();
  group.add(nwAnalemma);
  registry.addBoxCollider(-52.3, -32.4, 8.5, 25.8, -195.2, -193.8);

  const neAnalemmaShape = new THREE.Shape();
  neAnalemmaShape.moveTo(-7.5, 3.5);
  neAnalemmaShape.lineTo(5.3, 3.5);
  neAnalemmaShape.lineTo(5.3, 16.2);
  neAnalemmaShape.lineTo(-0.2, 16.2);
  neAnalemmaShape.lineTo(-7.5, 12.1);
  neAnalemmaShape.closePath();
  const neAnalemmaGeo = new THREE.ExtrudeGeometry(neAnalemmaShape, {
    depth: 1.2,
    bevelEnabled: false,
  });
  neAnalemmaGeo.translate(0, 0, -0.6);
  const neAnalemma = new THREE.Mesh(neAnalemmaGeo, mats.weatheredLimestone);
  neAnalemma.position.set(0, 0, -194.5);
  neAnalemma.castShadow = true;
  neAnalemma.receiveShadow = true;
  neAnalemma.matrixAutoUpdate = false;
  neAnalemma.updateMatrix();
  group.add(neAnalemma);

  const neParapetCap = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 0.35, 1.35),
    mats.marble
  );
  neParapetCap.position.set(2.55, 16.375, -194.5);
  neParapetCap.castShadow = true;
  neParapetCap.receiveShadow = true;
  neParapetCap.matrixAutoUpdate = false;
  neParapetCap.updateMatrix();
  group.add(neParapetCap);
  registry.addBoxCollider(-7.6, 5.4, 3.5, 16.7, -195.2, -193.8);

  // Continuous sloped limestone substructures beneath West 21 tiers & East 8 tiers (preserving Carceres chambers)
  const nonCarceresSpans: Array<[number, number]> = [
    [-194.5, -187.2],
    [-182.8, -49.2],
    [-44.8, -40.0],
  ];

  const westSubParts: THREE.BufferGeometry[] = [];
  const westMainShape = new THREE.Shape();
  westMainShape.moveTo(-51.6, 8.5);
  westMainShape.lineTo(-34.2, 8.5);
  westMainShape.lineTo(-34.2, 11.55);
  westMainShape.lineTo(-51.0, 22.2);
  westMainShape.lineTo(-51.6, 23.5);
  westMainShape.closePath();
  const westMainGeo = new THREE.ExtrudeGeometry(westMainShape, { depth: 154.5, bevelEnabled: false });
  westMainGeo.translate(0, 0, -194.5);
  westSubParts.push(westMainGeo);

  const westFrontShape = new THREE.Shape();
  westFrontShape.moveTo(-34.2, 8.5);
  westFrontShape.lineTo(-32.8, 8.5);
  westFrontShape.lineTo(-32.8, 10.75);
  westFrontShape.lineTo(-34.2, 11.55);
  westFrontShape.closePath();
  for (const [z0, z1] of nonCarceresSpans) {
    const fg = new THREE.ExtrudeGeometry(westFrontShape, { depth: z1 - z0, bevelEnabled: false });
    fg.translate(0, 0, z0);
    westSubParts.push(fg);
  }
  const mergedWestSub = BufferGeometryUtils.mergeGeometries(westSubParts);
  if (mergedWestSub) {
    const westSubMesh = new THREE.Mesh(mergedWestSub, mats.weatheredLimestone);
    westSubMesh.castShadow = true;
    westSubMesh.receiveShadow = true;
    westSubMesh.matrixAutoUpdate = false;
    westSubMesh.updateMatrix();
    group.add(westSubMesh);
  }

  const eastSubParts: THREE.BufferGeometry[] = [];
  const eastMainShape = new THREE.Shape();
  eastMainShape.moveTo(-5.8, 8.5);
  eastMainShape.lineTo(1.0, 6.5);
  eastMainShape.lineTo(1.0, 11.75);
  eastMainShape.lineTo(5.0, 11.75);
  eastMainShape.lineTo(5.0, 14.95);
  eastMainShape.lineTo(-0.5, 14.8);
  eastMainShape.lineTo(-5.8, 11.55);
  eastMainShape.closePath();
  const eastMainGeo = new THREE.ExtrudeGeometry(eastMainShape, { depth: 154.5, bevelEnabled: false });
  eastMainGeo.translate(0, 0, -194.5);
  eastSubParts.push(eastMainGeo);

  const eastFrontShape = new THREE.Shape();
  eastFrontShape.moveTo(-7.4, 8.5);
  eastFrontShape.lineTo(-5.8, 8.5);
  eastFrontShape.lineTo(-5.8, 11.55);
  eastFrontShape.lineTo(-7.4, 10.75);
  eastFrontShape.closePath();
  for (const [z0, z1] of nonCarceresSpans) {
    const fg = new THREE.ExtrudeGeometry(eastFrontShape, { depth: z1 - z0, bevelEnabled: false });
    fg.translate(0, 0, z0);
    eastSubParts.push(fg);
  }
  const mergedEastSub = BufferGeometryUtils.mergeGeometries(eastSubParts);
  if (mergedEastSub) {
    const eastSubMesh = new THREE.Mesh(mergedEastSub, mats.weatheredLimestone);
    eastSubMesh.castShadow = true;
    eastSubMesh.receiveShadow = true;
    eastSubMesh.matrixAutoUpdate = false;
    eastSubMesh.updateMatrix();
    group.add(eastSubMesh);
  }

  // East Upper Promenade Deck (x = -0.1 .. +5.2, y = 15.5) + Parapet
  const eastPromenade = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 0.7, 154),
    mats.romanPaving
  );
  eastPromenade.position.set(2.55, 15.2, -117);
  eastPromenade.castShadow = true;
  eastPromenade.receiveShadow = true;
  eastPromenade.matrixAutoUpdate = false;
  eastPromenade.updateMatrix();
  group.add(eastPromenade);

  const eastParapet = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 1.05, 154),
    mats.limestone
  );
  eastParapet.position.set(5.0, 16.05, -117);
  eastParapet.castShadow = true;
  eastParapet.receiveShadow = true;
  eastParapet.matrixAutoUpdate = false;
  eastParapet.updateMatrix();
  group.add(eastParapet);
  registry.addBoxCollider(4.6, 5.5, 4.0, 17.5, -194, -40);

  // SE Corner Bastion & Parapet Cap closing off the South end of East Promenade (z = -40)
  const seBastion = new THREE.Mesh(
    new THREE.BoxGeometry(5.65, 12.4, 1.3),
    mats.weatheredLimestone
  );
  seBastion.position.set(2.525, 9.4, -39.85);
  seBastion.castShadow = true;
  seBastion.receiveShadow = true;
  seBastion.matrixAutoUpdate = false;
  seBastion.updateMatrix();
  group.add(seBastion);

  const seBastionParapet = new THREE.Mesh(
    new THREE.BoxGeometry(5.65, 0.7, 0.9),
    mats.limestone
  );
  seBastionParapet.position.set(2.525, 15.9, -39.65);
  seBastionParapet.castShadow = true;
  seBastionParapet.receiveShadow = true;
  seBastionParapet.matrixAutoUpdate = false;
  seBastionParapet.updateMatrix();
  group.add(seBastionParapet);

  const seBastionCap = new THREE.Mesh(
    new THREE.BoxGeometry(5.95, 0.35, 1.15),
    mats.marble
  );
  seBastionCap.position.set(2.575, 16.425, -39.675);
  seBastionCap.castShadow = true;
  seBastionCap.receiveShadow = true;
  seBastionCap.matrixAutoUpdate = false;
  seBastionCap.updateMatrix();
  group.add(seBastionCap);
  registry.addBoxCollider(-0.4, 5.5, 3.2, 17.0, -40.5, -39.1);

  // Monumental Eastern Vaulted Arched Retaining Wall (x = +4.6, dropping to y = 4.2 valley slope)
  const bayCount = 25;
  const bayW = 154 / bayCount; // 6.16m
  const wallBottomY = 3.5;
  const wallH = 12.1; // reaches y = 15.6 under East Promenade
  const archRef = createArchwayWall(bayW + 0.04, wallH, 2.0, 3.85, 7.8, mats.weatheredLimestone);
  const archGeo = archRef.geometry;
  const archInst = new THREE.InstancedMesh(archGeo, mats.weatheredLimestone, bayCount);

  const buttressGeo = new THREE.BoxGeometry(0.95, wallH + 0.3, 0.85);
  const buttressInst = new THREE.InstancedMesh(buttressGeo, mats.limestone, bayCount + 1);
  const vaultBackGeo = new THREE.BoxGeometry(2.6, 8.2, 4.2);
  const vaultBackInst = new THREE.InstancedMesh(vaultBackGeo, mats.darkStone, bayCount);

  for (let i = 0; i < bayCount; i++) {
    const bz = -194 + (i + 0.5) * bayW;
    dummy.position.set(4.5, wallBottomY, bz);
    dummy.rotation.set(0, Math.PI * 0.5, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    archInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(2.3, wallBottomY + 4.1, bz);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    vaultBackInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(5.45, wallBottomY + wallH * 0.5, -194 + i * bayW);
    dummy.updateMatrix();
    buttressInst.setMatrixAt(i, dummy.matrix);
  }
  dummy.position.set(5.45, wallBottomY + wallH * 0.5, -40);
  dummy.rotation.set(0, 0, 0);
  dummy.updateMatrix();
  buttressInst.setMatrixAt(bayCount, dummy.matrix);

  [archInst, buttressInst, vaultBackInst].forEach((inst) => {
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
    group.add(inst);
  });

  // East retaining wall cornice belt
  const eastCornice = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.45, 155),
    mats.marble
  );
  eastCornice.position.set(4.65, 15.55, -117);
  eastCornice.castShadow = true;
  eastCornice.receiveShadow = true;
  eastCornice.matrixAutoUpdate = false;
  eastCornice.updateMatrix();
  group.add(eastCornice);

  // Register walkable surfaces for West & East seating slopes + East Promenade
  registry.addWalkable({
    minX: -51.4,
    maxX: -32.4,
    minZ: -194.5,
    maxZ: -40.0,
    priority: 2,
    getHeight: (px) => {
      const t = Math.max(0, Math.min(1, (-32.4 - px) / 18.6));
      return 11.4 + t * 11.4;
    },
  });
  registry.addWalkable({
    minX: -7.6,
    maxX: -0.2,
    minZ: -194.5,
    maxZ: -40.0,
    priority: 2,
    getHeight: (px) => {
      const t = Math.max(0, Math.min(1, (px - -7.6) / 7.4));
      return 11.4 + t * 4.05;
    },
  });
  registry.addFlatWalkable(-0.3, 4.7, -194.5, -40.0, 15.58, 2);
}

function buildSphendone(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const TIERS = 11;
  const SECTORS = 24;
  const dTheta = Math.PI / SECTORS;

  // Wedge seating blocks via InstancedMesh
  const baseWedgeGeo = createWedgeBlockGeometry(0.94, 1.06, 0.62, 0.84);
  const wedgePlacements: Array<{ x: number; y: number; z: number; rotY: number; scaleX: number }> = [];
  const stairPlacements: Array<{ x: number; y: number; z: number; rotY: number }> = [];

  for (let s = 0; s < SECTORS; s++) {
    const theta = (s + 0.5) * dTheta;
    // Open SE Entrance Corridor (s = 4, 5, 6 -> theta 0.52 .. 0.92)
    if (s >= 4 && s <= 6) continue;

    // Sectors 12 & 18 act as curved radial klimakes stairways
    const isStair = s === 12 || s === 18;
    const rotY = Math.atan2(Math.cos(theta), Math.sin(theta));

    for (let t = 0; t < TIERS; t++) {
      const r = 12.8 + t * 0.72;
      const y = 11.4 + t * 0.56;
      const wx = STADIUM_CX + Math.cos(theta) * r;
      const wz = Z_SPHENDONE + Math.sin(theta) * r;

      if (isStair) {
        stairPlacements.push({ x: wx, y: y - 0.28, z: wz, rotY });
        stairPlacements.push({
          x: STADIUM_CX + Math.cos(theta) * (r + 0.36),
          y: y,
          z: Z_SPHENDONE + Math.sin(theta) * (r + 0.36),
          rotY,
        });
      } else {
        const chord = 2 * r * Math.sin(dTheta * 0.49);
        wedgePlacements.push({
          x: wx,
          y: y - 0.31,
          z: wz,
          rotY,
          scaleX: chord,
        });
      }
    }
  }

  const wedgeInst = new THREE.InstancedMesh(baseWedgeGeo, mats.limestone, wedgePlacements.length);
  const dummy = new THREE.Object3D();
  wedgePlacements.forEach((w, idx) => {
    dummy.position.set(w.x, w.y, w.z);
    dummy.rotation.set(0, w.rotY, 0);
    dummy.scale.set(w.scaleX, 1, 1);
    dummy.updateMatrix();
    wedgeInst.setMatrixAt(idx, dummy.matrix);
  });
  wedgeInst.castShadow = true;
  wedgeInst.receiveShadow = true;
  wedgeInst.instanceMatrix.needsUpdate = true;
  wedgeInst.computeBoundingSphere();
  group.add(wedgeInst);

  if (stairPlacements.length > 0) {
    const sphStepGeo = new THREE.BoxGeometry(1.5, 0.3, 0.42);
    const sphStairInst = new THREE.InstancedMesh(sphStepGeo, mats.weatheredLimestone, stairPlacements.length);
    stairPlacements.forEach((st, idx) => {
      dummy.position.set(st.x, st.y, st.z);
      dummy.rotation.set(0, st.rotY, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      sphStairInst.setMatrixAt(idx, dummy.matrix);
    });
    sphStairInst.castShadow = true;
    sphStairInst.receiveShadow = true;
    sphStairInst.instanceMatrix.needsUpdate = true;
    sphStairInst.computeBoundingSphere();
    group.add(sphStairInst);
  }

  // Curved Sphendone outer retaining arcade (R = 20.6m, curving south to z = -19.4)
  const outerBays = 16;
  const outerR = 20.4;
  const bayTheta = Math.PI / outerBays;
  const bayWidth = 2 * outerR * Math.sin(bayTheta * 0.5) + 0.12;
  const outerWallRef = createArchwayWall(bayWidth, 9.6, 1.4, bayWidth * 0.58, 5.8, mats.weatheredLimestone);
  const activeOuter: number[] = [];
  for (let i = 0; i < outerBays; i++) {
    const theta = (i + 0.5) * bayTheta;
    // Keep SE entrance corridor clear
    if (theta >= 0.42 && theta <= 0.98) continue;
    activeOuter.push(i);
  }

  const outerInst = new THREE.InstancedMesh(outerWallRef.geometry, mats.weatheredLimestone, activeOuter.length);
  const copingArcGeo = new THREE.BoxGeometry(bayWidth + 0.2, 0.45, 1.7);
  const copingArcInst = new THREE.InstancedMesh(copingArcGeo, mats.marble, activeOuter.length);
  const sphVaultBackGeo = new THREE.BoxGeometry(bayWidth * 0.88, 1.0, 1.85);
  const sphVaultBackInst = new THREE.InstancedMesh(sphVaultBackGeo, mats.darkStone, activeOuter.length);

  activeOuter.forEach((bIdx, idx) => {
    const theta = (bIdx + 0.5) * bayTheta;
    const wx = STADIUM_CX + Math.cos(theta) * outerR;
    const wz = Z_SPHENDONE + Math.sin(theta) * outerR;
    const yaw = -theta + Math.PI * 0.5;
    const groundY = Math.min(8.2, getTerrainHeight(wx, wz) - 0.8);

    dummy.position.set(wx, groundY, wz);
    dummy.rotation.set(0, yaw, 0);
    dummy.scale.set(1, (17.5 - groundY) / 9.6, 1);
    dummy.updateMatrix();
    outerInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(wx, 17.55, wz);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    copingArcInst.setMatrixAt(idx, dummy.matrix);

    // Dark recessed vault backing masonry behind Sphendone outer retaining arches (r = 18.8)
    const bx = STADIUM_CX + Math.cos(theta) * 18.8;
    const bz = Z_SPHENDONE + Math.sin(theta) * 18.8;
    const backBottomY = Math.min(7.5, groundY - 0.4);
    const backTopY = 15.2;
    dummy.position.set(bx, (backBottomY + backTopY) * 0.5, bz);
    dummy.rotation.set(0, yaw, 0);
    dummy.scale.set(1, backTopY - backBottomY, 1);
    dummy.updateMatrix();
    sphVaultBackInst.setMatrixAt(idx, dummy.matrix);

    registry.addCenteredBoxCollider(wx, 13.0, wz, 2.2, 10.0, 2.2);
  });

  [outerInst, copingArcInst, sphVaultBackInst].forEach((inst) => {
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
    group.add(inst);
  });

  // Curved sloped limestone substructure beneath Sphendone tiers (r = 12.2..20.5)
  const sphSubProfile = [
    new THREE.Vector2(12.2, 8.5),
    new THREE.Vector2(18.0, 8.5),
    new THREE.Vector2(18.0, 14.8),
    new THREE.Vector2(20.5, 14.8),
    new THREE.Vector2(20.5, 16.8),
    new THREE.Vector2(20.0, 16.4),
    new THREE.Vector2(12.8, 10.8),
    new THREE.Vector2(12.2, 10.4),
    new THREE.Vector2(12.2, 8.5),
  ];
  const sphSubArcs: Array<{ phiStart: number; phiLen: number; segs: number }> = [
    { phiStart: Math.PI / 3, phiLen: Math.PI / 6, segs: 12 }, // theta = 0 .. 4*dTheta
    { phiStart: -Math.PI / 2, phiLen: (17 * Math.PI) / 24, segs: 36 }, // theta = 7*dTheta .. PI
  ];
  for (const arc of sphSubArcs) {
    const geo = new THREE.LatheGeometry(sphSubProfile, arc.segs, arc.phiStart, arc.phiLen);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mats.weatheredLimestone);
    mesh.position.set(STADIUM_CX, 0, Z_SPHENDONE);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    group.add(mesh);
  }

  // Radial cheek retaining walls sealing the SE corridor cut ends of the Sphendone substructure
  const sphCheekShape = new THREE.Shape();
  sphCheekShape.moveTo(12.2, 8.5);
  sphCheekShape.lineTo(20.5, 8.5);
  sphCheekShape.lineTo(20.5, 16.8);
  sphCheekShape.lineTo(20.0, 16.4);
  sphCheekShape.lineTo(12.8, 10.8);
  sphCheekShape.lineTo(12.2, 10.4);
  sphCheekShape.closePath();
  const sphCheekGeo = new THREE.ExtrudeGeometry(sphCheekShape, { depth: 0.8, bevelEnabled: false });
  sphCheekGeo.translate(0, 0, -0.4);
  for (const cheekTheta of [4 * dTheta - 0.025, 7 * dTheta + 0.025]) {
    const cheek = new THREE.Mesh(sphCheekGeo, mats.weatheredLimestone);
    cheek.position.set(STADIUM_CX, 0, Z_SPHENDONE);
    cheek.rotation.y = -cheekTheta;
    cheek.castShadow = true;
    cheek.receiveShadow = true;
    cheek.matrixAutoUpdate = false;
    cheek.updateMatrix();
    group.add(cheek);
  }

  // Solid wing wall bridging outer bay i=1 (theta = 0.393) cleanly into SE Portal east pier (theta = 0.54)
  const seWingProfile = [
    new THREE.Vector2(18.6, 7.5),
    new THREE.Vector2(20.9, 7.5),
    new THREE.Vector2(20.9, 17.5),
    new THREE.Vector2(18.6, 17.5),
    new THREE.Vector2(18.6, 7.5),
  ];
  const seWingGeo = new THREE.LatheGeometry(seWingProfile, 6, Math.PI * 0.5 - 0.54, 0.16);
  seWingGeo.computeVertexNormals();
  const seWing = new THREE.Mesh(seWingGeo, mats.weatheredLimestone);
  seWing.position.set(STADIUM_CX, 0, Z_SPHENDONE);
  seWing.castShadow = true;
  seWing.receiveShadow = true;
  seWing.matrixAutoUpdate = false;
  seWing.updateMatrix();
  group.add(seWing);

  // Grand South-East Entrance Arch Portal straddling the SE opening (theta = 0.74, R = 19.0)
  const seTheta = 0.74;
  const sePortal = createArchwayWall(8.4, 7.6, 2.2, 5.2, 5.6, mats.limestone);
  sePortal.position.set(
    STADIUM_CX + Math.cos(seTheta) * 19.0,
    9.8,
    Z_SPHENDONE + Math.sin(seTheta) * 19.0
  );
  sePortal.rotation.y = -seTheta + Math.PI * 0.5;
  group.add(sePortal);

  const seEntablature = createEntablature(8.8, 2.5, 0.95, mats.marble);
  seEntablature.position.copy(sePortal.position);
  seEntablature.position.y = 17.4;
  seEntablature.rotation.copy(sePortal.rotation);
  group.add(seEntablature);

  // SE portal side pier colliders (leaving the 5.2m center passage completely clear)
  for (const side of [-1, 1] as const) {
    const tangX = -Math.sin(seTheta) * side * 3.55;
    const tangZ = Math.cos(seTheta) * side * 3.55;
    registry.addCenteredBoxCollider(
      sePortal.position.x + tangX,
      13.0,
      sePortal.position.z + tangZ,
      1.6,
      7.0,
      1.8
    );
  }

  // Wide paved limestone connecting plaza (x = -5.5..+3.5, z = -29..-18) linking North Avenue Spur to SE stairs
  const sePlazaGeo = new THREE.BoxGeometry(9.0, 1.6, 11.0, 4, 1, 12);
  sePlazaGeo.translate(-1.0, 9.0, -23.5);
  const sePlazaPos = sePlazaGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < sePlazaPos.count; i++) {
    const vy = sePlazaPos.getY(i);
    const vz = sePlazaPos.getZ(i);
    sePlazaPos.setY(i, vy > 9.0 ? getTerrainHeight(-2, vz) + 0.03 : 8.0);
  }
  sePlazaGeo.computeVertexNormals();
  sePlazaGeo.computeBoundingSphere();
  const seConnectingPlaza = new THREE.Mesh(sePlazaGeo, mats.romanPaving);
  seConnectingPlaza.receiveShadow = true;
  seConnectingPlaza.castShadow = true;
  seConnectingPlaza.matrixAutoUpdate = false;
  seConnectingPlaza.updateMatrix();
  group.add(seConnectingPlaza);
  registry.addFlatWalkable(-5.5, 3.5, -29, -18, 9.84, 1);

  // South-East Entrance Steps connecting approach (x: -8..+4, z: -26..-18) cleanly through sePortal to track
  const stairStartX = STADIUM_CX + Math.cos(seTheta) * 30.0; // ~ +2.15
  const stairStartZ = Z_SPHENDONE + Math.sin(seTheta) * 30.0; // ~ -19.77
  const stairEndX = STADIUM_CX + Math.cos(seTheta) * 22.0; // ~ -3.75
  const stairEndZ = Z_SPHENDONE + Math.sin(seTheta) * 22.0; // ~ -25.17
  const approachGroundY = Math.min(9.85, getTerrainHeight(stairStartX, stairStartZ) - 0.06);
  createTerracedStaircase(group, registry, {
    startX: stairStartX,
    startY: approachGroundY,
    startZ: stairStartZ,
    endX: stairEndX,
    endY: 10.02,
    endZ: stairEndZ,
    width: 4.6,
    stepCount: 7,
    material: mats.romanPaving,
    cheeksMaterial: mats.limestone,
    priority: 3,
  });

  // Flat landing through SE portal connecting steps directly to track
  registry.addFlatWalkable(-12, -2, -33, -23.5, 10.02, 2);

  // Walkable curved Sphendone seating surface (outside the SE corridor)
  registry.addWalkable({
    minX: -41,
    maxX: 1,
    minZ: -40,
    maxZ: -19,
    priority: 2,
    getHeight: (px, pz) => {
      const dx = px - STADIUM_CX;
      const dz = pz - Z_SPHENDONE;
      if (dz < 0) return null;
      const r = Math.hypot(dx, dz);
      if (r < 12.4 || r > 20.6) return null;
      const theta = Math.atan2(dz, dx);
      if (theta >= 0.42 && theta <= 0.98) return null;
      const t = Math.max(0, Math.min(1, (r - 12.6) / (TIERS * 0.72)));
      return 11.4 + t * (TIERS * 0.56);
    },
  });
}

function buildNorthPropylonGate(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  const gateZ = Z_NORTH_GATE;
  const gateY = TRACK_Y;

  // North entrance paved plaza (x = -33..-7, z = -216..-195)
  const plaza = new THREE.Mesh(
    new THREE.BoxGeometry(27, 0.5, 22),
    mats.romanPaving
  );
  plaza.position.set(STADIUM_CX, gateY - 0.24, -205.5);
  plaza.receiveShadow = true;
  plaza.matrixAutoUpdate = false;
  plaza.updateMatrix();
  group.add(plaza);
  registry.addFlatWalkable(-33, -7, -216, -195, 10.02, 2);

  // Triple-Vaulted Portal Bays (central 6.6m + 2 flanking 4.4m = 15.4m, total with towers = 25.4m)
  const centralBay = createArchwayWall(6.6, 8.0, 4.2, 4.6, 6.4, mats.limestone);
  centralBay.position.set(STADIUM_CX, gateY, gateZ);
  group.add(centralBay);

  [-5.5, 5.5].forEach((ox) => {
    const sideBay = createArchwayWall(4.4, 8.0, 4.2, 2.5, 4.8, mats.limestone);
    sideBay.position.set(STADIUM_CX + ox, gateY, gateZ);
    group.add(sideBay);
  });

  // Twin flanking stone towers (x = -30.2 and -9.8, 5.0m x 5.0m, 11.2m tall)
  const towerPositions = [STADIUM_CX - 10.2, STADIUM_CX + 10.2];
  for (const tx of towerPositions) {
    const towerBody = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 11.0, 5.0),
      mats.limestone
    );
    towerBody.position.set(tx, gateY + 5.5, gateZ);
    towerBody.castShadow = true;
    towerBody.receiveShadow = true;
    towerBody.matrixAutoUpdate = false;
    towerBody.updateMatrix();
    group.add(towerBody);

    const towerBase = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 0.9, 5.5),
      mats.weatheredLimestone
    );
    towerBase.position.set(tx, gateY + 0.45, gateZ);
    towerBase.castShadow = true;
    towerBase.receiveShadow = true;
    group.add(towerBase);

    const towerEntablature = createEntablature(5.3, 5.3, 1.0, mats.marble);
    towerEntablature.position.set(tx, gateY + 11.0, gateZ);
    group.add(towerEntablature);

    // Corner merlons / acroteria pedestals atop towers
    const capSlab = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.6, 4.8),
      mats.weatheredLimestone
    );
    capSlab.position.set(tx, gateY + 12.25, gateZ);
    capSlab.castShadow = true;
    group.add(capSlab);

    // Colliders for towers
    registry.addCenteredBoxCollider(tx, gateY + 5.5, gateZ, 5.3, 11.0, 5.3);
  }

  // Colliders ONLY for the narrow masonry piers between the 3 open vault passages
  registry.addCenteredBoxCollider(STADIUM_CX - 3.3, gateY + 4.0, gateZ, 1.8, 8.0, 4.4);
  registry.addCenteredBoxCollider(STADIUM_CX + 3.3, gateY + 4.0, gateZ, 1.8, 8.0, 4.4);
  registry.addCenteredBoxCollider(STADIUM_CX - 7.7, gateY + 4.0, gateZ, 1.2, 8.0, 4.4);
  registry.addCenteredBoxCollider(STADIUM_CX + 7.7, gateY + 4.0, gateZ, 1.2, 8.0, 4.4);

  // Engaged Corinthian columns framing the 3 arches on North & South facades
  const colSpecs: ColumnSpec[] = [];
  for (const fz of [gateZ - 2.3, gateZ + 2.3]) {
    for (const ox of [-7.5, -3.2, 3.2, 7.5]) {
      colSpecs.push({ x: STADIUM_CX + ox, y: gateY + 0.8, z: fz });
    }
  }
  placeInstancedColonnade(group, colSpecs, 'corinthian', 7.2, 0.32, mats.marble, registry, false);

  // Column plinths under engaged columns
  const plinthGeo = new THREE.BoxGeometry(0.95, 0.85, 0.95);
  const plinthInst = new THREE.InstancedMesh(plinthGeo, mats.weatheredLimestone, colSpecs.length);
  const dummy = new THREE.Object3D();
  colSpecs.forEach((c, i) => {
    dummy.position.set(c.x, gateY + 0.425, c.z);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    plinthInst.setMatrixAt(i, dummy.matrix);
  });
  plinthInst.castShadow = true;
  plinthInst.receiveShadow = true;
  plinthInst.instanceMatrix.needsUpdate = true;
  plinthInst.computeBoundingSphere();
  group.add(plinthInst);

  // Monumental Entablature & Central Pediment crowning the Triple-Vaulted Propylon
  const mainEnt = createEntablature(15.8, 4.8, 1.25, mats.marble);
  mainEnt.position.set(STADIUM_CX, gateY + 8.0, gateZ);
  group.add(mainEnt);

  const atticWall = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 2.2, 4.1),
    mats.limestone
  );
  atticWall.position.set(STADIUM_CX, gateY + 10.35, gateZ);
  atticWall.castShadow = true;
  atticWall.receiveShadow = true;
  group.add(atticWall);

  const centralPediment = createPediment(8.6, 4.5, 2.0, mats.marble, mats.limestone);
  centralPediment.position.set(STADIUM_CX, gateY + 11.45, gateZ);
  group.add(centralPediment);

  // Sculpted Gladiator Relief Friezes (mats.gladiatorRelief, 2:1 aspect ratio) on facades
  const reliefConfigs: Array<{ x: number; y: number; z: number; w: number; h: number; rotY: number }> = [
    // Central attic reliefs (North outer face & South arena face)
    { x: STADIUM_CX, y: gateY + 10.35, z: gateZ - 2.1, w: 5.2, h: 2.0, rotY: Math.PI },
    { x: STADIUM_CX, y: gateY + 10.35, z: gateZ + 2.1, w: 5.2, h: 2.0, rotY: 0 },
    // Flanking twin tower reliefs facing North & South
    { x: STADIUM_CX - 10.2, y: gateY + 7.2, z: gateZ - 2.55, w: 3.8, h: 1.9, rotY: Math.PI },
    { x: STADIUM_CX + 10.2, y: gateY + 7.2, z: gateZ - 2.55, w: 3.8, h: 1.9, rotY: Math.PI },
    { x: STADIUM_CX - 10.2, y: gateY + 7.2, z: gateZ + 2.55, w: 3.8, h: 1.9, rotY: 0 },
    { x: STADIUM_CX + 10.2, y: gateY + 7.2, z: gateZ + 2.55, w: 3.8, h: 1.9, rotY: 0 },
  ];

  for (const rc of reliefConfigs) {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(rc.w + 0.36, rc.h + 0.32, 0.16),
      mats.marble
    );
    frame.position.set(rc.x, rc.y, rc.z);
    frame.rotation.y = rc.rotY;
    frame.castShadow = true;
    group.add(frame);

    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(rc.w, rc.h),
      mats.gladiatorRelief
    );
    const zPush = rc.rotY === 0 ? 0.09 : -0.09;
    panel.position.set(rc.x, rc.y, rc.z + zPush);
    panel.rotation.y = rc.rotY;
    panel.receiveShadow = true;
    group.add(panel);
  }
}

function buildBannersAndBraziers(
  group: THREE.Group,
  mats: MaterialLibrary,
  registry: WorldRegistry
): void {
  // Fluttering crimson & gold Roman vexillum banners along Propylon towers & upper podium
  const bannerSpecs: Array<{ x: number; y: number; z: number; rotY: number; phase: number }> = [
    // Twin Propylon Tower standards
    { x: STADIUM_CX - 11.4, y: TRACK_Y + 12.5, z: Z_NORTH_GATE - 1.8, rotY: 0.1, phase: 0.0 },
    { x: STADIUM_CX - 9.0, y: TRACK_Y + 12.5, z: Z_NORTH_GATE - 1.8, rotY: -0.1, phase: 1.2 },
    { x: STADIUM_CX + 9.0, y: TRACK_Y + 12.5, z: Z_NORTH_GATE - 1.8, rotY: 0.1, phase: 2.3 },
    { x: STADIUM_CX + 11.4, y: TRACK_Y + 12.5, z: Z_NORTH_GATE - 1.8, rotY: -0.1, phase: 3.5 },
    // Upper West podium / diazoma standards
    { x: -32.4, y: 12.0, z: -168, rotY: Math.PI * 0.5, phase: 0.7 },
    { x: -32.4, y: 12.0, z: -118, rotY: Math.PI * 0.5, phase: 1.9 },
    { x: -32.4, y: 12.0, z: -68, rotY: Math.PI * 0.5, phase: 2.8 },
    // Upper East podium standards
    { x: -7.6, y: 12.0, z: -168, rotY: -Math.PI * 0.5, phase: 1.1 },
    { x: -7.6, y: 12.0, z: -118, rotY: -Math.PI * 0.5, phase: 2.4 },
    { x: -7.6, y: 12.0, z: -68, rotY: -Math.PI * 0.5, phase: 3.9 },
  ];

  const staffGeo = new THREE.CylinderGeometry(0.045, 0.055, 4.4, 8);
  const crossGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.35, 8);
  crossGeo.rotateZ(Math.PI * 0.5);
  const finialGeo = new THREE.OctahedronGeometry(0.16, 0);

  const staffInst = new THREE.InstancedMesh(staffGeo, mats.agedBronze, bannerSpecs.length);
  const crossInst = new THREE.InstancedMesh(crossGeo, mats.goldTrim, bannerSpecs.length);
  const finialInst = new THREE.InstancedMesh(finialGeo, mats.goldTrim, bannerSpecs.length);
  const dummy = new THREE.Object3D();

  // Shared cloth geometry pair (even/odd phases) for smooth, low-overhead vertex flutter
  const clothGeos = [0, 1].map(() => {
    const g = new THREE.PlaneGeometry(1.05, 2.1, 4, 8);
    g.translate(0, -1.05, 0);
    return g;
  });
  const baseZOffsets = clothGeos.map((g) => new Float32Array(g.attributes.position.array));

  const animatedCloths: Array<{ mesh: THREE.Mesh; phase: number; baseRotY: number }> = [];

  bannerSpecs.forEach((b, i) => {
    dummy.position.set(b.x, b.y + 2.2, b.z);
    dummy.rotation.set(0, b.rotY, 0);
    dummy.updateMatrix();
    staffInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(b.x, b.y + 4.05, b.z);
    dummy.updateMatrix();
    crossInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(b.x, b.y + 4.5, b.z);
    dummy.updateMatrix();
    finialInst.setMatrixAt(i, dummy.matrix);

    const cloth = new THREE.Mesh(clothGeos[i % 2], mats.crimsonBanner);
    cloth.position.set(b.x, b.y + 4.02, b.z);
    cloth.rotation.y = b.rotY;
    cloth.castShadow = true;
    group.add(cloth);
    animatedCloths.push({ mesh: cloth, phase: b.phase, baseRotY: b.rotY });

    // Gold lower trim bar on banner
    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.1, 0.06), mats.goldTrim);
    trim.position.set(0, -2.08, 0);
    cloth.add(trim);
  });

  [staffInst, crossInst, finialInst].forEach((inst) => {
    inst.castShadow = true;
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
    group.add(inst);
  });

  registry.addUpdatable({
    update(elapsed) {
      // Gentle wind ripple on the two shared banner cloth geometries
      for (let gIdx = 0; gIdx < clothGeos.length; gIdx++) {
        const geo = clothGeos[gIdx];
        const pos = geo.attributes.position as THREE.BufferAttribute;
        const base = baseZOffsets[gIdx];
        const phaseOff = gIdx * 1.9;
        for (let v = 0; v < pos.count; v++) {
          const lx = base[v * 3];
          const ly = base[v * 3 + 1];
          const hangT = Math.min(1, Math.abs(ly) / 2.1);
          const wave =
            Math.sin(elapsed * 3.1 + ly * 2.4 + lx * 1.8 + phaseOff) * 0.14 * hangT +
            Math.cos(elapsed * 4.6 + ly * 3.2 + phaseOff) * 0.05 * hangT;
          pos.setZ(v, base[v * 3 + 2] + wave);
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
      }
      // Subtle individual pole-sway around base orientation
      for (let i = 0; i < animatedCloths.length; i++) {
        const item = animatedCloths[i];
        item.mesh.rotation.x = Math.sin(elapsed * 2.1 + item.phase) * 0.06 + 0.04;
        item.mesh.rotation.y = item.baseRotY + Math.cos(elapsed * 1.6 + item.phase) * 0.08;
      }
    },
  });

  // Bronze Braziers flanking the Propylon Gate & South-East Track Entrance
  const brazierCoords = [
    new THREE.Vector3(STADIUM_CX - 3.6, TRACK_Y, Z_NORTH_GATE - 3.2),
    new THREE.Vector3(STADIUM_CX + 3.6, TRACK_Y, Z_NORTH_GATE - 3.2),
    new THREE.Vector3(STADIUM_CX - 3.6, TRACK_Y, Z_NORTH_GATE + 3.2),
    new THREE.Vector3(STADIUM_CX + 3.6, TRACK_Y, Z_NORTH_GATE + 3.2),
    new THREE.Vector3(-10.5, TRACK_Y, -34.0),
    new THREE.Vector3(-4.2, TRACK_Y, -25.2),
  ];
  for (const pos of brazierCoords) {
    createBronzeBrazier(pos, 1.15, mats, registry, group);
  }
}

export function buildStadium(scene: THREE.Scene, registry: WorldRegistry): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KibyraStadium';
  const mats = getMaterialLibrary();

  buildArenaFloor(group, mats, registry);
  buildPodiumAndCarceres(group, mats, registry);
  buildSeatingAndEasternVaults(group, mats, registry);
  buildSphendone(group, mats, registry);
  buildNorthPropylonGate(group, mats, registry);
  buildBannersAndBraziers(group, mats, registry);

  registry.landmarkPins.stadium = new THREE.Vector3(-20, 26, -110);
  scene.add(group);
  return group;
}
