import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WorldRegistry } from '../types';
import { getMaterialLibrary, createWaterMaterial, type MaterialLibrary } from '../core/materials';
import {
  placeInstancedColonnade,
  createArchwayWall,
  createTerracedStaircase,
  createBronzeBrazier,
  createAmphoraBatch,
  createMarketStall,
  createStatuePlinth,
  createEntablature,
  createPediment,
  type ColumnSpec,
} from '../core/architectureKit';

/**
 * Scales BoxGeometry UVs to real-world meters so tiled stone/brick materials maintain
 * crisp masonry proportions regardless of slab size.
 */
function scaleBoxUVs(
  geo: THREE.BoxGeometry,
  w: number,
  h: number,
  d: number,
  metersPerTile = 8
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

function addPavedTerraceSlab(
  parent: THREE.Object3D,
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  topY: number,
  thickness: number,
  material: THREE.Material,
  metersPerTile = 10
): THREE.Mesh {
  const w = maxX - minX;
  const d = maxZ - minZ;
  const geo = scaleBoxUVs(new THREE.BoxGeometry(w, thickness, d), w, thickness, d, metersPerTile);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set((minX + maxX) * 0.5, topY - thickness * 0.5, (minZ + maxZ) * 0.5);
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  parent.add(mesh);
  return mesh;
}

interface PavingExclusion {
  minX?: number;
  maxX?: number;
  minZ?: number;
  maxZ?: number;
  cx?: number;
  cz?: number;
  radius?: number;
}

function createInstancedAgoraFlagstones(
  parent: THREE.Object3D,
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  topY: number,
  material: THREE.Material,
  exclusions: PavingExclusion[] = [],
  seedOffset = 0
): THREE.InstancedMesh | null {
  const stepX = 2.05;
  const stepZ = 1.55;
  const transforms: Array<{ x: number; y: number; z: number; sx: number; sz: number; tone: number }> = [];

  let row = 0;
  for (let z = minZ + stepZ * 0.5; z <= maxZ - stepZ * 0.45; z += stepZ) {
    const stagger = (row % 2) * (stepX * 0.48);
    for (let x = minX + stepX * 0.5 + stagger; x <= maxX - stepX * 0.45; x += stepX) {
      let skip = false;
      for (const ex of exclusions) {
        if (ex.radius !== undefined && ex.cx !== undefined && ex.cz !== undefined) {
          if (Math.hypot(x - ex.cx, z - ex.cz) < ex.radius) {
            skip = true;
            break;
          }
        } else if (
          ex.minX !== undefined &&
          ex.maxX !== undefined &&
          ex.minZ !== undefined &&
          ex.maxZ !== undefined
        ) {
          if (x >= ex.minX && x <= ex.maxX && z >= ex.minZ && z <= ex.maxZ) {
            skip = true;
            break;
          }
        }
      }
      if (skip) continue;

      const hash = Math.abs(Math.sin((x + seedOffset) * 12.9898 + z * 78.233) * 43758.5453) % 1;
      const sx = 0.88 + hash * 0.1;
      const sz = 0.88 + ((hash * 7.3) % 1) * 0.1;
      const yOff = (hash - 0.5) * 0.006;
      const tone = 0.91 + hash * 0.11;
      transforms.push({ x, y: topY - 0.015 + yOff, z, sx, sz, tone });
    }
    row++;
  }

  if (transforms.length === 0) return null;

  const slabGeo = scaleBoxUVs(
    new THREE.BoxGeometry(stepX * 0.96, 0.04, stepZ * 0.96),
    stepX * 0.96,
    0.04,
    stepZ * 0.96,
    4
  );
  const inst = new THREE.InstancedMesh(slabGeo, material, transforms.length);
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();

  for (let i = 0; i < transforms.length; i++) {
    const t = transforms[i];
    dummy.position.set(t.x, t.y, t.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(t.sx, 1, t.sz);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
    col.setRGB(t.tone, t.tone * 0.985, t.tone * 0.955);
    inst.setColorAt(i, col);
  }

  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  inst.computeBoundingSphere();
  inst.receiveShadow = true;
  inst.matrixAutoUpdate = false;
  inst.updateMatrix();
  parent.add(inst);
  return inst;
}

interface StoaSegmentOptions {
  xStart: number;
  xEnd: number;
  colZ: number;
  backZ: number;
  floorY: number;
  colHeight: number;
  colRadius: number;
  colStep: number;
  order: 'doric' | 'ionic' | 'corinthian';
  colMat: THREE.Material;
  wallMat: THREE.Material;
  mats: MaterialLibrary;
  hasBackWall?: boolean;
  roofSlopesTowardNorth?: boolean;
}

function buildStoaWing(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  opts: StoaSegmentOptions
): THREE.Group {
  const g = new THREE.Group();
  const minX = Math.min(opts.xStart, opts.xEnd);
  const maxX = Math.max(opts.xStart, opts.xEnd);
  const len = maxX - minX;
  const midX = (minX + maxX) * 0.5;
  const minZ = Math.min(opts.colZ, opts.backZ);
  const maxZ = Math.max(opts.colZ, opts.backZ);
  const depth = maxZ - minZ;
  const stylobateH = 0.22;
  const stylobateTop = opts.floorY + stylobateH;

  // Raised stylobate platform
  const stylobate = new THREE.Mesh(
    scaleBoxUVs(
      new THREE.BoxGeometry(len + 0.9, stylobateH + 0.35, depth + 1.15),
      len + 0.9,
      stylobateH + 0.35,
      depth + 1.15,
      6
    ),
    opts.wallMat
  );
  stylobate.position.set(midX, stylobateTop - (stylobateH + 0.35) * 0.5, (minZ + maxZ) * 0.5);
  stylobate.castShadow = true;
  stylobate.receiveShadow = true;
  stylobate.matrixAutoUpdate = false;
  stylobate.updateMatrix();
  g.add(stylobate);

  registry.addFlatWalkable(
    minX - 0.4,
    maxX + 0.4,
    minZ - 0.5,
    maxZ + 0.5,
    stylobateTop + 0.02,
    2
  );

  // Colonnade along front
  const colCount = Math.max(2, Math.round(len / opts.colStep) + 1);
  const colSpecs: ColumnSpec[] = [];
  for (let i = 0; i < colCount; i++) {
    const cx = minX + (len * i) / (colCount - 1);
    colSpecs.push({ x: cx, y: stylobateTop, z: opts.colZ });
  }
  placeInstancedColonnade(
    g,
    colSpecs,
    opts.order,
    opts.colHeight,
    opts.colRadius,
    opts.colMat,
    registry,
    true
  );

  // Classical entablature spanning above columns
  const entH = 0.92;
  const entTop = stylobateTop + opts.colHeight;
  const ent = createEntablature(len + 1.1, opts.colRadius * 2.5, entH, opts.colMat);
  ent.position.set(midX, entTop, opts.colZ);
  g.add(ent);

  // Rear masonry wall + engaged pilasters meeting the high rear roof eave cleanly
  const roofDepth = depth + 1.35;
  const slopeAngle = opts.roofSlopesTowardNorth ? -0.19 : 0.19;
  const wallH =
    opts.colHeight +
    entH +
    Math.abs(Math.sin(slopeAngle)) * (roofDepth * 0.42 + depth * 0.5) -
    0.04;
  if (opts.hasBackWall !== false) {
    const wallThick = 0.65;
    const backWall = new THREE.Mesh(
      scaleBoxUVs(
        new THREE.BoxGeometry(len + 0.9, wallH, wallThick),
        len + 0.9,
        wallH,
        wallThick,
        5
      ),
      opts.wallMat
    );
    backWall.position.set(midX, stylobateTop + wallH * 0.5, opts.backZ);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    backWall.matrixAutoUpdate = false;
    backWall.updateMatrix();
    g.add(backWall);

    registry.addCenteredBoxCollider(
      midX,
      stylobateTop + wallH * 0.5,
      opts.backZ,
      len + 0.9,
      wallH,
      wallThick + 0.25
    );

    // Instanced rear pilasters aligned with columns
    const pilGeo = scaleBoxUVs(
      new THREE.BoxGeometry(0.45, wallH + 0.08, 0.24),
      0.45,
      wallH + 0.08,
      0.24,
      4
    );
    const pilInst = new THREE.InstancedMesh(pilGeo, opts.colMat, colSpecs.length);
    const dummy = new THREE.Object3D();
    const inwardSign = opts.colZ > opts.backZ ? 1 : -1;
    colSpecs.forEach((c, idx) => {
      dummy.position.set(
        c.x,
        stylobateTop + wallH * 0.5,
        opts.backZ + inwardSign * (wallThick * 0.5 + 0.08)
      );
      dummy.updateMatrix();
      pilInst.setMatrixAt(idx, dummy.matrix);
    });
    pilInst.instanceMatrix.needsUpdate = true;
    pilInst.computeBoundingSphere();
    pilInst.castShadow = true;
    pilInst.receiveShadow = true;
    g.add(pilInst);
  } else {
    // Open double-peristyle: matching rear Ionic/Corinthian colonnade at backZ + rear entablature + attic bearer
    const rearSpecs: ColumnSpec[] = colSpecs.map((c) => ({
      x: c.x,
      y: c.y,
      z: opts.backZ,
    }));
    placeInstancedColonnade(
      g,
      rearSpecs,
      opts.order,
      opts.colHeight,
      opts.colRadius,
      opts.colMat,
      registry,
      true
    );

    const rearEnt = createEntablature(len + 1.1, opts.colRadius * 2.5, entH, opts.colMat);
    rearEnt.position.set(midX, entTop, opts.backZ);
    g.add(rearEnt);

    // Attic frieze bearer bridging the rear entablature up to the high eave of the sloped roof
    const bearerH = Math.max(0.18, wallH - (opts.colHeight + entH) + 0.04);
    const bearer = new THREE.Mesh(
      scaleBoxUVs(
        new THREE.BoxGeometry(len + 1.1, bearerH, opts.colRadius * 2.1),
        len + 1.1,
        bearerH,
        opts.colRadius * 2.1,
        5
      ),
      opts.wallMat
    );
    bearer.position.set(midX, entTop + entH + bearerH * 0.5, opts.backZ);
    bearer.castShadow = true;
    bearer.receiveShadow = true;
    bearer.matrixAutoUpdate = false;
    bearer.updateMatrix();
    g.add(bearer);
  }

  // Timber ceiling rafters (InstancedMesh)
  const rafterLen = depth + 0.9;
  const rafterGeo = new THREE.BoxGeometry(0.18, 0.22, rafterLen);
  const rafterCount = Math.max(4, Math.floor(len / 1.8));
  const rafterInst = new THREE.InstancedMesh(rafterGeo, opts.mats.darkWood, rafterCount);
  const rDummy = new THREE.Object3D();
  for (let i = 0; i < rafterCount; i++) {
    const rx = minX + ((i + 0.5) / rafterCount) * len;
    rDummy.position.set(rx, entTop + entH - 0.1, (opts.colZ + opts.backZ) * 0.5);
    rDummy.updateMatrix();
    rafterInst.setMatrixAt(i, rDummy.matrix);
  }
  rafterInst.instanceMatrix.needsUpdate = true;
  rafterInst.computeBoundingSphere();
  rafterInst.castShadow = true;
  g.add(rafterInst);

  // Sloped terracotta tile portico roof
  const roofGeo = scaleBoxUVs(
    new THREE.BoxGeometry(len + 1.35, 0.22, roofDepth),
    len + 1.35,
    0.22,
    roofDepth,
    5
  );
  const roof = new THREE.Mesh(roofGeo, opts.mats.terracotta);
  roof.position.set(
    midX,
    entTop + entH + Math.abs(Math.sin(slopeAngle)) * roofDepth * 0.42 + 0.05,
    (opts.colZ + opts.backZ) * 0.5
  );
  roof.rotation.x = slopeAngle;
  roof.castShadow = true;
  roof.receiveShadow = true;
  roof.matrixAutoUpdate = false;
  roof.updateMatrix();
  g.add(roof);

  parent.add(g);
  return g;
}

interface CornerSlabVertex {
  x: number;
  yTop: number;
  yBot: number;
  z: number;
}

/**
 * Builds a watertight, sharp-edged thick roof slab from explicit top/bottom corner rings
 * and CCW top-face triangle indices, with world-meter terracotta UVs.
 */
function createThickRoofSlab(
  verts: CornerSlabVertex[],
  topTris: Array<[number, number, number]>,
  metersPerTile = 5
): THREE.BufferGeometry {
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

  for (const [i0, i1, i2] of topTris) {
    const p0 = verts[i0];
    const p1 = verts[i1];
    const p2 = verts[i2];

    // Ensure +Y winding on top face
    const ux = p1.x - p0.x;
    const uy = p1.yTop - p0.yTop;
    const uz = p1.z - p0.z;
    const vx = p2.x - p0.x;
    const vy = p2.yTop - p0.yTop;
    const vz = p2.z - p0.z;
    const ny = uz * vx - ux * vz;
    void uy;
    void vy;

    const [a, b, c] = ny >= 0 ? [p0, p1, p2] : [p0, p2, p1];
    pushTri(
      a.x,
      a.yTop,
      a.z,
      a.x / metersPerTile,
      a.z / metersPerTile,
      b.x,
      b.yTop,
      b.z,
      b.x / metersPerTile,
      b.z / metersPerTile,
      c.x,
      c.yTop,
      c.z,
      c.x / metersPerTile,
      c.z / metersPerTile
    );

    // Bottom face (opposite winding)
    pushTri(
      a.x,
      a.yBot,
      a.z,
      a.x / metersPerTile,
      a.z / metersPerTile,
      c.x,
      c.yBot,
      c.z,
      c.x / metersPerTile,
      c.z / metersPerTile,
      b.x,
      b.yBot,
      b.z,
      b.x / metersPerTile,
      b.z / metersPerTile
    );
  }

  // Perimeter fascia walls around the loop (ensure outward normal via centroid check)
  let cxAvg = 0;
  let czAvg = 0;
  for (const p of verts) {
    cxAvg += p.x;
    czAvg += p.z;
  }
  cxAvg /= verts.length;
  czAvg /= verts.length;

  let perimDist = 0;
  for (let i = 0; i < verts.length; i++) {
    const p0 = verts[i];
    const p1 = verts[(i + 1) % verts.length];
    const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z);
    const u0 = perimDist / metersPerTile;
    const u1 = (perimDist + segLen) / metersPerTile;
    perimDist += segLen;

    // Candidate outward normal for quad (p0.top, p0.bot, p1.bot)
    const mx = (p0.x + p1.x) * 0.5 - cxAvg;
    const mz = (p0.z + p1.z) * 0.5 - czAvg;
    const dx = p1.x - p0.x;
    const dz = p1.z - p0.z;
    // (0, -1, 0) x (dx, 0, dz) = (-dz, 0, dx)
    const dotOut = -dz * mx + dx * mz;

    if (dotOut >= 0) {
      pushTri(
        p0.x,
        p0.yTop,
        p0.z,
        u0,
        p0.yTop / metersPerTile,
        p0.x,
        p0.yBot,
        p0.z,
        u0,
        p0.yBot / metersPerTile,
        p1.x,
        p1.yBot,
        p1.z,
        u1,
        p1.yBot / metersPerTile
      );
      pushTri(
        p0.x,
        p0.yTop,
        p0.z,
        u0,
        p0.yTop / metersPerTile,
        p1.x,
        p1.yBot,
        p1.z,
        u1,
        p1.yBot / metersPerTile,
        p1.x,
        p1.yTop,
        p1.z,
        u1,
        p1.yTop / metersPerTile
      );
    } else {
      pushTri(
        p0.x,
        p0.yTop,
        p0.z,
        u0,
        p0.yTop / metersPerTile,
        p1.x,
        p1.yBot,
        p1.z,
        u1,
        p1.yBot / metersPerTile,
        p0.x,
        p0.yBot,
        p0.z,
        u0,
        p0.yBot / metersPerTile
      );
      pushTri(
        p0.x,
        p0.yTop,
        p0.z,
        u0,
        p0.yTop / metersPerTile,
        p1.x,
        p1.yTop,
        p1.z,
        u1,
        p1.yTop / metersPerTile,
        p1.x,
        p1.yBot,
        p1.z,
        u1,
        p1.yBot / metersPerTile
      );
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Closes Upper Agora NW (corner = 'nw') or SW (corner = 'sw') stoa corner gaps
 * with stylobate continuity, limestone corner piers & backWall blocks,
 * entablature returns, timber rafters, and mitered terracotta corner roof tiles.
 */
function buildUpperAgoraStoaCorner(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  corner: 'nw' | 'sw',
  upperY: number,
  mats: MaterialLibrary
): void {
  const isNW = corner === 'nw';
  const zSign = isNW ? -1 : 1;
  const mapZ = (nwZ: number) => (isNW ? nwZ : 20 - nwZ);
  const stTop = upperY + 0.22;

  // 1. Corner stylobate slab bridging North/South stoa stylobates and West stoa stylobate
  const stZ0 = mapZ(-9.78);
  const stZ1 = mapZ(-5.88);
  const stMinZ = Math.min(stZ0, stZ1);
  const stMaxZ = Math.max(stZ0, stZ1);
  const stD = stMaxZ - stMinZ;
  const styloCorner = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(3.4, 0.57, stD), 3.4, 0.57, stD, 6),
    mats.limestone
  );
  styloCorner.position.set(-38.9, stTop - 0.285, (stMinZ + stMaxZ) * 0.5);
  styloCorner.castShadow = true;
  styloCorner.receiveShadow = true;
  styloCorner.matrixAutoUpdate = false;
  styloCorner.updateMatrix();
  parent.add(styloCorner);
  registry.addFlatWalkable(-40.5, -37.2, stMinZ, stMaxZ, stTop + 0.02, 2);

  // 2. Corner limestone backWall extensions + monumental outer corner pier
  // West backWall continuation: x = -39.9, z = -9.525 .. -5.88 (or mirrored in SW)
  const wWallZ0 = mapZ(-9.525);
  const wWallZ1 = mapZ(-5.88);
  const wWallLen = Math.abs(wWallZ1 - wWallZ0);
  const wWallMidZ = (wWallZ0 + wWallZ1) * 0.5;
  const westCornerWall = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.65, 6.92, wWallLen), 0.65, 6.92, wWallLen, 5),
    mats.limestone
  );
  westCornerWall.position.set(-39.9, stTop + 3.46, wWallMidZ);
  westCornerWall.castShadow = true;
  westCornerWall.receiveShadow = true;
  westCornerWall.matrixAutoUpdate = false;
  westCornerWall.updateMatrix();
  parent.add(westCornerWall);
  registry.addCenteredBoxCollider(-39.9, stTop + 3.46, wWallMidZ, 0.85, 6.92, wWallLen);

  // North/South backWall continuation: z = -9.2 (or 29.2), x = -40.225 .. -37.93
  const nsWallZ = mapZ(-9.2);
  const nsWallLen = 2.3;
  const nsWallMidX = -39.075;
  const nsCornerWall = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(nsWallLen, 6.84, 0.65), nsWallLen, 6.84, 0.65, 5),
    mats.limestone
  );
  nsCornerWall.position.set(nsWallMidX, stTop + 3.42, nsWallZ);
  nsCornerWall.castShadow = true;
  nsCornerWall.receiveShadow = true;
  nsCornerWall.matrixAutoUpdate = false;
  nsCornerWall.updateMatrix();
  parent.add(nsCornerWall);
  registry.addCenteredBoxCollider(nsWallMidX, stTop + 3.42, nsWallZ, nsWallLen, 6.84, 0.85);

  // Corner limestone ashlar pier + interior engaged anta pilaster
  const cornerPier = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.95, 7.02, 0.95), 0.95, 7.02, 0.95, 4),
    mats.limestone
  );
  cornerPier.position.set(-39.9, stTop + 3.51, nsWallZ);
  cornerPier.castShadow = true;
  cornerPier.receiveShadow = true;
  cornerPier.matrixAutoUpdate = false;
  cornerPier.updateMatrix();
  parent.add(cornerPier);

  const innerAnta = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.46, 6.85, 0.46), 0.46, 6.85, 0.46, 4),
    mats.marble
  );
  innerAnta.position.set(-39.5, stTop + 3.425, mapZ(-8.8));
  innerAnta.castShadow = true;
  innerAnta.receiveShadow = true;
  parent.add(innerAnta);

  // 3. Classical marble entablature return tying North/South entablature into West wing entablature
  const retZ0 = mapZ(-7.65);
  const retZ1 = mapZ(-5.90);
  const retLen = Math.abs(retZ1 - retZ0);
  const entReturn = createEntablature(retLen, 0.88, 0.92, mats.marble);
  entReturn.rotation.y = Math.PI / 2;
  entReturn.position.set(-37.8, stTop + 5.5, (retZ0 + retZ1) * 0.5);
  parent.add(entReturn);

  // Corner timber ceiling rafters tucked cleanly under the corner roof
  const rafterY = stTop + 5.5 + 0.92 - 0.1;
  [mapZ(-8.1), mapZ(-7.1), mapZ(-6.2)].forEach((rz) => {
    const r = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.2, 0.18), mats.darkWood);
    r.position.set(-38.8, rafterY, rz);
    r.castShadow = true;
    parent.add(r);
  });
  const diagRafter = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 0.22), mats.darkWood);
  diagRafter.position.set(-39.0, rafterY + 0.15, mapZ(-7.9));
  diagRafter.rotation.y = isNW ? -Math.PI / 4 : Math.PI / 4;
  parent.add(diagRafter);

  // 4. Mitered terracotta corner roof tiles meeting North/South & West stoa roofs seamlessly
  const zOutTop = mapZ(-9.824);
  const zOutBot = mapZ(-9.866);
  const zInTop = mapZ(-6.534);
  const zInBot = mapZ(-6.576);
  const zWestEdge = mapZ(-6.10);

  // North/South extension wedge (meets North/South roof at x = -38.175)
  const nsVerts: CornerSlabVertex[] = [
    { x: -40.597, yTop: 19.914, yBot: 19.698, z: zOutTop }, // 0: outer corner
    { x: -38.175, yTop: 19.910, yBot: 19.694, z: zOutTop }, // 1: meets N/S outer eave
    { x: -38.175, yTop: 19.277, yBot: 19.061, z: zInTop }, // 2: meets N/S inner eave
  ];
  // Adjust bottom Z slightly along slope for exact coplanar fascia match
  const nsSlopeZ = zOutBot - zOutTop;
  void nsSlopeZ;
  const nsGeo = createThickRoofSlab(nsVerts, [[0, 1, 2]], 5);
  const nsRoof = new THREE.Mesh(nsGeo, mats.terracotta);
  nsRoof.castShadow = true;
  nsRoof.receiveShadow = true;
  nsRoof.matrixAutoUpdate = false;
  nsRoof.updateMatrix();
  parent.add(nsRoof);

  // West extension polygon (meets West roof at z = -6.1 / 26.1 and N/S roof at z = -6.534 / 26.534)
  const wVerts: CornerSlabVertex[] = [
    { x: -40.597, yTop: 19.914, yBot: 19.698, z: zOutTop }, // 0: outer corner A
    { x: -38.175, yTop: 19.277, yBot: 19.061, z: zInTop }, // 1: C
    { x: -37.061, yTop: 19.258, yBot: 19.042, z: zInTop }, // 2: D
    { x: -37.061, yTop: 19.238, yBot: 19.022, z: zWestEdge }, // 3: E
    { x: -40.597, yTop: 19.918, yBot: 19.702, z: zWestEdge }, // 4: F
  ];
  const wGeo = createThickRoofSlab(
    wVerts,
    [
      [4, 3, 2],
      [4, 2, 1],
      [4, 1, 0],
    ],
    5
  );
  const wRoof = new THREE.Mesh(wGeo, mats.terracotta);
  wRoof.castShadow = true;
  wRoof.receiveShadow = true;
  wRoof.matrixAutoUpdate = false;
  wRoof.updateMatrix();
  parent.add(wRoof);

  // Classical terracotta hip ridge cap beam (imbrex) along the miter diagonal A -> C
  const pAx = -40.597;
  const pAy = 19.914;
  const pAz = zOutTop;
  const pCx = -38.175;
  const pCy = 19.277;
  const pCz = zInTop;
  const hipVec = new THREE.Vector3(pCx - pAx, pCy - pAy, pCz - pAz);
  const hipLen = hipVec.length() + 0.08;
  const hipCap = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(0.24, 0.14, hipLen), 0.24, 0.14, hipLen, 4),
    mats.terracotta
  );
  hipCap.position.set((pAx + pCx) * 0.5, (pAy + pCy) * 0.5 + 0.04, (pAz + pCz) * 0.5);
  hipCap.lookAt(pCx, pCy + 0.04, pCz);
  hipCap.castShadow = true;
  hipCap.receiveShadow = true;
  parent.add(hipCap);

  void zSign;
  void zOutBot;
  void zInBot;
}

