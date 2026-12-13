import * as THREE from 'three';
import type { WorldRegistry } from '../types';
import { getGroundTextures } from './textures';

function hash2D(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);

  const a = hash2D(ix, iz);
  const b = hash2D(ix + 1, iz);
  const c = hash2D(ix, iz + 1);
  const d = hash2D(ix + 1, iz + 1);

  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2D(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    sum += amp * (valueNoise2D(x * freq, z * freq) * 2 - 1);
    freq *= 2.03;
    amp *= 0.5;
  }
  return sum;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function boxPadBlend(
  x: number,
  z: number,
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
  feather: number
): number {
  const dx = x < minX ? minX - x : x > maxX ? x - maxX : 0;
  const dz = z < minZ ? minZ - z : z > maxZ ? z - maxZ : 0;
  const dist = Math.hypot(dx, dz);
  return 1 - smoothstep(0, feather, dist);
}

interface BuiltRect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

const BUILT_RECTS: BuiltRect[] = [
  // Stadium + retaining slope
  { minX: -48, maxX: 10, minZ: -206, maxZ: -16 },
  // Basilica
  { minX: -2, maxX: 38, minZ: -35, maxZ: -9 },
  // Lower, Middle, Upper Agora + Fountain
  { minX: -43, maxX: 79, minZ: -12, maxZ: 31 },
  // Colonnaded Sacred Road & Necropolis Front
  { minX: 76, maxX: 164, minZ: -20, maxZ: 40 },
  // North-South Connector spurs
  { minX: -14, maxX: 14, minZ: -36, maxZ: 108 },
  // Odeion
  { minX: -56, maxX: 0, minZ: 42, maxZ: 94 },
  // Theater
  { minX: -56, maxX: 32, minZ: 94, maxZ: 178 },
  // Roman Bath & connector
  { minX: 30, maxX: 104, minZ: 38, maxZ: 107 },
];

