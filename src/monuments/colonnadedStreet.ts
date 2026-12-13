import * as THREE from 'three';
import type { WorldRegistry } from '../types';
import { getTerrainHeight } from '../core/terrain';
import { getMaterialLibrary, createWaterMaterial, type MaterialLibrary } from '../core/materials';
import {
  placeInstancedColonnade,
  createArchwayWall,
  createTerracedStaircase,
  createBronzeBrazier,
  createAmphoraBatch,
  createMarketStall,
  type ColumnSpec,
} from '../core/architectureKit';

function scaleBoxUVs(
  geo: THREE.BoxGeometry,
  w: number,
  h: number,
  d: number,
  metersPerTile = 6
): THREE.BoxGeometry {
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  const norm = geo.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const u = uv.getX(i);
    const v = uv.getY(i);
    if (nx > 0.5) {
      uv.setXY(i, (u * d) / metersPerTile, (v * h) / metersPerTile);
    } else if (ny > 0.5) {
      uv.setXY(i, (u * w) / metersPerTile, (v * d) / metersPerTile);
    } else {
      uv.setXY(i, (u * w) / metersPerTile, (v * h) / metersPerTile);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

interface RibbonStripPoint {
  u: number;
  dy: number;
}

/**
 * Builds a terrain-following strip geometry along either X or Z with exact upward (+Y) winding.
 */
function createTerrainStripGeometry(
  axis: 'x' | 'z',
  sStart: number,
  sEnd: number,
  segments: number,
  centerOrtho: number,
  profile: RibbonStripPoint[],
  heightFn: (s: number) => number,
  uvMetersPerTile = 8
): THREE.BufferGeometry {
  const cols = profile.length;
  const rows = segments + 1;
  const positions = new Float32Array(rows * cols * 3);
  const uvs = new Float32Array(rows * cols * 2);
  const indices: number[] = [];

  for (let i = 0; i < rows; i++) {
    const t = i / segments;
    const s = sStart + (sEnd - sStart) * t;
    const baseH = heightFn(s);

    for (let j = 0; j < cols; j++) {
      const idx = i * cols + j;
      const p = profile[j];
      const ortho = centerOrtho + p.u;
      const vx = axis === 'x' ? s : ortho;
      const vz = axis === 'x' ? ortho : s;
      const vy = baseH + p.dy;

      positions[idx * 3] = vx;
      positions[idx * 3 + 1] = vy;
      positions[idx * 3 + 2] = vz;

      uvs[idx * 2] = (s - sStart) / uvMetersPerTile;
      uvs[idx * 2 + 1] = (p.u + 10) / uvMetersPerTile;
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < cols - 1; j++) {
      const a = i * cols + j;
      const b = (i + 1) * cols + j;
      const c = (i + 1) * cols + (j + 1);
      const d = i * cols + (j + 1);

      if (axis === 'x') {
        // +X longitudinal, +Z transverse => (a, d, b) and (b, d, c) give +Y normal
        indices.push(a, d, b, b, d, c);
      } else {
        // +Z longitudinal, +X transverse => (a, b, d) and (d, b, c) give +Y normal
        indices.push(a, b, d, d, b, c);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

interface RoadOptions {
  axis: 'x' | 'z';
  sStart: number;
  sEnd: number;
  centerOrtho: number;
  roadWidth: number;
  segments: number;
  mats: MaterialLibrary;
  heightFn: (s: number) => number;
  slabSpacing?: number;
  curbWidth?: number;
  curbHeight?: number;
}

/**
 * Builds a cambered terrain-hugging Roman paved road with raised limestone curbs
 * and InstancedMesh dressed paving slabs aligned to the local gradient.
 */
function buildTerrainPavedRoad(
  parent: THREE.Object3D,
  opts: RoadOptions
): void {
  const hw = opts.roadWidth * 0.5;
  const camber = 0.055;
  const curbW = opts.curbWidth ?? 0.36;
  const curbH = opts.curbHeight ?? 0.16;

  // Cambered roadway ribbon + skirts
  const roadProfile: RibbonStripPoint[] = [
    { u: -hw - 0.05, dy: -0.35 },
    { u: -hw, dy: 0.0 },
    { u: -hw * 0.5, dy: camber * 0.75 },
    { u: 0, dy: camber },
    { u: hw * 0.5, dy: camber * 0.75 },
    { u: hw, dy: 0.0 },
    { u: hw + 0.05, dy: -0.35 },
  ];
  const roadGeo = createTerrainStripGeometry(
    opts.axis,
    opts.sStart,
    opts.sEnd,
    opts.segments,
    opts.centerOrtho,
    roadProfile,
    opts.heightFn,
    12
  );
  const roadMesh = new THREE.Mesh(roadGeo, opts.mats.romanPaving);
  roadMesh.receiveShadow = true;
  roadMesh.matrixAutoUpdate = false;
  roadMesh.updateMatrix();
  parent.add(roadMesh);

  // Twin raised limestone curbs
  [-1, 1].forEach((side) => {
    const innerU = side < 0 ? -hw - curbW : hw;
    const outerU = side < 0 ? -hw : hw + curbW;
    const curbProfile: RibbonStripPoint[] = [
      { u: innerU - 0.04, dy: -0.35 },
      { u: innerU, dy: curbH },
      { u: outerU, dy: curbH },
      { u: outerU + 0.04, dy: -0.35 },
    ];
    const curbGeo = createTerrainStripGeometry(
      opts.axis,
      opts.sStart,
      opts.sEnd,
      opts.segments,
      opts.centerOrtho,
      curbProfile,
      opts.heightFn,
      6
    );
    const curbMesh = new THREE.Mesh(curbGeo, opts.mats.limestone);
    curbMesh.castShadow = true;
    curbMesh.receiveShadow = true;
    curbMesh.matrixAutoUpdate = false;
    curbMesh.updateMatrix();
    parent.add(curbMesh);
  });

  // InstancedMesh dressed street paving flagstones following slope + camber
  const stepS = opts.slabSpacing ?? 1.85;
  const colsAcross = Math.max(3, Math.round(opts.roadWidth / 1.85));
  const laneW = (opts.roadWidth - 0.5) / colsAcross;
  const totalLen = Math.abs(opts.sEnd - opts.sStart);
  const rowsAlong = Math.floor(totalLen / stepS);

  const slabTransforms: Array<{
    x: number;
    y: number;
    z: number;
    pitchX: number;
    rollZ: number;
    sx: number;
    sz: number;
    tone: number;
  }> = [];

  for (let r = 0; r < rowsAlong; r++) {
    const s = opts.sStart + ((r + 0.5) / rowsAlong) * (opts.sEnd - opts.sStart);
    const h0 = opts.heightFn(s - 0.35);
    const h1 = opts.heightFn(s + 0.35);
    const hC = opts.heightFn(s);
    const slopeAngle = Math.atan2(h1 - h0, 0.7);
    const stagger = (r % 2) * 0.28;

    for (let c = 0; c < colsAcross; c++) {
      const u = -hw + 0.25 + (c + 0.5) * laneW + (c === 0 || c === colsAcross - 1 ? 0 : (stagger - 0.14) * 0.35);
      const uRatio = Math.min(1, Math.abs(u) / hw);
      const localCamber = camber * (1 - uRatio * uRatio);
      const camberSlope = -(2 * camber * u) / (hw * hw);

      const vx = opts.axis === 'x' ? s : opts.centerOrtho + u;
      const vz = opts.axis === 'x' ? opts.centerOrtho + u : s;
      const hash = Math.abs(Math.sin(vx * 19.31 + vz * 41.77) * 43758.5453) % 1;

      const slabLenAlong = stepS * (0.87 + hash * 0.08);
      const slabWidthAcross = laneW * (0.87 + ((hash * 3.7) % 1) * 0.08);

      slabTransforms.push({
        x: vx,
        y: hC + localCamber - 0.008 + (hash - 0.5) * 0.005,
        z: vz,
        pitchX: opts.axis === 'x' ? -camberSlope : -slopeAngle,
        rollZ: opts.axis === 'x' ? slopeAngle : camberSlope,
        sx: opts.axis === 'x' ? slabLenAlong : slabWidthAcross,
        sz: opts.axis === 'x' ? slabWidthAcross : slabLenAlong,
        tone: 0.9 + hash * 0.13,
      });
    }
  }

  if (slabTransforms.length > 0) {
    const slabGeo = scaleBoxUVs(new THREE.BoxGeometry(1, 0.04, 1), 1.6, 0.04, 1.6, 3.5);
    const inst = new THREE.InstancedMesh(slabGeo, opts.mats.romanPaving, slabTransforms.length);
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();

    for (let i = 0; i < slabTransforms.length; i++) {
      const t = slabTransforms[i];
      dummy.position.set(t.x, t.y, t.z);
      dummy.rotation.set(t.pitchX, 0, t.rollZ);
      dummy.scale.set(t.sx, 1, t.sz);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      col.setRGB(t.tone, t.tone * 0.98, t.tone * 0.95);
      inst.setColorAt(i, col);
    }

    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.computeBoundingSphere();
    inst.receiveShadow = true;
    inst.matrixAutoUpdate = false;
    inst.updateMatrix();
    parent.add(inst);
  }
}

/**
 * Builds a continuous, terrain-following sloped rear ashlar masonry wall geometry
 * whose top edge aligns cleanly with the segmented portico roof eaves along X.
 */
function createSlopedPorticoRearWallGeometry(
  xNodes: number[],
  topYs: number[],
  zCenter: number,
  thickness: number,
  metersPerTile = 5
): THREE.BufferGeometry {
  const halfT = thickness * 0.5;
  const zMin = zCenter - halfT;
  const zMax = zCenter + halfT;
  const positions: number[] = [];
  const uvs: number[] = [];

  const pushTri = (
    ax: number,
    ay: number,
    az: number,
    au: number,
    av: number,
    bx: number,
    by: number,
    bz: number,
    bu: number,
    bv: number,
    cx: number,
    cy: number,
    cz: number,
    cu: number,
    cv: number
  ) => {
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    uvs.push(au, av, bu, bv, cu, cv);
  };

  // Subdivide each segment at its midpoint so the wall footing hugs curved terrain smoothly
  const xs: number[] = [];
  const tops: number[] = [];
  const bots: number[] = [];
  for (let i = 0; i < xNodes.length - 1; i++) {
    const x0 = xNodes[i];
    const x1 = xNodes[i + 1];
    const t0 = topYs[i];
    const t1 = topYs[i + 1];
    const xm = (x0 + x1) * 0.5;
    const tm = (t0 + t1) * 0.5;

    if (i === 0) {
      xs.push(x0);
      tops.push(t0);
      bots.push(Math.min(getTerrainHeight(x0, 10), getTerrainHeight(x0, zCenter)) - 0.65);
    }
    xs.push(xm, x1);
    tops.push(tm, t1);
    bots.push(
      Math.min(getTerrainHeight(xm, 10), getTerrainHeight(xm, zCenter)) - 0.65,
      Math.min(getTerrainHeight(x1, 10), getTerrainHeight(x1, zCenter)) - 0.65
    );
  }

  for (let i = 0; i < xs.length - 1; i++) {
    const x0 = xs[i];
    const x1 = xs[i + 1];
    const top0 = tops[i];
    const top1 = tops[i + 1];
    const bot0 = bots[i];
    const bot1 = bots[i + 1];

    const u0 = x0 / metersPerTile;
    const u1 = x1 / metersPerTile;

    // North face (-Z normal)
    pushTri(
      x0, top0, zMin, u0, top0 / metersPerTile,
      x1, top1, zMin, u1, top1 / metersPerTile,
      x1, bot1, zMin, u1, bot1 / metersPerTile
    );
    pushTri(
      x0, top0, zMin, u0, top0 / metersPerTile,
      x1, bot1, zMin, u1, bot1 / metersPerTile,
      x0, bot0, zMin, u0, bot0 / metersPerTile
    );

    // South face (+Z normal)
    pushTri(
      x0, top0, zMax, u0, top0 / metersPerTile,
      x1, bot1, zMax, u1, bot1 / metersPerTile,
      x1, top1, zMax, u1, top1 / metersPerTile
    );
    pushTri(
      x0, top0, zMax, u0, top0 / metersPerTile,
      x0, bot0, zMax, u0, bot0 / metersPerTile,
      x1, bot1, zMax, u1, bot1 / metersPerTile
    );

    // Top face (+Y normal)
    pushTri(
      x0, top0, zMin, u0, zMin / metersPerTile,
      x0, top0, zMax, u0, zMax / metersPerTile,
      x1, top1, zMax, u1, zMax / metersPerTile
    );
    pushTri(
      x0, top0, zMin, u0, zMin / metersPerTile,
      x1, top1, zMax, u1, zMax / metersPerTile,
      x1, top1, zMin, u1, zMin / metersPerTile
    );
  }

  // West end cap (-X normal)
  const xW = xs[0];
  const topW = tops[0];
  const botW = bots[0];
  pushTri(
    xW, topW, zMin, zMin / metersPerTile, topW / metersPerTile,
    xW, botW, zMax, zMax / metersPerTile, botW / metersPerTile,
    xW, topW, zMax, zMax / metersPerTile, topW / metersPerTile
  );
  pushTri(
    xW, topW, zMin, zMin / metersPerTile, topW / metersPerTile,
    xW, botW, zMin, zMin / metersPerTile, botW / metersPerTile,
    xW, botW, zMax, zMax / metersPerTile, botW / metersPerTile
  );

  // East end cap (+X normal)
  const last = xs.length - 1;
  const xE = xs[last];
  const topE = tops[last];
  const botE = bots[last];
  pushTri(
    xE, topE, zMin, zMin / metersPerTile, topE / metersPerTile,
    xE, topE, zMax, zMax / metersPerTile, topE / metersPerTile,
    xE, botE, zMax, zMax / metersPerTile, botE / metersPerTile
  );
  pushTri(
    xE, topE, zMin, zMin / metersPerTile, topE / metersPerTile,
    xE, botE, zMax, zMax / metersPerTile, botE / metersPerTile,
    xE, botE, zMin, zMin / metersPerTile, botE / metersPerTile
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Builds sloped Ionic colonnade porticoes (stylobate, columns, segmented architrave beams,
 * rafters, terracotta roof, and continuous sloped rear ashlar wall + engaged pilasters)
 * flanking the main Sacred Colonnaded Avenue.
 */
function buildSlopedStreetPortico(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  xStart: number,
  xEnd: number,
  colZ: number,
  sidewalkInnerZ: number,
  sidewalkOuterZ: number,
  colCount: number,
  mats: MaterialLibrary
): void {
  const minX = Math.min(xStart, xEnd);
  const maxX = Math.max(xStart, xEnd);
  const minZ = Math.min(sidewalkInnerZ, sidewalkOuterZ);
  const maxZ = Math.max(sidewalkInnerZ, sidewalkOuterZ);
  const isNorth = colZ < 10;
  const colHeight = 4.35;

  // Raised sidewalk / stylobate ribbon hugging terrain + 0.18m, widened at outer edge under rear wall
  const outerMinU = isNorth ? minZ - 10 - 0.34 : minZ - 10;
  const outerMaxU = isNorth ? maxZ - 10 : maxZ - 10 + 0.34;
  const styloProfile: RibbonStripPoint[] = [
    { u: outerMinU - 0.06, dy: -0.38 },
    { u: outerMinU, dy: 0.18 },
    { u: outerMaxU, dy: 0.18 },
    { u: outerMaxU + 0.06, dy: -0.38 },
  ];
  const styloGeo = createTerrainStripGeometry(
    'x',
    minX - 0.6,
    maxX + 0.6,
    Math.max(8, Math.round((maxX - minX) / 2.2)),
    10,
    styloProfile,
    (x) => getTerrainHeight(x, 10),
    8
  );
  const styloMesh = new THREE.Mesh(styloGeo, mats.limestone);
  styloMesh.receiveShadow = true;
  styloMesh.castShadow = true;
  styloMesh.matrixAutoUpdate = false;
  styloMesh.updateMatrix();
  parent.add(styloMesh);

  // Portico sidewalk WalkableSurface aligned with raised stylobate (+0.19m)
  registry.addWalkable({
    minX: minX - 0.6,
    maxX: maxX + 0.6,
    minZ: isNorth ? sidewalkOuterZ - 0.05 : sidewalkInnerZ,
    maxZ: isNorth ? sidewalkInnerZ : sidewalkOuterZ + 0.05,
    priority: 3,
    getHeight: (x) => getTerrainHeight(x, 10) + 0.19,
  });

  // Ionic colonnade sitting on raised sidewalk
  const colSpecs: ColumnSpec[] = [];
  for (let i = 0; i < colCount; i++) {
    const cx = minX + ((maxX - minX) * i) / (colCount - 1);
    const cy = getTerrainHeight(cx, 10) + 0.18;
    colSpecs.push({ x: cx, y: cy, z: colZ });
  }
  placeInstancedColonnade(parent, colSpecs, 'ionic', colHeight, 0.27, mats.marble, registry, true);

  // Continuous segmented architrave beams, frieze/cornice & terracotta portico roofs
  const segCount = Math.max(4, Math.round((maxX - minX) / 4.2));
  const segDx = (maxX - minX) / segCount;
  const roofDepth = Math.abs(sidewalkOuterZ - colZ) + 1.05;
  const roofCenterZ = isNorth ? colZ - roofDepth * 0.42 : colZ + roofDepth * 0.42;
  const roofRollX = isNorth ? 0.18 : -0.18;

  const wallXNodes: number[] = [];
  const wallTopYs: number[] = [];

  for (let s = 0; s < segCount; s++) {
    const x0 = minX + s * segDx - (s === 0 ? 0.45 : 0);
    const x1 = minX + (s + 1) * segDx + (s === segCount - 1 ? 0.45 : 0);
    const xm = (x0 + x1) * 0.5;
    const dx = x1 - x0;
    const g0 = getTerrainHeight(x0, 10);
    const g1 = getTerrainHeight(x1, 10);
    const y0 = g0 + 0.18 + colHeight;
    const y1 = g1 + 0.18 + colHeight;
    const ym = (y0 + y1) * 0.5;
    const pitchZ = Math.atan2(y1 - y0, dx);
    const beamLen = Math.hypot(dx, y1 - y0) + 0.08;

    if (s === 0) {
      wallXNodes.push(x0);
      wallTopYs.push(y0 + 1.38);
    }
    wallXNodes.push(x1);
    wallTopYs.push(y1 + 1.38);

    // Collider along rear ashlar wall segment so players stay cleanly inside the portico
    registry.addBoxCollider(
      x0,
      x1,
      Math.min(g0, g1) - 0.5,
      Math.max(g0, g1) + 6.4,
      sidewalkOuterZ - 0.42,
      sidewalkOuterZ + 0.42
    );

    const beamGroup = new THREE.Group();
    beamGroup.position.set(xm, ym, colZ);
    beamGroup.rotation.z = pitchZ;

    const architrave = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(beamLen, 0.34, 0.62), beamLen, 0.34, 0.62, 4),
      mats.marble
    );
    architrave.position.y = 0.17;
    architrave.castShadow = true;
    architrave.receiveShadow = true;

    const frieze = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(beamLen, 0.32, 0.68), beamLen, 0.32, 0.68, 4),
      mats.limestone
    );
    frieze.position.y = 0.5;
    frieze.castShadow = true;
    frieze.receiveShadow = true;

    const cornice = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(beamLen, 0.22, 0.86), beamLen, 0.22, 0.86, 4),
      mats.marble
    );
    cornice.position.y = 0.77;
    cornice.castShadow = true;
    cornice.receiveShadow = true;

    beamGroup.add(architrave, frieze, cornice);
    parent.add(beamGroup);

    // Timber tie beam & sloped terracotta portico roof segment
    const roofGroup = new THREE.Group();
    roofGroup.position.set(xm, ym + 1.24, roofCenterZ);
    roofGroup.rotation.order = 'ZYX';
    roofGroup.rotation.z = pitchZ;
    roofGroup.rotation.x = roofRollX;

    const roofMesh = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(beamLen, 0.18, roofDepth), beamLen, 0.18, roofDepth, 4.5),
      mats.terracotta
    );
    roofMesh.castShadow = true;
    roofMesh.receiveShadow = true;
    roofGroup.add(roofMesh);

    const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, roofDepth * 0.94), mats.darkWood);
    rafter.position.y = -0.16;
    roofGroup.add(rafter);

    parent.add(roofGroup);
  }

  // Continuous terrain-following sloped rear ashlar wall supporting outer roof eaves
  const rearWallGeo = createSlopedPorticoRearWallGeometry(
    wallXNodes,
    wallTopYs,
    sidewalkOuterZ,
    0.54,
    5
  );
  const rearWallMesh = new THREE.Mesh(rearWallGeo, mats.weatheredLimestone);
  rearWallMesh.castShadow = true;
  rearWallMesh.receiveShadow = true;
  rearWallMesh.matrixAutoUpdate = false;
  rearWallMesh.updateMatrix();
  parent.add(rearWallMesh);

  // Engaged limestone pilasters + plinths + impost capitals along the rear ashlar wall
  const pilH = colHeight + 1.46; // from cy - 0.1 up to cy + colHeight + 1.36 (tucked under roof eave)
  const pilShaftGeo = scaleBoxUVs(new THREE.BoxGeometry(0.46, pilH, 0.22), 0.46, pilH, 0.22, 4);
  const pilBaseGeo = scaleBoxUVs(new THREE.BoxGeometry(0.58, 0.24, 0.28), 0.58, 0.24, 0.28, 3);
  const pilCapGeo = scaleBoxUVs(new THREE.BoxGeometry(0.6, 0.26, 0.3), 0.6, 0.26, 0.3, 3);

  const pilShaftInst = new THREE.InstancedMesh(pilShaftGeo, mats.limestone, colSpecs.length);
  const pilBaseInst = new THREE.InstancedMesh(pilBaseGeo, mats.marble, colSpecs.length);
  const pilCapInst = new THREE.InstancedMesh(pilCapGeo, mats.marble, colSpecs.length);
  const pilDummy = new THREE.Object3D();
  const pilZ = sidewalkOuterZ + (isNorth ? 0.31 : -0.31);

  colSpecs.forEach((c, idx) => {
    pilDummy.position.set(c.x, c.y - 0.1 + pilH * 0.5, pilZ);
    pilDummy.rotation.set(0, 0, 0);
    pilDummy.updateMatrix();
    pilShaftInst.setMatrixAt(idx, pilDummy.matrix);

    pilDummy.position.set(c.x, c.y + 0.1, pilZ);
    pilDummy.updateMatrix();
    pilBaseInst.setMatrixAt(idx, pilDummy.matrix);

    pilDummy.position.set(c.x, c.y + colHeight + 1.15, pilZ);
    pilDummy.updateMatrix();
    pilCapInst.setMatrixAt(idx, pilDummy.matrix);
  });

  [pilShaftInst, pilBaseInst, pilCapInst].forEach((inst) => {
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.instanceMatrix.needsUpdate = true;
    inst.computeBoundingSphere();
    parent.add(inst);
  });
}

