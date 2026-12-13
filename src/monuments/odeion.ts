import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import type { WorldRegistry } from '../types';
import { getMaterialLibrary } from '../core/materials';
import {
  createArchwayWall,
  createBronzeBrazier,
  createEntablature,
  createPediment,
  createTerracedStaircase,
  placeInstancedColonnade,
  type ColumnSpec,
} from '../core/architectureKit';

const CX = -22;
const CZ = 68;
const FLOOR_Y = 15.0;

/**
 * Creates a watertight semicircular hollow cylindrical ring (LatheGeometry) covering the West half (x <= 0).
 * Profile points must wind clockwise in (r, y) from outer-bottom -> outer-top -> inner-top -> inner-bottom.
 */
function createWestSemiRing(
  profile: THREE.Vector2[],
  segments = 48
): THREE.BufferGeometry {
  const geo = new THREE.LatheGeometry(profile, segments, Math.PI, Math.PI);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a single sculpted marble seating tier block (tread + recessed riser molding) of unit width (1.0m) along X.
 */
function createUnitSeatTierGeometry(depth: number, rise: number): THREE.BufferGeometry {
  const riserH = rise * 0.82;
  const treadH = rise * 0.24;

  const riser = new THREE.BoxGeometry(1.0, riserH, depth * 0.86);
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
 * Builds the East roof deck (x = -22..-11.3, z = 43.2..92.8) with a semicircular r = 8.5m acoustic oculus cutout,
 * sloped cleanly from y = 30.85 at the oculus rim & center gable down to y = 27.55 along the North/South eaves.
 */
function createEastRoofWithOculus(
  oculusRadius: number,
  topY: number,
  eaveY: number,
  thickness: number
): THREE.BufferGeometry {
  const eastX = -11.3 - CX; // +10.7m relative to CX
  const halfZ = 24.8; // z = 43.2..92.8 -> -24.8..+24.8 relative to CZ

  // Shape in (x, -z) plane before rotating -PI/2 around X
  const shape = new THREE.Shape();
  shape.moveTo(0, halfZ);
  shape.lineTo(oculusRadius, halfZ);
  shape.lineTo(eastX, halfZ);
  shape.lineTo(eastX, 0);
  shape.lineTo(eastX, -halfZ);
  shape.lineTo(oculusRadius, -halfZ);
  shape.lineTo(0, -halfZ);
  shape.lineTo(0, -oculusRadius);
  shape.absarc(0, 0, oculusRadius, -Math.PI / 2, Math.PI / 2, false);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 32,
  });
  // After rotateX(-PI/2): local X -> +X, local Y -> -Z, local Z -> +Y
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i);
    const ly = pos.getY(i); // 0 (bottom) or thickness (top)
    const lz = pos.getZ(i);
    const absZ = Math.abs(lz);

    // Every point on the r = oculusRadius arc and the central East ridge (lx >= R, z = 0) stays flat at topY;
    // outer eaves along z = +/-halfZ descend cleanly to eaveY.
    const zInner =
      lx < oculusRadius
        ? Math.sqrt(Math.max(0, oculusRadius * oculusRadius - lx * lx))
        : 0;
    const tSlope = Math.max(0, Math.min(1, (absZ - zInner) / (halfZ - zInner)));
    const targetBottomY = topY - tSlope * (topY - eaveY);

    pos.setY(i, targetBottomY + ly);
  }
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

