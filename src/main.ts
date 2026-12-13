import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import {
  createWorldRegistry,
  type ExplorationMode,
  type LandmarkId,
  type QualityLevel,
} from './types';
import { setTextureMaxAnisotropy } from './core/textures';
import { createTerrainSystem } from './core/terrain';
import { buildStadium } from './monuments/stadium';
import { buildNecropolis } from './monuments/necropolis';
import { buildOdeion } from './monuments/odeion';
import { buildTheater } from './monuments/theater';
import { buildAgoraAndFountain } from './monuments/agoraFountain';
import { buildColonnadedStreet } from './monuments/colonnadedStreet';
import { buildBathAndBasilica } from './monuments/bathBasilica';
import { buildFloraAndAtmosphere } from './environment/floraAtmosphere';
import { getLandmarkById } from './data/landmarks';
import { NavigationController } from './systems/navigation';
import { KibyraAudioEngine } from './systems/audio';
import { KibyraHud } from './ui/hud';

declare global {
  interface Window {
    __kibyra?: {
      teleportTo: (id: LandmarkId, instant?: boolean) => void;
      setTimeOfDay: (hour: number) => void;
      setMode: (mode: ExplorationMode) => void;
      toggleMedusaCover: () => boolean;
      setQuality: (q: QualityLevel) => void;
      dismissWelcome: () => void;
      getStats: () => {
        calls: number;
        triangles: number;
        geometries: number;
        textures: number;
        torches: number;
        colliders: number;
      };
    };
  }
}

