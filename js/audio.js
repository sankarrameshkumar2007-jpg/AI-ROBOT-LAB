/**
 * Web Audio API Synthesizer for AI Robot Lab
 * Generates futuristic UI clicks, robot chirps, victory/game-over jingles,
 * and a gentle ambient background music loop with zero external audio files.
 */
class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicTimer = null;
    this.musicStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playTone(freq, duration = 0.12, type = "sine", volume = 0.12, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(680, 0.06, "triangle", 0.08);
  }

  playCorrect() {
    this.playTone(523.25, 0.1, "sine", 0.12, 0);
    this.playTone(659.25, 0.1, "sine", 0.12, 0.07);
    this.playTone(783.99, 0.16, "triangle", 0.14, 0.14);
  }

  playWrong() {
    this.playTone(220, 0.14, "sawtooth", 0.09, 0);
    this.playTone(175, 0.2, "sawtooth", 0.09, 0.1);
  }

  playLevelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.16, "triangle", 0.14, i * 0.08);
    });
  }

  playVictory() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.playTone(f, 0.24, "triangle", 0.15, i * 0.1);
    });
  }

  playGameOver() {
    [392, 349.23, 311.13, 261.63].forEach((f, i) => {
      this.playTone(f, 0.22, "sawtooth", 0.09, i * 0.12);
    });
  }

  startMusic() {
    if (this.musicTimer) return;
    this.init();
    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
    this.musicTimer = setInterval(() => {
      if (this.muted) return;
      const freq = notes[this.musicStep % notes.length];
      this.playTone(freq, 0.35, "sine", 0.035);
      this.musicStep += 1;
    }, 480);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}
