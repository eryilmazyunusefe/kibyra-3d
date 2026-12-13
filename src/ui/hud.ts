import type { ExplorationMode, LandmarkId, LandmarkInfo, QualityLevel } from '../types';
import { getTerrainHeight } from '../core/terrain';
import { KIBYRA_LANDMARKS, getLandmarkById } from '../data/landmarks';

export interface HudCallbacks {
  onSelectLandmark: (landmark: LandmarkInfo) => void;
  onModeChange: (mode: ExplorationMode) => void;
  onTimeChange: (hour: number) => void;
  onToggleMedusaCover: (covered: boolean) => void;
  onTogglePins: (visible: boolean) => void;
  onToggleAudio: (enabled: boolean) => void;
  onQualityChange: (quality: QualityLevel) => void;
  onMinimapTeleport: (worldX: number, worldZ: number) => void;
  onStartExplore?: (mode: ExplorationMode) => void;
  onPhotoModeChange?: (active: boolean) => void;
}

export interface HudInitialState {
  landmarkId: LandmarkId;
  mode: ExplorationMode;
  timeHour: number;
  medusaCovered: boolean;
  pinsVisible: boolean;
  audioEnabled: boolean;
  quality: QualityLevel;
}

type TimePresetId = 'dawn' | 'noon' | 'golden' | 'night';

const TIME_PRESETS: Array<{ id: TimePresetId; label: string; hour: number }> = [
  { id: 'dawn', label: 'Şafak', hour: 6.2 },
  { id: 'noon', label: 'Öğle', hour: 12.5 },
  { id: 'golden', label: 'Altın Saat', hour: 17.2 },
  { id: 'night', label: 'Gece', hour: 21.5 },
];

const QUALITY_ORDER: QualityLevel[] = ['low', 'medium', 'high'];
const QUALITY_LABELS: Record<QualityLevel, string> = {
  low: 'Kalite: Düşük',
  medium: 'Kalite: Orta',
  high: 'Kalite: Yüksek',
};

const MINIMAP_CSS_SIZE = 210;
const MINIMAP_PIXEL_RATIO = 2;
const MAP_WORLD_MIN_X = -210;
const MAP_WORLD_MIN_Z = -215;
const MAP_WORLD_SPAN = 420;