function setLoadingProgress(percent: number, message: string): void {
  const bar = document.getElementById('loading-bar');
  const status = document.getElementById('loading-status');
  if (bar) bar.style.width = `${Math.min(100, Math.max(4, percent))}%`;
  if (status) status.textContent = message;
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('kibyra-canvas') as HTMLCanvasElement | null;
  const hudRoot = document.getElementById('hud-root');
  const loadingScreen = document.getElementById('loading-screen');

  if (!canvas || !hudRoot) {
    throw new Error('Kibyra canvas or HUD root element missing');
  }

  setLoadingProgress(8, 'WebGL sahnesi ve ışık motoru hazırlanıyor...');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true,
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  let currentQuality: QualityLevel = 'high';
  const applyRendererPixelRatio = (q: QualityLevel): void => {
    const maxDpr = q === 'high' ? 2 : q === 'medium' ? 1.5 : 1.0;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  applyRendererPixelRatio(currentQuality);

  setTextureMaxAnisotropy(renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    58,
    window.innerWidth / window.innerHeight,
    0.25,
    2400
  );

  // Multisampled HDR EffectComposer (r186 standard: HalfFloatType + OutputPass)
  const renderTarget = new THREE.WebGLRenderTarget(
    window.innerWidth,
    window.innerHeight,
    {
      type: THREE.HalfFloatType,
      samples: 4,
    }
  );
  const composer = new EffectComposer(renderer, renderTarget);
  composer.setSize(window.innerWidth, window.innerHeight);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.14,
    0.35,
    0.98
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  const registry = createWorldRegistry();

  // Stage 1: Terrain & Valley
  setLoadingProgress(18, 'Akdağ etekleri, üç tepeli topoğrafya ve Gölhisar Ovası oluşturuluyor...');
  await nextFrame();
  createTerrainSystem(scene, registry);

  // Stage 2: Stadium & Necropolis
  setLoadingProgress(34, 'Gladyatörler Stadyumu, Zafer Takı ve Nekropol inşa ediliyor...');
  await nextFrame();
  buildStadium(scene, registry);
  buildNecropolis(scene, registry);

  // Stage 3: Odeion & Medusa + Theater
  setLoadingProgress(52, 'Odeion, 11 metrelik Medusa Mozaiği ve Antik Tiyatro yerleştiriliyor...');
  await nextFrame();
  buildOdeion(scene, registry);
  buildTheater(scene, registry);

  // Stage 4: Three-Terraced Agora, Tholos Nymphaeum & Colonnaded Street
  setLoadingProgress(68, 'Üç Teraslı Agora, Anıtsal Çeşme (MS 23) ve Sütunlu Cadde kuruluyor...');
  await nextFrame();
  buildAgoraAndFountain(scene, registry);
  buildColonnadedStreet(scene, registry);

  // Stage 5: Roman Bath, Basilica & Flora/Atmosphere
  setLoadingProgress(82, 'Roma Hamamı, Hipokaust, Bazilika ve Akdeniz florası ekleniyor...');
  await nextFrame();
  buildBathAndBasilica(scene, registry);
  const atmosphere = buildFloraAndAtmosphere(scene, renderer, registry);
  atmosphere.setTimeOfDay(17.2);
  atmosphere.setQuality(currentQuality);

  // Stage 6: Navigation, Audio & HUD
  setLoadingProgress(90, 'Gezinme sistemleri, mekânsal ses ve müze arayüzü başlatılıyor...');
  await nextFrame();

  const audio = new KibyraAudioEngine();
  let hud!: KibyraHud;

  const navigation = new NavigationController(
    camera,
    canvas,
    registry,
    {
      onModeChange: (mode) => {
        hud.setMode(mode);
      },
      onPointerLockChange: (locked) => {
        hud.setPointerLocked(locked);
      },
      onLandmarkSelect: (landmark) => {
        hud.setActiveLandmark(landmark);
      },
    },
    'orbit'
  );

  hud = new KibyraHud(
    hudRoot,
    {
      onSelectLandmark: (landmark) => {
        navigation.teleportTo(landmark, false);
        hud.setActiveLandmark(landmark);
      },
      onModeChange: (mode) => {
        navigation.setMode(mode, { lockPointer: false });
        hud.setMode(mode);
      },
      onTimeChange: (hour) => {
        atmosphere.setTimeOfDay(hour);
        hud.setTimeOfDay(hour);
      },
      onToggleMedusaCover: (covered) => {
        registry.toggles.setMedusaCover?.(covered);
        hud.setMedusaCovered(registry.toggles.getMedusaCover?.() ?? covered);
      },
      onTogglePins: (visible) => {
        navigation.setPinsVisible(visible);
        hud.setPinsVisible(navigation.getPinsVisible());
      },
      onToggleAudio: (enabled) => {
        void audio.setEnabled(enabled).then((active) => {
          hud.setAudioEnabled(active);
        });
      },
      onQualityChange: (quality) => {
        currentQuality = quality;
        applyRendererPixelRatio(quality);
        composer.setPixelRatio(renderer.getPixelRatio());
        composer.setSize(window.innerWidth, window.innerHeight);
        atmosphere.setQuality(quality);
        bloomPass.enabled = quality !== 'low';
        hud.setQuality(quality);
      },
      onMinimapTeleport: (wx, wz) => {
        navigation.teleportToPosition(wx, wz);
      },
      onStartExplore: (mode) => {
        if (mode === 'walk') {
          navigation.teleportTo(getLandmarkById('agora'), true);
          navigation.setMode('walk', { lockPointer: true });
        } else {
          navigation.setMode('orbit');
          navigation.teleportTo(getLandmarkById('overview'), false);
        }
        hud.setMode(navigation.getMode());
      },
    },
    {
      landmarkId: 'overview',
      mode: 'orbit',
      timeHour: 17.2,
      medusaCovered: registry.toggles.getMedusaCover?.() ?? false,
      pinsVisible: true,
      audioEnabled: false,
      quality: currentQuality,
    }
  );

  // Pre-compile WebGL shader programs during loading to prevent runtime frame stalls
  setLoadingProgress(96, 'Gölgelendiriciler (shaders) derleniyor...');
  await nextFrame();
  try {
    await renderer.compileAsync(scene, camera);
  } catch (err) {
    console.warn('Shader pre-compile warning:', err);
  }

  setLoadingProgress(100, 'Kibyra Antik Kenti hazır!');

  // Safe handle for automated verification & keyboard-free inspection
  window.__kibyra = {
    teleportTo: (id: LandmarkId, instant = true) => {
      const lm = getLandmarkById(id);
      navigation.teleportTo(lm, instant);
      hud.setActiveLandmark(lm);
    },
    setTimeOfDay: (hour: number) => {
      atmosphere.setTimeOfDay(hour);
      hud.setTimeOfDay(hour);
    },
    setMode: (mode: ExplorationMode) => {
      navigation.setMode(mode, { lockPointer: false });
      hud.setMode(mode);
    },
    toggleMedusaCover: () => {
      const next = !(registry.toggles.getMedusaCover?.() ?? false);
      registry.toggles.setMedusaCover?.(next);
      hud.setMedusaCovered(next);
      return next;
    },
    setQuality: (q: QualityLevel) => {
      currentQuality = q;
      applyRendererPixelRatio(q);
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(window.innerWidth, window.innerHeight);
      atmosphere.setQuality(q);
      hud.setQuality(q);
    },
    dismissWelcome: () => {
      hud.hideWelcomeModal();
    },
    getStats: () => ({
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      torches: registry.torches.length,
      colliders: registry.collidersBox.length + registry.collidersCyl.length,
    }),
  };

  // Resize handling
  const onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    applyRendererPixelRatio(currentQuality);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  // Frame loop using THREE.Timer & renderer.setAnimationLoop per Three.js r186 skill
  const timer = new THREE.Timer();
  timer.connect(document);
  const playerPos = new THREE.Vector3();

  renderer.setAnimationLoop(() => {
    timer.update();
    const delta = Math.min(timer.getDelta(), 0.05);
    const elapsed = timer.getElapsed();

    navigation.update(delta);
    atmosphere.update(elapsed, delta);

    const sunElev = atmosphere.getSunElevation();
    for (let i = 0; i < registry.updatables.length; i++) {
      registry.updatables[i].update(elapsed, delta, sunElev);
    }

    // Subtle bloom amplification at night for braziers & hypocaust furnace
    bloomPass.strength = sunElev < 0.1 ? 0.38 : 0.12;

    navigation.getPlayerPosition(playerPos);
    audio.update(delta, playerPos, sunElev);
    hud.updateMinimap(playerPos, navigation.getPlayerYaw());

    if (currentQuality === 'low') {
      renderer.render(scene, camera);
    } else {
      composer.render();
    }
  });

  // Hide loading overlay smoothly after first render tick
  await nextFrame();
  loadingScreen?.classList.add('hidden');
}

bootstrap().catch((err) => {
  console.error('Kibyra 3D initialization error:', err);
  setLoadingProgress(100, `Hata: ${err instanceof Error ? err.message : String(err)}`);
});