/**
 * Bridges the Upper Agora West opening (x = -37.8, z = 5.5..14.5) with a monumental
 * arched Aqueduct Entry Portal + entablature tying the North & South West Stoa wings
 * cleanly together around the incoming Aqueduct while keeping the opening passable.
 */
function buildUpperAgoraWestPortal(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  upperY: number,
  mats: MaterialLibrary
): void {
  const px = -37.8;
  const pz = 10;
  const portalW = 9.0; // z = 5.5 .. 14.5
  const portalH = 6.9; // y = 12.53 .. 19.43
  const archW = 5.4; // z = 7.3 .. 12.7
  const archH = 6.25; // crown at 18.78m, clearing incoming aqueduct trough (18.32m) cleanly!
  const depth = 1.05;
  const stTop = upperY + 0.22;

  const portalArch = createArchwayWall(portalW, portalH, depth, archW, archH, mats.limestone);
  portalArch.rotation.y = Math.PI / 2;
  portalArch.position.set(px, upperY, pz);
  parent.add(portalArch);

  // Flanking pier plinths, impost moldings, and engaged marble pilasters on East & West faces
  [6.4, 13.6].forEach((pierZ) => {
    const plinth = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(1.26, 0.36, 1.68), 1.26, 0.36, 1.68, 4),
      mats.marble
    );
    plinth.position.set(px, upperY + 0.14, pierZ);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    parent.add(plinth);

    const impost = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(1.24, 0.26, 1.74), 1.24, 0.26, 1.74, 4),
      mats.marble
    );
    impost.position.set(px, upperY + 3.56, pierZ);
    impost.castShadow = true;
    impost.receiveShadow = true;
    parent.add(impost);

    [-0.56, 0.56].forEach((xOff) => {
      const pilaster = new THREE.Mesh(
        scaleBoxUVs(new THREE.BoxGeometry(0.16, 5.5, 0.48), 0.16, 5.5, 0.48, 4),
        mats.marble
      );
      pilaster.position.set(px + xOff, stTop + 2.75, pierZ);
      pilaster.castShadow = true;
      pilaster.receiveShadow = true;
      parent.add(pilaster);
    });
  });

  // Flanking entablature tie-ins connecting cleanly to the West Stoa wing entablatures at stTop + 5.5
  [
    [5.5, 7.25],
    [12.75, 14.5],
  ].forEach(([z0, z1]) => {
    const segLen = z1 - z0;
    const tieEnt = createEntablature(segLen + 0.2, 0.88, 0.92, mats.marble);
    tieEnt.rotation.y = Math.PI / 2;
    tieEnt.position.set(px, stTop + 5.5, (z0 + z1) * 0.5);
    parent.add(tieEnt);
  });

  // Crowning central portal entablature & classical pediment over the archway
  const topEnt = createEntablature(7.8, 1.32, 0.88, mats.marble);
  topEnt.rotation.y = Math.PI / 2;
  topEnt.position.set(px, upperY + portalH, pz);
  parent.add(topEnt);

  const ped = createPediment(8.1, 1.2, 1.35, mats.marble, mats.limestone);
  ped.rotation.y = Math.PI / 2;
  ped.position.set(px, upperY + portalH + 0.88, pz);
  parent.add(ped);

  // Register box colliders ONLY on the two flanking masonry piers, keeping z = 7.3..12.7 passable!
  registry.addBoxCollider(-38.45, -37.15, upperY - 0.2, upperY + portalH + 0.4, 5.35, 7.32);
  registry.addBoxCollider(-38.45, -37.15, upperY - 0.2, upperY + portalH + 0.4, 12.68, 14.65);
}