function formatClock(hour: number): string {
  const norm = ((hour % 24) + 24) % 24;
  const totalMinutes = Math.round(norm * 60) % (24 * 60);
  const hh = Math.floor(totalMinutes / 60);
  const mm = totalMinutes % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/**
 * Interactive HUD overlay for Kibyra: Welcome modal, quick-travel strip,
 * collapsible archaeological info drawer, 2D contour minimap, mode/time/quality controls,
 * crosshair, walk hint, photo mode, and keyboard shortcuts.
 */
export class KibyraHud {
  private readonly root: HTMLElement;
  private readonly callbacks: HudCallbacks;

  private activeLandmark: LandmarkInfo;
  private mode: ExplorationMode;
  private timeHour: number;
  private medusaCovered: boolean;
  private pinsVisible: boolean;
  private audioEnabled: boolean;
  private quality: QualityLevel;
  private photoMode = false;
  private pointerLocked = false;
  private infoCollapsed = false;
  private welcomeVisible = true;
  private disposed = false;

  // DOM References
  private welcomeModal!: HTMLElement;
  private infoDrawer!: HTMLElement;
  private infoCollapseBtn!: HTMLButtonElement;
  private infoTagEl!: HTMLElement;
  private infoTitleEl!: HTMLElement;
  private infoPeriodEl!: HTMLElement;
  private infoDimensionsEl!: HTMLElement;
  private infoBodyEl!: HTMLElement;
  private infoHighlightsEl!: HTMLUListElement;

  private readonly landmarkButtons = new Map<LandmarkId, HTMLButtonElement>();
  private readonly modeButtons = new Map<ExplorationMode, HTMLButtonElement>();
  private readonly timePresetButtons = new Map<TimePresetId, HTMLButtonElement>();

  private timeSlider!: HTMLInputElement;
  private timeReadout!: HTMLElement;
  private medusaBtn!: HTMLButtonElement;
  private pinsBtn!: HTMLButtonElement;
  private audioBtn!: HTMLButtonElement;
  private qualityBtn!: HTMLButtonElement;
  private photoBtn!: HTMLButtonElement;
  private photoRestoreBtn!: HTMLButtonElement;
  private crosshairEl!: HTMLElement;
  private walkHintEl!: HTMLElement;

  // Minimap
  private minimapCanvas!: HTMLCanvasElement;
  private minimapCtx!: CanvasRenderingContext2D;
  private staticMapCanvas!: HTMLCanvasElement;
  private minimapPosEl!: HTMLElement;
  private minimapAltEl!: HTMLElement;
  private lastCoordKey = '';

  constructor(
    root: HTMLElement,
    callbacks: HudCallbacks,
    initialState?: Partial<HudInitialState>
  ) {
    this.root = root;
    this.callbacks = callbacks;

    this.activeLandmark = getLandmarkById(initialState?.landmarkId ?? 'overview');
    this.mode = initialState?.mode ?? 'orbit';
    this.timeHour = initialState?.timeHour ?? 17.2;
    this.medusaCovered = initialState?.medusaCovered ?? false;
    this.pinsVisible = initialState?.pinsVisible ?? true;
    this.audioEnabled = initialState?.audioEnabled ?? false;
    this.quality = initialState?.quality ?? 'high';

    this.buildDom();
    this.buildStaticMinimapLayer();
    this.syncAllUi();

    window.addEventListener('keydown', this.onKeyDown);
  }

  public setActiveLandmark(landmarkOrId: LandmarkInfo | LandmarkId): void {
    const lm =
      typeof landmarkOrId === 'string' ? getLandmarkById(landmarkOrId) : landmarkOrId;
    this.activeLandmark = lm;
    this.syncLandmarkUi();
  }

  public setMode(mode: ExplorationMode): void {
    this.mode = mode;
    this.syncModeUi();
  }

  public setTimeOfDay(hour: number): void {
    this.timeHour = Math.max(0, Math.min(24, hour));
    this.syncTimeUi();
  }

  public setMedusaCovered(covered: boolean): void {
    this.medusaCovered = covered;
    this.medusaBtn.classList.toggle('active', covered);
  }

  public setPinsVisible(visible: boolean): void {
    this.pinsVisible = visible;
    this.pinsBtn.classList.toggle('active', visible);
  }

  public setAudioEnabled(enabled: boolean): void {
    this.audioEnabled = enabled;
    this.audioBtn.classList.toggle('active', enabled);
    this.audioBtn.textContent = enabled ? 'Ses: Açık' : 'Ses';
  }

  public setQuality(quality: QualityLevel): void {
    this.quality = quality;
    this.qualityBtn.textContent = QUALITY_LABELS[quality];
  }

  public setPhotoMode(active: boolean): void {
    this.photoMode = active;
    this.root.classList.toggle('photo-mode', active);
    this.photoBtn.classList.toggle('active', active);

    const pinOverlay = this.root.querySelector<HTMLElement>('.pin-overlay');
    if (pinOverlay) {
      pinOverlay.style.visibility = active ? 'hidden' : '';
    }
    this.syncModeUi();
  }

  public setPointerLocked(locked: boolean): void {
    this.pointerLocked = locked;
    this.syncModeUi();
  }

  public hideWelcomeModal(): void {
    this.welcomeVisible = false;
    this.welcomeModal.classList.add('hidden');
    this.syncModeUi();
  }

  public updateMinimap(
    playerPos: { x: number; y: number; z: number },
    playerYaw: number
  ): void {
    if (this.disposed) return;

    const ctx = this.minimapCtx;
    ctx.drawImage(this.staticMapCanvas, 0, 0, MINIMAP_CSS_SIZE, MINIMAP_CSS_SIZE);

    // Landmark points
    for (const lm of KIBYRA_LANDMARKS) {
      if (lm.id === 'overview') continue;
      const [mx, my] = this.worldToMinimap(lm.mapPos[0], lm.mapPos[1]);
      const isActive = lm.id === this.activeLandmark.id;

      if (isActive) {
        ctx.beginPath();
        ctx.arc(mx, my, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(240, 215, 123, 0.28)';
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = '#f0d77b';
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(mx, my, isActive ? 2.8 : 2.1, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#fff3c4' : '#d4af37';
      ctx.fill();
    }

    // Player marker & FOV wedge
    const [px, py] = this.worldToMinimap(playerPos.x, playerPos.z);
    const clampedX = Math.max(4, Math.min(MINIMAP_CSS_SIZE - 4, px));
    const clampedY = Math.max(4, Math.min(MINIMAP_CSS_SIZE - 4, py));

    const fovRadius = 24;
    const halfFov = 0.56;
    const grad = ctx.createRadialGradient(clampedX, clampedY, 2, clampedX, clampedY, fovRadius);
    grad.addColorStop(0, 'rgba(240, 215, 123, 0.58)');
    grad.addColorStop(1, 'rgba(240, 215, 123, 0.0)');

    ctx.beginPath();
    ctx.moveTo(clampedX, clampedY);
    ctx.arc(clampedX, clampedY, fovRadius, playerYaw - halfFov, playerYaw + halfFov);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(clampedX, clampedY, 4.1, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#1b150e';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(clampedX, clampedY, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = '#d4af37';
    ctx.fill();

    // Update coordinate readout only when rounded meters change
    const rx = Math.round(playerPos.x);
    const rz = Math.round(playerPos.z);
    const alt = Math.round(getTerrainHeight(playerPos.x, playerPos.z));
    const key = `${rx}_${rz}_${alt}`;
    if (key !== this.lastCoordKey) {
      this.lastCoordKey = key;
      this.minimapPosEl.textContent = `X: ${rx}m • Z: ${rz}m`;
      this.minimapAltEl.textContent = `Rakım: ${alt}m`;
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('keydown', this.onKeyDown);

    // Preserve .pin-overlay if NavigationController manages it, clear HUD elements we added
    const children = Array.from(this.root.children);
    for (const child of children) {
      if (!child.classList.contains('pin-overlay')) {
        child.remove();
      }
    }
  }

  private buildDom(): void {
    // Preserve an existing .pin-overlay if NavigationController was constructed first
    let pinOverlay = this.root.querySelector<HTMLElement>('.pin-overlay');
    const existingNonPins = Array.from(this.root.children).filter(
      (c) => !c.classList.contains('pin-overlay')
    );
    for (const el of existingNonPins) el.remove();

    if (!pinOverlay) {
      pinOverlay = document.createElement('div');
      pinOverlay.className = 'pin-overlay';
      this.root.prepend(pinOverlay);
    }

    // 1. Top Bar
    const topBar = document.createElement('div');
    topBar.className = 'hud-top-bar';

    const brandPill = document.createElement('div');
    brandPill.className = 'brand-pill hud-interactive';
    const brandText = document.createElement('div');
    const brandTitle = document.createElement('h2');
    brandTitle.textContent = 'KIBYRA';
    const brandSub = document.createElement('span');
    brandSub.textContent = 'Gladyatörler Şehri • Gölhisar';
    brandText.append(brandTitle, brandSub);
    brandPill.appendChild(brandText);

    const landmarkStrip = document.createElement('div');
    landmarkStrip.className = 'landmark-strip hud-interactive';

    KIBYRA_LANDMARKS.forEach((landmark, index) => {
      const shortcut = index === 9 ? '0' : String(index + 1);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hud-btn';
      btn.textContent = landmark.shortLabel;
      btn.title = `${landmark.name} [${shortcut}]`;
      btn.dataset.landmarkId = landmark.id;
      btn.addEventListener('click', () => {
        this.selectLandmark(landmark);
        btn.blur();
      });
      this.landmarkButtons.set(landmark.id, btn);
      landmarkStrip.appendChild(btn);
    });

    topBar.append(brandPill, landmarkStrip);

    // 2. Right-side Archaeological Info Drawer
    this.infoDrawer = document.createElement('aside');
    this.infoDrawer.className = 'hud-info-drawer hud-interactive';

    const infoHeader = document.createElement('div');
    infoHeader.className = 'info-header';

    const infoHeadingWrap = document.createElement('div');
    this.infoTagEl = document.createElement('div');
    this.infoTagEl.className = 'info-tag';
    this.infoTitleEl = document.createElement('h3');
    this.infoTitleEl.className = 'info-title';
    infoHeadingWrap.append(this.infoTagEl, this.infoTitleEl);

    this.infoCollapseBtn = document.createElement('button');
    this.infoCollapseBtn.type = 'button';
    this.infoCollapseBtn.className = 'hud-btn';
    this.infoCollapseBtn.textContent = 'Gizle';
    this.infoCollapseBtn.addEventListener('click', () => {
      this.infoCollapsed = !this.infoCollapsed;
      this.infoDrawer.classList.toggle('collapsed', this.infoCollapsed);
      this.infoCollapseBtn.textContent = this.infoCollapsed ? 'Bilgi' : 'Gizle';
      this.infoCollapseBtn.blur();
    });

    infoHeader.append(infoHeadingWrap, this.infoCollapseBtn);

    const infoMeta = document.createElement('div');
    infoMeta.className = 'info-meta';

    const periodItem = document.createElement('div');
    periodItem.className = 'info-meta-item';
    const periodLabel = document.createElement('label');
    periodLabel.textContent = 'Dönem';
    this.infoPeriodEl = document.createElement('span');
    periodItem.append(periodLabel, this.infoPeriodEl);

    const dimItem = document.createElement('div');
    dimItem.className = 'info-meta-item';
    const dimLabel = document.createElement('label');
    dimLabel.textContent = 'Ölçü & Kapasite';
    this.infoDimensionsEl = document.createElement('span');
    dimItem.append(dimLabel, this.infoDimensionsEl);

    infoMeta.append(periodItem, dimItem);

    this.infoBodyEl = document.createElement('p');
    this.infoBodyEl.className = 'info-body';

    this.infoHighlightsEl = document.createElement('ul');
    this.infoHighlightsEl.className = 'info-highlights';

    this.infoDrawer.append(infoHeader, infoMeta, this.infoBodyEl, this.infoHighlightsEl);

    // 3. Bottom-Left Interactive Minimap
    const minimapWrap = document.createElement('div');
    minimapWrap.className = 'hud-minimap-wrap hud-interactive';

    const minimapHeader = document.createElement('div');
    minimapHeader.className = 'minimap-header';
    const mmTitle = document.createElement('span');
    mmTitle.textContent = 'KENT PLANI';
    const mmHint = document.createElement('span');
    mmHint.textContent = 'Tıkla & Işınlan';
    minimapHeader.append(mmTitle, mmHint);

    this.minimapCanvas = document.createElement('canvas');
    this.minimapCanvas.id = 'kibyra-minimap';
    this.minimapCanvas.width = MINIMAP_CSS_SIZE * MINIMAP_PIXEL_RATIO;
    this.minimapCanvas.height = MINIMAP_CSS_SIZE * MINIMAP_PIXEL_RATIO;
    const ctx = this.minimapCanvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D minimap context.');
    }
    this.minimapCtx = ctx;
    this.minimapCtx.setTransform(MINIMAP_PIXEL_RATIO, 0, 0, MINIMAP_PIXEL_RATIO, 0, 0);

    this.minimapCanvas.addEventListener('click', (event) => {
      const rect = this.minimapCanvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const mx = ((event.clientX - rect.left) / rect.width) * MINIMAP_CSS_SIZE;
      const my = ((event.clientY - rect.top) / rect.height) * MINIMAP_CSS_SIZE;
      const [wx, wz] = this.minimapToWorld(mx, my);
      this.callbacks.onMinimapTeleport(wx, wz);
    });

    const minimapCoords = document.createElement('div');
    minimapCoords.className = 'minimap-coords';
    this.minimapPosEl = document.createElement('span');
    this.minimapPosEl.textContent = 'X: 0m • Z: 0m';
    this.minimapAltEl = document.createElement('span');
    this.minimapAltEl.textContent = 'Rakım: 10m';
    minimapCoords.append(this.minimapPosEl, this.minimapAltEl);

    minimapWrap.append(minimapHeader, this.minimapCanvas, minimapCoords);

    // 4. Bottom-Right Control Bar
    const bottomControls = document.createElement('div');
    bottomControls.className = 'hud-bottom-controls';

    // Mode group
    const modeGroup = document.createElement('div');
    modeGroup.className = 'control-group hud-interactive';
    const modeLabel = document.createElement('span');
    modeLabel.className = 'control-label';
    modeLabel.textContent = 'Mod';
    modeGroup.appendChild(modeLabel);

    const modes: Array<{ id: ExplorationMode; label: string; title: string }> = [
      { id: 'walk', label: 'Yürüyüş', title: 'Birinci Şahıs Yürüyüş [V]' },
      { id: 'orbit', label: 'Serbest Kamera', title: 'Kuşbakışı Serbest Kamera [V]' },
      { id: 'tour', label: 'Sinematik Tur', title: 'Otomatik Sinematik Kent Turu' },
    ];
    for (const m of modes) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hud-btn';
      btn.textContent = m.label;
      btn.title = m.title;
      btn.addEventListener('click', () => {
        this.setMode(m.id);
        this.callbacks.onModeChange(m.id);
        btn.blur();
      });
      this.modeButtons.set(m.id, btn);
      modeGroup.appendChild(btn);
    }

    // Time of Day group
    const timeGroup = document.createElement('div');
    timeGroup.className = 'control-group hud-interactive';

    for (const preset of TIME_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hud-btn';
      btn.textContent = preset.label;
      btn.addEventListener('click', () => {
        this.setTimeOfDay(preset.hour);
        this.callbacks.onTimeChange(preset.hour);
        btn.blur();
      });
      this.timePresetButtons.set(preset.id, btn);
      timeGroup.appendChild(btn);
    }

    this.timeSlider = document.createElement('input');
    this.timeSlider.type = 'range';
    this.timeSlider.className = 'time-slider';
    this.timeSlider.min = '0';
    this.timeSlider.max = '24';
    this.timeSlider.step = '0.05';
    this.timeSlider.value = String(this.timeHour);
    this.timeSlider.setAttribute('aria-label', 'Günün Saati');
    this.timeSlider.addEventListener('input', () => {
      const hour = Number(this.timeSlider.value);
      this.setTimeOfDay(hour);
      this.callbacks.onTimeChange(hour);
    });

    this.timeReadout = document.createElement('span');
    this.timeReadout.className = 'control-label';
    this.timeReadout.textContent = formatClock(this.timeHour);

    timeGroup.append(this.timeSlider, this.timeReadout);

    // Toggles group
    const toggleGroup = document.createElement('div');
    toggleGroup.className = 'control-group hud-interactive';

    this.medusaBtn = document.createElement('button');
    this.medusaBtn.type = 'button';
    this.medusaBtn.className = 'hud-btn';
    this.medusaBtn.textContent = 'Medusa Koruma Örtüsü';
    this.medusaBtn.addEventListener('click', () => {
      this.setMedusaCovered(!this.medusaCovered);
      this.callbacks.onToggleMedusaCover(this.medusaCovered);
      this.medusaBtn.blur();
    });

    this.pinsBtn = document.createElement('button');
    this.pinsBtn.type = 'button';
    this.pinsBtn.className = 'hud-btn';
    this.pinsBtn.textContent = 'Pinler [H]';
    this.pinsBtn.addEventListener('click', () => {
      this.setPinsVisible(!this.pinsVisible);
      this.callbacks.onTogglePins(this.pinsVisible);
      this.pinsBtn.blur();
    });

    this.audioBtn = document.createElement('button');
    this.audioBtn.type = 'button';
    this.audioBtn.className = 'hud-btn';
    this.audioBtn.textContent = 'Ses';
    this.audioBtn.title = 'Ortam Seslerini Aç/Kapat [M]';
    this.audioBtn.addEventListener('click', () => {
      this.setAudioEnabled(!this.audioEnabled);
      this.callbacks.onToggleAudio(this.audioEnabled);
      this.audioBtn.blur();
    });

    this.qualityBtn = document.createElement('button');
    this.qualityBtn.type = 'button';
    this.qualityBtn.className = 'hud-btn';
    this.qualityBtn.textContent = QUALITY_LABELS[this.quality];
    this.qualityBtn.addEventListener('click', () => {
      const idx = QUALITY_ORDER.indexOf(this.quality);
      const next = QUALITY_ORDER[(idx + 1) % QUALITY_ORDER.length];
      this.setQuality(next);
      this.callbacks.onQualityChange(next);
      this.qualityBtn.blur();
    });

    this.photoBtn = document.createElement('button');
    this.photoBtn.type = 'button';
    this.photoBtn.className = 'hud-btn';
    this.photoBtn.textContent = 'Fotoğraf Modu [U]';
    this.photoBtn.addEventListener('click', () => {
      this.setPhotoMode(!this.photoMode);
      this.callbacks.onPhotoModeChange?.(this.photoMode);
      this.photoBtn.blur();
    });

    toggleGroup.append(
      this.medusaBtn,
      this.pinsBtn,
      this.audioBtn,
      this.qualityBtn,
      this.photoBtn
    );

    bottomControls.append(modeGroup, timeGroup, toggleGroup);

    // 5. Crosshair, Walk Hint & Photo Restore Button
    this.crosshairEl = document.createElement('div');
    this.crosshairEl.className = 'crosshair';

    this.walkHintEl = document.createElement('div');
    this.walkHintEl.className = 'walk-hint';
    this.walkHintEl.textContent = 'W A S D Hareket • Fare Bakış • Shift Koşu • ESC İmleç';

    this.photoRestoreBtn = document.createElement('button');
    this.photoRestoreBtn.type = 'button';
    this.photoRestoreBtn.className = 'hud-btn hud-interactive photo-restore-btn';
    this.photoRestoreBtn.textContent = 'Arayüzü Göster [U]';
    this.photoRestoreBtn.addEventListener('click', () => {
      this.setPhotoMode(false);
      this.callbacks.onPhotoModeChange?.(false);
      this.photoRestoreBtn.blur();
    });

    // 6. Welcome Modal
    this.welcomeModal = this.createWelcomeModal();

    this.root.append(
      topBar,
      this.infoDrawer,
      minimapWrap,
      bottomControls,
      this.crosshairEl,
      this.walkHintEl,
      this.photoRestoreBtn,
      this.welcomeModal
    );
  }

  private createWelcomeModal(): HTMLElement {
    const modal = document.createElement('div');
    modal.className = 'welcome-modal hud-interactive';

    const card = document.createElement('div');
    card.className = 'welcome-card';

    const badge = document.createElement('div');
    badge.className = 'welcome-badge';
    badge.textContent = 'Gölhisar, Burdur • UNESCO Dünya Mirası Geçici Listesi';

    const title = document.createElement('h1');
    title.textContent = 'KIBYRA ANTİK KENTİ';

    const desc = document.createElement('p');
    desc.className = 'welcome-desc';
    desc.textContent =
      'Akdağ eteklerinden Gölhisar Ovası’na uzanan üç teraslı "Gladyatörler Şehri" Kibyra’yı gerçek zamanlı 3B sanal rekonstrüksiyon ile keşfedin. Stadyumdan Odeion’daki Medusa Mozaiği’ne tüm anıtları yürüyerek veya kuşbakışı inceleyebilirsiniz.';

    const grid = document.createElement('div');
    grid.className = 'welcome-grid';

    const features: Array<[string, string]> = [
      [
        'Yürüyüş & Serbest Kamera',
        'WASD ile teraslarda gezin, zıplayın veya kuşbakışı kamerayla yapıları inceleyin.',
      ],
      [
        'Anıtsal Yapılar & Medusa',
        '10.000 kişilik Stadyum, Odeion, Anıtsal Çeşme, Agora, Hamam ve Tiyatro birebir ölçekte.',
      ],
      [
        'Güneş Döngüsü & Ses',
        'Şafaktan gece meşalelerine ışık atmosferini ve mekânsal ortam seslerini kontrol edin.',
      ],
    ];

    for (const [heading, text] of features) {
      const feat = document.createElement('div');
      feat.className = 'welcome-feat';
      const strong = document.createElement('strong');
      strong.textContent = heading;
      const span = document.createElement('span');
      span.textContent = text;
      feat.append(strong, span);
      grid.appendChild(feat);
    }

    const actions = document.createElement('div');
    actions.className = 'welcome-actions';

    const startWalkBtn = document.createElement('button');
    startWalkBtn.type = 'button';
    startWalkBtn.className = 'btn-primary';
    startWalkBtn.textContent = 'Keşfe Başla (Yürüyüş Modu)';
    startWalkBtn.addEventListener('click', () => {
      this.hideWelcomeModal();
      this.setMode('walk');
      if (this.callbacks.onStartExplore) {
        this.callbacks.onStartExplore('walk');
      } else {
        this.callbacks.onModeChange('walk');
      }
      startWalkBtn.blur();
    });

    const startOrbitBtn = document.createElement('button');
    startOrbitBtn.type = 'button';
    startOrbitBtn.className = 'btn-secondary';
    startOrbitBtn.textContent = 'Serbest Kamera (Kuşbakışı)';
    startOrbitBtn.addEventListener('click', () => {
      this.hideWelcomeModal();
      this.setMode('orbit');
      if (this.callbacks.onStartExplore) {
        this.callbacks.onStartExplore('orbit');
      } else {
        this.callbacks.onModeChange('orbit');
      }
      startOrbitBtn.blur();
    });

    actions.append(startWalkBtn, startOrbitBtn);
    card.append(badge, title, desc, grid, actions);
    modal.appendChild(card);

    return modal;
  }

  private selectLandmark(landmark: LandmarkInfo): void {
    this.setActiveLandmark(landmark);
    this.callbacks.onSelectLandmark(landmark);
  }

  private syncAllUi(): void {
    this.syncLandmarkUi();
    this.syncModeUi();
    this.syncTimeUi();
    this.setMedusaCovered(this.medusaCovered);
    this.setPinsVisible(this.pinsVisible);
    this.setAudioEnabled(this.audioEnabled);
    this.setQuality(this.quality);
  }

  private syncLandmarkUi(): void {
    for (const [id, btn] of this.landmarkButtons) {
      btn.classList.toggle('active', id === this.activeLandmark.id);
    }

    this.infoTagEl.textContent = this.activeLandmark.subtitle;
    this.infoTitleEl.textContent = this.activeLandmark.name;
    this.infoPeriodEl.textContent = this.activeLandmark.period;
    this.infoDimensionsEl.textContent = this.activeLandmark.dimensions;
    this.infoBodyEl.textContent = this.activeLandmark.description;

    this.infoHighlightsEl.innerHTML = '';
    for (const item of this.activeLandmark.highlights) {
      const li = document.createElement('li');
      li.textContent = item;
      this.infoHighlightsEl.appendChild(li);
    }
  }

  private syncModeUi(): void {
    for (const [id, btn] of this.modeButtons) {
      btn.classList.toggle('active', id === this.mode);
    }

    const showWalkHud = this.mode === 'walk' && !this.photoMode && !this.welcomeVisible;
    this.crosshairEl.classList.toggle('visible', showWalkHud);
    this.walkHintEl.classList.toggle('visible', showWalkHud);
    this.walkHintEl.dataset.locked = String(this.pointerLocked);
  }

  private syncTimeUi(): void {
    this.timeSlider.value = String(this.timeHour);
    this.timeReadout.textContent = formatClock(this.timeHour);

    for (const preset of TIME_PRESETS) {
      const btn = this.timePresetButtons.get(preset.id);
      if (btn) {
        btn.classList.toggle('active', Math.abs(this.timeHour - preset.hour) < 0.45);
      }
    }
  }

  private worldToMinimap(wx: number, wz: number): [number, number] {
    const mx = ((wx - MAP_WORLD_MIN_X) / MAP_WORLD_SPAN) * MINIMAP_CSS_SIZE;
    const my = ((wz - MAP_WORLD_MIN_Z) / MAP_WORLD_SPAN) * MINIMAP_CSS_SIZE;
    return [mx, my];
  }

  private minimapToWorld(mx: number, my: number): [number, number] {
    const wx = MAP_WORLD_MIN_X + (mx / MINIMAP_CSS_SIZE) * MAP_WORLD_SPAN;
    const wz = MAP_WORLD_MIN_Z + (my / MINIMAP_CSS_SIZE) * MAP_WORLD_SPAN;
    return [wx, wz];
  }

  private buildStaticMinimapLayer(): void {
    const canvas = document.createElement('canvas');
    canvas.width = MINIMAP_CSS_SIZE * MINIMAP_PIXEL_RATIO;
    canvas.height = MINIMAP_CSS_SIZE * MINIMAP_PIXEL_RATIO;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Topographic elevation + contour grid (105x105 sampled once)
    const grid = 105;
    const terrainBuf = document.createElement('canvas');
    terrainBuf.width = grid;
    terrainBuf.height = grid;
    const tCtx = terrainBuf.getContext('2d');
    if (tCtx) {
      const img = tCtx.createImageData(grid, grid);
      const heights = new Float32Array(grid * grid);

      for (let gy = 0; gy < grid; gy++) {
        const wz = MAP_WORLD_MIN_Z + ((gy + 0.5) / grid) * MAP_WORLD_SPAN;
        for (let gx = 0; gx < grid; gx++) {
          const wx = MAP_WORLD_MIN_X + ((gx + 0.5) / grid) * MAP_WORLD_SPAN;
          heights[gy * grid + gx] = getTerrainHeight(wx, wz);
        }
      }

      for (let gy = 0; gy < grid; gy++) {
        for (let gx = 0; gx < grid; gx++) {
          const idx = gy * grid + gx;
          const h = heights[idx];
          const band = Math.floor(h / 4);
          const leftBand = gx > 0 ? Math.floor(heights[idx - 1] / 4) : band;
          const upBand = gy > 0 ? Math.floor(heights[idx - grid] / 4) : band;
          const isContour = band !== leftBand || band !== upBand;

          const elevNorm = Math.max(0, Math.min(1, (h - 2) / 36));
          let r = 24 + elevNorm * 34;
          let g = 23 + elevNorm * 27;
          let b = 17 + elevNorm * 16;

          if (isContour) {
            r += 22;
            g += 19;
            b += 10;
          }

          const p = idx * 4;
          img.data[p] = Math.min(255, Math.round(r));
          img.data[p + 1] = Math.min(255, Math.round(g));
          img.data[p + 2] = Math.min(255, Math.round(b));
          img.data[p + 3] = 255;
        }
      }
      tCtx.putImageData(img, 0, 0);
      ctx.drawImage(terrainBuf, 0, 0, canvas.width, canvas.height);
    }

    ctx.save();
    ctx.scale(MINIMAP_PIXEL_RATIO, MINIMAP_PIXEL_RATIO);

    const rectWorld = (
      x0: number,
      z0: number,
      x1: number,
      z1: number,
      fill: string,
      stroke?: string
    ): void => {
      const [ax, ay] = this.worldToMinimap(x0, z0);
      const [bx, by] = this.worldToMinimap(x1, z1);
      ctx.fillStyle = fill;
      ctx.fillRect(ax, ay, bx - ax, by - ay);
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 0.8;
        ctx.strokeRect(ax, ay, bx - ax, by - ay);
      }
    };

    const monumentFill = 'rgba(206, 180, 128, 0.36)';
    const monumentStroke = 'rgba(212, 175, 55, 0.72)';
    const roadFill = 'rgba(176, 152, 108, 0.28)';

    // Connecting paved streets & Colonnaded Street
    rectWorld(-9, -32, 5, 108, roadFill);
    rectWorld(34, 28, 56, 54, roadFill);
    rectWorld(76, 4, 162, 16, roadFill, 'rgba(212, 175, 55, 0.4)');

    // Necropolis North & South zones + Triumphal Arch
    rectWorld(108, -17, 156, 1, 'rgba(165, 142, 98, 0.22)', 'rgba(212, 175, 55, 0.38)');
    rectWorld(108, 19, 156, 37, 'rgba(165, 142, 98, 0.22)', 'rgba(212, 175, 55, 0.38)');
    rectWorld(109, 3, 115, 17, monumentFill, monumentStroke);

    // Three-Terraced Agora (Lower, Middle, Upper)
    rectWorld(35, -8, 76, 28, monumentFill, monumentStroke);
    rectWorld(-4, -9, 35, 29, monumentFill, monumentStroke);
    rectWorld(-39, -8, -4, 28, monumentFill, monumentStroke);

    // Tholos Monumental Fountain (-22, 10)
    const [fx, fy] = this.worldToMinimap(-22, 10);
    ctx.beginPath();
    ctx.arc(fx, fy, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(115, 186, 214, 0.55)';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = monumentStroke;
    ctx.stroke();

    // Basilica (North of Middle Agora)
    rectWorld(0, -32, 36, -12, monumentFill, monumentStroke);

    // Stadium (U-plan track + west cavea seating)
    rectWorld(-46, -200, -33, -24, 'rgba(182, 154, 102, 0.3)', monumentStroke);
    rectWorld(-33, -200, -7, -24, 'rgba(145, 128, 92, 0.28)', monumentStroke);
    const [stX, stY] = this.worldToMinimap(-20, -200);
    ctx.beginPath();
    ctx.arc(stX, stY, 6.5, Math.PI, 0);
    ctx.fillStyle = 'rgba(182, 154, 102, 0.3)';
    ctx.fill();
    ctx.strokeStyle = monumentStroke;
    ctx.stroke();

    // Odeion & Medusa Mosaic
    rectWorld(-50, 46, -4, 90, monumentFill, monumentStroke);
    const [ox, oy] = this.worldToMinimap(-22, 68);
    ctx.beginPath();
    ctx.arc(ox, oy, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(218, 96, 82, 0.65)';
    ctx.fill();

    // Theater (semicircular cavea + stage building)
    const [tx, ty] = this.worldToMinimap(-12, 135);
    ctx.beginPath();
    ctx.arc(tx, ty, 19, Math.PI * 0.5, Math.PI * 1.5);
    ctx.closePath();
    ctx.fillStyle = monumentFill;
    ctx.fill();
    ctx.strokeStyle = monumentStroke;
    ctx.stroke();
    rectWorld(-4, 114, 12, 156, monumentFill, monumentStroke);

    // Roman Bath & Palaestra
    rectWorld(38, 52, 98, 104, monumentFill, monumentStroke);
    const [bx, by] = this.worldToMinimap(68, 78);
    ctx.beginPath();
    ctx.arc(bx, by, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(115, 186, 214, 0.48)';
    ctx.fill();

    // Subtle compass labels (K / G / B / D)
    ctx.fillStyle = 'rgba(240, 215, 123, 0.65)';
    ctx.font = '600 8px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('K', MINIMAP_CSS_SIZE * 0.5, 9);
    ctx.fillText('G', MINIMAP_CSS_SIZE * 0.5, MINIMAP_CSS_SIZE - 8);
    ctx.fillText('B', 8, MINIMAP_CSS_SIZE * 0.5);
    ctx.fillText('D', MINIMAP_CSS_SIZE - 8, MINIMAP_CSS_SIZE * 0.5);

    ctx.restore();
    this.staticMapCanvas = canvas;
  }

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable ||
        (target.tagName === 'INPUT' && (target as HTMLInputElement).type !== 'range'))
    ) {
      return;
    }

    const code = event.code;
    if (code.startsWith('Digit') && code.length === 6) {
      const digit = Number(code.charAt(5));
      if (!Number.isNaN(digit)) {
        const index = digit === 0 ? 9 : digit - 1;
        const landmark = KIBYRA_LANDMARKS[index];
        if (landmark) {
          if (this.welcomeVisible) this.hideWelcomeModal();
          this.selectLandmark(landmark);
        }
      }
      return;
    }

    if (code === 'KeyH') {
      this.setPinsVisible(!this.pinsVisible);
      this.callbacks.onTogglePins(this.pinsVisible);
    } else if (code === 'KeyU') {
      this.setPhotoMode(!this.photoMode);
      this.callbacks.onPhotoModeChange?.(this.photoMode);
    } else if (code === 'KeyM') {
      this.setAudioEnabled(!this.audioEnabled);
      this.callbacks.onToggleAudio(this.audioEnabled);
    } else if (code === 'KeyV') {
      if (this.welcomeVisible) this.hideWelcomeModal();
      const next: ExplorationMode = this.mode === 'walk' ? 'orbit' : 'walk';
      this.setMode(next);
      this.callbacks.onModeChange(next);
    }
  };
}
