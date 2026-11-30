class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted() {
    return this.muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.08,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(520, 0.07, 'triangle', 0.045);
  }

  playHover() {
    this.playTone(760, 0.04, 'sine', 0.02);
  }

  playCorrect(streak = 1) {
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const base = pentatonic[Math.min(Math.max(streak - 1, 0), pentatonic.length - 1)];
    this.playTone(base, 0.18, 'sine', 0.075, 0);
    this.playTone(base * 1.25, 0.24, 'triangle', 0.06, 0.07);
  }

  playWrong() {
    this.playTone(210, 0.16, 'triangle', 0.055, 0);
    this.playTone(175, 0.22, 'triangle', 0.045, 0.08);
  }

  playQuestComplete() {
    this.playTone(587.33, 0.18, 'sine', 0.07, 0);
    this.playTone(739.99, 0.2, 'sine', 0.07, 0.08);
    this.playTone(880.0, 0.34, 'triangle', 0.075, 0.16);
  }

  playMasteryFanfare() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((f, idx) => {
      this.playTone(f, 0.45, idx % 2 === 0 ? 'sine' : 'triangle', 0.065, idx * 0.075);
    });
  }
}

export const soundEngine = new SoundEngine();
