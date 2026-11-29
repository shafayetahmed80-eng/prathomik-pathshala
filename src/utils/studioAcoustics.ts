/**
 * Studio Acoustics & Warm Room DSP Engine (Unified Web Audio API)
 * Provides silky condenser vocal warmth EQ, crisp sibilance control,
 * and procedural Impulse-Response studio/hall convolution reverb
 * over a single shared AudioContext.
 */

export type AcousticPreset = "off" | "studio" | "hall";

class StudioAcousticsEngine {
  private ctx: AudioContext | null = null;
  private connectedElements = new WeakMap<HTMLAudioElement, MediaElementAudioSourceNode>();

  // Vocal warmth & clarity chain (always clean, never muffles above 4.5kHz)
  private voiceInputGain: GainNode | null = null;
  private rumbleHighpass: BiquadFilterNode | null = null;
  private chestWarmthEq: BiquadFilterNode | null = null;
  private mudCutEq: BiquadFilterNode | null = null;
  private presenceEq: BiquadFilterNode | null = null;
  private silkShelfEq: BiquadFilterNode | null = null;

  // Dry / Wet routing with procedural Impulse Response Convolver
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private reverbPreDelay: DelayNode | null = null;
  private convolverNode: ConvolverNode | null = null;
  private wetHighpass: BiquadFilterNode | null = null;
  private wetLowpass: BiquadFilterNode | null = null;
  private masterCompressor: DynamicsCompressorNode | null = null;

  private studioIr: AudioBuffer | null = null;
  private hallIr: AudioBuffer | null = null;
  private currentPreset: AcousticPreset = "off";