function buildRetainingWallSegment(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  x: number,
  zStart: number,
  zEnd: number,
  baseY: number,
  topY: number,
  thickness: number,
  mats: MaterialLibrary
): void {
  const len = Math.abs(zEnd - zStart);
  const midZ = (zStart + zEnd) * 0.5;
  const totalH = topY - baseY;

  const wallGeo = scaleBoxUVs(
    new THREE.BoxGeometry(thickness, totalH, len),
    thickness,
    totalH,
    len,
    6
  );
  const wall = new THREE.Mesh(wallGeo, mats.weatheredLimestone);
  wall.position.set(x, baseY + totalH * 0.5, midZ);
  wall.castShadow = true;
  wall.receiveShadow = true;
  wall.matrixAutoUpdate = false;
  wall.updateMatrix();
  parent.add(wall);

  // Molded limestone coping stone above upper terrace level
  const capGeo = scaleBoxUVs(
    new THREE.BoxGeometry(thickness + 0.34, 0.22, len + 0.16),
    thickness + 0.34,
    0.22,
    len + 0.16,
    5
  );
  const cap = new THREE.Mesh(capGeo, mats.limestone);
  cap.position.set(x, topY + 0.11, midZ);
  cap.castShadow = true;
  cap.receiveShadow = true;
  cap.matrixAutoUpdate = false;
  cap.updateMatrix();
  parent.add(cap);

  // Engaged east-facing ashlar buttress pilasters
  const pilCount = Math.max(2, Math.floor(len / 3.6) + 1);
  const pilGeo = scaleBoxUVs(
    new THREE.BoxGeometry(0.32, totalH + 0.12, 0.48),
    0.32,
    totalH + 0.12,
    0.48,
    4
  );
  const pilInst = new THREE.InstancedMesh(pilGeo, mats.limestone, pilCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < pilCount; i++) {
    const pz = Math.min(zStart, zEnd) + 0.55 + ((len - 1.1) * i) / (pilCount - 1);
    dummy.position.set(x + thickness * 0.5 + 0.12, baseY + totalH * 0.5, pz);
    dummy.updateMatrix();
    pilInst.setMatrixAt(i, dummy.matrix);
  }
  pilInst.instanceMatrix.needsUpdate = true;
  pilInst.computeBoundingSphere();
  pilInst.castShadow = true;
  pilInst.receiveShadow = true;
  parent.add(pilInst);

  registry.addCenteredBoxCollider(x, baseY + totalH * 0.5, midZ, thickness + 0.35, totalH + 0.8, len);
}

