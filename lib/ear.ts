'use client';
// Listens to the room through the microphone. It starts when the page opens; the browser asks the visitor first.
// Nothing is recorded or sent anywhere: the sound is turned into a few numbers each frame and thrown away.

export type EarState = 'off' | 'starting' | 'on' | 'blocked' | 'unsupported';

class Ear extends EventTarget {
  state: EarState = 'off';
  bands = new Float32Array(8);   // loudness per frequency band, 0..1 (low → high)
  level = 0;                     // overall loudness, 0..1
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private analyser: AnalyserNode | null = null;
  private freq = new Uint8Array(0);
  private wave = new Uint8Array(0);
  private raf = 0;
  private avg = 0.02;
  private lastClap = 0;

  setBands(n: number) { if (this.bands.length !== n) this.bands = new Float32Array(n); }

  private set(s: EarState) { this.state = s; this.dispatchEvent(new Event('state')); }

  async start() {
    if (this.state === 'on' || this.state === 'starting') return;
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) return this.set('unsupported');
    this.set('starting');
    try {
      // Raw sound: the browser's voice clean-up would hide claps and music.
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch {
      return this.set('blocked');
    }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctx();
    await this.ctx.resume().catch(() => {});
    // Some browsers keep sound paused until the visitor first clicks, taps or presses a key.
    if (this.ctx.state !== 'running') {
      const evs = ['pointerdown', 'keydown', 'touchstart'];
      const go = () => { this.ctx?.resume().catch(() => {}); evs.forEach((e) => window.removeEventListener(e, go)); };
      evs.forEach((e) => window.addEventListener(e, go, { passive: true }));
    }
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.analyser.smoothingTimeConstant = 0.55;
    this.ctx.createMediaStreamSource(this.stream).connect(this.analyser);
    this.freq = new Uint8Array(this.analyser.frequencyBinCount);
    this.wave = new Uint8Array(this.analyser.fftSize);
    this.set('on');
    const loop = () => { this.tick(); this.raf = requestAnimationFrame(loop); };
    loop();
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.ctx?.close().catch(() => {});
    this.stream = null; this.ctx = null; this.analyser = null;
    this.bands.fill(0); this.level = 0;
    this.set('off');
  }

  private tick() {
    const a = this.analyser, ctx = this.ctx;
    if (!a || !ctx) return;
    a.getByteFrequencyData(this.freq);
    a.getByteTimeDomainData(this.wave);

    // Overall loudness (RMS of the waveform).
    let sum = 0;
    for (let i = 0; i < this.wave.length; i++) { const v = (this.wave[i] - 128) / 128; sum += v * v; }
    const rms = Math.sqrt(sum / this.wave.length);
    this.level = Math.min(1, rms * 6);

    // Bands spaced like hearing is: 80 Hz to 9 kHz on a log scale, one per letter.
    const n = this.bands.length, hz = ctx.sampleRate / a.fftSize, lo = 80, hi = 9000;
    for (let b = 0; b < n; b++) {
      const f0 = lo * Math.pow(hi / lo, b / n), f1 = lo * Math.pow(hi / lo, (b + 1) / n);
      const i0 = Math.max(1, Math.floor(f0 / hz)), i1 = Math.max(i0 + 1, Math.ceil(f1 / hz));
      let m = 0;
      for (let i = i0; i < i1 && i < this.freq.length; i++) m = Math.max(m, this.freq[i]);
      // Higher bands are naturally quieter, so lift them a little.
      const v = Math.min(1, Math.max(0, (m / 255 - 0.22) * 2.1 * (1 + b / n * 0.6)));
      this.bands[b] = v > this.bands[b] ? v : this.bands[b] * 0.88 + v * 0.12; // fast up, slow down
    }

    // A clap, a can opening, a knock: a sudden jump well above the room's usual level.
    const now = performance.now();
    // Laptop mics are quiet, so the bar is low: 2.4x the room's average and a small absolute floor.
    if (rms > 0.045 && rms > this.avg * 2.4 && now - this.lastClap > 260) {
      this.lastClap = now;
      this.dispatchEvent(new CustomEvent('clap', { detail: { strength: Math.min(1, 0.55 + rms * 3) } }));
    }
    this.avg = this.avg * 0.97 + rms * 0.03;
  }
}

export const ear = typeof window === 'undefined' ? (null as unknown as Ear) : new Ear();

/** A "clap" from anywhere: the mic, a click or a key. Everything that reacts listens for this. */
export function clap(x?: number, y?: number, strength = 0.8) {
  window.dispatchEvent(new CustomEvent('ta:clap', { detail: { x, y, strength } }));
}