  /**
   * Generates a natural stereo diffuse Exponential Impulse Response buffer
   * so studio/hall ambience sounds warm and airy rather than metallic.
   */
  private buildRoomImpulse(ctx: AudioContext, durationSec: number, decay: number): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * durationSec));
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      // Early reflection softness + diffuse tail
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * Math.min(1, i / (sampleRate * 0.012));
        const white = Math.random() * 2 - 1;
        // One-pole air damping inside impulse so high tail rolls off organically
        prev = prev * 0.45 + white * 0.55;
        channelData[i] = prev * env;
      }
    }
    return impulse;
  }

  private initContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (this.ctx) return this.ctx;

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioContextClass) return null;
      const ctx = new AudioContextClass();
      this.ctx = ctx;

      // 1. Entry bus for both AudioBufferSourceNodes and attached HTMLAudioElements
      this.voiceInputGain = ctx.createGain();
      this.voiceInputGain.gain.setValueAtTime(1.0, ctx.currentTime);

      // 2. Studio vocal tone-shaping chain (transparent crispness, zero dull 4.5kHz cutoff)
      this.rumbleHighpass = ctx.createBiquadFilter();
      this.rumbleHighpass.type = "highpass";
      this.rumbleHighpass.frequency.setValueAtTime(85, ctx.currentTime);
      this.rumbleHighpass.Q.setValueAtTime(0.7, ctx.currentTime);

      this.chestWarmthEq = ctx.createBiquadFilter();
      this.chestWarmthEq.type = "peaking";
      this.chestWarmthEq.frequency.setValueAtTime(175, ctx.currentTime);
      this.chestWarmthEq.Q.setValueAtTime(0.85, ctx.currentTime);
      this.chestWarmthEq.gain.setValueAtTime(1.4, ctx.currentTime);

      this.mudCutEq = ctx.createBiquadFilter();
      this.mudCutEq.type = "peaking";
      this.mudCutEq.frequency.setValueAtTime(340, ctx.currentTime);
      this.mudCutEq.Q.setValueAtTime(1.2, ctx.currentTime);
      this.mudCutEq.gain.setValueAtTime(-1.8, ctx.currentTime);

      this.presenceEq = ctx.createBiquadFilter();
      this.presenceEq.type = "peaking";
      this.presenceEq.frequency.setValueAtTime(3200, ctx.currentTime);
      this.presenceEq.Q.setValueAtTime(1.0, ctx.currentTime);
      this.presenceEq.gain.setValueAtTime(1.6, ctx.currentTime);

      this.silkShelfEq = ctx.createBiquadFilter();
      this.silkShelfEq.type = "highshelf";
      this.silkShelfEq.frequency.setValueAtTime(8500, ctx.currentTime);
      this.silkShelfEq.gain.setValueAtTime(-1.5, ctx.currentTime);

      // 3. Dry / Wet stereo reverb return
      this.dryGain = ctx.createGain();
      this.dryGain.gain.setValueAtTime(1.0, ctx.currentTime);

      this.reverbPreDelay = ctx.createDelay(0.1);
      this.reverbPreDelay.delayTime.setValueAtTime(0.018, ctx.currentTime);

      this.studioIr = this.buildRoomImpulse(ctx, 0.6, 2.8);
      this.hallIr = this.buildRoomImpulse(ctx, 1.35, 2.1);

      this.convolverNode = ctx.createConvolver();
      this.convolverNode.buffer = this.studioIr;

      this.wetHighpass = ctx.createBiquadFilter();
      this.wetHighpass.type = "highpass";
      this.wetHighpass.frequency.setValueAtTime(280, ctx.currentTime);

      this.wetLowpass = ctx.createBiquadFilter();
      this.wetLowpass.type = "lowpass";
      this.wetLowpass.frequency.setValueAtTime(5200, ctx.currentTime);

      this.wetGain = ctx.createGain();
      this.wetGain.gain.setValueAtTime(0.0, ctx.currentTime);

      // 4. Broadcast vocal limiter / glue compressor
      this.masterCompressor = ctx.createDynamicsCompressor();
      this.masterCompressor.threshold.setValueAtTime(-6, ctx.currentTime);
      this.masterCompressor.knee.setValueAtTime(12, ctx.currentTime);
      this.masterCompressor.ratio.setValueAtTime(3.2, ctx.currentTime);
      this.masterCompressor.attack.setValueAtTime(0.004, ctx.currentTime);
      this.masterCompressor.release.setValueAtTime(0.16, ctx.currentTime);

      // Chain vocal EQ
      this.voiceInputGain.connect(this.rumbleHighpass);
      this.rumbleHighpass.connect(this.chestWarmthEq);
      this.chestWarmthEq.connect(this.mudCutEq);
      this.mudCutEq.connect(this.presenceEq);
      this.presenceEq.connect(this.silkShelfEq);

      // Dry path
      this.silkShelfEq.connect(this.dryGain);
      this.dryGain.connect(this.masterCompressor);

      // Wet convolution room path
      this.silkShelfEq.connect(this.reverbPreDelay);
      this.reverbPreDelay.connect(this.convolverNode);
      this.convolverNode.connect(this.wetHighpass);
      this.wetHighpass.connect(this.wetLowpass);
      this.wetLowpass.connect(this.wetGain);
      this.wetGain.connect(this.masterCompressor);

      // Master out
      this.masterCompressor.connect(ctx.destination);

      // Apply preset if toggled before init
      this.applyPresetParams(this.currentPreset);
    } catch {
      // Graceful fallback if Web Audio fails
    }

    return this.ctx;
  }

  /**
   * Returns the single shared AudioContext used across voice, acoustics, and BGM.
   */
  public getContext(): AudioContext | null {
    return this.initContext();
  }

  /**
   * Returns the studio vocal DSP input node so AudioBufferSourceNodes route cleanly through warmth EQ & reverb.
   */
  public getVoiceInputNode(): AudioNode | null {
    this.initContext();
    return this.voiceInputGain;
  }

  public async resumeContext(): Promise<void> {
    const ctx = this.initContext();
    if (ctx && ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {}
    }
  }

  /**
   * Attaches an HTMLAudioElement to the Web Audio DSP graph (idempotent via WeakMap).
   */
  public attachAudio(audioElement: HTMLAudioElement): void {
    if (typeof window === "undefined" || !audioElement) return;

    const ctx = this.initContext();
    if (!ctx || !this.voiceInputGain) return;

    this.resumeContext();

    try {
      let source = this.connectedElements.get(audioElement);
      if (!source) {
        source = ctx.createMediaElementSource(audioElement);
        this.connectedElements.set(audioElement, source);
        source.connect(this.voiceInputGain);
      }
    } catch {
      // Already attached or restricted
    }
  }

  private applyPresetParams(mode: AcousticPreset): void {
    if (!this.ctx || !this.wetGain || !this.convolverNode || !this.reverbPreDelay || !this.wetLowpass) return;
    const now = this.ctx.currentTime;

    if (mode === "off") {
      this.wetGain.gain.setTargetAtTime(0.0, now, 0.06);
    } else if (mode === "studio") {
      if (this.studioIr && this.convolverNode.buffer !== this.studioIr) {
        this.convolverNode.buffer = this.studioIr;
      }
      this.reverbPreDelay.delayTime.setTargetAtTime(0.018, now, 0.04);
      this.wetLowpass.frequency.setTargetAtTime(5200, now, 0.05);
      this.wetGain.gain.setTargetAtTime(0.24, now, 0.06);
    } else if (mode === "hall") {
      if (this.hallIr && this.convolverNode.buffer !== this.hallIr) {
        this.convolverNode.buffer = this.hallIr;
      }
      this.reverbPreDelay.delayTime.setTargetAtTime(0.032, now, 0.04);
      this.wetLowpass.frequency.setTargetAtTime(4200, now, 0.05);
      this.wetGain.gain.setTargetAtTime(0.36, now, 0.06);
    }
  }

  public setPreset(mode: AcousticPreset): void {
    this.currentPreset = mode;
    this.initContext();
    this.applyPresetParams(mode);
  }

  public toggleEcho(): AcousticPreset {
    const nextPreset: AcousticPreset =
      this.currentPreset === "off" ? "studio" : this.currentPreset === "studio" ? "hall" : "off";
    this.setPreset(nextPreset);
    return nextPreset;
  }

  public getPreset(): AcousticPreset {
    return this.currentPreset;
  }

  public isEchoEnabled(): boolean {
    return this.currentPreset !== "off";
  }
}

export const studioAcoustics = new StudioAcousticsEngine();
