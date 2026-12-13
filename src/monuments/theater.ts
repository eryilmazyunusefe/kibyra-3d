import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import type { WorldRegistry } from '../types';
import { getMaterialLibrary } from '../core/materials';
import { getTerrainHeight } from '../core/terrain';
import {
  createArchwayWall,
  createBronzeBrazier,
  createEntablature,
  createPediment,
  createStatuePlinth,
  createTerracedStaircase,
  placeInstancedColonnade,
  type ColumnSpec,
} from '../core/architectureKit';

const CX = -12;
const CZ = 135;
const ORCH_Y = 14.0;

/**
 * Watertight semicircular ring segment covering West side (x <= 0).
 */
function createWestSemiRing(
  profile: THREE.Vector2[],
  segments = 56
): THREE.BufferGeometry {
  const geo = new THREE.LatheGeometry(profile, segments, Math.PI, Math.PI);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Sculpted marble seating tier unit block (width = 1.0 along X).
 */
function createUnitSeatTierGeometry(depth: number, rise: number): THREE.BufferGeometry {
  const riserH = rise * 0.84;
  const treadH = rise * 0.25;

  const riser = new THREE.BoxGeometry(1.0, riserH, depth * 0.85);
  riser.translate(0, -rise * 0.5 + riserH * 0.5, 0);

  const tread = new THREE.BoxGeometry(1.0, treadH, depth);
  tread.translate(0, -treadH * 0.5 + 0.02, -depth * 0.04);

  const merged = BufferGeometryUtils.mergeGeometries([
    riser.toNonIndexed(),
    tread.toNonIndexed(),
  ]);
  return merged ?? new THREE.BoxGeometry(1.0, rise, depth);
}

/**
 * Semicircular classical pediment (lunette) matching createPediment dimensions & orientation.
 */
function createSemicircularPediment(
  width: number,
  depth: number,
  material: THREE.Material,
  tympanumMaterial: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const r = width * 0.5;

  const outerShape = new THREE.Shape();
  outerShape.moveTo(-r, 0);
  outerShape.lineTo(r, 0);
  outerShape.absarc(0, 0, r, 0, Math.PI, false);
  outerShape.closePath();

  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 1,
    curveSegments: 20,
  });
  outerGeo.translate(0, 0, -depth * 0.5);
  const frameMesh = new THREE.Mesh(outerGeo, material);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  g.add(frameMesh);

  const innerR = r * 0.82;
  const innerShape = new THREE.Shape();
  innerShape.moveTo(-innerR, r * 0.1);
  innerShape.lineTo(innerR, r * 0.1);
  innerShape.absarc(0, r * 0.1, innerR, 0, Math.PI, false);
  innerShape.closePath();

  const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
    depth: depth * 1.06,
    bevelEnabled: false,
    curveSegments: 18,
  });
  innerGeo.translate(0, 0, -depth * 0.53);
  const tymp = new THREE.Mesh(innerGeo, tympanumMaterial);
  tymp.receiveShadow = true;
  g.add(tymp);

  return g;
}

/**
 * Builds a draped catenary velarium awning fabric strip between two angles (theta0..theta1).
 */
function createVelariumBandGeometry(
  theta0: number,
  theta1: number,
  rOuter: number,
  rInner: number,
  yOuter: number,
  yInner: number
): THREE.BufferGeometry {
  const uSegs = 6;
  const vSegs = 4;
  const geo = new THREE.PlaneGeometry(1, 1, uSegs, vSegs);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5; // 0..1 angular across bay
    const v = pos.getY(i) + 0.5; // 0..1 radial from outer to inner
    const theta = theta0 + u * (theta1 - theta0);
    const r = rOuter + v * (rInner - rOuter);
    const baseY = yOuter + v * (yInner - yOuter);
    const sag = -0.68 * Math.sin(u * Math.PI) * (0.4 + 0.6 * Math.sin(v * Math.PI));
    pos.setXYZ(
      i,
      CX + Math.cos(theta) * r,
      baseY + sag,
      CZ + Math.sin(theta) * r
    );
  }
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