/**
 * Builds the 14-bay Kibyra Mountain Spring Aqueduct sweeping from the western
 * Akdağ hillside (x = -110, z = 10) down into the Upper Agora Nymphaeum (x = -34, z = 10).
 */
function buildMountainAqueduct(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  mats: MaterialLibrary
): void {
  const g = new THREE.Group();
  g.name = 'KibyraMountainAqueduct';

  const startX = -110;
  const endX = -34;
  const bayCount = 14;
  const baySpan = (endX - startX) / bayCount; // ~5.4286m
  const pierCount = bayCount + 1; // 15 piers
  const zCenter = 10;

  // Compute monotonically descending channel elevations safely above the Akdağ slope
  const pierXs: number[] = [];
  const pierChannelYs: number[] = [];
  for (let i = 0; i < pierCount; i++) {
    const px = startX + i * baySpan;
    pierXs.push(px);
    const t = i / bayCount;
    const baseTerrain = getTerrainHeight(px, zCenter);
    const minAboveGround = baseTerrain + 3.65;
    const targetEnd = 16.65; // clears Upper Agora floor (12.53) by +4.12m!
    const rawStart = Math.max(getTerrainHeight(startX, zCenter) + 3.6, 33.4);
    const idealLine = rawStart + (targetEnd - rawStart) * (t * (0.86 + 0.14 * t));
    pierChannelYs.push(Math.max(idealLine, minAboveGround));
  }
  // Enforce monotonic non-increasing flow from West (-110) down to East (-34)
  pierChannelYs[pierCount - 1] = 16.65;
  for (let i = pierCount - 2; i >= 0; i--) {
    const maxTerrainAlongBay = Math.max(
      getTerrainHeight(pierXs[i], zCenter),
      getTerrainHeight((pierXs[i] + pierXs[i + 1]) * 0.5, zCenter)
    );
    pierChannelYs[i] = Math.max(pierChannelYs[i], pierChannelYs[i + 1] + 0.35, maxTerrainAlongBay + 3.5);
  }

  // Flowing water ShaderMaterial for the open-top aqueduct specus
  const specusWaterMat = createWaterMaterial({
    shallowColor: 0x5bd8de,
    deepColor: 0x166d78,
    opacity: 0.9,
    waveScale: 4.5,
    rippleSpeed: 3.8,
  });
  registry.waterMaterials.push(specusWaterMat);

  // Instanced pier impost capitals at arch springlines
  const impostGeo = new THREE.BoxGeometry(2.05, 0.28, 2.15);
  const impostInst = new THREE.InstancedMesh(impostGeo, mats.marble, pierCount);
  const impDummy = new THREE.Object3D();

  // 15 Tall Ashlar Aqueduct Piers
  for (let i = 0; i < pierCount; i++) {
    const px = pierXs[i];
    const groundY = getTerrainHeight(px, zCenter);
    const channelY = pierChannelYs[i];
    const nextBayLowY = i < bayCount ? Math.min(channelY, pierChannelYs[i + 1]) : channelY;
    const springY = Math.min(channelY - 2.3, nextBayLowY - 2.25);
    const footingY = groundY - 1.5;
    const shaftH = Math.max(1.0, springY - footingY);

    const pier = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(1.72, shaftH, 1.88), 1.72, shaftH, 1.88, 4.5),
      mats.weatheredLimestone
    );
    pier.position.set(px, footingY + shaftH * 0.5, zCenter);
    pier.castShadow = true;
    pier.receiveShadow = true;
    pier.matrixAutoUpdate = false;
    pier.updateMatrix();
    g.add(pier);

    // Stepped base plinth near terrain
    const plinth = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(2.15, 0.9, 2.3), 2.15, 0.9, 2.3, 4),
      mats.limestone
    );
    plinth.position.set(px, groundY + 0.15, zCenter);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    g.add(plinth);

    impDummy.position.set(px, springY + 0.14, zCenter);
    impDummy.updateMatrix();
    impostInst.setMatrixAt(i, impDummy.matrix);

    // Register box colliders for piers inside / approaching the Upper Agora so players pass cleanly through arches
    if (px >= -45) {
      registry.addCenteredBoxCollider(px, groundY + shaftH * 0.5, zCenter, 2.0, shaftH + 1.0, 2.15);
    }
  }
  impostInst.instanceMatrix.needsUpdate = true;
  impostInst.computeBoundingSphere();
  impostInst.castShadow = true;
  impostInst.receiveShadow = true;
  g.add(impostInst);

  // 14 Sloped-Top Arched Stone Spandrels + Sloped Water Channel Troughs (Specus)
  const archR = 1.72;
  const hw = (baySpan + 0.16) * 0.5;
  const spandrelDepth = 1.76;

  for (let i = 0; i < bayCount; i++) {
    const x0 = pierXs[i];
    const x1 = pierXs[i + 1];
    const y0 = pierChannelYs[i];
    const y1 = pierChannelYs[i + 1];
    const xm = (x0 + x1) * 0.5;
    const ym = (y0 + y1) * 0.5;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const slopePitch = Math.atan2(dy, dx);
    const segLen = Math.hypot(dx, dy);

    const lowY = Math.min(y0, y1);
    const baseY = lowY - 3.05;
    const springLocalY = lowY - 2.22 - baseY; // arch crown at lowY - 0.50, cleanly below water trough!

    const spandrelShape = new THREE.Shape();
    spandrelShape.moveTo(-hw, 0);
    spandrelShape.lineTo(-archR, 0);
    spandrelShape.lineTo(-archR, springLocalY);
    spandrelShape.absarc(0, springLocalY, archR, Math.PI, 0, true);
    spandrelShape.lineTo(archR, 0);
    spandrelShape.lineTo(hw, 0);
    spandrelShape.lineTo(hw, y1 - baseY - 0.12);
    spandrelShape.lineTo(-hw, y0 - baseY - 0.12);
    spandrelShape.closePath();

    const spandrelGeo = new THREE.ExtrudeGeometry(spandrelShape, {
      depth: spandrelDepth,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 1,
      curveSegments: 16,
    });
    spandrelGeo.translate(0, 0, -spandrelDepth * 0.5);
    const archBlock = new THREE.Mesh(spandrelGeo, mats.limestone);
    archBlock.position.set(xm, baseY, zCenter);
    archBlock.castShadow = true;
    archBlock.receiveShadow = true;
    archBlock.matrixAutoUpdate = false;
    archBlock.updateMatrix();
    g.add(archBlock);

    // Sloped stone water channel (specus) + waterproof Roman brick floor + flowing GLSL spring water
    const troughGroup = new THREE.Group();
    troughGroup.position.set(xm, ym, zCenter);
    troughGroup.rotation.z = slopePitch;

    const troughBase = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(segLen + 0.2, 0.34, 1.92), segLen + 0.2, 0.34, 1.92, 4),
      mats.limestone
    );
    troughBase.position.y = -0.17;
    troughBase.castShadow = true;
    troughBase.receiveShadow = true;

    const brickLining = new THREE.Mesh(
      new THREE.BoxGeometry(segLen + 0.16, 0.08, 1.02),
      mats.romanBrick
    );
    brickLining.position.y = 0.02;

    const wallGeo = scaleBoxUVs(
      new THREE.BoxGeometry(segLen + 0.18, 0.72, 0.36),
      segLen + 0.18,
      0.72,
      0.36,
      4
    );
    [-0.68, 0.68].forEach((wz) => {
      const sideWall = new THREE.Mesh(wallGeo, mats.limestone);
      sideWall.position.set(0, 0.36, wz);
      sideWall.castShadow = true;
      sideWall.receiveShadow = true;
      troughGroup.add(sideWall);
    });

    // Keep PlaneGeometry in XY and rotate X by -PI/2 inside sloped troughGroup for correct vertical ripples
    const waterRibbon = new THREE.Mesh(
      new THREE.PlaneGeometry(segLen + 0.12, 0.96, 8, 2),
      specusWaterMat
    );
    waterRibbon.rotation.x = -Math.PI / 2;
    waterRibbon.position.y = 0.34;

    troughGroup.add(troughBase, brickLining, waterRibbon);
    g.add(troughGroup);
  }

  // Western Akdağ Spring Catchment House (Caput Aquae at x = -111.5, z = 10)
  // Fully enclosed on all 4 sides with ashlar masonry walls sunk >= 3.5m into Akdağ slope
  const caputX = -111.5;
  const caputY = pierChannelYs[0];
  const minGroundCaput = Math.min(
    getTerrainHeight(-113.6, 7.8),
    getTerrainHeight(-113.6, 12.2),
    getTerrainHeight(-109.6, 7.8),
    getTerrainHeight(-109.6, 12.2),
    getTerrainHeight(caputX, zCenter)
  );
  const caputFootY = Math.min(caputY - 4.2, minGroundCaput - 3.5);
  const caputEaveY = caputY + 1.92;
  const caputFullH = caputEaveY - caputFootY;

  // West back wall (x = -113.15)
  const caputWestWall = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.68, caputFullH, 3.9), 0.68, caputFullH, 3.9, 4),
    mats.weatheredLimestone
  );
  caputWestWall.position.set(caputX - 1.65, caputFootY + caputFullH * 0.5, zCenter);
  caputWestWall.castShadow = true;
  caputWestWall.receiveShadow = true;
  g.add(caputWestWall);

  // North & South enclosing side walls (z = 8.2 and z = 11.8)
  [-1.8, 1.8].forEach((zOff) => {
    const sideWall = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(3.98, caputFullH, 0.68), 3.98, caputFullH, 0.68, 4),
      mats.weatheredLimestone
    );
    sideWall.position.set(caputX, caputFootY + caputFullH * 0.5, zCenter + zOff);
    sideWall.castShadow = true;
    sideWall.receiveShadow = true;
    g.add(sideWall);
  });

  // East wall: deep ashlar substructure + arched aqueduct exit portal (x = -109.85)
  const exitArchBaseY = caputY - 0.42;
  const exitSubH = Math.max(0.5, exitArchBaseY - caputFootY);
  const caputEastSub = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.72, exitSubH, 3.9), 0.72, exitSubH, 3.9, 4),
    mats.weatheredLimestone
  );
  caputEastSub.position.set(caputX + 1.65, caputFootY + exitSubH * 0.5, zCenter);
  caputEastSub.castShadow = true;
  caputEastSub.receiveShadow = true;
  g.add(caputEastSub);

  const caputExitArch = createArchwayWall(
    3.9,
    caputEaveY - exitArchBaseY,
    0.72,
    2.08,
    1.95,
    mats.limestone
  );
  caputExitArch.rotation.y = Math.PI / 2;
  caputExitArch.position.set(caputX + 1.65, exitArchBaseY, zCenter);
  g.add(caputExitArch);

  // Corner limestone ashlar quoins & eaves cornice
  const quoinGeo = scaleBoxUVs(
    new THREE.BoxGeometry(0.84, caputFullH + 0.06, 0.84),
    0.84,
    caputFullH + 0.06,
    0.84,
    4
  );
  [
    [-1.65, -1.8],
    [-1.65, 1.8],
    [1.65, -1.8],
    [1.65, 1.8],
  ].forEach(([qx, qz]) => {
    const quoin = new THREE.Mesh(quoinGeo, mats.limestone);
    quoin.position.set(caputX + qx, caputFootY + (caputFullH + 0.06) * 0.5, zCenter + qz);
    quoin.castShadow = true;
    quoin.receiveShadow = true;
    g.add(quoin);
  });

  const caputCornice = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(4.3, 0.28, 4.5), 4.3, 0.28, 4.5, 4),
    mats.limestone
  );
  caputCornice.position.set(caputX, caputEaveY + 0.14, zCenter);
  caputCornice.castShadow = true;
  caputCornice.receiveShadow = true;
  g.add(caputCornice);

  // Interior spring reservoir bed & water feeding Bay 0
  const caputFloor = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.35, 3.0), mats.darkStone);
  caputFloor.position.set(caputX, caputY - 0.18, zCenter);
  g.add(caputFloor);

  const caputPoolWater = new THREE.Mesh(
    new THREE.PlaneGeometry(2.85, 2.8, 4, 4),
    specusWaterMat
  );
  caputPoolWater.rotation.x = -Math.PI / 2;
  caputPoolWater.position.set(caputX + 0.15, caputY + 0.34, zCenter);
  g.add(caputPoolWater);

  const caputRoof = new THREE.Mesh(new THREE.ConeGeometry(3.25, 1.45, 4), mats.terracotta);
  caputRoof.rotation.y = Math.PI / 4;
  caputRoof.position.set(caputX, caputEaveY + 0.28 + 0.725, zCenter);
  caputRoof.castShadow = true;
  caputRoof.receiveShadow = true;
  g.add(caputRoof);

  // Eastern Terminal Distribution Tower (Castellum Aquae at x = -34, z = 10) feeding the Nymphaeum
  const castellumFloorY = 12.53;

  // Solid ashlar reservoir tower core receiving the incoming aqueduct specus (x = -34.85 .. -33.35)
  const castellumTower = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(1.55, 5.25, 3.1), 1.55, 5.25, 3.1, 4),
    mats.weatheredLimestone
  );
  castellumTower.position.set(endX - 0.12, castellumFloorY + 2.425, zCenter);
  castellumTower.castShadow = true;
  castellumTower.receiveShadow = true;
  g.add(castellumTower);

  // Clean arched marble fountainhead niche facing East toward MS 23 Tholos Nymphaeum
  const castellumNiche = createArchwayWall(3.1, 5.02, 0.96, 1.72, 3.95, mats.marble);
  castellumNiche.rotation.y = Math.PI / 2;
  castellumNiche.position.set(endX + 1.08, castellumFloorY, zCenter);
  g.add(castellumNiche);

  const nicheBack = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.1, 1.95), mats.darkStone);
  nicheBack.position.set(endX + 0.65, castellumFloorY + 2.05, zCenter);
  g.add(nicheBack);

  // Flanking engaged marble pilasters & impost moldings on the niche facade
  [-1.22, 1.22].forEach((pz) => {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.65, 0.42), mats.marble);
    pil.position.set(endX + 1.54, castellumFloorY + 2.325, zCenter + pz);
    pil.castShadow = true;
    pil.receiveShadow = true;
    g.add(pil);

    const imp = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.24, 0.72), mats.marble);
    imp.position.set(endX + 1.08, castellumFloorY + 3.09, zCenter + pz * 0.9);
    imp.castShadow = true;
    g.add(imp);
  });

  // Bronze & marble lion-head fountain spout discharging water from upper aqueduct into stepped spillway
  const spoutCollar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.52, 0.56), mats.marble);
  spoutCollar.position.set(endX + 0.82, castellumFloorY + 3.62, zCenter);
  spoutCollar.castShadow = true;
  const spoutNozzle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.14, 0.34, 10),
    mats.agedBronze
  );
  spoutNozzle.rotation.z = Math.PI / 2;
  spoutNozzle.position.set(endX + 1.04, castellumFloorY + 3.6, zCenter);
  g.add(spoutCollar, spoutNozzle);

  // Crowning limestone & marble cornice + stepped attic cap atop the Castellum tower
  const castellumCornice = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(2.95, 0.42, 3.45), 2.95, 0.42, 3.45, 4),
    mats.limestone
  );
  castellumCornice.position.set(endX + 0.34, castellumFloorY + 5.22, zCenter);
  castellumCornice.castShadow = true;
  castellumCornice.receiveShadow = true;
  const castellumTopCap = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(3.25, 0.22, 3.7), 3.25, 0.22, 3.7, 4),
    mats.marble
  );
  castellumTopCap.position.set(endX + 0.34, castellumFloorY + 5.54, zCenter);
  castellumTopCap.castShadow = true;
  const castellumCrown = new THREE.Mesh(new THREE.ConeGeometry(1.95, 0.72, 4), mats.terracotta);
  castellumCrown.rotation.y = Math.PI / 4;
  castellumCrown.position.set(endX + 0.34, castellumFloorY + 6.01, zCenter);
  castellumCrown.castShadow = true;
  g.add(castellumCornice, castellumTopCap, castellumCrown);

  // Sculpted Stepped Marble Spillway Waterfall Cascade (x = -33.3 .. -30.86)
  const waterfallMat = createWaterMaterial({
    shallowColor: 0x9ef0f7,
    deepColor: 0x2692a2,
    opacity: 0.9,
    waveScale: 6.5,
    rippleSpeed: 5.8,
  });
  registry.waterMaterials.push(waterfallMat);

  // Solid ashlar masonry substructure supporting the stepped marble spillway
  const spillwayBase = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(2.45, 2.0, 2.18), 2.45, 2.0, 2.18, 4),
    mats.weatheredLimestone
  );
  spillwayBase.position.set(endX + 2.05, castellumFloorY + 0.85, zCenter);
  spillwayBase.castShadow = true;
  spillwayBase.receiveShadow = true;
  g.add(spillwayBase);

  const tiers: Array<{ xMin: number; xMax: number; topY: number; botY: number; widthZ: number }> = [
    { xMin: endX + 0.7, xMax: endX + 1.52, topY: castellumFloorY + 3.12, botY: castellumFloorY + 2.45, widthZ: 1.64 },
    { xMin: endX + 1.42, xMax: endX + 2.08, topY: castellumFloorY + 2.38, botY: castellumFloorY + 1.7, widthZ: 1.72 },
    { xMin: endX + 1.98, xMax: endX + 2.62, topY: castellumFloorY + 1.65, botY: castellumFloorY + 0.95, widthZ: 1.82 },
    { xMin: endX + 2.52, xMax: endX + 3.16, topY: castellumFloorY + 0.98, botY: castellumFloorY - 0.1, widthZ: 1.94 },
  ];

  // Upper spout waterfall curtain descending onto Tier 0
  const spoutVeil = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.56, 2, 4), waterfallMat);
  spoutVeil.rotation.y = Math.PI / 2;
  spoutVeil.position.set(endX + 1.18, castellumFloorY + 3.38, zCenter);
  g.add(spoutVeil);

  tiers.forEach((t, idx) => {
    const wX = t.xMax - t.xMin;
    const hY = t.topY - t.botY;
    const cx = (t.xMin + t.xMax) * 0.5;
    const stepBlock = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(wX, hY, t.widthZ), wX, hY, t.widthZ, 3.5),
      mats.marble
    );
    stepBlock.position.set(cx, t.botY + hY * 0.5, zCenter);
    stepBlock.castShadow = true;
    stepBlock.receiveShadow = true;
    g.add(stepBlock);

    // Molded marble spillway coping cheeks framing north & south edges of water sheet
    [-1, 1].forEach((side) => {
      const cheek = new THREE.Mesh(
        scaleBoxUVs(new THREE.BoxGeometry(wX + 0.06, 0.24, 0.22), wX, 0.24, 0.22, 3),
        mats.polishedMarble
      );
      cheek.position.set(cx, t.topY + 0.1, zCenter + side * (t.widthZ * 0.5 - 0.08));
      cheek.castShadow = true;
      g.add(cheek);
    });

    // Horizontal water sheet across the marble step
    const horizWater = new THREE.Mesh(
      new THREE.PlaneGeometry(wX + 0.04, t.widthZ - 0.36, 4, 4),
      waterfallMat
    );
    horizWater.rotation.x = -Math.PI / 2;
    horizWater.position.set(cx + 0.02, t.topY + 0.025, zCenter);
    g.add(horizWater);

    // Vertical cascading water curtain falling over step lip to next tier / catch-basin
    const nextY = idx < tiers.length - 1 ? tiers[idx + 1].topY + 0.02 : castellumFloorY + 0.85;
    const fallH = Math.max(0.18, t.topY + 0.025 - nextY);
    const fallVeil = new THREE.Mesh(
      new THREE.PlaneGeometry(t.widthZ - 0.36, fallH + 0.04, 4, 4),
      waterfallMat
    );
    fallVeil.rotation.y = Math.PI / 2;
    fallVeil.position.set(t.xMax + 0.02, nextY + fallH * 0.5, zCenter);
    g.add(fallVeil);
  });

  // Marble Settling Catch-Basin (x = -30.88 .. -29.94) & Finished Ashlar Conduit into MS 23 Nymphaeum
  const basinBase = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.96, 0.55, 2.35), 0.96, 0.55, 2.35, 3.5),
    mats.marble
  );
  basinBase.position.set(endX + 3.6, castellumFloorY + 0.225, zCenter);
  basinBase.castShadow = true;
  basinBase.receiveShadow = true;
  g.add(basinBase);

  [-0.98, 0.98].forEach((bz) => {
    const basinWall = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(0.96, 0.65, 0.36), 0.96, 0.65, 0.36, 3.5),
      mats.marble
    );
    basinWall.position.set(endX + 3.6, castellumFloorY + 0.72, zCenter + bz);
    basinWall.castShadow = true;
    basinWall.receiveShadow = true;
    g.add(basinWall);
  });

  const catchWater = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1.65, 4, 4), specusWaterMat);
  catchWater.rotation.x = -Math.PI / 2;
  catchWater.position.set(endX + 3.6, castellumFloorY + 0.86, zCenter);
  g.add(catchWater);

  // Finished Ashlar Stone Conduit bridging from Catch-Basin (x = -29.94) cleanly over Nymphaeum outer rim (x = -29.50, y = 13.35)
  const conduitBed = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.94, 0.9, 1.56), 0.94, 0.9, 1.56, 3),
    mats.weatheredLimestone
  );
  conduitBed.position.set(endX + 4.46, castellumFloorY + 0.38, zCenter);
  conduitBed.castShadow = true;
  conduitBed.receiveShadow = true;
  g.add(conduitBed);

  [-0.64, 0.64].forEach((cz) => {
    const conduitWall = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(0.98, 0.32, 0.28), 0.98, 0.32, 0.28, 3),
      mats.marble
    );
    conduitWall.position.set(endX + 4.48, castellumFloorY + 0.9, zCenter + cz);
    conduitWall.castShadow = true;
    conduitWall.receiveShadow = true;
    g.add(conduitWall);
  });

  // Carved limestone bridge lintel cap over western half of conduit + open pouring stream into outer pool
  const conduitCap = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.54, 0.18, 1.64), 0.54, 0.18, 1.64, 3),
    mats.limestone
  );
  conduitCap.position.set(endX + 4.24, castellumFloorY + 1.08, zCenter);
  conduitCap.castShadow = true;
  conduitCap.receiveShadow = true;
  g.add(conduitCap);

  const conduitWater = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 1.0, 4, 2), specusWaterMat);
  conduitWater.rotation.x = -Math.PI / 2;
  conduitWater.position.set(endX + 4.49, castellumFloorY + 0.87, zCenter);
  g.add(conduitWater);

  // Final pouring cascade into MS 23 Tholos Nymphaeum outer pool (water level 13.20 = castellumFloorY + 0.67)
  const poolInletFall = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.26, 2, 2), waterfallMat);
  poolInletFall.rotation.y = Math.PI / 2;
  poolInletFall.position.set(endX + 4.96, castellumFloorY + 0.76, zCenter);
  g.add(poolInletFall);

  registry.addBoxCollider(endX - 0.95, endX + 4.15, castellumFloorY - 0.3, castellumFloorY + 6.2, zCenter - 1.75, zCenter + 1.75);
  registry.addBoxCollider(endX + 4.0, endX + 5.05, castellumFloorY - 0.3, castellumFloorY + 1.4, zCenter - 0.95, zCenter + 0.95);

  parent.add(g);
}