function buildPublicBench(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  x: number,
  y: number,
  z: number,
  yaw: number,
  mats: MaterialLibrary
): void {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;

  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.68), mats.marble);
  seat.position.y = 0.52;
  seat.castShadow = true;
  seat.receiveShadow = true;
  g.add(seat);

  const legGeo = new THREE.BoxGeometry(0.24, 0.48, 0.62);
  [-1.02, 0, 1.02].forEach((lx) => {
    const leg = new THREE.Mesh(legGeo, mats.limestone);
    leg.position.set(lx, 0.24, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    g.add(leg);
  });

  // Carved bolster end scrolls
  const scrollGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.68, 10);
  scrollGeo.rotateX(Math.PI / 2);
  [-1.24, 1.24].forEach((sx) => {
    const sc = new THREE.Mesh(scrollGeo, mats.marble);
    sc.position.set(sx, 0.63, 0);
    sc.castShadow = true;
    g.add(sc);
  });

  g.matrixAutoUpdate = false;
  g.updateMatrix();
  parent.add(g);

  const cos = Math.abs(Math.cos(yaw));
  const sin = Math.abs(Math.sin(yaw));
  const w = 2.6 * cos + 0.72 * sin;
  const d = 0.72 * cos + 2.6 * sin;
  registry.addCenteredBoxCollider(x, y + 0.4, z, w, 0.9, d);
}

function buildKibyraIronWorkshop(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  x: number,
  y: number,
  z: number,
  mats: MaterialLibrary
): void {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  // Stone forge hearth & hood
  const hearthBase = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(2.1, 1.05, 1.55), 2.1, 1.05, 1.55, 3),
    mats.romanBrick
  );
  hearthBase.position.set(0, 0.525, 0);
  hearthBase.castShadow = true;
  hearthBase.receiveShadow = true;
  g.add(hearthBase);

  const hearthSideGeo = new THREE.BoxGeometry(0.28, 1.0, 1.35);
  [-0.85, 0.85].forEach((sx) => {
    const side = new THREE.Mesh(hearthSideGeo, mats.darkStone);
    side.position.set(sx, 1.52, -0.05);
    side.castShadow = true;
    g.add(side);
  });

  const hearthBack = new THREE.Mesh(new THREE.BoxGeometry(1.98, 1.25, 0.32), mats.darkStone);
  hearthBack.position.set(0, 1.65, -0.58);
  hearthBack.castShadow = true;
  g.add(hearthBack);

  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.18, 1.15, 4), mats.terracotta);
  hood.rotation.y = Math.PI / 4;
  hood.position.set(0, 2.58, -0.1);
  hood.castShadow = true;
  g.add(hood);

  // Glowing forge coal bed
  const coalMat = new THREE.MeshStandardMaterial({
    color: 0x331105,
    emissive: 0xff4c0a,
    emissiveIntensity: 2.1,
    roughness: 0.9,
  });
  const coals = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.18, 12), coalMat);
  coals.position.set(0, 1.1, 0.08);
  g.add(coals);

  // Glowing forge brazier beside hearth
  createBronzeBrazier(new THREE.Vector3(x + 2.0, y, z + 0.5), 0.92, mats, registry, parent);

  // Heavy limestone anvil block & iron horn anvil
  const anvilStump = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.52, 0.72, 10), mats.weatheredLimestone);
  anvilStump.position.set(-2.35, 0.36, 1.45);
  anvilStump.castShadow = true;
  anvilStump.receiveShadow = true;
  g.add(anvilStump);

  const anvilBase = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.34), mats.darkStone);
  anvilBase.position.set(-2.35, 0.83, 1.45);
  anvilBase.castShadow = true;
  g.add(anvilBase);

  const anvilFace = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.16, 0.28), mats.agedBronze);
  anvilFace.position.set(-2.35, 1.0, 1.45);
  anvilFace.castShadow = true;
  g.add(anvilFace);

  const anvilHorn = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 8), mats.agedBronze);
  anvilHorn.rotation.z = -Math.PI / 2;
  anvilHorn.position.set(-1.86, 1.01, 1.45);
  g.add(anvilHorn);

  // Glowing hot iron billet resting on anvil
  const billetMat = new THREE.MeshStandardMaterial({
    color: 0x451204,
    emissive: 0xff6210,
    emissiveIntensity: 2.4,
    roughness: 0.45,
    metalness: 0.5,
  });
  const billet = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.09), billetMat);
  billet.position.set(-2.35, 1.11, 1.45);
  billet.rotation.y = 0.35;
  g.add(billet);

  // Forged bronze vessels & cauldrons (LatheGeometry)
  const vesselProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.18, 0.02),
    new THREE.Vector2(0.32, 0.28),
    new THREE.Vector2(0.28, 0.5),
    new THREE.Vector2(0.21, 0.58),
    new THREE.Vector2(0.27, 0.65),
    new THREE.Vector2(0.22, 0.65),
  ];
  const vesselGeo = new THREE.LatheGeometry(vesselProfile, 14);
  [
    [1.6, 0, -1.0, 1.05],
    [2.3, 0, -0.7, 0.85],
    [-1.4, 0, -1.25, 0.95],
  ].forEach(([vx, vy, vz, vs]) => {
    const vessel = new THREE.Mesh(vesselGeo, mats.agedBronze);
    vessel.position.set(vx, vy, vz);
    vessel.scale.setScalar(vs);
    vessel.castShadow = true;
    vessel.receiveShadow = true;
    g.add(vessel);
  });

  // Polished bronze shields / iron ingots display table
  const bench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.72, 0.78), mats.darkWood);
  bench.position.set(0.3, 0.36, 2.25);
  bench.castShadow = true;
  bench.receiveShadow = true;
  g.add(bench);

  const ingotGeo = new THREE.BoxGeometry(0.34, 0.11, 0.16);
  for (let i = 0; i < 5; i++) {
    const ingot = new THREE.Mesh(ingotGeo, i % 2 === 0 ? mats.agedBronze : mats.goldTrim);
    ingot.position.set(-0.42 + i * 0.36, 0.78, 2.25 + (i % 2) * 0.14);
    ingot.rotation.y = (i - 2) * 0.12;
    ingot.castShadow = true;
    g.add(ingot);
  }

  parent.add(g);

  registry.addCenteredBoxCollider(x, y + 1.0, z, 2.3, 2.4, 1.75);
  registry.addCylCollider(x - 2.35, z + 1.45, 0.75, y, y + 1.4);
  registry.addCenteredBoxCollider(x + 0.3, y + 0.5, z + 2.25, 2.3, 1.1, 0.9);
}

/**
 * Builds the MS 23 Circular Tholos Nymphaeum (Diameter 15m, Height 8.4m)
 * centered at (-22, 12.53, +10) on the Upper Agora.
 */