export function buildOdeion(scene: THREE.Scene, registry: WorldRegistry): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KibyraOdeion';

  const mats = getMaterialLibrary();
  const dummy = new THREE.Object3D();

  // Ensure zero z-fighting on the 11m Medusa Mosaic material
  mats.medusaMosaic.polygonOffset = true;
  mats.medusaMosaic.polygonOffsetFactor = -2;
  mats.medusaMosaic.polygonOffsetUnits = -2;

  const markStatic = (obj: THREE.Object3D): void => {
    obj.matrixAutoUpdate = false;
    obj.updateMatrix();
  };

  // =========================================================================
  // 1. STYLOBATE PLATFORM, ORCHESTRA PAVING & STEPPED APPROACH STAIRCASE
  // =========================================================================
  // Deepened semicircular outer foundation ring (under drum and seating perimeter)
  const drumBaseGeo = createWestSemiRing(
    [
      new THREE.Vector2(25.5, FLOOR_Y - 3.5),
      new THREE.Vector2(25.5, FLOOR_Y + 0.03),
      new THREE.Vector2(23.2, FLOOR_Y + 0.03),
      new THREE.Vector2(23.2, FLOOR_Y - 3.5),
      new THREE.Vector2(25.5, FLOOR_Y - 3.5),
    ],
    48
  );
  const drumBaseMesh = new THREE.Mesh(drumBaseGeo, mats.weatheredLimestone);
  drumBaseMesh.position.set(CX, 0, CZ);
  drumBaseMesh.receiveShadow = true;
  drumBaseMesh.castShadow = true;
  markStatic(drumBaseMesh);
  group.add(drumBaseMesh);

  // Portico stylobate platform (x = -12.0..-6.2, z = 53.5..82.5, y = FLOOR_Y-3.2..FLOOR_Y+0.03)
  const porticoStylobate = new THREE.Mesh(
    new THREE.BoxGeometry(6.0, 3.23, 29.2),
    mats.limestone
  );
  porticoStylobate.position.set(-9.1, FLOOR_Y - 1.585, CZ);
  porticoStylobate.receiveShadow = true;
  porticoStylobate.castShadow = true;
  markStatic(porticoStylobate);
  group.add(porticoStylobate);

  // Portico marble paving surface (y = 15.03 top)
  const porticoPaving = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 0.05, 28.4),
    mats.marble
  );
  porticoPaving.position.set(-9.1, FLOOR_Y + 0.015, CZ);
  porticoPaving.receiveShadow = true;
  markStatic(porticoPaving);
  group.add(porticoPaving);

  // Wing stylobate bases (North & South flanks x = -22.2..-11.6, deepened to FLOOR_Y-3.2)
  [-1, 1].forEach((side) => {
    const wingBase = new THREE.Mesh(
      new THREE.BoxGeometry(11.4, 3.23, 16.5),
      mats.weatheredLimestone
    );
    wingBase.position.set(-16.9, FLOOR_Y - 1.585, CZ + side * 16.8);
    wingBase.receiveShadow = true;
    markStatic(wingBase);
    group.add(wingBase);
  });

  // Orchestra & parodoi floor paving (y = 15.015 top, cleanly below 15.04 Medusa mosaic)
  const orchCircleFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(8.7, 8.7, 0.55, 48),
    mats.marble
  );
  orchCircleFloor.position.set(CX, FLOOR_Y - 0.26, CZ);
  orchCircleFloor.receiveShadow = true;
  markStatic(orchCircleFloor);
  group.add(orchCircleFloor);

  const orchEastFloor = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 0.55, 21.8),
    mats.marble
  );
  orchEastFloor.position.set(-16.8, FLOOR_Y - 0.26, CZ);
  orchEastFloor.receiveShadow = true;
  markStatic(orchEastFloor);
  group.add(orchEastFloor);

  // Wide paved limestone East Forecourt (x = -4.2..+2.2, z = 54..82, thickness 2.4m, top y = 14.96)
  const forecourtBase = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 2.32, 28.0),
    mats.limestone
  );
  forecourtBase.position.set(-1.0, 14.96 - 0.08 - 1.16, CZ);
  forecourtBase.receiveShadow = true;
  forecourtBase.castShadow = true;
  markStatic(forecourtBase);
  group.add(forecourtBase);

  const forecourtPaving = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.08, 28.0),
    mats.romanPaving
  );
  forecourtPaving.position.set(-1.0, 14.96 - 0.04, CZ);
  forecourtPaving.receiveShadow = true;
  markStatic(forecourtPaving);
  group.add(forecourtPaving);
  registry.addFlatWalkable(-4.2, 2.2, 54, 82, 14.98, 2);

  // Stepped approach staircase on East plaza (x = -1.5 up to x = -7.2, width 18m)
  createTerracedStaircase(group, registry, {
    startX: -1.5,
    startY: 14.95,
    startZ: CZ,
    endX: -7.2,
    endY: 15.05,
    endZ: CZ,
    width: 18,
    stepCount: 6,
    material: mats.limestone,
    cheeksMaterial: mats.weatheredLimestone,
    priority: 1,
  });

  // =========================================================================
  // 2. GRAND 9-COLUMN CORINTHIAN ENTRANCE PORTICO (STOA) AT x = -7.5
  // =========================================================================
  const porticoCols: ColumnSpec[] = [];
  for (let i = 0; i < 9; i++) {
    porticoCols.push({
      x: -7.5,
      y: FLOOR_Y + 0.03,
      z: CZ + (i - 4) * 3.25, // z = 55.0 .. 81.0
    });
  }
  // Flanking return anta columns at North & South ends of the portico
  porticoCols.push({ x: -9.6, y: FLOOR_Y + 0.03, z: CZ - 13.0 });
  porticoCols.push({ x: -9.6, y: FLOOR_Y + 0.03, z: CZ + 13.0 });

  placeInstancedColonnade(
    group,
    porticoCols,
    'corinthian',
    5.7,
    0.35,
    mats.marble,
    registry,
    true
  );

  // Engaged wall pilasters on the East facade behind portico
  const pilasterGeo = new THREE.BoxGeometry(0.45, 5.7, 0.65);
  const pilasterZs = [55.0, 57.5, 62.6, 73.4, 78.5, 81.0];
  const facadePilasters = new THREE.InstancedMesh(
    pilasterGeo,
    mats.marble,
    pilasterZs.length
  );
  pilasterZs.forEach((pz, idx) => {
    dummy.position.set(-11.15, FLOOR_Y + 2.88, pz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    facadePilasters.setMatrixAt(idx, dummy.matrix);
  });
  facadePilasters.instanceMatrix.needsUpdate = true;
  facadePilasters.computeBoundingSphere();
  facadePilasters.castShadow = true;
  facadePilasters.receiveShadow = true;
  group.add(facadePilasters);

  // Portico Entablature, Pediment & Pitched Terracotta Roof (crest at 23.43m, cleanly clear below 25m orbit sightline)
  const porticoEntablature = createEntablature(28.4, 1.35, 1.05, mats.limestone);
  porticoEntablature.position.set(-7.5, FLOOR_Y + 5.73, CZ);
  porticoEntablature.rotation.y = Math.PI / 2;
  markStatic(porticoEntablature);
  group.add(porticoEntablature);

  const porticoPediment = createPediment(28.8, 1.3, 1.48, mats.marble, mats.limestone);
  porticoPediment.position.set(-7.5, FLOOR_Y + 6.78, CZ);
  porticoPediment.rotation.y = Math.PI / 2;
  markStatic(porticoPediment);
  group.add(porticoPediment);

  // Sloped portico roof extending from front pediment back to East facade wall
  const porticoRoofShape = new THREE.Shape();
  porticoRoofShape.moveTo(-15.0, 0);
  porticoRoofShape.lineTo(-14.6, 0);
  porticoRoofShape.lineTo(0, 1.44);
  porticoRoofShape.lineTo(14.6, 0);
  porticoRoofShape.lineTo(15.0, 0);
  porticoRoofShape.lineTo(0, 1.65);
  porticoRoofShape.closePath();

  const porticoRoofSlopeGeo = new THREE.ExtrudeGeometry(porticoRoofShape, {
    depth: 5.1,
    bevelEnabled: false,
  });
  porticoRoofSlopeGeo.rotateY(Math.PI / 2);
  const porticoRoof = new THREE.Mesh(porticoRoofSlopeGeo, mats.terracotta);
  porticoRoof.position.set(-12.0, FLOOR_Y + 6.78, CZ);
  porticoRoof.castShadow = true;
  porticoRoof.receiveShadow = true;
  markStatic(porticoRoof);
  group.add(porticoRoof);

  // Two bronze braziers flanking the top of the approach staircase on the portico
  createBronzeBrazier(
    new THREE.Vector3(-6.6, FLOOR_Y + 0.04, CZ - 9.8),
    1.0,
    mats,
    registry,
    group
  );
  createBronzeBrazier(
    new THREE.Vector3(-6.6, FLOOR_Y + 0.04, CZ + 9.8),
    1.0,
    mats,
    registry,
    group
  );

  // =========================================================================
  // 3. EAST FACADE WALL, CENTRAL PORTAL & ARCHED PARODOI SIDE CORRIDORS (x = -12..-18)
  // =========================================================================
  const wallH = 12.5;
  const facadeX = -11.8;

  // Central Monumental Entrance Portal (z = 64.2..71.8, soaring 10.9m triumphal arch framing the Medusa Mosaic!)
  const centralPortal = createArchwayWall(7.6, wallH, 1.2, 6.2, 10.9, mats.marble);
  centralPortal.position.set(facadeX, FLOOR_Y, CZ);
  centralPortal.rotation.y = Math.PI / 2;
  markStatic(centralPortal);
  group.add(centralPortal);

  // North & South Arched Parodos Portals (z = 59.7 and z = 76.3, open arch 3.2m x 4.6m) with pediments
  [-8.3, 8.3].forEach((dz) => {
    const parodosArch = createArchwayWall(4.2, wallH, 1.2, 3.2, 4.6, mats.limestone);
    parodosArch.position.set(facadeX, FLOOR_Y, CZ + dz);
    parodosArch.rotation.y = Math.PI / 2;
    markStatic(parodosArch);
    group.add(parodosArch);

    const parodosPediment = createPediment(3.8, 0.55, 0.9, mats.polishedMarble, mats.porphyryMarble);
    parodosPediment.position.set(facadeX + 0.4, FLOOR_Y + 4.85, CZ + dz);
    parodosPediment.rotation.y = Math.PI / 2;
    markStatic(parodosPediment);
    group.add(parodosPediment);
  });

  // Intermediate Masonry Piers between Central Portal and Parodoi (z = 63.0 and z = 73.0)
  [-5.0, 5.0].forEach((dz) => {
    const pier = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, wallH, 2.4),
      mats.limestone
    );
    pier.position.set(facadeX, FLOOR_Y + wallH * 0.5, CZ + dz);
    pier.castShadow = true;
    pier.receiveShadow = true;
    markStatic(pier);
    group.add(pier);
  });

  // Outer East Facade Wings with tall arched clerestory windows (z = 43.8..57.6 and z = 78.4..92.2)
  [-17.5, 17.5].forEach((dz) => {
    const wingLower = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 6.2, 13.8),
      mats.limestone
    );
    wingLower.position.set(facadeX, FLOOR_Y + 3.1, CZ + dz);
    wingLower.castShadow = true;
    wingLower.receiveShadow = true;
    markStatic(wingLower);
    group.add(wingLower);

    // Two arched clerestory window bays above y = 21.2
    [-3.45, 3.45].forEach((subDz) => {
      const winBay = createArchwayWall(6.9, 6.3, 1.15, 2.8, 4.4, mats.limestone);
      winBay.position.set(facadeX, FLOOR_Y + 6.2, CZ + dz + subDz);
      winBay.rotation.y = Math.PI / 2;
      markStatic(winBay);
      group.add(winBay);
    });
  });

  // East Facade Central Attic Gable (rising from y = 27.5 at wings to y = 30.85 at z = 68)
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-24.8, 0);
  gableShape.lineTo(24.8, 0);
  gableShape.lineTo(0, 3.4);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, {
    depth: 1.2,
    bevelEnabled: false,
  });
  gableGeo.rotateY(Math.PI / 2);
  const eastGable = new THREE.Mesh(gableGeo, mats.limestone);
  eastGable.position.set(facadeX - 0.6, FLOOR_Y + wallH, CZ);
  eastGable.castShadow = true;
  eastGable.receiveShadow = true;
  markStatic(eastGable);
  group.add(eastGable);

  // Parodoi Interior Corridors (x = -12.4 to -18.4, North z = 57.6..61.8, South z = 74.2..78.4)
  // Corridor divider piers (between central entrance and parodoi) with inner archways
  [-5.0, 5.0].forEach((dz) => {
    const corrDivWall = createArchwayWall(5.8, 5.6, 1.1, 3.0, 4.2, mats.limestone);
    corrDivWall.position.set(-15.2, FLOOR_Y, CZ + dz);
    corrDivWall.castShadow = true;
    corrDivWall.receiveShadow = true;
    markStatic(corrDivWall);
    group.add(corrDivWall);
  });

  // Outer Parodos wing walls (z = 57.3 and z = 78.7) from x = -12.2 to -18.5
  [-10.7, 10.7].forEach((dz) => {
    const outerParWall = new THREE.Mesh(
      new THREE.BoxGeometry(6.6, 5.8, 0.9),
      mats.limestone
    );
    outerParWall.position.set(-15.3, FLOOR_Y + 2.9, CZ + dz);
    outerParWall.castShadow = true;
    outerParWall.receiveShadow = true;
    markStatic(outerParWall);
    group.add(outerParWall);
  });

  // Inner Parodos Archway Screens at x = -18.2 (opening smoothly into the orchestra!)
  [-8.3, 8.3].forEach((dz) => {
    const innerArch = createArchwayWall(4.8, 5.8, 1.0, 3.3, 4.6, mats.marble);
    innerArch.position.set(-18.2, FLOOR_Y, CZ + dz);
    innerArch.rotation.y = Math.PI / 2;
    markStatic(innerArch);
    group.add(innerArch);

    // Vaulted coffered stone ceiling over each Parodos tunnel (x = -12.2..-18.4)
    const tunnelRoof = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 0.55, 5.2),
      mats.limestone
    );
    tunnelRoof.position.set(-15.3, FLOOR_Y + 5.75, CZ + dz);
    tunnelRoof.castShadow = true;
    tunnelRoof.receiveShadow = true;
    markStatic(tunnelRoof);
    group.add(tunnelRoof);
  });

  // Central vestibule upper coffered architrave frame (above the 10.9m triumphal arch sightline)
  const vestibuleLintel = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.65, 9.6),
    mats.marble
  );
  vestibuleLintel.position.set(-13.4, FLOOR_Y + 11.4, CZ);
  vestibuleLintel.castShadow = true;
  vestibuleLintel.receiveShadow = true;
  markStatic(vestibuleLintel);
  group.add(vestibuleLintel);

  // =========================================================================
  // 4. INTERIOR SEMICIRCULAR AUDITORIUM (24 TIERS + 5 KLIMAKES + DRUM WALL)
  // =========================================================================
  const rows = 24;
  const rStart = 8.5;
  const rEnd = 23.5;
  const yStart = 15.8;
  const yEnd = 25.5;
  const rowDr = (rEnd - rStart) / (rows - 1);
  const rowDy = (yEnd - yStart) / (rows - 1);
  const segCount = 24;
  const dTheta = Math.PI / segCount;

  // 24 concentric marble seating rows via InstancedMesh
  const unitSeatGeo = createUnitSeatTierGeometry(rowDr + 0.14, rowDy + 0.08);
  const seatMesh = new THREE.InstancedMesh(
    unitSeatGeo,
    mats.marble,
    rows * segCount
  );
  let sIdx = 0;
  for (let row = 0; row < rows; row++) {
    const r = rStart + row * rowDr;
    const y = yStart + row * rowDy;
    const chordW = 2 * r * Math.sin(dTheta * 0.5) + 0.14;

    for (let s = 0; s < segCount; s++) {
      const theta = Math.PI * 0.5 + (s + 0.5) * dTheta;
      const sx = CX + Math.cos(theta) * r;
      const sz = CZ + Math.sin(theta) * r;

      dummy.position.set(sx, y, sz);
      dummy.rotation.set(0, -theta + Math.PI * 0.5, 0);
      dummy.scale.set(chordW, 1, 1);
      dummy.updateMatrix();
      seatMesh.setMatrixAt(sIdx++, dummy.matrix);
    }
  }
  seatMesh.instanceMatrix.needsUpdate = true;
  seatMesh.computeBoundingSphere();
  seatMesh.castShadow = true;
  seatMesh.receiveShadow = true;
  group.add(seatMesh);

  // 5 Radial Stepped Aisles (Klimakes) via InstancedMesh
  const klimaxCount = 5;
  const stepGeo = new THREE.BoxGeometry(1.15, rowDy * 0.55 + 0.08, rowDr * 0.52);
  const klimaxMesh = new THREE.InstancedMesh(
    stepGeo,
    mats.weatheredLimestone,
    rows * klimaxCount * 2
  );
  let kIdx = 0;
  for (let k = 0; k < klimaxCount; k++) {
    const theta = Math.PI * 0.5 + ((k + 0.5) / klimaxCount) * Math.PI;
    for (let row = 0; row < rows; row++) {
      const r = rStart + row * rowDr;
      const y = yStart + row * rowDy;

      for (let sub = 0; sub < 2; sub++) {
        const rr = r + (sub - 0.25) * rowDr * 0.5;
        const yy = y + (sub - 0.25) * rowDy * 0.5 + 0.03;
        dummy.position.set(CX + Math.cos(theta) * rr, yy, CZ + Math.sin(theta) * rr);
        dummy.rotation.set(0, -theta + Math.PI * 0.5, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        klimaxMesh.setMatrixAt(kIdx++, dummy.matrix);
      }
    }
  }
  klimaxMesh.instanceMatrix.needsUpdate = true;
  klimaxMesh.computeBoundingSphere();
  klimaxMesh.castShadow = true;
  klimaxMesh.receiveShadow = true;
  group.add(klimaxMesh);

  // Sloped limestone cavea substructure + orchestra podium wall sealing underneath the seats
  const caveaBackingGeo = createWestSemiRing(
    [
      new THREE.Vector2(24.0, FLOOR_Y),
      new THREE.Vector2(24.0, yEnd - 0.2),
      new THREE.Vector2(8.35, yStart - 0.3),
      new THREE.Vector2(8.35, FLOOR_Y),
      new THREE.Vector2(24.0, FLOOR_Y),
    ],
    48
  );
  const caveaBacking = new THREE.Mesh(caveaBackingGeo, mats.weatheredLimestone);
  caveaBacking.position.set(CX, 0, CZ);
  caveaBacking.receiveShadow = true;
  markStatic(caveaBacking);
  group.add(caveaBacking);

  // Analemma cheek walls closing the East cut ends of the semicircular cavea (x = -22, |z - 68| = 10.6..24.4)
  [-1, 1].forEach((side) => {
    const analemmaShape = new THREE.Shape();
    analemmaShape.moveTo(10.6, 0);
    analemmaShape.lineTo(24.4, 0);
    analemmaShape.lineTo(24.4, 12.5);
    analemmaShape.lineTo(10.6, 5.8);
    analemmaShape.closePath();

    const aGeo = new THREE.ExtrudeGeometry(analemmaShape, {
      depth: 1.1,
      bevelEnabled: false,
    });
    aGeo.translate(0, 0, -0.55);
    aGeo.rotateY(side > 0 ? -Math.PI / 2 : Math.PI / 2);
    const analemma = new THREE.Mesh(aGeo, mats.limestone);
    analemma.position.set(CX, FLOOR_Y, CZ);
    analemma.castShadow = true;
    analemma.receiveShadow = true;
    markStatic(analemma);
    group.add(analemma);
  });

  // Exterior Semicircular Ashlar Masonry Drum Wall (r = 24.5m, height = 12.5m)
  // Lower solid drum (y = 15.0..22.8)
  const lowerDrumGeo = createWestSemiRing(
    [
      new THREE.Vector2(24.95, FLOOR_Y),
      new THREE.Vector2(24.95, FLOOR_Y + 7.8),
      new THREE.Vector2(23.75, FLOOR_Y + 7.8),
      new THREE.Vector2(23.75, FLOOR_Y),
      new THREE.Vector2(24.95, FLOOR_Y),
    ],
    48
  );
  const lowerDrum = new THREE.Mesh(lowerDrumGeo, mats.limestone);
  lowerDrum.position.set(CX, 0, CZ);
  lowerDrum.castShadow = true;
  lowerDrum.receiveShadow = true;
  markStatic(lowerDrum);
  group.add(lowerDrum);

  // Upper Clerestory Drum (12 tall arched clerestory window bays, y = 22.8..27.5)
  const bayCount = 12;
  const bayArc = Math.PI / bayCount;
  const bayWidth = 2 * 24.35 * Math.sin(bayArc * 0.5) + 0.35;
  for (let b = 0; b < bayCount; b++) {
    const theta = Math.PI * 0.5 + (b + 0.5) * bayArc;
    const bx = CX + Math.cos(theta) * 24.35;
    const bz = CZ + Math.sin(theta) * 24.35;

    const clerestoryBay = createArchwayWall(
      bayWidth,
      4.7,
      1.15,
      3.1,
      3.85,
      mats.limestone
    );
    clerestoryBay.position.set(bx, FLOOR_Y + 7.8, bz);
    clerestoryBay.rotation.y = -theta + Math.PI * 0.5;
    markStatic(clerestoryBay);
    group.add(clerestoryBay);
  }

  // Exterior Vertical Pilasters / Buttresses around the Drum + Straight Side Walls
  const drumPilasterGeo = new THREE.BoxGeometry(0.75, wallH + 0.2, 0.75);
  const drumPilasterCount = bayCount + 1 + 4; // 13 around arc + 4 on East wing side walls
  const drumPilasters = new THREE.InstancedMesh(
    drumPilasterGeo,
    mats.weatheredLimestone,
    drumPilasterCount
  );
  let pIdx = 0;
  for (let b = 0; b <= bayCount; b++) {
    const theta = Math.PI * 0.5 + b * bayArc;
    dummy.position.set(
      CX + Math.cos(theta) * 25.05,
      FLOOR_Y + wallH * 0.5,
      CZ + Math.sin(theta) * 25.05
    );
    dummy.rotation.set(0, -theta, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    drumPilasters.setMatrixAt(pIdx++, dummy.matrix);
  }
  [-1, 1].forEach((side) => {
    [-17.2, -12.2].forEach((px) => {
      dummy.position.set(px, FLOOR_Y + wallH * 0.5, CZ + side * 24.6);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      drumPilasters.setMatrixAt(pIdx++, dummy.matrix);
    });
  });
  drumPilasters.instanceMatrix.needsUpdate = true;
  drumPilasters.computeBoundingSphere();
  drumPilasters.castShadow = true;
  drumPilasters.receiveShadow = true;
  group.add(drumPilasters);

  // Straight North & South Side Walls bridging x = -22 to x = -11.8 (with upper clerestory windows)
  [-1, 1].forEach((side) => {
    const sideLower = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 7.8, 1.2),
      mats.limestone
    );
    sideLower.position.set(-16.9, FLOOR_Y + 3.9, CZ + side * 24.35);
    sideLower.castShadow = true;
    sideLower.receiveShadow = true;
    markStatic(sideLower);
    group.add(sideLower);

    // 2 clerestory arched window bays along each straight side wall
    [-19.5, -14.3].forEach((wx) => {
      const sideWin = createArchwayWall(5.3, 4.7, 1.15, 2.7, 3.85, mats.limestone);
      sideWin.position.set(wx, FLOOR_Y + 7.8, CZ + side * 24.35);
      markStatic(sideWin);
      group.add(sideWin);
    });

    // Side wall cornice
    const sideCornice = new THREE.Mesh(
      new THREE.BoxGeometry(11.2, 0.65, 1.85),
      mats.marble
    );
    sideCornice.position.set(-16.9, FLOOR_Y + wallH + 0.3, CZ + side * 24.35);
    sideCornice.castShadow = true;
    sideCornice.receiveShadow = true;
    markStatic(sideCornice);
    group.add(sideCornice);
  });

  // Top Semicircular Cornice Ring on Drum (y = 27.5..28.15)
  const drumCorniceGeo = createWestSemiRing(
    [
      new THREE.Vector2(25.4, FLOOR_Y + wallH),
      new THREE.Vector2(25.4, FLOOR_Y + wallH + 0.65),
      new THREE.Vector2(23.5, FLOOR_Y + wallH + 0.65),
      new THREE.Vector2(23.5, FLOOR_Y + wallH),
      new THREE.Vector2(25.4, FLOOR_Y + wallH),
    ],
    48
  );
  const drumCornice = new THREE.Mesh(drumCorniceGeo, mats.marble);
  drumCornice.position.set(CX, 0, CZ);
  drumCornice.castShadow = true;
  drumCornice.receiveShadow = true;
  markStatic(drumCornice);
  group.add(drumCornice);

  // =========================================================================
  // 5. MONUMENTAL COFFERED ACOUSTIC ROOF & CENTRAL OCULUS (r = 8.5m)
  // =========================================================================
  const oculusR = 8.5;
  const roofEaveY = FLOOR_Y + wallH + 0.35; // 27.85
  const roofOculusY = FLOOR_Y + 15.85; // 30.85

  // West semicircular terracotta roof shell (sloping from r=25.5 at 27.85 up to r=8.5 at 30.85)
  const westRoofGeo = createWestSemiRing(
    [
      new THREE.Vector2(25.6, roofEaveY - 0.1),
      new THREE.Vector2(25.6, roofEaveY + 0.38),
      new THREE.Vector2(oculusR, roofOculusY + 0.38),
      new THREE.Vector2(oculusR, roofOculusY),
      new THREE.Vector2(25.6, roofEaveY - 0.1),
    ],
    48
  );
  const westRoof = new THREE.Mesh(westRoofGeo, mats.terracotta);
  westRoof.position.set(CX, 0, CZ);
  westRoof.castShadow = true;
  westRoof.receiveShadow = true;
  markStatic(westRoof);
  group.add(westRoof);

  // East pitched terracotta roof deck cleanly pierced around the r = 8.5m oculus
  const eastRoofGeo = createEastRoofWithOculus(oculusR, roofOculusY, roofEaveY, 0.38);
  const eastRoof = new THREE.Mesh(eastRoofGeo, mats.terracotta);
  eastRoof.position.set(CX, 0, CZ);
  eastRoof.castShadow = true;
  eastRoof.receiveShadow = true;
  markStatic(eastRoof);
  group.add(eastRoof);

  // Heavy Dark Timber Radial Rafters & Concentric Coffer Purlin Rings
  const rafterSpan = 24.4 - oculusR;
  const rafterLen = Math.hypot(rafterSpan, roofOculusY - roofEaveY) + 0.6;
  const rafterPitch = Math.atan2(roofOculusY - roofEaveY, rafterSpan);
  const rafterGeo = new THREE.BoxGeometry(rafterLen, 0.45, 0.38);
  const westRafterCount = 24;
  const rafters = new THREE.InstancedMesh(rafterGeo, mats.darkWood, westRafterCount);

  for (let i = 0; i < westRafterCount; i++) {
    const theta = Math.PI * 0.5 + ((i + 0.5) / westRafterCount) * Math.PI;
    const midR = (oculusR + 24.4) * 0.5;
    const midY = (roofOculusY + roofEaveY) * 0.5 - 0.22;

    dummy.position.set(CX + Math.cos(theta) * midR, midY, CZ + Math.sin(theta) * midR);
    dummy.rotation.set(0, -theta, rafterPitch);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    rafters.setMatrixAt(i, dummy.matrix);
  }
  rafters.instanceMatrix.needsUpdate = true;
  rafters.computeBoundingSphere();
  rafters.castShadow = true;
  rafters.receiveShadow = true;
  group.add(rafters);

  // East-side timber ceiling rafters (spanning x = -22..-11.8 around the oculus)
  const eastTrussGeo = new THREE.BoxGeometry(10.6, 0.42, 0.36);
  const eastTrussZs = [46, 50, 54, 58, 78, 82, 86, 90];
  const eastTrusses = new THREE.InstancedMesh(
    eastTrussGeo,
    mats.darkWood,
    eastTrussZs.length
  );
  eastTrussZs.forEach((tz, idx) => {
    const absZ = Math.abs(tz - CZ);
    const tSlope = Math.max(0, Math.min(1, (absZ - oculusR * 0.5) / (24.8 - oculusR * 0.5)));
    const ty = roofOculusY - tSlope * (roofOculusY - roofEaveY) - 0.24;
    dummy.position.set(-16.9, ty, tz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    eastTrusses.setMatrixAt(idx, dummy.matrix);
  });
  eastTrusses.instanceMatrix.needsUpdate = true;
  eastTrusses.computeBoundingSphere();
  eastTrusses.castShadow = true;
  group.add(eastTrusses);

  // Concentric Timber Coffer Purlin Rings (underneath West roof)
  [12.5, 16.8, 21.0].forEach((pr) => {
    const t = (pr - oculusR) / (25.6 - oculusR);
    const py = roofOculusY - t * (roofOculusY - roofEaveY) - 0.22;
    const purlinGeo = createWestSemiRing(
      [
        new THREE.Vector2(pr + 0.2, py - 0.26),
        new THREE.Vector2(pr + 0.2, py + 0.14),
        new THREE.Vector2(pr - 0.2, py + 0.14),
        new THREE.Vector2(pr - 0.2, py - 0.26),
        new THREE.Vector2(pr + 0.2, py - 0.26),
      ],
      48
    );
    const purlin = new THREE.Mesh(purlinGeo, mats.darkWood);
    purlin.position.set(CX, 0, CZ);
    purlin.castShadow = true;
    markStatic(purlin);
    group.add(purlin);
  });

  // Sculpted Acoustic Oculus Collar Ring (full 360° octagonal/16-sided timber & bronze trim at r = 8.5m)
  const oculusTimberCollar = new THREE.Mesh(
    new THREE.TorusGeometry(oculusR, 0.36, 10, 16),
    mats.darkWood
  );
  oculusTimberCollar.rotation.x = Math.PI / 2;
  oculusTimberCollar.position.set(CX, roofOculusY + 0.12, CZ);
  oculusTimberCollar.castShadow = true;
  markStatic(oculusTimberCollar);
  group.add(oculusTimberCollar);

  const oculusBronzeTrim = new THREE.Mesh(
    new THREE.TorusGeometry(oculusR - 0.22, 0.1, 8, 16),
    mats.agedBronze
  );
  oculusBronzeTrim.rotation.x = Math.PI / 2;
  oculusBronzeTrim.position.set(CX, roofOculusY + 0.06, CZ);
  markStatic(oculusBronzeTrim);
  group.add(oculusBronzeTrim);

  // =========================================================================
  // 6. WORLD-FAMOUS 11M MEDUSA OPUS SECTILE MOSAIC + PROTECTIVE COVER TOGGLE
  // =========================================================================
  const medusaGeo = new THREE.CircleGeometry(5.5, 64);
  medusaGeo.rotateX(-Math.PI / 2);
  // Orient Medusa upright when viewed from the East entrance portal
  medusaGeo.rotateY(-Math.PI / 2);
  const medusaMesh = new THREE.Mesh(medusaGeo, mats.medusaMosaic);
  medusaMesh.position.set(CX, FLOOR_Y + 0.04, CZ);
  medusaMesh.receiveShadow = true;
  markStatic(medusaMesh);
  group.add(medusaMesh);

  // Dark porphyry ring frame tightly hugging the outside of the 5.5m disk (zero overlap!)
  const mosaicFrameGeo = new THREE.RingGeometry(5.5, 5.98, 64);
  mosaicFrameGeo.rotateX(-Math.PI / 2);
  const mosaicFrame = new THREE.Mesh(mosaicFrameGeo, mats.porphyryMarble);
  mosaicFrame.position.set(CX, FLOOR_Y + 0.03, CZ);
  mosaicFrame.receiveShadow = true;
  markStatic(mosaicFrame);
  group.add(mosaicFrame);

  // Sculpted circular marble orchestra curb ring with low-profile gaps at East, North, South
  const curbArcs: Array<[number, number]> = [
    [0.38, Math.PI * 0.5 - 0.34], // South-East arc
    [Math.PI * 0.5 + 0.34, Math.PI * 1.5 - 0.34], // Full Western arc
    [Math.PI * 1.5 + 0.34, Math.PI * 2 - 0.38], // North-East arc
  ];
  const curbProfile = [
    new THREE.Vector2(5.96, FLOOR_Y + 0.01),
    new THREE.Vector2(5.96, FLOOR_Y + 0.19),
    new THREE.Vector2(5.68, FLOOR_Y + 0.21),
    new THREE.Vector2(5.64, FLOOR_Y + 0.01),
    new THREE.Vector2(5.96, FLOOR_Y + 0.01),
  ];
  curbArcs.forEach(([startPhi, endPhi]) => {
    // Note: in LatheGeometry, x = r sin(phi), z = r cos(phi); map standard theta -> phi = PI/2 - theta
    const len = endPhi - startPhi;
    const curbGeo = new THREE.LatheGeometry(curbProfile, 24, startPhi, len);
    curbGeo.computeVertexNormals();
    const curb = new THREE.Mesh(curbGeo, mats.polishedMarble);
    // Rotate Y by +PI/2 so Lathe phi aligns cleanly with East=0, South=PI/2, West=PI, North=3PI/2
    curb.rotation.y = Math.PI * 0.5;
    curb.position.set(CX, 0, CZ);
    curb.castShadow = true;
    curb.receiveShadow = true;
    markStatic(curb);
    group.add(curb);
  });

  // 4 Interior Bronze Braziers illuminating the Medusa orchestra
  [
    [-15.2, -5.0],
    [-15.2, 5.0],
    [-26.8, -5.8],
    [-26.8, 5.8],
  ].forEach(([bx, bz]) => {
    createBronzeBrazier(
      new THREE.Vector3(bx, FLOOR_Y + 0.02, CZ + bz),
      0.95,
      mats,
      registry,
      group
    );
  });

  // Subtle warm acoustic oculus SpotLight & fill PointLight onto the Medusa Mosaic
  const oculusSpot = new THREE.SpotLight(
    0xffe4b8,
    90,
    30,
    Math.PI * 0.25,
    0.72,
    2
  );
  oculusSpot.position.set(CX, roofOculusY - 0.5, CZ);
  oculusSpot.target.position.set(CX, FLOOR_Y + 0.04, CZ);
  oculusSpot.castShadow = false;
  group.add(oculusSpot.target);
  group.add(oculusSpot);

  const orchestraFill = new THREE.PointLight(0xffdfb0, 16, 22, 2);
  orchestraFill.position.set(CX + 1.5, FLOOR_Y + 4.8, CZ);
  group.add(orchestraFill);

  // Optional Archaeological Protective Glass/Wooden Seasonal Cover (DEFAULT OFF!)
  const medusaCoverGroup = new THREE.Group();
  medusaCoverGroup.name = 'MedusaProtectiveCover';
  medusaCoverGroup.position.set(CX, FLOOR_Y, CZ);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xd4eaee,
    transparent: true,
    opacity: 0.26,
    roughness: 0.14,
    metalness: 0.08,
    depthWrite: false,
  });
  const coverDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(5.65, 5.65, 0.04, 48),
    glassMat
  );
  coverDisk.position.y = 0.34;
  medusaCoverGroup.add(coverDisk);

  // Protective wooden perimeter ring & structural grid mullions
  const coverFrameRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.68, 0.09, 8, 48),
    mats.darkWood
  );
  coverFrameRing.rotation.x = Math.PI / 2;
  coverFrameRing.position.y = 0.34;
  medusaCoverGroup.add(coverFrameRing);

  const mullionGeo = new THREE.BoxGeometry(11.1, 0.08, 0.09);
  [-3.2, -1.6, 0, 1.6, 3.2].forEach((offset) => {
    const chord = 2 * Math.sqrt(Math.max(0.5, 5.65 * 5.65 - offset * offset));
    const mx = new THREE.Mesh(mullionGeo, mats.darkWood);
    mx.scale.x = chord / 11.1;
    mx.position.set(0, 0.35, offset);
    medusaCoverGroup.add(mx);

    const mz = new THREE.Mesh(mullionGeo, mats.darkWood);
    mz.scale.x = chord / 11.1;
    mz.rotation.y = Math.PI / 2;
    mz.position.set(offset, 0.35, 0);
    medusaCoverGroup.add(mz);
  });

  // Short bronze-capped timber corner support pads sitting outside mosaic edge
  const padGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.32, 8);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const pad = new THREE.Mesh(padGeo, mats.agedBronze);
    pad.position.set(Math.cos(a) * 5.62, 0.17, Math.sin(a) * 5.62);
    medusaCoverGroup.add(pad);
  }

  let isMedusaCovered = false;
  medusaCoverGroup.visible = false;
  group.add(medusaCoverGroup);

  registry.toggles.setMedusaCover = (covered: boolean) => {
    isMedusaCovered = covered;
    medusaCoverGroup.visible = covered;
  };
  registry.toggles.getMedusaCover = () => isMedusaCovered;

  // =========================================================================
  // 7. WALKABLE SURFACES, COLLIDERS & LANDMARK PIN
  // =========================================================================
  // Portico walkable deck (x: -11..-6, z: 54..82, y: 15.05)
  registry.addFlatWalkable(-11.5, -6.0, 54, 82, 15.05, 3);

  // Parodoi corridors & Orchestra floor (x: -29..-11, z: 58..78, y: 15.05)
  registry.addFlatWalkable(-29.5, -11.0, 58, 78, 15.05, 3);

  // Smooth walkable cavea seating tiers & radial klimakes (r = 8.4..23.6, x <= -22)
  registry.addWalkable({
    minX: CX - 24,
    maxX: CX,
    minZ: CZ - 24,
    maxZ: CZ + 24,
    priority: 2,
    getHeight: (x, z) => {
      if (x > CX) return null;
      const dist = Math.hypot(x - CX, z - CZ);
      if (dist < 8.3 || dist > 23.8) return null;
      const t = Math.max(0, Math.min(1, (dist - rStart) / (rEnd - rStart)));
      return yStart + t * (yEnd - yStart) + 0.05;
    },
  });

  // East Facade solid wall colliders (leaving Central Portal z=64.5..71.5 & Parodoi z=58.1..61.3, 74.7..77.9 OPEN!)
  registry.addBoxCollider(-12.5, -11.1, FLOOR_Y, FLOOR_Y + wallH, 43.2, 57.9);
  registry.addBoxCollider(-12.5, -11.1, FLOOR_Y, FLOOR_Y + wallH, 61.5, 64.4);
  registry.addBoxCollider(-12.5, -11.1, FLOOR_Y, FLOOR_Y + wallH, 71.6, 74.5);
  registry.addBoxCollider(-12.5, -11.1, FLOOR_Y, FLOOR_Y + wallH, 78.1, 92.8);

  // Parodoi corridor divider & outer wing colliders
  registry.addBoxCollider(-18.6, -12.2, FLOOR_Y, FLOOR_Y + 6, 43.2, 57.7);
  registry.addBoxCollider(-18.6, -12.2, FLOOR_Y, FLOOR_Y + 6, 62.2, 63.7);
  registry.addBoxCollider(-18.6, -12.2, FLOOR_Y, FLOOR_Y + 6, 72.3, 73.8);
  registry.addBoxCollider(-18.6, -12.2, FLOOR_Y, FLOOR_Y + 6, 78.3, 92.8);

  // North & South wing walls + Analemma cut ends (x = -22..-11.8)
  registry.addBoxCollider(-22.5, -11.5, FLOOR_Y, FLOOR_Y + wallH, 43.0, 44.6);
  registry.addBoxCollider(-22.5, -11.5, FLOOR_Y, FLOOR_Y + wallH, 91.4, 93.0);
  registry.addBoxCollider(-22.8, -21.2, FLOOR_Y, FLOOR_Y + wallH, 43.8, 57.6);
  registry.addBoxCollider(-22.8, -21.2, FLOOR_Y, FLOOR_Y + wallH, 78.4, 92.2);

  // Outer Semicircular Drum Wall colliders (continuous overlapping cylinders around r = 24.85m)
  const colSegs = 56;
  for (let i = 0; i <= colSegs; i++) {
    const a = Math.PI * 0.5 + (i / colSegs) * Math.PI;
    const wx = CX + Math.cos(a) * 24.85;
    const wz = CZ + Math.sin(a) * 24.85;
    registry.addCylCollider(wx, wz, 0.85, FLOOR_Y, FLOOR_Y + wallH);
  }

  registry.landmarkPins.odeion = new THREE.Vector3(-22, 29, 68);

  scene.add(group);
  return group;
}
