"use client";

import type { AudioProfile } from "@/data/portfolio";

interface ProfileConfig {
  notes: number[];
  waveform: OscillatorType;
  tempoMs: number;
  filterHz: number;
}

const PROFILE_CONFIG: Record<AudioProfile, ProfileConfig> = {
  "noir-thriller": {
    notes: [110, 130.81, 146.83, 164.81, 130.81, 110],
    waveform: "sawtooth",
    tempoMs: 580,
    filterHz: 520,
  },
  "romantic-drama": {
    notes: [220, 261.63, 329.63, 392, 329.63, 293.66],
    waveform: "sine",
    tempoMs: 650,
    filterHz: 1100,
  },
  "tactical-score": {
    notes: [98, 116.54, 130.81, 146.83, 116.54, 98],
    waveform: "triangle",
    tempoMs: 420,
    filterHz: 680,
  },
  "acoustic-soul": {
    notes: [196, 246.94, 293.66, 369.99, 392, 293.66],
    waveform: "triangle",
    tempoMs: 520,
    filterHz: 1450,
  },
  "commercial-anthem": {
    notes: [261.63, 329.63, 392, 523.25, 392, 329.63],
    waveform: "triangle",
    tempoMs: 400,
    filterHz: 1700,
  },
  "fantasy-orchestral": {
    notes: [293.66, 349.23, 440, 523.25, 587.33, 440],
    waveform: "sine",
    tempoMs: 540,
    filterHz: 1850,
  },
  "corporate-clean": {
    notes: [261.63, 293.66, 392, 440, 392, 329.63],
    waveform: "sine",
    tempoMs: 480,
    filterHz: 1400,
  },
  "playful-kids": {
    notes: [329.63, 392, 523.25, 587.33, 523.25, 392],
    waveform: "sine",
    tempoMs: 340,
    filterHz: 2100,
  },
  "indie-master": {
    notes: [174.61, 220, 261.63, 329.63, 293.66, 220],
    waveform: "triangle",
    tempoMs: 500,
    filterHz: 1300,
  },
};

/**
 * Lightweight studio preview synthesizer using Web Audio API so every play
 * button produces warm harmonic soundscapes on localhost with zero network files.
 */
class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private stepTimer: number | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private currentStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.16;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public start(profile: AudioProfile): void {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const cfg = PROFILE_CONFIG[profile];
    this.isPlaying = true;
    this.currentStep = 0;

    const triggerNote = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = cfg.notes[this.currentStep % cfg.notes.length];
      this.currentStep += 1;

      const osc = this.ctx.createOscillator();
      const sub = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = cfg.waveform;
      osc.frequency.setValueAtTime(freq, now);

      sub.type = "sine";
      sub.frequency.setValueAtTime(freq * 0.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cfg.filterHz, now);
      filter.Q.setValueAtTime(1.4, now);

      env.gain.setValueAtTime(0.001, now);
      env.gain.exponentialRampToValueAtTime(0.45, now + 0.08);
      env.gain.exponentialRampToValueAtTime(0.001, now + cfg.tempoMs / 1000 + 0.35);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      sub.start(now);
      const stopAt = now + cfg.tempoMs / 1000 + 0.4;
      osc.stop(stopAt);
      sub.stop(stopAt);
    };

    triggerNote();
    this.stepTimer = window.setInterval(triggerNote, cfg.tempoMs);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }
}

export const studioAudio = new StudioAudioEngine();
