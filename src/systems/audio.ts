import type * as THREE from 'three';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Zero-asset procedural Web Audio API soundscape for Kibyra:
 * - Sun-elevation-modulated Anatolian breeze
 * - Daytime procedural songbird chirps (sunElevation > 0.05)
 * - Spatial proximity water flow near the Tholos Fountain (-22, 10) and Roman Bath (68, 78)
 */
export class KibyraAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private windFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private waterMixGain: GainNode | null = null;

  private windSource: AudioBufferSourceNode | null = null;
  private waterSource: AudioBufferSourceNode | null = null;
  private lfos: OscillatorNode[] = [];

  private enabled = false;
  private disposed = false;
  private birdCooldown = 2.4;

  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Lazily constructs the Web Audio graph on user gesture so browser autoplay policies
   * are respected, and fades audio cleanly in or out.
   */
  public async setEnabled(enable: boolean): Promise<boolean> {
    if (this.disposed) return false;

    if (!enable) {
      this.enabled = false;
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0, now, 0.14);
      }
      return false;
    }

    const ready = this.ensureGraph();
    if (!ready || !this.ctx || !this.masterGain) {
      this.enabled = false;
      return false;
    }

    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        this.enabled = false;
        return false;
      }
    }

    this.enabled = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.72, now, 0.22);
    return true;
  }

  public async toggle(): Promise<boolean> {
    return this.setEnabled(!this.enabled);
  }

  public update(
    delta: number,
    playerPos: THREE.Vector3 | { x: number; y?: number; z: number },
    sunElevation: number
  ): void {
    if (this.disposed || !this.enabled || !this.ctx || this.ctx.state !== 'running') {
      return;
    }

    const safeDelta = Math.min(Math.max(delta, 0), 0.1);
    const now = this.ctx.currentTime;

    // 1. Modulate wind tone by sun elevation: crisp cool night breeze vs warmer afternoon air
    const dayWarmth = smoothstep(-0.05, 0.65, sunElevation);
    if (this.windFilter && this.windGain) {
      const targetFreq = 215 + dayWarmth * 175;
      const targetQ = 1.2 - dayWarmth * 0.42;
      const targetWindGain = 0.14 + dayWarmth * 0.05;
      this.windFilter.frequency.setTargetAtTime(targetFreq, now, 0.45);
      this.windFilter.Q.setTargetAtTime(targetQ, now, 0.45);
      this.windGain.gain.setTargetAtTime(targetWindGain, now, 0.45);
    }

    // 2. Spatial proximity water flow near Tholos Fountain (-22, 10) and Roman Bath (68, 78)
    if (this.waterMixGain) {
      const py = playerPos.y ?? 12;
      const dFountain = Math.hypot(
        playerPos.x - -22,
        (py - 14) * 0.35,
        playerPos.z - 10
      );
      const dBath = Math.hypot(
        playerPos.x - 68,
        (py - 8) * 0.35,
        playerPos.z - 78
      );

      const fountainFactor = (1 - smoothstep(4, 38, dFountain)) * 0.3;
      const bathFactor = (1 - smoothstep(6, 34, dBath)) * 0.17;
      const targetWaterGain = Math.min(0.34, Math.max(fountainFactor, bathFactor));
      this.waterMixGain.gain.setTargetAtTime(targetWaterGain, now, 0.12);
    }

    // 3. Subtle Anatolian birdsong chirps during daytime
    if (sunElevation > 0.05) {
      this.birdCooldown -= safeDelta;
      if (this.birdCooldown <= 0) {
        const activityBoost = 1 - Math.abs(sunElevation - 0.35) * 0.3;
        this.birdCooldown = (3.0 + Math.random() * 5.2) / Math.max(0.65, activityBoost);
        this.triggerBirdChirp(sunElevation);
      }
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.enabled = false;

    try {
      this.windSource?.stop();
      this.waterSource?.stop();
      for (const osc of this.lfos) {
        osc.stop();
      }
      this.ctx?.close();
    } catch {
      // Ignore already-stopped / closed node errors on teardown
    }

    this.windSource = null;
    this.waterSource = null;
    this.lfos = [];
    this.ctx = null;
    this.masterGain = null;
    this.windFilter = null;
    this.windGain = null;
    this.waterMixGain = null;
  }

  private ensureGraph(): boolean {
    if (this.ctx) return true;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0;
      masterGain.connect(ctx.destination);
      this.masterGain = masterGain;

      // --- Wind / Breeze Chain ---
      const windBuffer = this.createBreezeNoiseBuffer(ctx, 4.0);
      const windSource = ctx.createBufferSource();
      windSource.buffer = windBuffer;
      windSource.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 290;
      windFilter.Q.value = 0.9;

      const windGain = ctx.createGain();
      windGain.gain.value = 0.16;

      const windFreqLfo = ctx.createOscillator();
      windFreqLfo.type = 'sine';
      windFreqLfo.frequency.value = 0.11;
      const windFreqDepth = ctx.createGain();
      windFreqDepth.gain.value = 78;
      windFreqLfo.connect(windFreqDepth);
      windFreqDepth.connect(windFilter.frequency);

      const windAmpLfo = ctx.createOscillator();
      windAmpLfo.type = 'sine';
      windAmpLfo.frequency.value = 0.065;
      const windAmpDepth = ctx.createGain();
      windAmpDepth.gain.value = 0.045;
      windAmpLfo.connect(windAmpDepth);
      windAmpDepth.connect(windGain.gain);

      windSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(masterGain);

      windSource.start();
      windFreqLfo.start();
      windAmpLfo.start();

      this.windSource = windSource;
      this.windFilter = windFilter;
      this.windGain = windGain;
      this.lfos.push(windFreqLfo, windAmpLfo);

      // --- Spatial Water Flow Chain ---
      const waterBuffer = this.createWaterNoiseBuffer(ctx, 3.0);
      const waterSource = ctx.createBufferSource();
      waterSource.buffer = waterBuffer;
      waterSource.loop = true;

      const waterBodyFilter = ctx.createBiquadFilter();
      waterBodyFilter.type = 'bandpass';
      waterBodyFilter.frequency.value = 610;
      waterBodyFilter.Q.value = 1.35;

      const waterBodyGain = ctx.createGain();
      waterBodyGain.gain.value = 0.62;

      const waterSparkleFilter = ctx.createBiquadFilter();
      waterSparkleFilter.type = 'bandpass';
      waterSparkleFilter.frequency.value = 1950;
      waterSparkleFilter.Q.value = 2.6;

      const waterSparkleGain = ctx.createGain();
      waterSparkleGain.gain.value = 0.45;

      const waterBubbleLfo = ctx.createOscillator();
      waterBubbleLfo.type = 'sine';
      waterBubbleLfo.frequency.value = 3.7;
      const waterBubbleDepth = ctx.createGain();
      waterBubbleDepth.gain.value = 460;
      waterBubbleLfo.connect(waterBubbleDepth);
      waterBubbleDepth.connect(waterSparkleFilter.frequency);

      const waterMixGain = ctx.createGain();
      waterMixGain.gain.value = 0;

      waterSource.connect(waterBodyFilter);
      waterBodyFilter.connect(waterBodyGain);
      waterBodyGain.connect(waterMixGain);

      waterSource.connect(waterSparkleFilter);
      waterSparkleFilter.connect(waterSparkleGain);
      waterSparkleGain.connect(waterMixGain);

      waterMixGain.connect(masterGain);

      waterSource.start();
      waterBubbleLfo.start();

      this.waterSource = waterSource;
      this.waterMixGain = waterMixGain;
      this.lfos.push(waterBubbleLfo);

      return true;
    } catch {
      return false;
    }
  }

  private createBreezeNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Paul Kellet pink noise blended with brown smoothing
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    let brown = 0;

    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;

      brown = (brown + 0.025 * white) / 1.025;
      data[i] = Math.max(-0.9, Math.min(0.9, pink * 0.65 + brown * 1.35));
    }

    this.crossfadeLoopEdges(data, Math.floor(ctx.sampleRate * 0.12));
    return buffer;
  }

  private createWaterNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lp = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lp = lp * 0.68 + white * 0.32;
      const ripple = 0.72 + 0.28 * Math.sin((i / ctx.sampleRate) * Math.PI * 2 * 2.5);
      data[i] = (white * 0.55 + lp * 0.55) * ripple * 0.65;
    }

    this.crossfadeLoopEdges(data, Math.floor(ctx.sampleRate * 0.08));
    return buffer;
  }

  private crossfadeLoopEdges(data: Float32Array, fadeSamples: number): void {
    const len = data.length;
    const count = Math.min(fadeSamples, Math.floor(len * 0.25));
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const a = data[i];
      const b = data[len - count + i];
      data[i] = a * t + b * (1 - t);
    }
  }

  private triggerBirdChirp(sunElevation: number): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const baseTime = ctx.currentTime + 0.02;
    const notes = 2 + Math.floor(Math.random() * 3); // 2 to 4 chirps
    const basePitch = 2250 + Math.random() * 1150 + sunElevation * 220;

    let destination: AudioNode = this.masterGain;
    let panner: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      panner = ctx.createStereoPanner();
      panner.pan.value = (Math.random() * 2 - 1) * 0.65;
      panner.connect(this.masterGain);
      destination = panner;
    }

    let cursor = baseTime;
    for (let i = 0; i < notes; i++) {
      const dur = 0.065 + Math.random() * 0.065;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';

      const f0 = basePitch * (0.92 + Math.random() * 0.2);
      const f1 = f0 * (1.16 + Math.random() * 0.22);
      const f2 = f0 * (0.96 + Math.random() * 0.1);

      osc.frequency.setValueAtTime(f0, cursor);
      osc.frequency.exponentialRampToValueAtTime(f1, cursor + dur * 0.45);
      osc.frequency.exponentialRampToValueAtTime(f2, cursor + dur);

      env.gain.setValueAtTime(0.0001, cursor);
      env.gain.exponentialRampToValueAtTime(0.028 + Math.random() * 0.016, cursor + dur * 0.2);
      env.gain.exponentialRampToValueAtTime(0.0001, cursor + dur);

      osc.connect(env);
      env.connect(destination);

      const isLast = i === notes - 1;
      osc.onended = () => {
        osc.disconnect();
        env.disconnect();
        if (isLast && panner) {
          panner.disconnect();
        }
      };

      osc.start(cursor);
      osc.stop(cursor + dur + 0.015);
      cursor += dur + 0.045 + Math.random() * 0.06;
    }
  }
}