export function isInsideBuiltArea(x: number, z: number, margin = 2.5): boolean {
  for (const r of BUILT_RECTS) {
    if (
      x >= r.minX - margin &&
      x <= r.maxX + margin &&
      z >= r.minZ - margin &&
      z <= r.maxZ + margin
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Analytical Kibyra terrain elevation function.
 * Coordinates: 1 unit = 1 meter. -Z = North, +Z = South, +X = East (Gölhisar Plain), -X = West (Akdağ).
 */
export function getTerrainHeight(x: number, z: number): number {
  // Natural Kibyra three-hill ridge descending eastward to the Gölhisar plain
  const westRise = smoothstep(85, -140, x) * 26.0;
  const northHill = Math.exp(-((x + 58) ** 2 / 4200 + (z + 115) ** 2 / 6500)) * 11.5;
  const centralRidge = Math.exp(-((x + 50) ** 2 / 3600 + (z - 30) ** 2 / 5200)) * 8.5;
  const southHill = Math.exp(-((x + 48) ** 2 / 4500 + (z - 135) ** 2 / 4800)) * 12.0;

  // East plain drop
  const eastDrop = smoothstep(95, 210, x) * 4.5;

  // Multi-octave organic Anatolian limestone terrain roughness
  const noise =
    fbm2D(x * 0.012 + 4.1, z * 0.012 - 2.3, 4) * 3.2 +
    fbm2D(x * 0.045, z * 0.045, 2) * 0.55;

  let h = 2.5 + westRise + northHill + centralRidge + southHill - eastDrop + noise;

  // Outer Akdağ mountain foothills beyond x < -130
  if (x < -125) {
    const m = smoothstep(-125, -245, x);
    h += m * (34 + Math.max(0, fbm2D(x * 0.016, z * 0.016, 3)) * 22);
  }

  // Smoothly blend all monument terraces and road corridors
  // 1. Stadium track & asymmetric banks
  const stadTrackBlend = boxPadBlend(x, z, -33, -7, -198, -22, 11);
  if (stadTrackBlend > 0) {
    h = lerp(h, 10.0, stadTrackBlend);
  }
  const stadWestSlope = boxPadBlend(x, z, -52, -33, -196, -24, 9);
  if (stadWestSlope > 0) {
    const rowT = smoothstep(-33, -52, x);
    h = lerp(h, lerp(10.0, 22.8, rowT), stadWestSlope);
  }
  const stadEastDrop = boxPadBlend(x, z, -6, 8, -194, -26, 9);
  if (stadEastDrop > 0) {
    const eastT = smoothstep(-6, 8, x);
    h = lerp(h, lerp(10.0, 4.2, eastT), stadEastDrop);
  }

  // 2. Three-Terraced Agora + Nymphaeum
  const lowerAgora = boxPadBlend(x, z, 33, 77, -9, 29, 10);
  if (lowerAgora > 0) h = lerp(h, 6.5, lowerAgora);

  const midAgora = boxPadBlend(x, z, -5, 35, -10, 30, 9);
  if (midAgora > 0) h = lerp(h, 9.5, midAgora);

  const upperAgora = boxPadBlend(x, z, -41, -3, -9, 29, 10);
  if (upperAgora > 0) h = lerp(h, 12.5, upperAgora);

  // 3. Basilica north of Middle Agora
  const basilicaPad = boxPadBlend(x, z, -1, 37, -33, -11, 9);
  if (basilicaPad > 0) h = lerp(h, 9.5, basilicaPad);

  // 4. Eastern Sacred Colonnaded Street + Triumphal Arch + Necropolis
  const eastRoad = boxPadBlend(x, z, 77, 165, 2, 18, 10);
  if (eastRoad > 0) {
    const roadH =
      x <= 105
        ? lerp(6.5, 4.5, smoothstep(77, 105, x))
        : lerp(4.5, 2.0, smoothstep(105, 145, x));
    h = lerp(h, roadH, eastRoad);
  }

  const necroNorth = boxPadBlend(x, z, 108, 160, -18, 2, 9);
  if (necroNorth > 0) {
    const necroH = lerp(4.3, 2.1, smoothstep(108, 155, x));
    h = lerp(h, necroH, necroNorth);
  }
  const necroSouth = boxPadBlend(x, z, 108, 160, 18, 38, 9);
  if (necroSouth > 0) {
    const necroH = lerp(4.3, 2.1, smoothstep(108, 155, x));
    h = lerp(h, necroH, necroSouth);
  }

  // 5. Odeion & Medusa Mosaic plateau
  const odeionPad = boxPadBlend(x, z, -54, -2, 44, 92, 10);
  if (odeionPad > 0) h = lerp(h, 15.0, odeionPad);

  // 6. Theater orchestra & bowl slope
  const theaterOrch = boxPadBlend(x, z, -12, 26, 108, 162, 10);
  if (theaterOrch > 0) h = lerp(h, 14.0, theaterOrch);
  const theaterBowl = boxPadBlend(x, z, -52, -12, 96, 174, 10);
  if (theaterBowl > 0) {
    const d = Math.hypot(x - -12, z - 135);
    const bowlH = 14.0 + smoothstep(14, 42, d) * 16.5;
    h = lerp(h, bowlH, theaterBowl);
  }

  // 7. Roman Bath & Palaestra
  const bathPad = boxPadBlend(x, z, 34, 102, 51, 105, 11);
  if (bathPad > 0) h = lerp(h, 5.0, bathPad);

  // 8. Connecting paved street spurs
  const northSpur = boxPadBlend(x, z, -12, 8, -32, -9, 7);
  if (northSpur > 0) {
    h = lerp(h, lerp(10.0, 9.6, smoothstep(-32, -9, z)), northSpur);
  }
  const southSpur = boxPadBlend(x, z, -10, 6, 29, 108, 8);
  if (southSpur > 0) {
    const spurH =
      z < 68
        ? lerp(12.2, 15.0, smoothstep(29, 68, z))
        : lerp(15.0, 14.0, smoothstep(68, 108, z));
    h = lerp(h, spurH, southSpur);
  }
  const bathSpur = boxPadBlend(x, z, 32, 68, 28, 52, 8);
  if (bathSpur > 0) {
    const bH = lerp(6.5, 5.0, smoothstep(28, 52, z));
    h = lerp(h, bH, bathSpur);
  }

  return h;
}

export function getWalkableHeight(
  x: number,
  z: number,
  registry: WorldRegistry,
  referenceY?: number
): number {
  let bestH = getTerrainHeight(x, z);
  let bestScore = -Infinity;

  for (const s of registry.walkableSurfaces) {
    if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
    const h = s.getHeight(x, z);
    if (h === null) continue;

    // Prefer surfaces reachable below or slightly above current feet height
    const priority = s.priority ?? 1;
    let score = priority * 100 + h * 0.05;
    if (referenceY !== undefined && h > referenceY + 1.8) {
      // Overhead roof/ledge unreachable by walking from below
      score -= 10000;
    }
    if (score > bestScore) {
      bestScore = score;
      bestH = h;
    }
  }
  return bestH;
}

export function createTerrainSystem(
  scene: THREE.Scene,
  registry: WorldRegistry
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'KibyraTerrain';

  const groundTextures = getGroundTextures();

  // Central high-resolution terrain mesh (480m x 480m)
  const size = 480;
  const segs = 220;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);

  const cGrass = new THREE.Color(0x8c8759);
  const cOchre = new THREE.Color(0xa9926d);
  const cRock = new THREE.Color(0xb6a994);
  const cFertile = new THREE.Color(0x6e784b);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vz = pos.getZ(i);
    const vy = getTerrainHeight(vx, vz);
    pos.setY(i, vy);
  }

  geo.computeVertexNormals();
  const norm = geo.attributes.normal as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const ny = norm.getY(i);

    const slope = 1 - Math.max(0, Math.min(1, ny));
    const n = fbm2D(vx * 0.04, vz * 0.04, 2) * 0.5 + 0.5;

    tmpColor.copy(cGrass).lerp(cOchre, n * 0.75);
    if (vx > 110) {
      tmpColor.lerp(cFertile, smoothstep(110, 210, vx) * 0.65);
    }
    if (slope > 0.14 || vy > 26) {
      const rockMix = Math.min(1, smoothstep(0.12, 0.38, slope) + smoothstep(25, 42, vy) * 0.55);
      tmpColor.lerp(cRock, rockMix);
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const terrainMat = new THREE.MeshStandardMaterial({
    map: groundTextures.albedo,
    bumpMap: groundTextures.bump,
    bumpScale: 0.25,
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.02,
  });

  const terrainMesh = new THREE.Mesh(geo, terrainMat);
  terrainMesh.receiveShadow = true;
  terrainMesh.matrixAutoUpdate = false;
  terrainMesh.updateMatrix();
  group.add(terrainMesh);

  // Distant Akdağ Mountains (West & Northwest/Southwest ring) + Gölhisar Valley apron
  const outerGeo = new THREE.RingGeometry(235, 1150, 96, 18);
  outerGeo.rotateX(-Math.PI / 2);
  const oPos = outerGeo.attributes.position as THREE.BufferAttribute;
  const oColors = new Float32Array(oPos.count * 3);
  const cMountain = new THREE.Color(0x888176);
  const cPeak = new THREE.Color(0xb2aa9d);
  const cValley = new THREE.Color(0x667349);

  for (let i = 0; i < oPos.count; i++) {
    const vx = oPos.getX(i);
    const vz = oPos.getZ(i);
    const dist = Math.hypot(vx, vz);
    const outerFade = smoothstep(235, 420, dist);

    // Match inner edge height seamlessly at radius 235
    const clampedX = Math.max(-235, Math.min(235, vx));
    const clampedZ = Math.max(-235, Math.min(235, vz));
    const edgeH = getTerrainHeight(clampedX, clampedZ);

    // West Akdağ peaks vs East Gölhisar plain
    const westDir = smoothstep(60, -260, vx);
    const mountainNoise =
      (fbm2D(vx * 0.0045 + 1.7, vz * 0.0045 - 0.8, 4) * 0.5 + 0.5) * 110 +
      Math.max(0, fbm2D(vx * 0.011, vz * 0.011, 2)) * 38;
    const mountainH = westDir * outerFade * mountainNoise;

    const eastValley = smoothstep(140, 380, vx) * outerFade;
    const targetH = lerp(edgeH, -1.8, eastValley) + mountainH;
    oPos.setY(i, lerp(edgeH, targetH, outerFade));

    tmpColor.copy(cValley).lerp(cMountain, westDir);
    tmpColor.lerp(cPeak, smoothstep(50, 125, targetH));
    oColors[i * 3] = tmpColor.r;
    oColors[i * 3 + 1] = tmpColor.g;
    oColors[i * 3 + 2] = tmpColor.b;
  }

  outerGeo.computeVertexNormals();
  outerGeo.setAttribute('color', new THREE.BufferAttribute(oColors, 3));
  const outerMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.96,
    metalness: 0.0,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  outerMesh.receiveShadow = true;
  outerMesh.matrixAutoUpdate = false;
  outerMesh.updateMatrix();
  group.add(outerMesh);

  // Shimmering Gölhisar Lake to the East-Southeast
  const lakeGeo = new THREE.CircleGeometry(240, 48);
  lakeGeo.rotateX(-Math.PI / 2);
  const lakeMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.3).normalize() },
      uSunColor: { value: new THREE.Color(0xfff1d0) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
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
      varying vec3 vWorldPos;

      void main() {
        float w1 = sin(vWorldPos.x * 0.08 + uTime * 1.1) * cos(vWorldPos.z * 0.07 - uTime * 0.9);
        float w2 = sin(vWorldPos.x * 0.19 - uTime * 1.6 + vWorldPos.z * 0.14);
        vec3 n = normalize(vec3((w1 + w2 * 0.5) * 0.05, 1.0, (w1 - w2 * 0.5) * 0.05));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
        vec3 deep = vec3(0.06, 0.24, 0.34);
        vec3 sky = vec3(0.45, 0.66, 0.80);
        vec3 col = mix(deep, sky, clamp(fresnel * 0.85, 0.12, 0.92));
        vec3 halfDir = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(n, halfDir), 0.0), 72.0);
        col += uSunColor * spec * 0.65;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  registry.waterMaterials.push(lakeMat);

  const lake = new THREE.Mesh(lakeGeo, lakeMat);
  lake.position.set(560, -1.65, 140);
  lake.matrixAutoUpdate = false;
  lake.updateMatrix();
  group.add(lake);

  scene.add(group);
  return group;
}