function buildCircularNymphaeum(
  parent: THREE.Object3D,
  registry: WorldRegistry,
  cx: number,
  baseY: number,
  cz: number,
  mats: MaterialLibrary
): void {
  const g = new THREE.Group();
  g.position.set(cx, baseY, cz);

  // 1. Stepped circular limestone krepis + outer basin wall (R_outer = 7.5m, rim y = +0.82 => 13.35)
  const outerProfile = [
    new THREE.Vector2(4.9, 0.0),
    new THREE.Vector2(7.72, 0.0),
    new THREE.Vector2(7.72, 0.15),
    new THREE.Vector2(7.5, 0.15),
    new THREE.Vector2(7.5, 0.74),
    new THREE.Vector2(7.58, 0.77),
    new THREE.Vector2(7.58, 0.82), // Rim at local +0.82 => world 13.35
    new THREE.Vector2(7.14, 0.82),
    new THREE.Vector2(7.14, 0.2), // Pool floor inside
    new THREE.Vector2(4.95, 0.2),
  ];
  const outerBasinGeo = new THREE.LatheGeometry(outerProfile, 48);
  const outerBasin = new THREE.Mesh(outerBasinGeo, mats.limestone);
  outerBasin.castShadow = true;
  outerBasin.receiveShadow = true;
  g.add(outerBasin);

  // Dark wet limestone lower pool bed
  const lowerBed = new THREE.Mesh(new THREE.RingGeometry(4.95, 7.16, 48), mats.darkStone);
  lowerBed.rotation.x = -Math.PI / 2;
  lowerBed.position.y = 0.21;
  lowerBed.receiveShadow = true;
  g.add(lowerBed);

  // 2. Inner raised podium basin (R_outer = 5.05m, R_inner = 4.58m, rim local +1.52 => world 14.05)
  const innerProfile = [
    new THREE.Vector2(2.55, 0.2),
    new THREE.Vector2(5.08, 0.2),
    new THREE.Vector2(5.05, 1.44),
    new THREE.Vector2(5.12, 1.48),
    new THREE.Vector2(5.12, 1.54), // Rim at local +1.52..1.54 => world 14.05
    new THREE.Vector2(4.58, 1.54),
    new THREE.Vector2(4.58, 0.75), // Inner pool bed
    new THREE.Vector2(2.55, 0.75),
  ];
  const innerBasinGeo = new THREE.LatheGeometry(innerProfile, 48);
  const innerBasin = new THREE.Mesh(innerBasinGeo, mats.marble);
  innerBasin.castShadow = true;
  innerBasin.receiveShadow = true;
  g.add(innerBasin);

  // Dark inner pool bed
  const innerBed = new THREE.Mesh(new THREE.RingGeometry(2.55, 4.6, 48), mats.darkStone);
  innerBed.rotation.x = -Math.PI / 2;
  innerBed.position.y = 0.76;
  innerBed.receiveShadow = true;
  g.add(innerBed);

  // Animated GLSL spring water in both concentric pools
  // Note: keep RingGeometry in XY plane and rotate mesh X by -PI/2 so vertex shader pos.z ripple moves vertically!
  const poolWaterMat = createWaterMaterial({
    shallowColor: 0x52c7cc,
    deepColor: 0x166470,
    opacity: 0.87,
    waveScale: 4.2,
    rippleSpeed: 2.1,
  });
  registry.waterMaterials.push(poolWaterMat);

  const lowerWater = new THREE.Mesh(new THREE.RingGeometry(5.02, 7.18, 56, 4), poolWaterMat);
  lowerWater.rotation.x = -Math.PI / 2;
  lowerWater.position.y = 0.67; // world 13.20
  g.add(lowerWater);

  const upperWater = new THREE.Mesh(new THREE.RingGeometry(2.58, 4.6, 48, 4), poolWaterMat);
  upperWater.rotation.x = -Math.PI / 2;
  upperWater.position.y = 1.25; // world 13.78
  g.add(upperWater);

  // 3. Twelve marble column pedestals rising out of the inner pool at R = 4.15m (top at local +1.27 => world 13.80)
  const pedGeo = new THREE.CylinderGeometry(0.36, 0.42, 0.62, 8);
  const pedInst = new THREE.InstancedMesh(pedGeo, mats.marble, 12);
  const dummy = new THREE.Object3D();
  const colSpecs: ColumnSpec[] = [];
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const px = Math.cos(ang) * 4.15;
    const pz = Math.sin(ang) * 4.15;
    dummy.position.set(px, 0.96, pz);
    dummy.rotation.set(0, -ang, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    pedInst.setMatrixAt(i, dummy.matrix);
    colSpecs.push({ x: cx + px, y: baseY + 1.27, z: cz + pz, rotationY: -ang });
  }
  pedInst.instanceMatrix.needsUpdate = true;
  pedInst.computeBoundingSphere();
  pedInst.castShadow = true;
  pedInst.receiveShadow = true;
  g.add(pedInst);

  // 4. Central Cylindrical Ashlar Drum (R = 2.6m, world y = 12.6..17.2 => local 0.07..4.67)
  const drumProfile = [
    new THREE.Vector2(0.0, 0.07),
    new THREE.Vector2(2.76, 0.07),
    new THREE.Vector2(2.76, 1.3),
    new THREE.Vector2(2.6, 1.38),
    new THREE.Vector2(2.6, 2.86),
    new THREE.Vector2(2.68, 2.94),
    new THREE.Vector2(2.68, 3.06),
    new THREE.Vector2(2.58, 3.12),
    new THREE.Vector2(2.58, 4.48),
    new THREE.Vector2(2.74, 4.58),
    new THREE.Vector2(2.74, 4.72), // world 17.25
    new THREE.Vector2(0.0, 4.72),
  ];
  const drumGeo = new THREE.LatheGeometry(drumProfile, 36);
  const drumMesh = new THREE.Mesh(drumGeo, mats.limestone);
  drumMesh.castShadow = true;
  drumMesh.receiveShadow = true;
  g.add(drumMesh);

  // 8 Carved Recessed Niches around upper drum (0, 45, 90, ...)
  const nicheGroup = new THREE.Group();
  const nichePilasterGeo = new THREE.BoxGeometry(0.14, 0.96, 0.22);
  const nicheSillGeo = new THREE.BoxGeometry(0.92, 0.14, 0.28);
  const nicheArchGeo = new THREE.CylinderGeometry(
    0.43,
    0.43,
    0.22,
    12,
    1,
    false,
    -Math.PI / 2,
    Math.PI
  );
  nicheArchGeo.rotateX(-Math.PI / 2);
  const nicheBackGeo = new THREE.BoxGeometry(0.62, 0.96, 0.08);
  const urnGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.09, 0.04),
      new THREE.Vector2(0.16, 0.25),
      new THREE.Vector2(0.08, 0.44),
      new THREE.Vector2(0.12, 0.52),
      new THREE.Vector2(0, 0.52),
    ],
    10
  );

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const ng = new THREE.Group();
    ng.position.set(Math.sin(a) * 2.58, 3.68, Math.cos(a) * 2.58);
    ng.rotation.y = a;

    const leftPil = new THREE.Mesh(nichePilasterGeo, mats.marble);
    leftPil.position.set(-0.36, -0.02, 0.1);
    leftPil.castShadow = true;

    const rightPil = new THREE.Mesh(nichePilasterGeo, mats.marble);
    rightPil.position.set(0.36, -0.02, 0.1);
    rightPil.castShadow = true;

    const sill = new THREE.Mesh(nicheSillGeo, mats.marble);
    sill.position.set(0, -0.53, 0.12);
    sill.castShadow = true;

    const arch = new THREE.Mesh(nicheArchGeo, mats.marble);
    arch.position.set(0, 0.46, 0.1);
    arch.castShadow = true;

    const recess = new THREE.Mesh(nicheBackGeo, mats.darkStone);
    recess.position.set(0, -0.02, 0.03);

    const urn = new THREE.Mesh(urnGeo, mats.polishedMarble);
    urn.position.set(0, -0.46, 0.14);
    urn.castShadow = true;

    ng.add(leftPil, rightPil, sill, arch, recess, urn);
    nicheGroup.add(ng);
  }
  g.add(nicheGroup);

  // 8 Sculpted Limestone Lion & Panther-Skin Waterspouts (at 22.5, 67.5, ... clearing all 12 columns!)
  const maneGeo = new THREE.TorusGeometry(0.24, 0.075, 8, 12);
  const snoutGeo = new THREE.BoxGeometry(0.24, 0.2, 0.24);
  const plaqueGeo = new THREE.BoxGeometry(0.52, 0.72, 0.12);
  const nozzleGeo = new THREE.CylinderGeometry(0.045, 0.06, 0.22, 8);
  nozzleGeo.rotateX(Math.PI / 2);

  const spoutTips: Array<{ x: number; y: number; z: number; angle: number }> = [];
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    const sg = new THREE.Group();
    sg.position.set(Math.sin(a) * 2.6, 2.32, Math.cos(a) * 2.6); // world y = 14.85
    sg.rotation.y = a;

    const plaque = new THREE.Mesh(plaqueGeo, mats.marble);
    plaque.position.set(0, -0.22, 0.04); // draped panther-skin relief apron
    plaque.castShadow = true;

    const mane = new THREE.Mesh(maneGeo, mats.limestone);
    mane.position.set(0, 0.04, 0.09);
    mane.castShadow = true;

    const snout = new THREE.Mesh(snoutGeo, mats.limestone);
    snout.position.set(0, 0.02, 0.16);
    snout.castShadow = true;

    const nozzle = new THREE.Mesh(nozzleGeo, mats.agedBronze);
    nozzle.position.set(0, -0.02, 0.26);

    sg.add(plaque, mane, snout, nozzle);
    g.add(sg);

    spoutTips.push({
      x: Math.sin(a) * 2.94,
      y: 2.3,
      z: Math.cos(a) * 2.94,
      angle: a,
    });
  }

  // 8 Carved inner-rim overflow scuppers (at 0, 45, 90, ...)
  const scupperGeo = new THREE.BoxGeometry(0.32, 0.16, 0.44);
  const scupperInst = new THREE.InstancedMesh(scupperGeo, mats.marble, 8);
  const cascadeOrigins: Array<{ x: number; y: number; z: number; angle: number }> = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    dummy.position.set(Math.sin(a) * 4.96, 1.44, Math.cos(a) * 4.96);
    dummy.rotation.set(0, a, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    scupperInst.setMatrixAt(i, dummy.matrix);
    cascadeOrigins.push({
      x: Math.sin(a) * 5.14,
      y: 1.42,
      z: Math.cos(a) * 5.14,
      angle: a,
    });
  }
  scupperInst.instanceMatrix.needsUpdate = true;
  scupperInst.computeBoundingSphere();
  g.add(scupperInst);

  // 5. Circular Peristyle of 12 Fluted Corinthian Columns (R = 4.15m, world y = 13.80, height = 3.80m)
  placeInstancedColonnade(
    parent,
    colSpecs,
    'corinthian',
    3.8,
    0.24,
    mats.marble,
    registry,
    false
  );

  // 6. Circular Molded Stone Architrave, Sculpted Frieze, Dentil Cornice (local y = 5.07..6.02 => world 17.60..18.55)
  const entProfile = [
    new THREE.Vector2(3.85, 5.07),
    new THREE.Vector2(4.48, 5.07), // Architrave
    new THREE.Vector2(4.5, 5.36),
    new THREE.Vector2(4.42, 5.4), // Frieze
    new THREE.Vector2(4.44, 5.72),
    new THREE.Vector2(4.54, 5.76), // Geison / Cornice overhang
    new THREE.Vector2(4.84, 5.95),
    new THREE.Vector2(4.86, 6.02), // world 18.55
    new THREE.Vector2(3.85, 6.02),
    new THREE.Vector2(3.85, 5.07),
  ];
  const circularEnt = new THREE.Mesh(new THREE.LatheGeometry(entProfile, 48), mats.marble);
  circularEnt.castShadow = true;
  circularEnt.receiveShadow = true;
  g.add(circularEnt);

  // Coffered soffit ceiling connecting drum to peristyle
  const soffit = new THREE.Mesh(new THREE.RingGeometry(2.52, 4.05, 36), mats.limestone);
  soffit.rotation.x = Math.PI / 2;
  soffit.position.y = 5.12;
  g.add(soffit);

  // Sculpted frieze rosette medallions (24 instanced)
  const rosetteGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 10);
  rosetteGeo.rotateX(Math.PI / 2);
  const rosetteInst = new THREE.InstancedMesh(rosetteGeo, mats.polishedMarble, 24);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    dummy.position.set(Math.sin(a) * 4.46, 5.56, Math.cos(a) * 4.46);
    dummy.rotation.set(0, a, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    rosetteInst.setMatrixAt(i, dummy.matrix);
  }
  rosetteInst.instanceMatrix.needsUpdate = true;
  rosetteInst.computeBoundingSphere();
  g.add(rosetteInst);

  // Dentil cornice blocks (72 instanced)
  const dentilGeo = new THREE.BoxGeometry(0.13, 0.11, 0.16);
  const dentilInst = new THREE.InstancedMesh(dentilGeo, mats.limestone, 72);
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    dummy.position.set(Math.sin(a) * 4.58, 5.79, Math.cos(a) * 4.58);
    dummy.rotation.set(0, a, 0);
    dummy.updateMatrix();
    dentilInst.setMatrixAt(i, dummy.matrix);
  }
  dentilInst.instanceMatrix.needsUpdate = true;
  dentilInst.computeBoundingSphere();
  g.add(dentilInst);

  // 7. Conical Ribbed Terracotta/Limestone Crown Roof (local y = 6.00..7.90 => world 18.53..20.43)
  const roofH = 1.9;
  const roofR = 4.92;
  const coneRoof = new THREE.Mesh(new THREE.ConeGeometry(roofR, roofH, 48, 1), mats.terracotta);
  coneRoof.position.y = 6.0 + roofH * 0.5;
  coneRoof.castShadow = true;
  coneRoof.receiveShadow = true;
  g.add(coneRoof);

  // 24 Radial limestone roof ribs converging to the apex
  const ribLen = Math.hypot(roofR - 0.25, roofH);
  const ribPitch = Math.atan2(roofR - 0.25, roofH);
  const ribGeo = new THREE.BoxGeometry(0.11, ribLen, 0.14);
  const ribInst = new THREE.InstancedMesh(ribGeo, mats.limestone, 24);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const midR = (roofR + 0.25) * 0.5;
    dummy.position.set(Math.sin(a) * midR, 6.0 + roofH * 0.5 + 0.04, Math.cos(a) * midR);
    dummy.rotation.order = 'YXZ';
    dummy.rotation.set(-ribPitch, a, 0);
    dummy.updateMatrix();
    ribInst.setMatrixAt(i, dummy.matrix);
  }
  ribInst.instanceMatrix.needsUpdate = true;
  ribInst.computeBoundingSphere();
  ribInst.castShadow = true;
  g.add(ribInst);
  dummy.rotation.order = 'XYZ';

  // 24 Eave antefixes around roof rim
  const antefixGeo = new THREE.ConeGeometry(0.12, 0.28, 4);
  const antefixInst = new THREE.InstancedMesh(antefixGeo, mats.marble, 24);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    dummy.position.set(Math.sin(a) * (roofR - 0.04), 6.14, Math.cos(a) * (roofR - 0.04));
    dummy.rotation.set(0, a, 0);
    dummy.updateMatrix();
    antefixInst.setMatrixAt(i, dummy.matrix);
  }
  antefixInst.instanceMatrix.needsUpdate = true;
  antefixInst.computeBoundingSphere();
  g.add(antefixInst);

  // Classical Bronze Pine-Cone / Acanthus Apex Finial (world peak y = 20.93 => local 8.40m!)
  const apexBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 0.24, 12), mats.marble);
  apexBase.position.y = 7.86;
  const finialCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.12, 12), mats.goldTrim);
  finialCollar.position.y = 8.01;
  const pineCone = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.14, 0.04),
        new THREE.Vector2(0.23, 0.16),
        new THREE.Vector2(0.19, 0.3),
        new THREE.Vector2(0.08, 0.42),
        new THREE.Vector2(0, 0.48),
      ],
      12
    ),
    mats.agedBronze
  );
  pineCone.position.y = 7.92; // apex reaches local 8.40 => world 20.93m (8.40m total height)
  pineCone.castShadow = true;
  g.add(apexBase, finialCollar, pineCone);

  // 8. Living Flowing Spring Water Jets (8 primary parabolic arcs + 8 outer overflow cascades)
  const jetStreamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.5, 0.7, 0.3).normalize() },
      uSunColor: { value: new THREE.Color(0xfff1d4) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        float flow1 = sin(vUv.x * 26.0 - uTime * 11.0 + vUv.y * 6.283) * 0.5 + 0.5;
        float flow2 = sin(vUv.x * 42.0 - uTime * 15.5 - vUv.y * 12.566) * 0.5 + 0.5;
        float foam = pow(flow1 * 0.65 + flow2 * 0.35, 1.8);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - abs(dot(viewDir, normalize(vNormal))), 2.2);
        vec3 baseWater = vec3(0.32, 0.78, 0.84);
        vec3 whiteFoam = vec3(0.92, 0.98, 1.0);
        vec3 col = mix(baseWater, whiteFoam, clamp(foam * 0.72 + fresnel * 0.45, 0.0, 1.0));
        col += uSunColor * fresnel * 0.25;
        float alpha = clamp(0.46 + foam * 0.32 + fresnel * 0.22, 0.35, 0.9);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  registry.waterMaterials.push(jetStreamMat);

  interface ArcParams {
    ox: number;
    oy: number;
    oz: number;
    dx: number;
    dz: number;
    reach: number;
    endY: number;
    arcLift: number;
  }
  const allArcs: ArcParams[] = [];

  const jetGeos: THREE.BufferGeometry[] = [];
  for (const tip of spoutTips) {
    const dx = Math.sin(tip.angle);
    const dz = Math.cos(tip.angle);
    const reach = 0.74; // lands cleanly inside upper pool (R ~ 3.68m, well inside 4.15m columns!)
    const endY = 1.24;
    const arcLift = 0.14;
    allArcs.push({ ox: tip.x, oy: tip.y, oz: tip.z, dx, dz, reach, endY, arcLift });

    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 10; s++) {
      const t = s / 10;
      const r = reach * t;
      const py = tip.y + (endY - tip.y) * (t * t) + Math.sin(t * Math.PI) * arcLift;
      pts.push(new THREE.Vector3(tip.x + dx * r, py, tip.z + dz * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    jetGeos.push(new THREE.TubeGeometry(curve, 14, 0.042, 6, false).toNonIndexed());
  }

  for (const cas of cascadeOrigins) {
    const dx = Math.sin(cas.angle);
    const dz = Math.cos(cas.angle);
    const reach = 0.85; // lands in lower pool at R ~ 5.99m
    const endY = 0.66;
    const arcLift = 0.1;
    allArcs.push({ ox: cas.x, oy: cas.y, oz: cas.z, dx, dz, reach, endY, arcLift });

    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 10; s++) {
      const t = s / 10;
      const r = reach * t;
      const py = cas.y + (endY - cas.y) * (t * t) + Math.sin(t * Math.PI) * arcLift;
      pts.push(new THREE.Vector3(cas.x + dx * r, py, cas.z + dz * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    jetGeos.push(new THREE.TubeGeometry(curve, 12, 0.055, 6, false).toNonIndexed());
  }

  const mergedJets = BufferGeometryUtils.mergeGeometries(jetGeos);
  if (mergedJets) {
    const jetsMesh = new THREE.Mesh(mergedJets, jetStreamMat);
    g.add(jetsMesh);
  }

  // 9. Animated Whitewater Splash Rings & Droplet Particles (InstancedMesh updated in registry.addUpdatable)
  const splashMat = new THREE.MeshBasicMaterial({
    color: 0xe6fbff,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  const splashRingGeo = new THREE.RingGeometry(0.12, 0.24, 16);
  splashRingGeo.rotateX(-Math.PI / 2);
  const splashInst = new THREE.InstancedMesh(splashRingGeo, splashMat, allArcs.length);
  g.add(splashInst);

  const dropCount = 224;
  const dropGeo = new THREE.IcosahedronGeometry(0.036, 0);
  const dropMat = new THREE.MeshBasicMaterial({
    color: 0xdff9ff,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  const dropInst = new THREE.InstancedMesh(dropGeo, dropMat, dropCount);
  g.add(dropInst);

  const dropData = new Float32Array(dropCount * 3); // arcIdx, phase, jitterAngle
  for (let i = 0; i < dropCount; i++) {
    dropData[i * 3] = i % allArcs.length;
    dropData[i * 3 + 1] = ((i * 0.6180339887) % 1);
    dropData[i * 3 + 2] = Math.sin(i * 17.31) * 0.08;
  }

  // Pre-allocated scratch objects for zero-GC frame updates
  const animDummy = new THREE.Object3D();

  registry.addUpdatable({
    update: (elapsed: number) => {
      // Animate splash rings pulsing at all 16 water impact spots
      for (let i = 0; i < allArcs.length; i++) {
        const arc = allArcs[i];
        const phase = (elapsed * 1.85 + i * 0.29) % 1;
        const sc = 0.65 + phase * 1.45;
        animDummy.position.set(
          arc.ox + arc.dx * arc.reach,
          arc.endY + 0.025,
          arc.oz + arc.dz * arc.reach
        );
        animDummy.rotation.set(0, 0, 0);
        animDummy.scale.set(sc, 1, sc);
        animDummy.updateMatrix();
        splashInst.setMatrixAt(i, animDummy.matrix);
      }
      splashInst.instanceMatrix.needsUpdate = true;

      // Animate mist & water droplets along the parabolic streams and impact bursts
      for (let i = 0; i < dropCount; i++) {
        const arc = allArcs[dropData[i * 3] | 0];
        const phase = (elapsed * 1.35 + dropData[i * 3 + 1]) % 1;
        const jit = dropData[i * 3 + 2];

        if (phase < 0.72) {
          const t = phase / 0.72;
          const r = arc.reach * t;
          const py =
            arc.oy + (arc.endY - arc.oy) * (t * t) + Math.sin(t * Math.PI) * arc.arcLift;
          const perpX = -arc.dz * jit * (0.4 + t);
          const perpZ = arc.dx * jit * (0.4 + t);
          animDummy.position.set(arc.ox + arc.dx * r + perpX, py, arc.oz + arc.dz * r + perpZ);
          animDummy.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.45);
        } else {
          // Splash crown hop at impact basin
          const st = (phase - 0.72) / 0.28;
          const hopY = Math.sin(st * Math.PI) * (0.22 + Math.abs(jit) * 1.8);
          const spread = st * 0.34;
          const impactX = arc.ox + arc.dx * arc.reach;
          const impactZ = arc.oz + arc.dz * arc.reach;
          animDummy.position.set(
            impactX + (arc.dx * 0.4 + jit * 4.0) * spread,
            arc.endY + 0.04 + hopY,
            impactZ + (arc.dz * 0.4 - jit * 4.0) * spread
          );
          animDummy.scale.setScalar(1.0 - st * 0.55);
        }
        animDummy.updateMatrix();
        dropInst.setMatrixAt(i, animDummy.matrix);
      }
      dropInst.instanceMatrix.needsUpdate = true;
    },
  });

  parent.add(g);

  // 10. Surround with 4 Bronze Braziers & register cylinder collider (radius = 7.6m)
  [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ].forEach(([sx, sz]) => {
    createBronzeBrazier(
      new THREE.Vector3(cx + sx * 6.45, baseY, cz + sz * 6.45),
      1.05,
      mats,
      registry,
      parent
    );
  });

  registry.addCylCollider(cx, cz, 7.6, baseY - 0.2, baseY + 8.6);
}

/**
 * Builds the Three-Terraced Kibyra Agora (Lower, Middle, Upper Terraces),
 * monumental staircases, stoas, market stalls, ironworking workshop, and the
 * Circular Tholos Nymphaeum (MS 23).
 */
export function buildAgoraAndFountain(scene: THREE.Scene, registry: WorldRegistry): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KibyraAgoraAndFountain';
  const mats = getMaterialLibrary();

  // =========================================================================
  // 1. LOWER AGORA (1. Teras) - Center (+55, +10), 42m x 36m, floor y = 6.53
  // =========================================================================
  const lowerY = 6.53;
  addPavedTerraceSlab(group, 34, 76, -9, 29, lowerY, 2.6, mats.romanPaving, 10);
  createInstancedAgoraFlagstones(group, 36.2, 75.5, -5.4, 25.4, lowerY, mats.romanPaving, [], 11);
  registry.addFlatWalkable(34, 76, -9, 29, 6.55, 1);

  // North & South Doric Stoas (South leaves x = 45..55 open for the Bath Spur!)
  buildStoaWing(group, registry, {
    xStart: 36,
    xEnd: 73.5,
    colZ: -7,
    backZ: -9.3,
    floorY: lowerY,
    colHeight: 4.5,
    colRadius: 0.3,
    colStep: 3.4,
    order: 'doric',
    colMat: mats.limestone,
    wallMat: mats.weatheredLimestone,
    mats,
    hasBackWall: true,
    roofSlopesTowardNorth: false,
  });

  buildStoaWing(group, registry, {
    xStart: 36,
    xEnd: 44.5,
    colZ: 27,
    backZ: 29.3,
    floorY: lowerY,
    colHeight: 4.5,
    colRadius: 0.3,
    colStep: 3.0,
    order: 'doric',
    colMat: mats.limestone,
    wallMat: mats.weatheredLimestone,
    mats,
    hasBackWall: true,
    roofSlopesTowardNorth: true,
  });

  buildStoaWing(group, registry, {
    xStart: 55.5,
    xEnd: 73.5,
    colZ: 27,
    backZ: 29.3,
    floorY: lowerY,
    colHeight: 4.5,
    colRadius: 0.3,
    colStep: 3.3,
    order: 'doric',
    colMat: mats.limestone,
    wallMat: mats.weatheredLimestone,
    mats,
    hasBackWall: true,
    roofSlopesTowardNorth: true,
  });

  // East Gateway framing walls & monumental square gateway pylons facing Sütunlu Cadde (leaving z = 3.9..16.1 wide open!)
  [
    [75.4, -3.225, 11.55],
    [75.4, 23.225, 11.55],
  ].forEach(([px, pz, len]) => {
    const lowWall = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(0.9, 1.15, len), 0.9, 1.15, len, 4),
      mats.limestone
    );
    lowWall.position.set(px, lowerY + 0.575, pz);
    lowWall.castShadow = true;
    lowWall.receiveShadow = true;
    group.add(lowWall);
    registry.addCenteredBoxCollider(px, lowerY + 0.6, pz, 1.0, 1.4, len);
  });

  // Twin monumental square gateway pylons (1.3m x 5.2m x 1.3m) topped by marble caps and braziers
  [3.2, 16.8].forEach((pz) => {
    const plinth = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(1.62, 0.34, 1.62), 1.62, 0.34, 1.62, 4),
      mats.weatheredLimestone
    );
    plinth.position.set(75.4, lowerY + 0.14, pz);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    group.add(plinth);

    const pylon = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(1.3, 5.2, 1.3), 1.3, 5.2, 1.3, 4),
      mats.limestone
    );
    pylon.position.set(75.4, lowerY + 2.6, pz);
    pylon.castShadow = true;
    pylon.receiveShadow = true;
    pylon.matrixAutoUpdate = false;
    pylon.updateMatrix();
    group.add(pylon);

    const marbleCap = createEntablature(1.48, 1.48, 0.58, mats.marble);
    marbleCap.position.set(75.4, lowerY + 5.2, pz);
    group.add(marbleCap);

    const capTop = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(1.52, 0.14, 1.52), 1.52, 0.14, 1.52, 4),
      mats.polishedMarble
    );
    capTop.position.set(75.4, lowerY + 5.85, pz);
    capTop.castShadow = true;
    capTop.receiveShadow = true;
    group.add(capTop);

    createBronzeBrazier(new THREE.Vector3(75.4, lowerY + 5.92, pz), 0.96, mats, registry, group);
    registry.addCenteredBoxCollider(75.4, lowerY + 2.9, pz, 1.58, 6.0, 1.58);
  });

  // Commercial Market Stalls
  [41.5, 49.0, 57.5, 65.5].forEach((sx) => {
    createMarketStall(sx, lowerY, -3.6, 0, mats, group, registry);
  });
  [39.8, 59.5].forEach((sx) => {
    createMarketStall(sx, lowerY, 23.8, Math.PI, mats, group, registry);
  });

  // Terracotta Amphorae clustered beside stalls & workshop
  createAmphoraBatch(
    group,
    [
      { x: 39.2, y: lowerY, z: -3.2, scale: 0.95 },
      { x: 39.8, y: lowerY, z: -4.1, scale: 1.08 },
      { x: 43.9, y: lowerY, z: -3.4, scale: 0.85 },
      { x: 44.5, y: lowerY, z: -3.8, scale: 1.02 },
      { x: 46.8, y: lowerY, z: -3.2, scale: 0.9 },
      { x: 51.3, y: lowerY, z: -3.5, scale: 1.1 },
      { x: 55.2, y: lowerY, z: -3.4, scale: 0.95 },
      { x: 60.0, y: lowerY, z: -3.9, scale: 1.05 },
      { x: 63.2, y: lowerY, z: -3.2, scale: 0.88 },
      { x: 68.0, y: lowerY, z: -3.6, scale: 1.12 },
      { x: 68.7, y: lowerY, z: -3.1, scale: 0.92 },
      { x: 37.5, y: lowerY, z: 23.6, scale: 1.0 },
      { x: 38.2, y: lowerY, z: 24.4, scale: 0.86 },
      { x: 42.3, y: lowerY, z: 23.5, scale: 1.06 },
      { x: 57.1, y: lowerY, z: 23.9, scale: 0.94 },
      { x: 62.1, y: lowerY, z: 23.6, scale: 1.1 },
      { x: 62.8, y: lowerY, z: 24.2, scale: 0.9 },
      { x: 71.2, y: lowerY, z: 20.4, scale: 1.04 },
      { x: 71.9, y: lowerY, z: 21.1, scale: 0.88 },
    ],
    mats.terracotta
  );

  // Kibyra Famous Ironworking & Bronze-Chasing Workshop (SE Lower Agora)
  buildKibyraIronWorkshop(group, registry, 67.5, lowerY, 21.4, mats);

  // Honorific Marble Statue Plinths & Entrance Braziers
  createStatuePlinth(46, lowerY, 3.6, 0.95, mats, group, true, registry);
  createStatuePlinth(63, lowerY, 3.6, 0.95, mats, group, true, registry);
  createStatuePlinth(46, lowerY, 16.4, 0.95, mats, group, true, registry);
  createStatuePlinth(63, lowerY, 16.4, 0.95, mats, group, true, registry);
  createBronzeBrazier(new THREE.Vector3(73.8, lowerY, 3.8), 1.0, mats, registry, group);
  createBronzeBrazier(new THREE.Vector3(73.8, lowerY, 16.2), 1.0, mats, registry, group);

  // =========================================================================
  // 2. MONUMENTAL STAIRCASE 1 -> 2 & RETAINING WALL (x = 34)
  // =========================================================================
  createTerracedStaircase(group, registry, {
    startX: 36,
    startY: 6.53,
    startZ: 10,
    endX: 32,
    endY: 9.53,
    endZ: 10,
    width: 14,
    stepCount: 12,
    material: mats.limestone,
    cheeksMaterial: mats.weatheredLimestone,
    priority: 3,
  });

  buildRetainingWallSegment(group, registry, 34, -9, 2.5, 6.1, 10.35, 1.5, mats);
  buildRetainingWallSegment(group, registry, 34, 17.5, 29, 6.1, 10.35, 1.5, mats);

  // =========================================================================
  // 3. MIDDLE AGORA (2. Teras) - Center (+15, +10), 38m x 38m, floor y = 9.53
  // =========================================================================
  const midY = 9.53;
  // Main slab stops at x = 32.05 inside stair notch z in [2.7, 17.3] so steps are crisp
  addPavedTerraceSlab(group, -4.5, 32.05, -9, 29, midY, 2.6, mats.romanPaving, 10);
  addPavedTerraceSlab(group, 32.05, 34.0, -9, 2.7, midY, 2.6, mats.romanPaving, 10);
  addPavedTerraceSlab(group, 32.05, 34.0, 17.3, 29, midY, 2.6, mats.romanPaving, 10);

  createInstancedAgoraFlagstones(
    group,
    -2.2,
    31.6,
    -5.4,
    25.4,
    midY,
    mats.romanPaving,
    [{ minX: 9.2, maxX: 20.8, minZ: 4.2, maxZ: 15.8 }],
    29
  );

  // Split walkables around stair 1->2 notch (stair itself has priority 3)
  registry.addFlatWalkable(-4.5, 32.2, -9, 29, 9.55, 1);
  registry.addFlatWalkable(32.0, 34.0, -9, 2.8, 9.55, 1);
  registry.addFlatWalkable(32.0, 34.0, 17.2, 29, 9.55, 1);

  // North Marble Ionic Colonnade (OPEN toward Basilica at z = -10 & North Spur at x = -2!)
  buildStoaWing(group, registry, {
    xStart: 0.5,
    xEnd: 11.5,
    colZ: -7.2,
    backZ: -9.2,
    floorY: midY,
    colHeight: 5.0,
    colRadius: 0.33,
    colStep: 3.6,
    order: 'ionic',
    colMat: mats.marble,
    wallMat: mats.limestone,
    mats,
    hasBackWall: false,
    roofSlopesTowardNorth: false,
  });
  buildStoaWing(group, registry, {
    xStart: 18.5,
    xEnd: 31.5,
    colZ: -7.2,
    backZ: -9.2,
    floorY: midY,
    colHeight: 5.0,
    colRadius: 0.33,
    colStep: 3.3,
    order: 'ionic',
    colMat: mats.marble,
    wallMat: mats.limestone,
    mats,
    hasBackWall: false,
    roofSlopesTowardNorth: false,
  });

  // South Marble Ionic Stoa (leaves x = -4.5..3.5 open for South Avenue Spur!)
  buildStoaWing(group, registry, {
    xStart: 4.0,
    xEnd: 31.5,
    colZ: 27.2,
    backZ: 29.2,
    floorY: midY,
    colHeight: 5.0,
    colRadius: 0.33,
    colStep: 3.4,
    order: 'ionic',
    colMat: mats.marble,
    wallMat: mats.limestone,
    mats,
    hasBackWall: true,
    roofSlopesTowardNorth: true,
  });

  // Central Paved Ceremonial Court (11m x 11m marble opus-sectile plaza at x = 15, z = 10)
  const courtFrame = new THREE.Mesh(
    scaleBoxUVs(new THREE.BoxGeometry(11.4, 0.04, 11.4), 11.4, 0.04, 11.4, 4),
    mats.marble
  );
  courtFrame.position.set(15, midY + 0.005, 10);
  courtFrame.receiveShadow = true;
  courtFrame.matrixAutoUpdate = false;
  courtFrame.updateMatrix();
  group.add(courtFrame);

  const innerCourt = new THREE.Mesh(new THREE.CircleGeometry(4.4, 32), mats.polishedMarble);
  innerCourt.rotation.x = -Math.PI / 2;
  innerCourt.position.set(15, midY + 0.028, 10);
  innerCourt.receiveShadow = true;
  group.add(innerCourt);

  const ringBorder = new THREE.Mesh(new THREE.RingGeometry(3.8, 4.4, 32), mats.porphyryMarble);
  ringBorder.rotation.x = -Math.PI / 2;
  ringBorder.position.set(15, midY + 0.032, 10);
  ringBorder.receiveShadow = true;
  group.add(ringBorder);

  const centerRosette = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), mats.serpentineMarble);
  centerRosette.rotation.x = -Math.PI / 2;
  centerRosette.position.set(15, midY + 0.034, 10);
  centerRosette.receiveShadow = true;
  group.add(centerRosette);

  // Carved Stone Public Benches framing ceremonial court
  [7.5, 15.0, 22.5].forEach((bx) => {
    buildPublicBench(group, registry, bx, midY, 1.4, 0, mats);
    buildPublicBench(group, registry, bx, midY, 18.6, Math.PI, mats);
  });

  // Middle Agora Honorific Statues & Braziers
  createStatuePlinth(8.5, midY, 3.8, 1.0, mats, group, true, registry);
  createStatuePlinth(21.5, midY, 3.8, 1.0, mats, group, true, registry);
  createStatuePlinth(8.5, midY, 16.2, 1.0, mats, group, true, registry);
  createStatuePlinth(21.5, midY, 16.2, 1.0, mats, group, true, registry);
  createBronzeBrazier(new THREE.Vector3(10.5, midY, 5.5), 1.0, mats, registry, group);
  createBronzeBrazier(new THREE.Vector3(19.5, midY, 5.5), 1.0, mats, registry, group);
  createBronzeBrazier(new THREE.Vector3(10.5, midY, 14.5), 1.0, mats, registry, group);
  createBronzeBrazier(new THREE.Vector3(19.5, midY, 14.5), 1.0, mats, registry, group);

  // =========================================================================
  // 4. MONUMENTAL STAIRCASE 2 -> 3 & RETAINING WALL (x = -4.5)
  // =========================================================================
  createTerracedStaircase(group, registry, {
    startX: -2.5,
    startY: 9.53,
    startZ: 10,
    endX: -6.5,
    endY: 12.53,
    endZ: 10,
    width: 14,
    stepCount: 12,
    material: mats.marble,
    cheeksMaterial: mats.limestone,
    priority: 3,
  });

  buildRetainingWallSegment(group, registry, -4.5, -9, 2.5, 9.1, 13.35, 1.4, mats);
  buildRetainingWallSegment(group, registry, -4.5, 17.5, 29, 9.1, 13.35, 1.4, mats);

  // =========================================================================
  // 5. UPPER AGORA (3. Teras) - Center (-22, +10), 36m x 36m, floor y = 12.53
  // =========================================================================
  const upperY = 12.53;
  // Main slab stops at x = -6.45 inside stair 2->3 notch z in [2.7, 17.3]
  addPavedTerraceSlab(group, -40, -6.45, -9, 29, upperY, 2.6, mats.romanPaving, 10);
  addPavedTerraceSlab(group, -6.45, -4.5, -9, 2.7, upperY, 2.6, mats.romanPaving, 10);
  addPavedTerraceSlab(group, -6.45, -4.5, 17.3, 29, upperY, 2.6, mats.romanPaving, 10);

  createInstancedAgoraFlagstones(
    group,
    -35.8,
    -6.8,
    -5.4,
    25.4,
    upperY,
    mats.romanPaving,
    [{ cx: -22, cz: 10, radius: 7.9 }],
    57
  );

  registry.addFlatWalkable(-40, -6.3, -9, 29, 12.55, 1);
  registry.addFlatWalkable(-6.4, -4.5, -9, 2.8, 12.55, 1);
  registry.addFlatWalkable(-6.4, -4.5, 17.2, 29, 12.55, 1);

  // North & South Lofty Corinthian Stoas framing Upper Agora
  buildStoaWing(group, registry, {
    xStart: -37.5,
    xEnd: -9.5,
    colZ: -7.2,
    backZ: -9.2,
    floorY: upperY,
    colHeight: 5.5,
    colRadius: 0.34,
    colStep: 3.5,
    order: 'corinthian',
    colMat: mats.marble,
    wallMat: mats.limestone,
    mats,
    hasBackWall: true,
    roofSlopesTowardNorth: false,
  });

  buildStoaWing(group, registry, {
    xStart: -37.5,
    xEnd: -9.5,
    colZ: 27.2,
    backZ: 29.2,
    floorY: upperY,
    colHeight: 5.5,
    colRadius: 0.34,
    colStep: 3.5,
    order: 'corinthian',
    colMat: mats.marble,
    wallMat: mats.limestone,
    mats,
    hasBackWall: true,
    roofSlopesTowardNorth: true,
  });

  // West Corinthian Colonnade along x = -38 (split cleanly into North & South wings around z = 6.5..13.5 for Aqueduct passage!)
  const buildWestWing = (z0: number, z1: number) => {
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);
    const len = maxZ - minZ;
    const midZ = (minZ + maxZ) * 0.5;
    const stTop = upperY + 0.22;

    const stylo = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(3.4, 0.55, len + 0.8), 3.4, 0.55, len + 0.8, 6),
      mats.limestone
    );
    stylo.position.set(-38.9, stTop - 0.275, midZ);
    stylo.receiveShadow = true;
    stylo.castShadow = true;
    group.add(stylo);
    registry.addFlatWalkable(-40.5, -37.2, minZ - 0.3, maxZ + 0.3, stTop + 0.02, 2);

    const colSpecs: ColumnSpec[] = [];
    const cnt = Math.max(2, Math.round(len / 3.4) + 1);
    for (let i = 0; i < cnt; i++) {
      colSpecs.push({ x: -37.8, y: stTop, z: minZ + (len * i) / (cnt - 1) });
    }
    placeInstancedColonnade(group, colSpecs, 'corinthian', 5.5, 0.34, mats.marble, registry, true);

    const ent = createEntablature(len + 0.9, 0.88, 0.92, mats.marble);
    ent.rotation.y = Math.PI / 2;
    ent.position.set(-37.8, stTop + 5.5, midZ);
    group.add(ent);

    const backWall = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(0.65, 6.92, len + 0.8), 0.65, 6.92, len + 0.8, 5),
      mats.limestone
    );
    backWall.position.set(-39.9, stTop + 3.46, midZ);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    group.add(backWall);
    registry.addCenteredBoxCollider(-39.9, stTop + 3.46, midZ, 0.85, 6.92, len + 0.8);

    const roof = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(len + 1.2, 0.22, 3.6), len + 1.2, 0.22, 3.6, 5),
      mats.terracotta
    );
    roof.position.set(-38.85, stTop + 6.72, midZ);
    roof.rotation.order = 'YXZ';
    roof.rotation.y = Math.PI / 2;
    roof.rotation.x = 0.19;
    roof.castShadow = true;
    roof.receiveShadow = true;
    group.add(roof);
  };

  buildWestWing(-5.5, 5.5);
  buildWestWing(14.5, 25.5);

  // Close Upper Agora NW & SW stoa corner gaps seamlessly + bridge West opening around Aqueduct
  buildUpperAgoraStoaCorner(group, registry, 'nw', upperY, mats);
  buildUpperAgoraStoaCorner(group, registry, 'sw', upperY, mats);
  buildUpperAgoraWestPortal(group, registry, upperY, mats);

  // Ornamental stone parapets closing Upper Agora North-East & South-East balcony edges
  [-8.6, 28.6].forEach((pz) => {
    const parapet = new THREE.Mesh(
      scaleBoxUVs(new THREE.BoxGeometry(4.2, 0.95, 0.48), 4.2, 0.95, 0.48, 4),
      mats.limestone
    );
    parapet.position.set(-7.1, upperY + 0.475, pz);
    parapet.castShadow = true;
    parapet.receiveShadow = true;
    group.add(parapet);
    if (pz < 0) {
      // Keep South-East corner accessible to South Avenue Spur at x = -2, z = 29
      registry.addCenteredBoxCollider(-7.1, upperY + 0.5, pz, 4.2, 1.1, 0.55);
    }
  });

  // =========================================================================
  // 6. ANITSAL ÇEŞME — CIRCULAR THOLOS NYMPHAEUM (MS 23) at (-22, 12.53, +10)
  // =========================================================================
  buildCircularNymphaeum(group, registry, -22, upperY, 10, mats);

  // Landmark Pins
  registry.landmarkPins.agora = new THREE.Vector3(15, 18, 10);
  registry.landmarkPins.fountain = new THREE.Vector3(-22, 23, 10);

  scene.add(group);
  return group;
}
