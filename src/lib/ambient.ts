// The soundtrack, synthesized live with Web Audio: wind, a low drone, koto-like plucks in the
// Japanese "In" scale and a distant taiko. Nothing to download, and it never loops audibly.

const IN_SCALE = [293.66, 311.13, 392.0, 440.0, 466.16, 587.33, 622.25]; // D, E♭, G, A, B♭ (two octaves)
const VOLUME = 0.55;

function noiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

// A decaying-noise impulse response: a cheap, convincing temple-hall reverb
function reverbBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const length = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  }
  return buffer;
}

class Ambient {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private reverb: ConvolverNode | null = null;
  private timers: number[] = [];
  private playing = false;

  get isPlaying() {
    return this.playing;
  }

  async start() {
    if (this.playing) return;
    this.playing = true;
    if (!this.ctx) this.build();
    const ctx = this.ctx!;
    await ctx.resume();
    this.master!.gain.cancelScheduledValues(ctx.currentTime);
    this.master!.gain.setTargetAtTime(VOLUME, ctx.currentTime, 1.2);
    this.schedulePluck(800);
    this.scheduleTaiko(2500);
  }

  stop() {
    if (!this.playing || !this.ctx) return;
    this.playing = false;
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
    this.master!.gain.setTargetAtTime(0, this.ctx.currentTime, 0.35);
    const ctx = this.ctx;
    window.setTimeout(() => {
      if (!this.playing) void ctx.suspend();
    }, 1800);
  }

  private build() {
    const ctx = new AudioContext();
    this.ctx = ctx;

    const compressor = ctx.createDynamicsCompressor();
    compressor.connect(ctx.destination);
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(compressor);
    this.master = master;

    const reverb = ctx.createConvolver();
    reverb.buffer = reverbBuffer(ctx, 3.5);
    const wet = ctx.createGain();
    wet.gain.value = 0.4;
    reverb.connect(wet).connect(master);
    this.reverb = reverb;

    // Wind: filtered noise whose colour drifts slowly
    const wind = ctx.createBufferSource();
    wind.buffer = noiseBuffer(ctx, 4);
    wind.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 520;
    band.Q.value = 0.7;
    const drift = ctx.createOscillator();
    drift.frequency.value = 0.06;
    const driftDepth = ctx.createGain();
    driftDepth.gain.value = 320;
    drift.connect(driftDepth).connect(band.frequency);
    const windGain = ctx.createGain();
    windGain.gain.value = 0.09;
    wind.connect(band).connect(windGain).connect(master);
    wind.start();
    drift.start();

    // Drone: D and A, breathing
    for (const [frequency, level] of [[73.42, 0.05], [110, 0.035]] as const) {
      const osc = ctx.createOscillator();
      osc.frequency.value = frequency;
      const gain = ctx.createGain();
      gain.gain.value = level;
      const breath = ctx.createOscillator();
      breath.frequency.value = 0.09 + Math.random() * 0.05;
      const breathDepth = ctx.createGain();
      breathDepth.gain.value = level * 0.5;
      breath.connect(breathDepth).connect(gain.gain);
      osc.connect(gain);
      gain.connect(master);
      gain.connect(reverb);
      osc.start();
      breath.start();
    }
  }

  // Koto-like pluck: bright attack, quick filtered decay, long reverb tail
  private pluck(frequency: number, when: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = frequency;
    const body = ctx.createOscillator();
    body.type = "sawtooth";
    body.frequency.value = frequency * 1.002;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(frequency * 8, when);
    filter.frequency.exponentialRampToValueAtTime(frequency * 1.5, when + 0.6);
    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(0.22, when + 0.006);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + 2.4);
    const bodyLevel = ctx.createGain();
    bodyLevel.gain.value = 0.25;
    osc.connect(filter);
    body.connect(bodyLevel).connect(filter);
    filter.connect(envelope);
    envelope.connect(this.master!);
    envelope.connect(this.reverb!);
    osc.start(when);
    body.start(when);
    osc.stop(when + 2.5);
    body.stop(when + 2.5);
  }

  private taiko(when: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(78, when);
    osc.frequency.exponentialRampToValueAtTime(44, when + 0.45);
    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(0.5, when + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + 1.1);
    osc.connect(envelope);
    envelope.connect(this.master!);
    envelope.connect(this.reverb!);
    osc.start(when);
    osc.stop(when + 1.2);
  }

  private schedulePluck(delay: number) {
    const id = window.setTimeout(() => {
      this.timers = this.timers.filter((timer) => timer !== id);
      if (!this.playing || !this.ctx) return;
      const now = this.ctx.currentTime;
      const note = IN_SCALE[Math.floor(Math.random() * IN_SCALE.length)];
      this.pluck(note, now);
      // Sometimes a second note answers the first
      if (Math.random() < 0.35) this.pluck(IN_SCALE[Math.floor(Math.random() * IN_SCALE.length)], now + 0.22);
      this.schedulePluck(1600 + Math.random() * 2800);
    }, delay);
    this.timers.push(id);
  }

  private scheduleTaiko(delay: number) {
    const id = window.setTimeout(() => {
      this.timers = this.timers.filter((timer) => timer !== id);
      if (!this.playing || !this.ctx) return;
      const now = this.ctx.currentTime;
      this.taiko(now);
      if (Math.random() < 0.5) this.taiko(now + 0.32);
      this.scheduleTaiko(8000 + Math.random() * 5000);
    }, delay);
    this.timers.push(id);
  }
}

// One soundtrack per page
export const ambient = new Ambient();
