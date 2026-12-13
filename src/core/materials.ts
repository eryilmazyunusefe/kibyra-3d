import * as THREE from 'three';
import {
  getArenaSandTextures,
  getAshlarLimestoneTextures,
  getGladiatorReliefTextures,
  getMarbleTextures,
  getMedusaMosaicTextures,
  getRomanBrickTextures,
  getRomanPavingTextures,
  getTerracottaTextures,
} from './textures';

export interface MaterialLibrary {
  limestone: THREE.MeshStandardMaterial;
  weatheredLimestone: THREE.MeshStandardMaterial;
  darkStone: THREE.MeshStandardMaterial;
  marble: THREE.MeshStandardMaterial;
  polishedMarble: THREE.MeshStandardMaterial;
  porphyryMarble: THREE.MeshStandardMaterial;
  serpentineMarble: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  romanBrick: THREE.MeshStandardMaterial;
  romanPaving: THREE.MeshStandardMaterial;
  arenaSand: THREE.MeshStandardMaterial;
  darkWood: THREE.MeshStandardMaterial;
  agedBronze: THREE.MeshStandardMaterial;
  goldTrim: THREE.MeshStandardMaterial;
  linenAwning: THREE.MeshStandardMaterial;
  crimsonBanner: THREE.MeshStandardMaterial;
  medusaMosaic: THREE.MeshStandardMaterial;
  gladiatorRelief: THREE.MeshStandardMaterial;
}

let cachedMaterials: MaterialLibrary | null = null;

