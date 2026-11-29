/**
 * Ambient Classroom Poetry Acoustic Audio Synthesizer (Unified Web Audio API)
 * Reuses the shared AudioContext from studioAcoustics to eliminate multi-context mobile stalls.
 * Synthesizes warm folk instruments with smooth non-pumping auto-ducking across pauses.
 */

import { studioAcoustics } from "./studioAcoustics";

export type BgmMood = "melody" | "beat" | "drama";
export type DuckState = boolean | "speaking" | "pause" | "idle";

class PoetryBgmEngine {
  private bgmGain: GainNode | null = null;
  private isPlayingBgm = false;
  private loopTimer: NodeJS.Timeout | null = null;
  private currentMood: BgmMood = "melody";
  private userVolumeScale = 1.0;

  // Gentle Bengali folk-friendly pentatonic notes (Bhupali / Bilawal scale)
  private readonly MELODY_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66];
  private readonly BEAT_PLUCK_NOTES = [261.63, 329.63, 392.0, 523.25];
  private readonly DRAMA_CHORDS = [196.0, 246.94, 293.66, 392.0];

  private getContext(): AudioContext | null {
    const ctx = studioAcoustics.getContext();
    if (!ctx) return null;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  public setMood(mood: BgmMood) {
    this.currentMood = mood;
  }

  private playAcousticFluteNote(ctx: AudioContext, dest: AudioNode, freq: number, now: number, duration: number) {
    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.2, now + 0.09);
    noteGain.gain.setValueAtTime(0.18, now + duration - 0.22);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = "bandpass";
    bodyFilter.frequency.setValueAtTime(freq * 1.45, now);
    bodyFilter.Q.setValueAtTime(1.8, now);

    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    vibrato.frequency.setValueAtTime(4.6, now);
    vibratoGain.gain.setValueAtTime(freq * 0.011, now);
    vibrato.connect(vibratoGain);

    const fundamental = ctx.createOscillator();
    fundamental.type = "sine";
    fundamental.frequency.setValueAtTime(freq, now);
    vibratoGain.connect(fundamental.frequency);

    const harmonic2 = ctx.createOscillator();
    const harmonic2Gain = ctx.createGain();
    harmonic2.type = "sine";
    harmonic2.frequency.setValueAtTime(freq * 2, now);
    harmonic2Gain.gain.setValueAtTime(0.16, now);
    vibratoGain.connect(harmonic2.frequency);

    fundamental.connect(bodyFilter);
    harmonic2.connect(harmonic2Gain);
    harmonic2Gain.connect(bodyFilter);
    bodyFilter.connect(noteGain);
    noteGain.connect(dest);

    vibrato.start(now);
    fundamental.start(now);
    harmonic2.start(now);

    vibrato.stop(now + duration);
    fundamental.stop(now + duration);
    harmonic2.stop(now + duration);
  }

  private playAcousticPluckNote(ctx: AudioContext, dest: AudioNode, freq: number, now: number) {
    const pluckGain = ctx.createGain();
    pluckGain.gain.setValueAtTime(0.22, now);
    pluckGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1650, now);
    filter.frequency.exponentialRampToValueAtTime(380, now + 0.35);

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    osc.connect(filter);
    filter.connect(pluckGain);
    pluckGain.connect(dest);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  private playAcousticPercussion(ctx: AudioContext, dest: AudioNode, now: number) {
    const percGain = ctx.createGain();
    percGain.gain.setValueAtTime(0.15, now);
    percGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.18);

    osc.connect(percGain);
    percGain.connect(dest);

    osc.start(now);
    osc.stop(now + 0.24);
  }

  public startBgm() {
    const ctx = this.getContext();
    if (!ctx) return;

    if (!this.bgmGain) {
      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.setValueAtTime(0.08 * this.userVolumeScale, ctx.currentTime);
      this.bgmGain.connect(ctx.destination);
    }

    if (this.isPlayingBgm) return;
    this.isPlayingBgm = true;

    let noteIdx = 0;
    const playNextNote = () => {
      if (!this.isPlayingBgm || !this.bgmGain) return;
      const activeCtx = this.getContext();
      if (!activeCtx) return;

      const now = activeCtx.currentTime;

      if (this.currentMood === "beat") {
        const freq = this.BEAT_PLUCK_NOTES[noteIdx % this.BEAT_PLUCK_NOTES.length];
        this.playAcousticPluckNote(activeCtx, this.bgmGain, freq, now);
        if (noteIdx % 2 === 0) {
          this.playAcousticPercussion(activeCtx, this.bgmGain, now);
        }
        noteIdx++;
        this.loopTimer = setTimeout(playNextNote, 500);
      } else if (this.currentMood === "drama") {
        const freq = this.DRAMA_CHORDS[noteIdx % this.DRAMA_CHORDS.length];
        noteIdx++;

        // Warm dual-detuned triangle/saw blend for bowed string warmth without harsh buzz
        const osc1 = activeCtx.createOscillator();
        const osc2 = activeCtx.createOscillator();
        const noteGain = activeCtx.createGain();
        const filter = activeCtx.createBiquadFilter();

        osc1.type = "triangle";
        osc1.frequency.setValueAtTime(freq, now);
        osc2.type = "sawtooth";
        osc2.frequency.setValueAtTime(freq * 1.003, now);

        const osc2Gain = activeCtx.createGain();
        osc2Gain.gain.setValueAtTime(0.32, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(360, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.16, now + 0.42);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

        osc1.connect(filter);
        osc2.connect(osc2Gain);
        osc2Gain.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.bgmGain);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 1.95);
        osc2.stop(now + 1.95);

        this.loopTimer = setTimeout(playNextNote, 1450);
      } else {
        const freq = this.MELODY_NOTES[noteIdx % this.MELODY_NOTES.length];
        noteIdx++;
        this.playAcousticFluteNote(activeCtx, this.bgmGain, freq, now, 1.25);
        this.loopTimer = setTimeout(playNextNote, 1020);
      }
    };

    playNextNote();
  }

  public stopBgm() {
    this.isPlayingBgm = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    const ctx = studioAcoustics.getContext();
    if (this.bgmGain && ctx) {
      this.bgmGain.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    }
  }

  public setVolume(vol: number) {
    this.userVolumeScale = Math.max(0, Math.min(1, vol));
    const ctx = studioAcoustics.getContext();
    if (!this.bgmGain || !ctx) return;
    this.bgmGain.gain.setTargetAtTime(this.userVolumeScale * 0.08, ctx.currentTime, 0.15);
  }

  /**
   * Non-pumping smooth ducking envelope:
   * - 'speaking' / true -> gentle whisper bed (0.022)
   * - 'pause' (short breath between lines) -> calm cushion (0.036) avoiding volume pumping
   * - 'idle' / false (long interlude / repeat wait) -> soft bloom (0.075)
   */
  public duckBgm(state: DuckState) {
    const ctx = studioAcoustics.getContext();
    if (!this.bgmGain || !ctx) return;

    let target = 0.075;
    let timeConst = 0.35;

    if (state === true || state === "speaking") {
      target = 0.022;
      timeConst = 0.28;
    } else if (state === "pause") {
      target = 0.036;
      timeConst = 0.38;
    }

    this.bgmGain.gain.setTargetAtTime(target * this.userVolumeScale, ctx.currentTime, timeConst);
  }

  public playCelebrationChime() {
    const ctx = this.getContext();
    if (!ctx) return;

    const chords = [523.25, 659.25, 783.99, 1046.5];
    chords.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const startTime = ctx.currentTime + idx * 0.08;
      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.24, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.55);
    });
  }

  public playTick() {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(800, ctx.currentTime);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.09);
  }
}

export const bgmEngine = new PoetryBgmEngine();
