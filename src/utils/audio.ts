/**
 * Synthesized Web Audio Sound Engine for 8-bit RPG effects and Procedural BGM
 */

type MusicTrack = 'explore' | 'battle' | 'none';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isMusicEnabled: boolean = true;
  private currentTrack: MusicTrack = 'none';
  private musicInterval: ReturnType<typeof setInterval> | null = null;
  private musicStep: number = 0;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      const savedMute = localStorage.getItem('gem_of_memorias_muted');
      if (savedMute !== null) {
        this.isMuted = savedMute === 'true';
      }
      const savedMusic = localStorage.getItem('gem_of_memorias_music');
      if (savedMusic !== null) {
        this.isMusicEnabled = savedMusic === 'true';
      }
    }
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.setValueAtTime(this.isMusicEnabled ? 0.08 : 0, this.ctx.currentTime);
        this.musicGain.connect(this.masterGain);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public getMusicEnabled(): boolean {
    return this.isMusicEnabled;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    localStorage.setItem('gem_of_memorias_muted', String(this.isMuted));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  public toggleMusic(): boolean {
    this.isMusicEnabled = !this.isMusicEnabled;
    localStorage.setItem('gem_of_memorias_music', String(this.isMusicEnabled));
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.isMusicEnabled ? 0.08 : 0, this.ctx.currentTime);
    }
    if (this.isMusicEnabled && this.currentTrack !== 'none') {
      this.startBGM(this.currentTrack);
    } else if (!this.isMusicEnabled) {
      this.stopBGM();
    }
    return this.isMusicEnabled;
  }

  // ==========================================
  // PROCEDURAL RPG BACKGROUND MUSIC ENGINE
  // ==========================================

  public setTrack(track: MusicTrack) {
    if (this.currentTrack === track) return;
    this.currentTrack = track;
    if (!this.isMusicEnabled || this.isMuted) return;
    this.startBGM(track);
  }

  private stopBGM() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  private startBGM(track: MusicTrack) {
    this.stopBGM();
    if (track === 'none') return;
    this.initCtx();
    if (!this.ctx || !this.musicGain) return;

    this.musicStep = 0;

    // Explore / Mysterious Theme notes (A minor / Dorian)
    const exploreMelody = [
      { f: 220, type: 'triangle', len: 0.28 }, // A3
      { f: 261.63, type: 'triangle', len: 0.28 }, // C4
      { f: 329.63, type: 'square', len: 0.2 }, // E4
      { f: 392.00, type: 'triangle', len: 0.35 }, // G4
      { f: 329.63, type: 'square', len: 0.2 }, // E4
      { f: 293.66, type: 'triangle', len: 0.35 }, // D4
      { f: 261.63, type: 'triangle', len: 0.28 }, // C4
      { f: 246.94, type: 'square', len: 0.35 }, // B3
    ];

    // Battle Theme notes (Fast D minor / energetic pulse)
    const battleMelody = [
      { f: 146.83, type: 'sawtooth', len: 0.14 }, // D3
      { f: 220.00, type: 'sawtooth', len: 0.14 }, // A3
      { f: 174.61, type: 'square', len: 0.14 },   // F3
      { f: 293.66, type: 'sawtooth', len: 0.14 }, // D4
      { f: 261.63, type: 'square', len: 0.14 },   // C4
      { f: 220.00, type: 'sawtooth', len: 0.14 }, // A3
      { f: 196.00, type: 'square', len: 0.14 },   // G3
      { f: 233.08, type: 'sawtooth', len: 0.16 }, // Bb3
    ];

    const tempo = track === 'battle' ? 180 : 360;

    this.musicInterval = setInterval(() => {
      if (this.isMuted || !this.isMusicEnabled || !this.ctx || !this.musicGain) return;

      const notes = track === 'battle' ? battleMelody : exploreMelody;
      const currentNote = notes[this.musicStep % notes.length];
      this.musicStep++;

      try {
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = currentNote.type as OscillatorType;
        osc.frequency.setValueAtTime(currentNote.f, this.ctx.currentTime);

        const vol = track === 'battle' ? 0.05 : 0.04;
        noteGain.gain.setValueAtTime(vol, this.ctx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + currentNote.len);

        osc.connect(noteGain);
        noteGain.connect(this.musicGain);

        osc.start(this.ctx.currentTime);
        osc.stop(this.ctx.currentTime + currentNote.len);
      } catch {}
    }, tempo);
  }

  // ==========================================
  // SOUND EFFECTS
  // ==========================================

  public playTextBeep() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420 + Math.random() * 80, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.035, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.035);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.035);
    } catch {}
  }

  public playSelect() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.setValueAtTime(640, this.ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.07, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    } catch {}
  }

  public playChoicePrompt() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const notes = [440, 554, 659];
      notes.forEach((freq, i) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx!.currentTime + i * 0.05);
        gain.gain.setValueAtTime(0.06, this.ctx!.currentTime + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx!.currentTime + i * 0.05 + 0.14);
        osc.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(this.ctx!.currentTime + i * 0.05);
        osc.stop(this.ctx!.currentTime + i * 0.05 + 0.14);
      });
    } catch {}
  }

  public playSlash() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(750, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.18);
    } catch {}
  }

  public playPotion() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const freqs = [350, 480, 600, 750, 920];
      freqs.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx!.currentTime + idx * 0.05);
        gain.gain.setValueAtTime(0.08, this.ctx!.currentTime + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx!.currentTime + idx * 0.05 + 0.12);
        osc.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(this.ctx!.currentTime + idx * 0.05);
        osc.stop(this.ctx!.currentTime + idx * 0.05 + 0.12);
      });
    } catch {}
  }

  public playPortal() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(540, this.ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.6);
    } catch {}
  }

  public playMonsterHit() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(140, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.28);
      gain.gain.setValueAtTime(0.14, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.3);
    } catch {}
  }

  public playVictory() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const melody = [
        { f: 392, d: 0.15 },
        { f: 523, d: 0.15 },
        { f: 659, d: 0.15 },
        { f: 784, d: 0.35 },
        { f: 659, d: 0.15 },
        { f: 784, d: 0.5 },
      ];
      let offset = 0;
      melody.forEach((note) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, this.ctx!.currentTime + offset);
        gain.gain.setValueAtTime(0.12, this.ctx!.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx!.currentTime + offset + note.d);
        osc.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(this.ctx!.currentTime + offset);
        osc.stop(this.ctx!.currentTime + offset + note.d);
        offset += note.d * 0.9;
      });
    } catch {}
  }

  public playTragedy() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx || !this.masterGain) return;

    try {
      const melody = [
        { f: 440, d: 0.3 },
        { f: 415, d: 0.3 },
        { f: 392, d: 0.3 },
        { f: 349, d: 0.6 },
      ];
      let offset = 0;
      melody.forEach((note) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(note.f, this.ctx!.currentTime + offset);
        gain.gain.setValueAtTime(0.09, this.ctx!.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx!.currentTime + offset + note.d);
        osc.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(this.ctx!.currentTime + offset);
        osc.stop(this.ctx!.currentTime + offset + note.d);
        offset += note.d * 0.85;
      });
    } catch {}
  }
}

export const sound = new SoundEngine();