/**
 * Builds Sütunlu Cadde (Sacred Colonnaded Avenue), secondary paved avenues
 * linking all urban quarters, and the 14-bay Kibyra Mountain Spring Aqueduct.
 */
export function buildColonnadedStreet(scene: THREE.Scene, registry: WorldRegistry): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KibyraColonnadedStreet';
  const mats = getMaterialLibrary();

  // =========================================================================
  // 1. SÜTUNLU CADDE (Sacred Colonnaded Avenue: x = 76..160, z = 4.75..15.25)
  // =========================================================================
  buildTerrainPavedRoad(group, {
    axis: 'x',
    sStart: 76,
    sEnd: 160,
    centerOrtho: 10,
    roadWidth: 10.5,
    segments: 48,
    mats,
    heightFn: (x) => getTerrainHeight(x, 10) + 0.04,
    slabSpacing: 1.9,
    curbWidth: 0.38,
    curbHeight: 0.16,
  });

  // Walkable surface covering the full carriageway + curbs smoothly from x = 76 to x = 160
  // (Raised portico sidewalks along x = 76.4..101.6 and x = 108.4..146.6 register priority-3 walkables)
  registry.addWalkable({
    minX: 75.8,
    maxX: 160.2,
    minZ: 4.35,
    maxZ: 15.65,
    priority: 2,
    getHeight: (x) => getTerrainHeight(x, 10) + 0.05,
  });

  // Flanking Ionic Colonnades & Terracotta Portico Roofs (West & East of Triumphal Arch x=105)
  // West stretch: x = 77..101 (both North z=4.0 and South z=16.0)
  buildSlopedStreetPortico(group, registry, 77, 101, 4.0, 4.75, 1.45, 8, mats);
  buildSlopedStreetPortico(group, registry, 77, 101, 16.0, 15.25, 18.55, 8, mats);

  // East stretch: x = 109..146 (gap x=101..109 leaves Triumphal Arch completely clear!)
  buildSlopedStreetPortico(group, registry, 109, 146, 4.0, 4.75, 1.45, 12, mats);
  buildSlopedStreetPortico(group, registry, 109, 146, 16.0, 15.25, 18.55, 12, mats);

  // Roadside Shop Stalls tucked cleanly inside the portico bays
  [81, 88, 95, 115, 124].forEach((sx) => {
    const sy = getTerrainHeight(sx, 10) + 0.18;
    createMarketStall(sx, sy, 2.25, 0, mats, group, registry);
  });
  [82, 91, 98, 118].forEach((sx) => {
    const sy = getTerrainHeight(sx, 10) + 0.18;
    createMarketStall(sx, sy, 17.75, Math.PI, mats, group, registry);
  });

  // Terracotta Amphorae clustered beside roadside shops
  const streetAmphorae: Array<{ x: number; y: number; z: number; scale: number }> = [];
  [79.2, 83.2, 86.2, 90.1, 93.2, 97.1, 113.1, 117.2, 122.2, 126.1].forEach((ax, idx) => {
    const ay = getTerrainHeight(ax, 10) + 0.18;
    streetAmphorae.push({ x: ax, y: ay, z: idx % 2 === 0 ? 2.55 : 2.9, scale: 0.88 + (idx % 3) * 0.1 });
  });
  [80.2, 84.3, 89.2, 93.2, 96.2, 100.1, 116.1, 120.2].forEach((ax, idx) => {
    const ay = getTerrainHeight(ax, 10) + 0.18;
    streetAmphorae.push({ x: ax, y: ay, z: idx % 2 === 0 ? 17.45 : 17.05, scale: 0.9 + (idx % 3) * 0.08 });
  });
  createAmphoraBatch(group, streetAmphorae, mats.terracotta);

  // Bronze Street Braziers illuminating Sütunlu Cadde
  [
    [83, 4.9],
    [97, 15.1],
    [114, 4.9],
    [129, 15.1],
    [142, 4.9],
    [142, 15.1],
  ].forEach(([bx, bz]) => {
    createBronzeBrazier(
      new THREE.Vector3(bx, getTerrainHeight(bx, 10) + 0.18, bz),
      0.95,
      mats,
      registry,
      group
    );
  });

  // =========================================================================
  // 2. SECONDARY PAVED CONNECTING AVENUES
  // =========================================================================

  // A. North Avenue Spur (x = -2, width = 7m, z = -28..-8) -> Basilica / Middle Agora to Stadium SE
  buildTerrainPavedRoad(group, {
    axis: 'z',
    sStart: -28,
    sEnd: -8,
    centerOrtho: -2,
    roadWidth: 7.0,
    segments: 16,
    mats,
    heightFn: (z) => getTerrainHeight(-2, z) + 0.04,
    slabSpacing: 1.75,
  });
  registry.addWalkable({
    minX: -5.5,
    maxX: 1.5,
    minZ: -28,
    maxZ: -8,
    priority: 2,
    getHeight: (_x, z) => getTerrainHeight(-2, z) + 0.05,
  });

  // Flanking roadside honorific marker columns & braziers on North Spur
  const northMarkers: ColumnSpec[] = [];
  [-25, -18, -11].forEach((mz) => {
    const my = getTerrainHeight(-2, mz) + 0.04;
    northMarkers.push({ x: -5.8, y: my, z: mz }, { x: 1.8, y: my, z: mz });
  });
  placeInstancedColonnade(group, northMarkers, 'doric', 3.4, 0.24, mats.limestone, registry, true);
  createBronzeBrazier(
    new THREE.Vector3(-5.2, getTerrainHeight(-2, -21) + 0.12, -21),
    0.88,
    mats,
    registry,
    group
  );
  createBronzeBrazier(
    new THREE.Vector3(1.2, getTerrainHeight(-2, -13) + 0.12, -13),
    0.88,
    mats,
    registry,
    group
  );

  // B. South Avenue Spur (x = -2, width = 7.5m, z = 29..108) -> Upper/Middle Agora to Odeion & Theater
  buildTerrainPavedRoad(group, {
    axis: 'z',
    sStart: 29,
    sEnd: 108,
    centerOrtho: -2,
    roadWidth: 7.5,
    segments: 46,
    mats,
    heightFn: (z) => getTerrainHeight(-2, z) + 0.04,
    slabSpacing: 1.85,
  });
  registry.addWalkable({
    minX: -5.75,
    maxX: 1.75,
    minZ: 29,
    maxZ: 108,
    priority: 2,
    getHeight: (_x, z) => getTerrainHeight(-2, z) + 0.05,
  });

  // Seamless paved junction landing at z = 27.5..29.8 connecting BOTH Upper Agora (y=12.53) and Middle Agora (y=9.53)
  const spurHeadY = getTerrainHeight(-2, 29) + 0.04;
  const junctionPad = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(5.8, 0.55, 3.6), 5.8, 0.55, 3.6, 5),
    mats.romanPaving
  );
  junctionPad.position.set(-1.1, spurHeadY - 0.275, 27.8);
  junctionPad.receiveShadow = true;
  junctionPad.castShadow = true;
  group.add(junctionPad);
  registry.addFlatWalkable(-3.9, 1.8, 25.8, 29.4, spurHeadY + 0.01, 2);

  // Sloped threshold apron linking Upper Agora (x = -7.5..-5.2, y = 12.55) to South Spur head
  const westApron = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(3.4, 0.45, 2.6), 3.4, 0.45, 2.6, 4),
    mats.romanPaving
  );
  westApron.position.set(-5.8, (12.53 + spurHeadY) * 0.5 - 0.225, 29.6);
  westApron.rotation.z = Math.atan2(spurHeadY - 12.53, 3.4);
  westApron.receiveShadow = true;
  group.add(westApron);
  registry.addWalkable({
    minX: -7.5,
    maxX: -4.0,
    minZ: 28.4,
    maxZ: 31.0,
    priority: 2,
    getHeight: (x) => {
      const t = Math.max(0, Math.min(1, (x - -7.5) / 3.5));
      return 12.55 + (spurHeadY + 0.01 - 12.55) * t;
    },
  });

  // Access staircase rising from Middle Agora corner (x = 3.2, y = 9.53) to South Spur landing (x = -0.8, y = spurHeadY)
  createTerracedStaircase(group, registry, {
    startX: 3.2,
    startY: 9.53,
    startZ: 27.2,
    endX: -0.8,
    endY: spurHeadY,
    endZ: 27.2,
    width: 3.6,
    stepCount: 10,
    material: mats.limestone,
    cheeksMaterial: mats.weatheredLimestone,
    priority: 3,
  });

  // Roadside honorific columns & braziers along the 79m South Avenue Spur
  const southMarkers: ColumnSpec[] = [];
  for (let mz = 38; mz <= 102; mz += 12) {
    const my = getTerrainHeight(-2, mz) + 0.04;
    southMarkers.push({ x: -6.1, y: my, z: mz }, { x: 2.1, y: my, z: mz });
  }
  placeInstancedColonnade(group, southMarkers, 'ionic', 3.6, 0.24, mats.marble, registry, true);
  [44, 68, 94].forEach((bz, idx) => {
    const sideX = idx % 2 === 0 ? -5.6 : 1.6;
    createBronzeBrazier(
      new THREE.Vector3(sideX, getTerrainHeight(-2, bz) + 0.12, bz),
      0.9,
      mats,
      registry,
      group
    );
  });

  // C. Bath Spur (x = 50, width = 7.5m, z = 28..52) -> Lower Agora down to Roman Bath Palaestra
  buildTerrainPavedRoad(group, {
    axis: 'z',
    sStart: 28,
    sEnd: 52,
    centerOrtho: 50,
    roadWidth: 7.5,
    segments: 18,
    mats,
    heightFn: (z) => getTerrainHeight(50, z) + 0.04,
    slabSpacing: 1.8,
  });
  registry.addWalkable({
    minX: 46.25,
    maxX: 53.75,
    minZ: 28,
    maxZ: 52,
    priority: 2,
    getHeight: (_x, z) => getTerrainHeight(50, z) + 0.05,
  });

  const bathMarkers: ColumnSpec[] = [];
  [33, 41, 49].forEach((mz) => {
    const my = getTerrainHeight(50, mz) + 0.04;
    bathMarkers.push({ x: 45.9, y: my, z: mz }, { x: 54.1, y: my, z: mz });
  });
  placeInstancedColonnade(group, bathMarkers, 'doric', 3.5, 0.24, mats.limestone, registry, true);
  createBronzeBrazier(
    new THREE.Vector3(46.2, getTerrainHeight(50, 37) + 0.12, 37),
    0.88,
    mats,
    registry,
    group
  );
  createBronzeBrazier(
    new THREE.Vector3(53.8, getTerrainHeight(50, 45) + 0.12, 45),
    0.88,
    mats,
    registry,
    group
  );

  // =========================================================================
  // 3. KİBYRA MOUNTAIN SPRING AQUEDUCT (x = -110 -> -34, z = 10)
  // =========================================================================
  buildMountainAqueduct(group, registry, mats);

  // Landmark Pin for Sütunlu Cadde
  registry.landmarkPins.street = new THREE.Vector3(89, 13, 10);

  scene.add(group);
  return group;
}