export function getMaterialLibrary(): MaterialLibrary {
  if (cachedMaterials) return cachedMaterials;

  const limestoneTex = getAshlarLimestoneTextures(2, 2);
  const marbleTex = getMarbleTextures();
  const pavingTex = getRomanPavingTextures();
  const terracottaTex = getTerracottaTextures();
  const brickTex = getRomanBrickTextures();
  const sandTex = getArenaSandTextures();
  const medusaTex = getMedusaMosaicTextures();
  const reliefTex = getGladiatorReliefTextures();

  cachedMaterials = {
    limestone: new THREE.MeshStandardMaterial({
      map: limestoneTex.albedo,
      bumpMap: limestoneTex.bump,
      bumpScale: 0.08,
      roughnessMap: limestoneTex.roughness,
      roughness: 0.86,
      metalness: 0.02,
      color: 0xf4ead8,
    }),
    weatheredLimestone: new THREE.MeshStandardMaterial({
      map: limestoneTex.albedo,
      bumpMap: limestoneTex.bump,
      bumpScale: 0.12,
      roughness: 0.92,
      metalness: 0.02,
      color: 0xcab99f,
    }),
    darkStone: new THREE.MeshStandardMaterial({
      map: limestoneTex.albedo,
      bumpMap: limestoneTex.bump,
      bumpScale: 0.1,
      roughness: 0.9,
      metalness: 0.04,
      color: 0x7c7161,
    }),
    marble: new THREE.MeshStandardMaterial({
      map: marbleTex.albedo,
      bumpMap: marbleTex.bump,
      bumpScale: 0.03,
      roughness: 0.45,
      metalness: 0.04,
      color: 0xf7f1e6,
    }),
    polishedMarble: new THREE.MeshStandardMaterial({
      map: marbleTex.albedo,
      bumpMap: marbleTex.bump,
      bumpScale: 0.015,
      roughness: 0.22,
      metalness: 0.06,
      color: 0xfaf5ec,
    }),
    porphyryMarble: new THREE.MeshStandardMaterial({
      map: marbleTex.albedo,
      bumpMap: marbleTex.bump,
      bumpScale: 0.02,
      roughness: 0.35,
      metalness: 0.05,
      color: 0x7d292a,
    }),
    serpentineMarble: new THREE.MeshStandardMaterial({
      map: marbleTex.albedo,
      bumpMap: marbleTex.bump,
      bumpScale: 0.02,
      roughness: 0.35,
      metalness: 0.05,
      color: 0x2e4d3b,
    }),
    terracotta: new THREE.MeshStandardMaterial({
      map: terracottaTex.albedo,
      bumpMap: terracottaTex.bump,
      bumpScale: 0.14,
      roughness: 0.78,
      metalness: 0.02,
      color: 0xd98768,
    }),
    romanBrick: new THREE.MeshStandardMaterial({
      map: brickTex.albedo,
      bumpMap: brickTex.bump,
      bumpScale: 0.12,
      roughness: 0.85,
      metalness: 0.02,
      color: 0xd49678,
    }),
    romanPaving: new THREE.MeshStandardMaterial({
      map: pavingTex.albedo,
      bumpMap: pavingTex.bump,
      bumpScale: 0.1,
      roughness: 0.82,
      metalness: 0.03,
      color: 0xd8cab3,
    }),
    arenaSand: new THREE.MeshStandardMaterial({
      map: sandTex.albedo,
      bumpMap: sandTex.bump,
      bumpScale: 0.06,
      roughness: 0.96,
      metalness: 0.0,
      color: 0xe6cfa8,
    }),
    darkWood: new THREE.MeshStandardMaterial({
      color: 0x5c3e26,
      roughness: 0.86,
      metalness: 0.02,
    }),
    agedBronze: new THREE.MeshStandardMaterial({
      color: 0x5e5038,
      roughness: 0.38,
      metalness: 0.85,
    }),
    goldTrim: new THREE.MeshStandardMaterial({
      color: 0xd9b34f,
      roughness: 0.28,
      metalness: 0.88,
    }),
    linenAwning: new THREE.MeshStandardMaterial({
      color: 0xe6d6b8,
      roughness: 0.92,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    crimsonBanner: new THREE.MeshStandardMaterial({
      color: 0x8e2420,
      roughness: 0.78,
      metalness: 0.04,
      side: THREE.DoubleSide,
    }),
    medusaMosaic: new THREE.MeshStandardMaterial({
      map: medusaTex.albedo,
      bumpMap: medusaTex.bump,
      bumpScale: 0.04,
      roughnessMap: medusaTex.roughness,
      roughness: 0.32,
      metalness: 0.05,
    }),
    gladiatorRelief: new THREE.MeshStandardMaterial({
      map: reliefTex.albedo,
      bumpMap: reliefTex.bump,
      bumpScale: 0.22,
      roughness: 0.8,
      metalness: 0.03,
    }),
  };

  return cachedMaterials;
}

export interface WaterMaterialOptions {
  shallowColor?: number;
  deepColor?: number;
  opacity?: number;
  waveScale?: number;
  rippleSpeed?: number;
}

export function createWaterMaterial(options: WaterMaterialOptions = {}): THREE.ShaderMaterial {
  const {
    shallowColor = 0x4fb8be,
    deepColor = 0x165e6b,
    opacity = 0.86,
    waveScale = 3.2,
    rippleSpeed = 1.6,
  } = options;

  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.5, 0.7, 0.3).normalize() },
      uSunColor: { value: new THREE.Color(0xfff1d4) },
      uShallowColor: { value: new THREE.Color(shallowColor) },
      uDeepColor: { value: new THREE.Color(deepColor) },
      uOpacity: { value: opacity },
      uWaveScale: { value: waveScale },
      uSpeed: { value: rippleSpeed },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uWaveScale;
      uniform float uSpeed;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float r1 = sin(pos.x * uWaveScale + uTime * uSpeed) * cos(pos.y * uWaveScale + uTime * uSpeed * 0.8);
        pos.z += r1 * 0.025;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform float uOpacity;
      uniform float uWaveScale;
      uniform float uSpeed;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        float w1 = sin(vWorldPos.x * uWaveScale * 1.4 + uTime * uSpeed * 1.3);
        float w2 = cos(vWorldPos.z * uWaveScale * 1.6 - uTime * uSpeed * 1.1);
        float w3 = sin((vWorldPos.x + vWorldPos.z) * uWaveScale * 2.3 + uTime * uSpeed * 1.9);
        vec3 n = normalize(vec3((w1 + w3 * 0.5) * 0.09, 1.0, (w2 - w3 * 0.5) * 0.09));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);

        float caustic = pow(max(0.0, sin(vWorldPos.x * 4.5 + uTime * 2.1) * cos(vWorldPos.z * 4.5 - uTime * 1.8)), 4.0);
        vec3 baseCol = mix(uDeepColor, uShallowColor, 0.55 + caustic * 0.35);
        vec3 skyTint = vec3(0.75, 0.88, 0.96);
        vec3 col = mix(baseCol, skyTint, clamp(fresnel * 0.72, 0.08, 0.78));

        vec3 halfDir = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(n, halfDir), 0.0), 96.0);
        col += uSunColor * spec * 1.25;

        gl_FragColor = vec4(col, uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export function createFlameMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 7.5 + pos.y * 6.0) * 0.08 * uv.y;
        pos.x += sway;
        pos.z += cos(uTime * 6.2 + pos.y * 5.0) * 0.06 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        float dx = abs(vUv.x - 0.5) * 2.0;
        float taper = mix(0.95, 0.15, vUv.y);
        float flicker = sin(uTime * 14.0 + vUv.y * 8.0) * 0.12 + cos(uTime * 9.3) * 0.08;
        float shape = smoothstep(taper + flicker, 0.0, dx) * (1.0 - smoothstep(0.55, 1.0, vUv.y)) * smoothstep(0.0, 0.12, vUv.y);
        vec3 inner = vec3(1.0, 0.92, 0.55);
        vec3 outer = vec3(1.0, 0.34, 0.05);
        vec3 col = mix(outer, inner, shape) * (1.8 * uIntensity);
        gl_FragColor = vec4(col, shape * uIntensity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}