export function buildTheater(scene: THREE.Scene, registry: WorldRegistry): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KibyraTheater';

  const mats = getMaterialLibrary();
  const dummy = new THREE.Object3D();

  const markStatic = (obj: THREE.Object3D): void => {
    obj.matrixAutoUpdate = false;
    obj.updateMatrix();
  };

  // =========================================================================
  // 1. ORCHESTRA PAVING, DECORATIVE MARBLE INLAYS & NORTH APPROACH ROAD
  // =========================================================================
  const orchSlabGeo = createWestSemiRing(
    [
      new THREE.Vector2(12.0, ORCH_Y - 0.45),
      new THREE.Vector2(12.0, ORCH_Y + 0.03),
      new THREE.Vector2(0.0, ORCH_Y + 0.03),
      new THREE.Vector2(0.0, ORCH_Y - 0.45),
      new THREE.Vector2(12.0, ORCH_Y - 0.45),
    ],
    48
  );
  const orchSemiSlab = new THREE.Mesh(orchSlabGeo, mats.marble);
  orchSemiSlab.position.set(CX, 0, CZ);
  orchSemiSlab.receiveShadow = true;
  markStatic(orchSemiSlab);
  group.add(orchSemiSlab);

  // Rectangular East Orchestra / Proskenion Plaza (x = -12 .. +3.6, z = 122 .. 148)
  const orchEastApron = new THREE.Mesh(
    new THREE.BoxGeometry(15.6, 0.48, 26.0),
    mats.marble
  );
  orchEastApron.position.set(-4.2, ORCH_Y - 0.21, CZ);
  orchEastApron.receiveShadow = true;
  markStatic(orchEastApron);
  group.add(orchEastApron);

  const orchEastSub = new THREE.Mesh(
    new THREE.BoxGeometry(15.6, 5.1, 26.0),
    mats.weatheredLimestone
  );
  orchEastSub.position.set(-4.2, 11.05, CZ);
  orchEastSub.castShadow = true;
  orchEastSub.receiveShadow = true;
  markStatic(orchEastSub);
  group.add(orchEastSub);

  // North Approach Path (x = -4..+6, z = 105..122.2) + deep ashlar retaining substructure down to y = 8.5
  const northApproach = new THREE.Mesh(
    new THREE.BoxGeometry(10.0, 0.45, 17.5),
    mats.romanPaving
  );
  northApproach.position.set(1.0, ORCH_Y - 0.2, 113.5);
  northApproach.receiveShadow = true;
  markStatic(northApproach);
  group.add(northApproach);

  const northApproachSub = new THREE.Mesh(
    new THREE.BoxGeometry(10.0, 5.1, 17.5),
    mats.weatheredLimestone
  );
  northApproachSub.position.set(1.0, 11.05, 113.5);
  northApproachSub.castShadow = true;
  northApproachSub.receiveShadow = true;
  markStatic(northApproachSub);
  group.add(northApproachSub);

  // Decorative Orchestra Radial Marble Inlay Bands (staggered heights -> zero z-fighting)
  const centerMedallion = new THREE.Mesh(
    new THREE.CircleGeometry(2.35, 48),
    mats.porphyryMarble
  );
  centerMedallion.rotation.x = -Math.PI / 2;
  centerMedallion.position.set(CX, ORCH_Y + 0.045, CZ);
  centerMedallion.receiveShadow = true;
  markStatic(centerMedallion);
  group.add(centerMedallion);

  const centerRing = new THREE.Mesh(
    new THREE.RingGeometry(2.35, 2.75, 48),
    mats.serpentineMarble
  );
  centerRing.rotation.x = -Math.PI / 2;
  centerRing.position.set(CX, ORCH_Y + 0.043, CZ);
  centerRing.receiveShadow = true;
  markStatic(centerRing);
  group.add(centerRing);

  const outerOrchBand = new THREE.Mesh(
    new THREE.RingGeometry(10.65, 11.45, 56, 1, Math.PI * 0.5, Math.PI),
    mats.porphyryMarble
  );
  outerOrchBand.rotation.x = -Math.PI / 2;
  outerOrchBand.position.set(CX, ORCH_Y + 0.043, CZ);
  outerOrchBand.receiveShadow = true;
  markStatic(outerOrchBand);
  group.add(outerOrchBand);

  // 7 Radial marble inlay spokes pointing toward the 7 Ima Cavea klimakes
  const spokeCount = 7;
  const spokeLen = 7.8;
  const spokeGeo = new THREE.BoxGeometry(spokeLen, 0.014, 0.28);
  const spokeInst = new THREE.InstancedMesh(
    spokeGeo,
    mats.porphyryMarble,
    spokeCount
  );
  for (let k = 0; k < spokeCount; k++) {
    const theta = Math.PI * 0.5 + ((k + 1) / (spokeCount + 1)) * Math.PI;
    const midR = 2.8 + spokeLen * 0.5;
    dummy.position.set(
      CX + Math.cos(theta) * midR,
      ORCH_Y + 0.036,
      CZ + Math.sin(theta) * midR
    );
    dummy.rotation.set(0, -theta, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    spokeInst.setMatrixAt(k, dummy.matrix);
  }
  spokeInst.instanceMatrix.needsUpdate = true;
  spokeInst.computeBoundingSphere();
  spokeInst.receiveShadow = true;
  group.add(spokeInst);

  // Low sculpted marble orchestra parapet (balteus) at r = 11.8m
  const balteusGeo = createWestSemiRing(
    [
      new THREE.Vector2(12.05, ORCH_Y),
      new THREE.Vector2(12.05, 14.88),
      new THREE.Vector2(11.68, 14.88),
      new THREE.Vector2(11.68, ORCH_Y),
      new THREE.Vector2(12.05, ORCH_Y),
    ],
    56
  );
  const balteus = new THREE.Mesh(balteusGeo, mats.polishedMarble);
  balteus.position.set(CX, 0, CZ);
  balteus.castShadow = true;
  balteus.receiveShadow = true;
  markStatic(balteus);
  group.add(balteus);

  // =========================================================================
  // 2. IMA CAVEA (15 ROWS, r = 12.2..24.5m, y = 14.8..21.2) + 7 KLIMAKES
  // =========================================================================
  const imaRows = 15;
  const imaR0 = 12.2;
  const imaR1 = 24.5;
  const imaY0 = 14.8;
  const imaY1 = 21.2;
  const imaDr = (imaR1 - imaR0) / (imaRows - 1);
  const imaDy = (imaY1 - imaY0) / (imaRows - 1);
  const imaSegs = 32;
  const imaDTheta = Math.PI / imaSegs;

  const imaSeatGeo = createUnitSeatTierGeometry(imaDr + 0.14, imaDy + 0.1);
  const imaSeatMesh = new THREE.InstancedMesh(
    imaSeatGeo,
    mats.marble,
    imaRows * imaSegs
  );
  let idx = 0;
  for (let row = 0; row < imaRows; row++) {
    const r = imaR0 + row * imaDr;
    const y = imaY0 + row * imaDy;
    const chordW = 2 * r * Math.sin(imaDTheta * 0.5) + 0.15;

    for (let s = 0; s < imaSegs; s++) {
      const theta = Math.PI * 0.5 + (s + 0.5) * imaDTheta;
      dummy.position.set(CX + Math.cos(theta) * r, y, CZ + Math.sin(theta) * r);
      dummy.rotation.set(0, -theta + Math.PI * 0.5, 0);
      dummy.scale.set(chordW, 1, 1);
      dummy.updateMatrix();
      imaSeatMesh.setMatrixAt(idx++, dummy.matrix);
    }
  }
  imaSeatMesh.instanceMatrix.needsUpdate = true;
  imaSeatMesh.computeBoundingSphere();
  imaSeatMesh.castShadow = true;
  imaSeatMesh.receiveShadow = true;
  group.add(imaSeatMesh);

  // 7 Radial Stairways (Klimakes) on Ima Cavea
  const imaStepGeo = new THREE.BoxGeometry(1.15, imaDy * 0.54 + 0.1, imaDr * 0.54);
  const imaKlimakes = new THREE.InstancedMesh(
    imaStepGeo,
    mats.weatheredLimestone,
    imaRows * spokeCount * 2
  );
  let ikIdx = 0;
  for (let k = 0; k < spokeCount; k++) {
    const theta = Math.PI * 0.5 + ((k + 1) / (spokeCount + 1)) * Math.PI;
    for (let row = 0; row < imaRows; row++) {
      const r = imaR0 + row * imaDr;
      const y = imaY0 + row * imaDy;
      for (let sub = 0; sub < 2; sub++) {
        const rr = r + (sub - 0.25) * imaDr * 0.5;
        const yy = y + (sub - 0.25) * imaDy * 0.5 + 0.03;
        dummy.position.set(CX + Math.cos(theta) * rr, yy, CZ + Math.sin(theta) * rr);
        dummy.rotation.set(0, -theta + Math.PI * 0.5, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        imaKlimakes.setMatrixAt(ikIdx++, dummy.matrix);
      }
    }
  }
  imaKlimakes.instanceMatrix.needsUpdate = true;
  imaKlimakes.computeBoundingSphere();
  imaKlimakes.castShadow = true;
  imaKlimakes.receiveShadow = true;
  group.add(imaKlimakes);

  // Sloped limestone substructure underneath Ima Cavea
  const imaSubGeo = createWestSemiRing(
    [
      new THREE.Vector2(24.7, ORCH_Y - 0.4),
      new THREE.Vector2(24.7, imaY1 - 0.25),
      new THREE.Vector2(11.9, imaY0 - 0.3),
      new THREE.Vector2(11.9, ORCH_Y - 0.4),
      new THREE.Vector2(24.7, ORCH_Y - 0.4),
    ],
    56
  );
  const imaSub = new THREE.Mesh(imaSubGeo, mats.weatheredLimestone);
  imaSub.position.set(CX, 0, CZ);
  imaSub.receiveShadow = true;
  markStatic(imaSub);
  group.add(imaSub);

  // =========================================================================
  // 3. DIAZOMA WALKWAY (r = 25.5m, y = 21.4) + PODIUM WALL + 3 VOMITORIA
  // =========================================================================
  const diazomaGeo = createWestSemiRing(
    [
      new THREE.Vector2(26.6, 19.2),
      new THREE.Vector2(26.6, 21.4),
      new THREE.Vector2(24.5, 21.4),
      new THREE.Vector2(24.5, 19.2),
      new THREE.Vector2(26.6, 19.2),
    ],
    56
  );
  const diazoma = new THREE.Mesh(diazomaGeo, mats.marble);
  diazoma.position.set(CX, 0, CZ);
  diazoma.receiveShadow = true;
  markStatic(diazoma);
  group.add(diazoma);

  // Moulded podium wall backing the Diazoma (y = 21.4..22.85)
  const diazomaWallGeo = createWestSemiRing(
    [
      new THREE.Vector2(26.95, 21.35),
      new THREE.Vector2(26.95, 22.82),
      new THREE.Vector2(26.45, 22.82),
      new THREE.Vector2(26.45, 21.35),
      new THREE.Vector2(26.95, 21.35),
    ],
    56
  );
  const diazomaWall = new THREE.Mesh(diazomaWallGeo, mats.limestone);
  diazomaWall.position.set(CX, 0, CZ);
  diazomaWall.castShadow = true;
  diazomaWall.receiveShadow = true;
  markStatic(diazomaWall);
  group.add(diazomaWall);

  // 3 Vaulted Vomitoria Tunnel Portals along the Diazoma
  const vomAngles = [Math.PI * 0.76, Math.PI, Math.PI * 1.24];
  vomAngles.forEach((theta) => {
    const vx = CX + Math.cos(theta) * 26.85;
    const vz = CZ + Math.sin(theta) * 26.85;
    const rotY = -theta + Math.PI * 0.5;

    const portal = createArchwayWall(4.5, 4.1, 1.8, 2.5, 3.1, mats.limestone);
    portal.position.set(vx, 21.4, vz);
    portal.rotation.y = rotY;
    markStatic(portal);
    group.add(portal);

    // Recessed dark stone vaulted tunnel backing
    const tunnelBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 2.9, 3.6),
      mats.darkStone
    );
    tunnelBox.position.set(
      CX + Math.cos(theta) * 28.4,
      21.4 + 1.45,
      CZ + Math.sin(theta) * 28.4
    );
    tunnelBox.rotation.y = rotY;
    markStatic(tunnelBox);
    group.add(tunnelBox);

    // Crowning lintel cornice above the vomitorium portal
    const lintel = new THREE.Mesh(
      new THREE.BoxGeometry(4.9, 0.45, 2.15),
      mats.marble
    );
    lintel.position.set(vx, 25.55, vz);
    lintel.rotation.y = rotY;
    lintel.castShadow = true;
    markStatic(lintel);
    group.add(lintel);
  });

  // =========================================================================
  // 4. SUMMA CAVEA (14 ROWS, r = 26.8..39.5m, y = 22.0..30.5) HUGGING TERRAIN
  // =========================================================================
  const summaRows = 14;
  const summaR0 = 26.8;
  const summaR1 = 39.5;
  const summaDr = (summaR1 - summaR0) / (summaRows - 1);
  const summaSegs = 40;
  const summaDTheta = Math.PI / summaSegs;

  // Compute monotonically ascending row heights guaranteed clear of hillside terrain
  const summaRowY: number[] = [];
  for (let row = 0; row < summaRows; row++) {
    const r = summaR0 + row * summaDr;
    const linearY = 22.0 + (row / (summaRows - 1)) * (30.52 - 22.0);
    let maxArcTerr = linearY;
    for (let s = 0; s <= 16; s++) {
      const a = Math.PI * 0.5 + (s / 16) * Math.PI;
      const th = getTerrainHeight(CX + Math.cos(a) * r, CZ + Math.sin(a) * r);
      if (th + 0.35 > maxArcTerr) maxArcTerr = th + 0.35;
    }
    const prevY = row > 0 ? summaRowY[row - 1] + 0.32 : 21.65;
    summaRowY.push(Math.min(30.58, Math.max(linearY, maxArcTerr, prevY)));
  }

  const summaSeatGeo = createUnitSeatTierGeometry(summaDr + 0.14, 0.68);
  const summaSeatMesh = new THREE.InstancedMesh(
    summaSeatGeo,
    mats.marble,
    summaRows * summaSegs
  );
  let ssIdx = 0;
  for (let row = 0; row < summaRows; row++) {
    const r = summaR0 + row * summaDr;
    const y = summaRowY[row];
    const chordW = 2 * r * Math.sin(summaDTheta * 0.5) + 0.16;

    for (let s = 0; s < summaSegs; s++) {
      const theta = Math.PI * 0.5 + (s + 0.5) * summaDTheta;
      dummy.position.set(CX + Math.cos(theta) * r, y, CZ + Math.sin(theta) * r);
      dummy.rotation.set(0, -theta + Math.PI * 0.5, 0);
      dummy.scale.set(chordW, 1, 1);
      dummy.updateMatrix();
      summaSeatMesh.setMatrixAt(ssIdx++, dummy.matrix);
    }
  }
  summaSeatMesh.instanceMatrix.needsUpdate = true;
  summaSeatMesh.computeBoundingSphere();
  summaSeatMesh.castShadow = true;
  summaSeatMesh.receiveShadow = true;
  group.add(summaSeatMesh);

  // 7 Radial Stairways (Klimakes) on Summa Cavea
  const summaStepGeo = new THREE.BoxGeometry(1.25, 0.44, summaDr * 0.54);
  const summaKlimakes = new THREE.InstancedMesh(
    summaStepGeo,
    mats.weatheredLimestone,
    summaRows * spokeCount * 2
  );
  let skIdx = 0;
  for (let k = 0; k < spokeCount; k++) {
    const theta = Math.PI * 0.5 + ((k + 1) / (spokeCount + 1)) * Math.PI;
    for (let row = 0; row < summaRows; row++) {
      const r = summaR0 + row * summaDr;
      const y = summaRowY[row];
      const nextY = row < summaRows - 1 ? summaRowY[row + 1] : y + 0.5;
      const dyStep = (nextY - y) * 0.5;

      for (let sub = 0; sub < 2; sub++) {
        const rr = r + (sub - 0.25) * summaDr * 0.5;
        const yy = y + sub * dyStep + 0.03;
        dummy.position.set(CX + Math.cos(theta) * rr, yy, CZ + Math.sin(theta) * rr);
        dummy.rotation.set(0, -theta + Math.PI * 0.5, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        summaKlimakes.setMatrixAt(skIdx++, dummy.matrix);
      }
    }
  }
  summaKlimakes.instanceMatrix.needsUpdate = true;
  summaKlimakes.computeBoundingSphere();
  summaKlimakes.castShadow = true;
  summaKlimakes.receiveShadow = true;
  group.add(summaKlimakes);

  // Limestone substructure underneath Summa Cavea
  const summaSubPoints: THREE.Vector2[] = [
    new THREE.Vector2(39.8, 28.0),
    new THREE.Vector2(39.8, summaRowY[summaRows - 1] - 0.25),
  ];
  for (let row = summaRows - 2; row >= 0; row -= 3) {
    summaSubPoints.push(
      new THREE.Vector2(summaR0 + row * summaDr, summaRowY[row] - 0.3)
    );
  }
  summaSubPoints.push(
    new THREE.Vector2(26.6, 21.6),
    new THREE.Vector2(26.6, 19.2),
    new THREE.Vector2(39.8, 28.0)
  );
  const summaSubGeo = createWestSemiRing(summaSubPoints, 56);
  const summaSub = new THREE.Mesh(summaSubGeo, mats.weatheredLimestone);
  summaSub.position.set(CX, 0, CZ);
  summaSub.receiveShadow = true;
  markStatic(summaSub);
  group.add(summaSub);

  // North & South Analemma Retaining Walls closing the cavea ends along x = -12 (grounded to y = 11.0)
  [-1, 1].forEach((side) => {
    const analemmaShape = new THREE.Shape();
    analemmaShape.moveTo(11.8, -3.0);
    analemmaShape.lineTo(42.7, -3.0);
    analemmaShape.lineTo(42.7, 21.8);
    analemmaShape.lineTo(39.8, 16.8);
    analemmaShape.lineTo(25.5, 7.6);
    analemmaShape.lineTo(11.8, 1.2);
    analemmaShape.closePath();

    const aGeo = new THREE.ExtrudeGeometry(analemmaShape, {
      depth: 1.4,
      bevelEnabled: false,
    });
    aGeo.translate(0, 0, -0.7);
    aGeo.rotateY(side > 0 ? -Math.PI / 2 : Math.PI / 2);

    const analemma = new THREE.Mesh(aGeo, mats.limestone);
    analemma.position.set(CX, ORCH_Y, CZ);
    analemma.castShadow = true;
    analemma.receiveShadow = true;
    markStatic(analemma);
    group.add(analemma);
  });

  // =========================================================================
  // 5. CROWNING IONIC PORTICO, EXTERIOR ASHLAR DRUM WALL & VELARIUM MASTS
  // =========================================================================
  const rimY = 30.6;
  const drumBottomY = 11.0;

  // Full ground-reaching semicircular exterior ashlar drum wall (r = 41.7..42.9, y = 11.0..30.6)
  const outerDrumGeo = createWestSemiRing(
    [
      new THREE.Vector2(42.9, drumBottomY),
      new THREE.Vector2(42.9, rimY),
      new THREE.Vector2(42.76, rimY),
      new THREE.Vector2(42.76, 28.62),
      new THREE.Vector2(41.7, 28.62),
      new THREE.Vector2(41.7, drumBottomY),
      new THREE.Vector2(42.9, drumBottomY),
    ],
    64
  );
  const outerDrum = new THREE.Mesh(outerDrumGeo, mats.limestone);
  outerDrum.position.set(CX, 0, CZ);
  outerDrum.castShadow = true;
  outerDrum.receiveShadow = true;
  markStatic(outerDrum);
  group.add(outerDrum);

  // 17 radial exterior vertical buttress pilasters around the entire semicircular perimeter
  const buttressCount = 17;
  const buttressH = rimY - drumBottomY;
  const buttressGeo = new THREE.BoxGeometry(1.15, buttressH, 0.95);
  const buttressInst = new THREE.InstancedMesh(
    buttressGeo,
    mats.weatheredLimestone,
    buttressCount
  );
  for (let i = 0; i < buttressCount; i++) {
    const theta = Math.PI * 0.5 + (i / (buttressCount - 1)) * Math.PI;
    dummy.position.set(
      CX + Math.cos(theta) * 43.0,
      drumBottomY + buttressH * 0.5,
      CZ + Math.sin(theta) * 43.0
    );
    dummy.rotation.set(0, -theta, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    buttressInst.setMatrixAt(i, dummy.matrix);
  }
  buttressInst.instanceMatrix.needsUpdate = true;
  buttressInst.computeBoundingSphere();
  buttressInst.castShadow = true;
  buttressInst.receiveShadow = true;
  group.add(buttressInst);

  const porticoDeckGeo = createWestSemiRing(
    [
      new THREE.Vector2(42.7, 28.6),
      new THREE.Vector2(42.7, rimY),
      new THREE.Vector2(39.5, rimY),
      new THREE.Vector2(39.5, 28.6),
      new THREE.Vector2(42.7, 28.6),
    ],
    64
  );
  const porticoDeck = new THREE.Mesh(porticoDeckGeo, mats.marble);
  porticoDeck.position.set(CX, 0, CZ);
  porticoDeck.receiveShadow = true;
  markStatic(porticoDeck);
  group.add(porticoDeck);

  // Rear curved enclosure wall behind the Ionic colonnade (r = 42.1..42.8, y = 30.6..35.6)
  const rearWallGeo = createWestSemiRing(
    [
      new THREE.Vector2(42.75, rimY),
      new THREE.Vector2(42.75, rimY + 5.1),
      new THREE.Vector2(42.0, rimY + 5.1),
      new THREE.Vector2(42.0, rimY),
      new THREE.Vector2(42.75, rimY),
    ],
    64
  );
  const rearWall = new THREE.Mesh(rearWallGeo, mats.limestone);
  rearWall.position.set(CX, 0, CZ);
  rearWall.castShadow = true;
  rearWall.receiveShadow = true;
  markStatic(rearWall);
  group.add(rearWall);

  // Semicircular Ionic Colonnade along the top rim (25 columns at r = 40.3m, y = 30.6)
  const ionicCount = 25;
  const ionicSpecs: ColumnSpec[] = [];
  for (let i = 0; i < ionicCount; i++) {
    const theta = Math.PI * 0.5 + (i / (ionicCount - 1)) * Math.PI;
    ionicSpecs.push({
      x: CX + Math.cos(theta) * 40.3,
      y: rimY,
      z: CZ + Math.sin(theta) * 40.3,
      rotationY: -theta + Math.PI * 0.5,
    });
  }
  placeInstancedColonnade(
    group,
    ionicSpecs,
    'ionic',
    4.7,
    0.28,
    mats.marble,
    registry,
    true
  );

  // Curved Portico Entablature Ring & Terracotta Roof Overhang
  const porticoEntabGeo = createWestSemiRing(
    [
      new THREE.Vector2(42.85, rimY + 4.7),
      new THREE.Vector2(42.85, rimY + 5.45),
      new THREE.Vector2(39.75, rimY + 5.45),
      new THREE.Vector2(39.75, rimY + 4.7),
      new THREE.Vector2(42.85, rimY + 4.7),
    ],
    64
  );
  const porticoEntab = new THREE.Mesh(porticoEntabGeo, mats.limestone);
  porticoEntab.position.set(CX, 0, CZ);
  porticoEntab.castShadow = true;
  porticoEntab.receiveShadow = true;
  markStatic(porticoEntab);
  group.add(porticoEntab);

  const porticoRoofGeo = createWestSemiRing(
    [
      new THREE.Vector2(43.25, rimY + 5.45),
      new THREE.Vector2(43.25, rimY + 6.4),
      new THREE.Vector2(38.9, rimY + 5.85),
      new THREE.Vector2(38.9, rimY + 5.42),
      new THREE.Vector2(43.25, rimY + 5.45),
    ],
    64
  );
  const porticoRoof = new THREE.Mesh(porticoRoofGeo, mats.terracotta);
  porticoRoof.position.set(CX, 0, CZ);
  porticoRoof.castShadow = true;
  porticoRoof.receiveShadow = true;
  markStatic(porticoRoof);
  group.add(porticoRoof);

  // Tall Timber Velarium Sun-Awning Masts + Inward Spars + Crimson Awning Bands
  const mastCount = 13;
  const mastGeo = new THREE.CylinderGeometry(0.11, 0.17, 7.2, 8);
  const mastInst = new THREE.InstancedMesh(mastGeo, mats.darkWood, mastCount);

  const sparGeo = new THREE.CylinderGeometry(0.06, 0.08, 7.6, 6);
  sparGeo.rotateZ(-Math.PI * 0.39); // Angled downward & inward over Summa Cavea
  const sparInst = new THREE.InstancedMesh(sparGeo, mats.darkWood, mastCount);

  const crimsonParts: THREE.BufferGeometry[] = [];
  const linenParts: THREE.BufferGeometry[] = [];

  for (let m = 0; m < mastCount; m++) {
    const theta = Math.PI * 0.5 + (m / (mastCount - 1)) * Math.PI;
    const mx = CX + Math.cos(theta) * 42.6;
    const mz = CZ + Math.sin(theta) * 42.6;

    dummy.position.set(mx, rimY + 7.2, mz);
    dummy.rotation.set(0, -theta, 0.08);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    mastInst.setMatrixAt(m, dummy.matrix);

    // Radial spar projecting inward over Summa Cavea rim
    dummy.position.set(
      CX + Math.cos(theta) * 38.6,
      rimY + 8.75,
      CZ + Math.sin(theta) * 38.6
    );
    dummy.rotation.set(0, -theta, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    sparInst.setMatrixAt(m, dummy.matrix);

    if (m < mastCount - 1) {
      const nextTheta = Math.PI * 0.5 + ((m + 1) / (mastCount - 1)) * Math.PI;
      const bandGeo = createVelariumBandGeometry(
        theta + 0.008,
        nextTheta - 0.008,
        41.4,
        35.4,
        rimY + 9.4,
        rimY + 7.5
      );
      if (m % 2 === 0) {
        crimsonParts.push(bandGeo);
      } else {
        linenParts.push(bandGeo);
      }
    }
  }
  mastInst.instanceMatrix.needsUpdate = true;
  mastInst.computeBoundingSphere();
  mastInst.castShadow = true;
  group.add(mastInst);

  sparInst.instanceMatrix.needsUpdate = true;
  sparInst.computeBoundingSphere();
  sparInst.castShadow = true;
  group.add(sparInst);

  const mergedCrimson = BufferGeometryUtils.mergeGeometries(crimsonParts);
  if (mergedCrimson) {
    const velariumCrimson = new THREE.Mesh(mergedCrimson, mats.crimsonBanner);
    velariumCrimson.castShadow = true;
    velariumCrimson.receiveShadow = true;
    markStatic(velariumCrimson);
    group.add(velariumCrimson);
  }
  const mergedLinen = BufferGeometryUtils.mergeGeometries(linenParts);
  if (mergedLinen) {
    const velariumLinen = new THREE.Mesh(mergedLinen, mats.linenAwning);
    velariumLinen.castShadow = true;
    velariumLinen.receiveShadow = true;
    markStatic(velariumLinen);
    group.add(velariumLinen);
  }

  // =========================================================================
  // 6. 2-STORY ROMAN SCAENAE FRONS (STAGE BUILDING: x = +3.5..+11.5, z = 116..154)
  // =========================================================================
  const stageY = 15.4;
  const stageH = stageY - ORCH_Y; // 1.4m

  // Elevated Marble Pulpitum Stage Platform (x = +3.5..+9.7, z = 117.5..152.5, deepened to y = 8.5)
  const pulpitumBaseH = stageY - 0.05 - 8.5;
  const pulpitumBase = new THREE.Mesh(
    new THREE.BoxGeometry(6.3, pulpitumBaseH, 35.0),
    mats.limestone
  );
  pulpitumBase.position.set(6.65, 8.5 + pulpitumBaseH * 0.5, CZ);
  pulpitumBase.castShadow = true;
  pulpitumBase.receiveShadow = true;
  markStatic(pulpitumBase);
  group.add(pulpitumBase);

  const pulpitumDeck = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.14, 35.2),
    mats.marble
  );
  pulpitumDeck.position.set(6.65, stageY - 0.05, CZ);
  pulpitumDeck.receiveShadow = true;
  markStatic(pulpitumDeck);
  group.add(pulpitumDeck);

  // Warm timber acting stage inlay
  const stagePlanks = new THREE.Mesh(
    new THREE.BoxGeometry(4.8, 0.03, 32.0),
    mats.darkWood
  );
  stagePlanks.position.set(6.8, stageY + 0.015, CZ);
  stagePlanks.receiveShadow = true;
  markStatic(stagePlanks);
  group.add(stagePlanks);

  // Twin Front Stage Stairs (North z = 123.5 & South z = 146.5)
  [-11.5, 11.5].forEach((dz) => {
    createTerracedStaircase(group, registry, {
      startX: 1.8,
      startY: 14.03,
      startZ: CZ + dz,
      endX: 3.6,
      endY: 15.42,
      endZ: CZ + dz,
      width: 3.2,
      stepCount: 7,
      material: mats.marble,
      cheeksMaterial: mats.limestone,
      priority: 4,
    });
  });

  // Decorated Hyposcaenium Niches along West Pulpitum Face (x = +3.45, z = 126..144)
  const hypoNiches = 5;
  for (let n = 0; n < hypoNiches; n++) {
    const nz = CZ + (n - 2) * 3.4;
    const isRound = n % 2 === 1;
    const nicheBack = new THREE.Mesh(
      isRound
        ? new THREE.CylinderGeometry(0.62, 0.62, 1.05, 12, 1, false, Math.PI, Math.PI)
        : new THREE.BoxGeometry(0.28, 1.05, 1.4),
      mats.porphyryMarble
    );
    nicheBack.position.set(3.48, ORCH_Y + 0.65, nz);
    markStatic(nicheBack);
    group.add(nicheBack);

    // Pilasters framing each niche
    [-0.95, 0.95].forEach((pDz) => {
      const pil = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 1.25, 0.24),
        mats.polishedMarble
      );
      pil.position.set(3.42, ORCH_Y + 0.7, nz + pDz);
      markStatic(pil);
      group.add(pil);
    });
  }

  // Main Scaenae Frons Backing Wall (x = +10.5, z = 116..154, height = 10.6m)
  const scaenaWallX = 10.5;
  const scaenaWallH = 10.6;

  // Central Porta Regia Royal Archway (z = 135, clear portal 4.4m x 4.1m above stage)
  const portaRegia = createArchwayWall(
    7.0,
    scaenaWallH,
    1.6,
    4.4,
    5.5,
    mats.limestone
  );
  portaRegia.position.set(scaenaWallX, ORCH_Y, CZ);
  portaRegia.rotation.y = Math.PI / 2;
  markStatic(portaRegia);
  group.add(portaRegia);

  // North & South Portae Hospitales (z = 125 & z = 145)
  [-10.0, 10.0].forEach((dz) => {
    const portaHosp = createArchwayWall(
      5.2,
      scaenaWallH,
      1.6,
      3.0,
      4.9,
      mats.limestone
    );
    portaHosp.position.set(scaenaWallX, ORCH_Y, CZ + dz);
    portaHosp.rotation.y = Math.PI / 2;
    markStatic(portaHosp);
    group.add(portaHosp);
  });

  // Intermediate piers & outer wing wall segments of the backing wall
  const wallBlocks: Array<[number, number]> = [
    [119.2, 6.4],
    [129.55, 3.9],
    [140.45, 3.9],
    [150.8, 6.4],
  ];
  wallBlocks.forEach(([wz, wWidth]) => {
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, scaenaWallH, wWidth),
      mats.limestone
    );
    block.position.set(scaenaWallX, ORCH_Y + scaenaWallH * 0.5, wz);
    block.castShadow = true;
    block.receiveShadow = true;
    markStatic(block);
    group.add(block);
  });

  // Scaenae Frons Ashlar Retaining Foundation Wall down to y = 8.5
  const scaenaSubH = ORCH_Y + 0.05 - 8.5;
  const scaenaSub = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, scaenaSubH, 38.8),
    mats.weatheredLimestone
  );
  scaenaSub.position.set(scaenaWallX, 8.5 + scaenaSubH * 0.5, CZ);
  scaenaSub.castShadow = true;
  scaenaSub.receiveShadow = true;
  markStatic(scaenaSub);
  group.add(scaenaSub);

  // Versurae Side Wing Walls enclosing North (z = 116.5) & South (z = 153.5) ends of stage (deepened to y = 8.5)
  [-1, 1].forEach((side) => {
    const versura = new THREE.Mesh(
      new THREE.BoxGeometry(8.0, scaenaWallH - 0.8, 1.5),
      mats.limestone
    );
    versura.position.set(7.5, ORCH_Y + (scaenaWallH - 0.8) * 0.5, CZ + side * 18.6);
    versura.castShadow = true;
    versura.receiveShadow = true;
    markStatic(versura);
    group.add(versura);

    const versuraSub = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, scaenaSubH, 2.3),
      mats.weatheredLimestone
    );
    versuraSub.position.set(7.5, 8.5 + scaenaSubH * 0.5, CZ + side * 18.6);
    versuraSub.castShadow = true;
    versuraSub.receiveShadow = true;
    markStatic(versuraSub);
    group.add(versuraSub);
  });

  // Lower-Tier Corinthian Columns (Story 1: y = 15.9..19.9) on projecting Marble Plinths
  const colZPositions = [118.6, 122.6, 127.4, 132.2, 137.8, 142.6, 147.4, 151.4];
  const story1Specs: ColumnSpec[] = [];
  const story2Specs: ColumnSpec[] = [];

  colZPositions.forEach((cz) => {
    // Central royal bay projects slightly further West toward cavea
    const isRoyal = Math.abs(cz - CZ) < 4.0;
    const cx = isRoyal ? 8.05 : 8.55;

    // Marble pedestal plinth under each Story 1 column
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.5, 1.15),
      mats.marble
    );
    plinth.position.set(cx, stageY + 0.25, cz);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    markStatic(plinth);
    group.add(plinth);

    story1Specs.push({ x: cx, y: stageY + 0.5, z: cz });
    story2Specs.push({ x: cx, y: stageY + 5.25, z: cz });
  });

  placeInstancedColonnade(
    group,
    story1Specs,
    'corinthian',
    4.0,
    0.3,
    mats.polishedMarble,
    registry,
    true
  );
  placeInstancedColonnade(
    group,
    story2Specs,
    'corinthian',
    3.3,
    0.25,
    mats.polishedMarble,
    registry,
    false
  );

  // Story 1 Entablatures & Projecting Aedicula Cornices (y = 19.9..20.65)
  const entab1 = createEntablature(35.0, 2.3, 0.75, mats.marble);
  entab1.position.set(9.0, stageY + 4.5, CZ);
  entab1.rotation.y = Math.PI / 2;
  markStatic(entab1);
  group.add(entab1);

  // Story 1 triangular pediment directly crowning Porta Regia
  const royalPed1 = createPediment(6.4, 1.4, 0.95, mats.polishedMarble, mats.porphyryMarble);
  royalPed1.position.set(8.6, stageY + 5.25, CZ);
  royalPed1.rotation.y = Math.PI / 2;
  markStatic(royalPed1);
  group.add(royalPed1);

  // 2 Lower-Story Marble Toga Statues flanking Porta Regia (z = 129.8 & z = 140.2)
  [-5.2, 5.2].forEach((dz) => {
    createStatuePlinth(
      9.25,
      stageY,
      CZ + dz,
      0.72,
      mats,
      group,
      true,
      registry
    );
  });

  // 3 Deep Recessed Niches on Story 2 holding Marble Toga Statues (z = 125, 135, 145)
  [-10.0, 0.0, 10.0].forEach((dz) => {
    const nz = CZ + dz;
    // Recessed dark porphyry/limestone niche frame backed into the scaena wall
    const nicheBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 3.1, 2.6),
      mats.porphyryMarble
    );
    nicheBack.position.set(9.75, stageY + 6.95, nz);
    nicheBack.receiveShadow = true;
    markStatic(nicheBack);
    group.add(nicheBack);

    // Niche marble sill
    const sill = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.28, 2.9),
      mats.marble
    );
    sill.position.set(9.2, stageY + 5.38, nz);
    markStatic(sill);
    group.add(sill);

    createStatuePlinth(
      9.1,
      stageY + 5.52,
      nz,
      0.56,
      mats,
      group,
      true
    );
  });

  // Story 2 Entablature (y = 23.95..24.65) + Alternating Triangular & Semicircular Pediments
  const entab2 = createEntablature(36.0, 2.3, 0.7, mats.marble);
  entab2.position.set(9.0, stageY + 8.55, CZ);
  entab2.rotation.y = Math.PI / 2;
  markStatic(entab2);
  group.add(entab2);

  // Triangular pediments over Central Royal bay (z = 135) and Outer Wing bays (z = 120.5, 149.5)
  [
    { dz: 0, w: 6.6, h: 1.05, x: 8.6 },
    { dz: -14.4, w: 5.0, h: 0.9, x: 9.0 },
    { dz: 14.4, w: 5.0, h: 0.9, x: 9.0 },
  ].forEach((p) => {
    const tri = createPediment(p.w, 1.35, p.h, mats.polishedMarble, mats.porphyryMarble);
    tri.position.set(p.x, stageY + 9.25, CZ + p.dz);
    tri.rotation.y = Math.PI / 2;
    markStatic(tri);
    group.add(tri);
  });

  // Semicircular segmental lunette pediments alternating over the Hospitales bays (z = 125 & z = 145)
  [-10.0, 10.0].forEach((dz) => {
    const semiPed = createSemicircularPediment(
      4.6,
      1.3,
      mats.polishedMarble,
      mats.serpentineMarble
    );
    semiPed.position.set(9.0, stageY + 9.25, CZ + dz);
    semiPed.rotation.y = Math.PI / 2;
    semiPed.scale.set(1, 0.45, 1);
    markStatic(semiPed);
    group.add(semiPed);
  });

  // Pitched Terracotta Roof crowning the Scaenae Frons (x = +8.2..+11.7, z = 115.6..154.4)
  const scaenaRoofShape = new THREE.Shape();
  scaenaRoofShape.moveTo(-1.9, 0);
  scaenaRoofShape.lineTo(1.9, 0);
  scaenaRoofShape.lineTo(0, 0.95);
  scaenaRoofShape.closePath();
  const scaenaRoofGeo = new THREE.ExtrudeGeometry(scaenaRoofShape, {
    depth: 39.2,
    bevelEnabled: false,
  });
  scaenaRoofGeo.translate(0, 0, -19.6);
  const scaenaRoof = new THREE.Mesh(scaenaRoofGeo, mats.terracotta);
  scaenaRoof.position.set(10.0, ORCH_Y + scaenaWallH, CZ);
  scaenaRoof.castShadow = true;
  scaenaRoof.receiveShadow = true;
  markStatic(scaenaRoof);
  group.add(scaenaRoof);

  // 4 Bronze Braziers lighting the Pulpitum Stage
  [
    [7.4, CZ - 3.4],
    [7.4, CZ + 3.4],
    [4.2, CZ - 15.2],
    [4.2, CZ + 15.2],
  ].forEach(([bx, bz]) => {
    createBronzeBrazier(
      new THREE.Vector3(bx, stageY + 0.02, bz),
      0.95,
      mats,
      registry,
      group
    );
  });

  // =========================================================================
  // 7. WALKABLE SURFACES, COLLIDERS & LANDMARK PIN
  // =========================================================================
  // Semicircular Orchestra & East Proskenion Apron (y = 14.03)
  registry.addWalkable({
    minX: CX - 12.0,
    maxX: 3.7,
    minZ: CZ - 13.5,
    maxZ: CZ + 13.5,
    priority: 2,
    getHeight: (x, z) => {
      if (x >= CX) return 14.03;
      return Math.hypot(x - CX, z - CZ) <= 11.7 ? 14.03 : null;
    },
  });

  // Pulpitum Stage (y = 15.42)
  registry.addFlatWalkable(3.5, 9.7, 117.5, 152.5, 15.42, 3);

  // North Approach Path (x: -4..+6, z: 105..122, y = 14.03)
  registry.addFlatWalkable(-4, 6, 105, 122, 14.03, 2);

  // Walkable Cavea (Ima Cavea + Diazoma + Summa Cavea + Upper Portico)
  registry.addWalkable({
    minX: CX - 42.5,
    maxX: CX,
    minZ: CZ - 42.5,
    maxZ: CZ + 42.5,
    priority: 2,
    getHeight: (x, z) => {
      if (x > CX) return null;
      const dist = Math.hypot(x - CX, z - CZ);
      if (dist >= 12.0 && dist <= 24.5) {
        const t = (dist - imaR0) / (imaR1 - imaR0);
        return imaY0 + t * (imaY1 - imaY0) + 0.05;
      }
      if (dist > 24.5 && dist < 26.6) {
        return 21.4;
      }
      if (dist >= 26.6 && dist <= 39.6) {
        const fRow = Math.max(
          0,
          Math.min(summaRows - 1, ((dist - summaR0) / (summaR1 - summaR0)) * (summaRows - 1))
        );
        const r0 = Math.floor(fRow);
        const r1 = Math.min(summaRows - 1, r0 + 1);
        const frac = fRow - r0;
        return summaRowY[r0] * (1 - frac) + summaRowY[r1] * frac + 0.05;
      }
      if (dist > 39.6 && dist <= 42.0) {
        return rimY;
      }
      return null;
    },
  });

  // Colliders: Scaenae Frons backing wall & Versurae side wings (down to valley foundation y = 8.5)
  registry.addBoxCollider(9.7, 11.6, 8.5, ORCH_Y + scaenaWallH, 116.0, 154.0);
  registry.addBoxCollider(3.5, 11.6, 8.5, ORCH_Y + scaenaWallH, 115.6, 117.4);
  registry.addBoxCollider(3.5, 11.6, 8.5, ORCH_Y + scaenaWallH, 152.6, 154.4);

  // Pulpitum Front Retaining Wall Colliders (leaving North & South stage staircases open!)
  registry.addBoxCollider(3.2, 3.8, 8.5, stageY, 117.5, 121.7);
  registry.addBoxCollider(3.2, 3.8, 8.5, stageY, 125.3, 144.7);
  registry.addBoxCollider(3.2, 3.8, 8.5, stageY, 148.3, 152.5);

  // Analemma Side Retaining Walls (x = -12)
  registry.addBoxCollider(-12.9, -11.2, 11.0, 36.0, 92.6, 122.9);
  registry.addBoxCollider(-12.9, -11.2, 11.0, 36.0, 147.1, 177.4);

  // Upper Portico Rear Enclosure & Exterior Drum Wall Colliders (r = 42.65m, y = 11.0..35.8)
  const outerColSegs = 84;
  for (let i = 0; i <= outerColSegs; i++) {
    const a = Math.PI * 0.5 + (i / outerColSegs) * Math.PI;
    registry.addCylCollider(
      CX + Math.cos(a) * 42.65,
      CZ + Math.sin(a) * 42.65,
      0.95,
      11.0,
      rimY + 5.2
    );
  }

  registry.landmarkPins.theater = new THREE.Vector3(-12, 34, 135);

  scene.add(group);
  return group;
}
