'use strict';

// --- Jazz Chord Frequencies (Hz) ---
const NOTE = {
  C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61,
  G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23,
  G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46,
  G5: 783.99, A5: 880.00, B5: 987.77,
};

// Work session: upbeat swing jazz (ii-V-I and variants)
const WORK_CHORDS = [
  [NOTE.C4, NOTE.E4, NOTE.G4, NOTE.B4],   // Cmaj7
  [NOTE.A3, NOTE.C4, NOTE.E4, NOTE.G4],   // Am7
  [NOTE.D4, NOTE.F4, NOTE.A4, NOTE.C5],   // Dm7
  [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.F4],   // G7
  [NOTE.E4, NOTE.G4, NOTE.B4, NOTE.D5],   // Em7
  [NOTE.A3, NOTE.C4, NOTE.E4, NOTE.Ab4],  // A7
  [NOTE.D4, NOTE.F4, NOTE.A4, NOTE.C5],   // Dm7
  [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.F4],   // G7
];

// Break session: relaxed, mellow jazz
const BREAK_CHORDS = [
  [NOTE.F3, NOTE.A3, NOTE.C4, NOTE.E4],   // Fmaj7
  [NOTE.E3, NOTE.G3, NOTE.B3, NOTE.D4],   // Em7
  [NOTE.A3, NOTE.C4, NOTE.E4, NOTE.G4],   // Am7
  [NOTE.D3, NOTE.F3, NOTE.A3, NOTE.C4],   // Dm7
  [NOTE.Bb3, NOTE.D4, NOTE.F4, NOTE.A4],  // Bbmaj7
  [NOTE.A3, NOTE.C4, NOTE.E4, NOTE.G4],   // Am7
  [NOTE.G3, NOTE.Bb3, NOTE.D4, NOTE.F4],  // Gm7
  [NOTE.C4, NOTE.E4, NOTE.G4, NOTE.Bb4],  // C7
];

class AudioManager {
  constructor() {
    this._ctx = null;
    this._musicIntervalId = null;
    this._chordIdx = 0;
    this._currentMode = null;
    this._muted = false;
  }

  get muted() { return this._muted; }

  // Lazily create (or resume) the AudioContext after a user gesture
  _ensureCtx() {
    if (!this._ctx) {
      this._ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this._ctx.state === 'suspended') {
      this._ctx.resume();
    }
    return this._ctx;
  }

  // Play a single oscillator note with a smooth attack/decay envelope
  _playNote(freq, startTime, duration, peakGain = 0.08, type = 'triangle') {
    const ctx = this._ctx;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(peakGain, startTime + 0.06);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }

  // Play a chord (array of frequencies)
  _playChord(freqs, duration, gain = 0.045) {
    if (this._muted) return;
    const now = this._ctx.currentTime;
    freqs.forEach(freq => this._playNote(freq, now, duration, gain, 'triangle'));
  }

  // --- Public API ---

  /** Play a pleasant bell chime alert (e.g. end of break). */
  playAlert() {
    this._ensureCtx();
    const ctx = this._ctx;
    const now = ctx.currentTime;
    const chime = [
      { freq: NOTE.C5,  delay: 0.00 },
      { freq: NOTE.E5,  delay: 0.30 },
      { freq: NOTE.G5,  delay: 0.60 },
      { freq: NOTE.C5,  delay: 0.90 },
      { freq: NOTE.G5,  delay: 1.20 },
      { freq: NOTE.E5,  delay: 1.50 },
      { freq: NOTE.C5,  delay: 1.80 },
    ];
    chime.forEach(({ freq, delay }) => {
      this._playNote(freq, now + delay, 2.0, 0.25, 'sine');
    });
  }

  /**
   * Start background jazz music.
   * @param {'work'|'break'} mode
   */
  startMusic(mode) {
    this._ensureCtx();
    this.stopMusic();
    this._currentMode = mode;
    this._chordIdx = 0;
    if (this._muted) return;

    const chords = mode === 'work' ? WORK_CHORDS : BREAK_CHORDS;
    const intervalMs = mode === 'work' ? 2000 : 3000;
    const chordDur = mode === 'work' ? 1.7 : 2.6;

    const tick = () => {
      if (this._currentMode !== mode) return;
      this._playChord(chords[this._chordIdx % chords.length], chordDur);
      this._chordIdx++;
    };

    tick(); // play immediately
    this._musicIntervalId = setInterval(tick, intervalMs);
  }

  /** Stop background music. */
  stopMusic() {
    if (this._musicIntervalId !== null) {
      clearInterval(this._musicIntervalId);
      this._musicIntervalId = null;
    }
    this._currentMode = null;
  }

  /**
   * Toggle mute state.
   * @returns {boolean} new muted value
   */
  toggleMute() {
    this._muted = !this._muted;
    if (this._muted) {
      this.stopMusic();
    } else if (this._currentMode) {
      this.startMusic(this._currentMode);
    }
    return this._muted;
  }

  /** Resume music after a pause (called when timer resumes). */
  resumeMusic(mode) {
    if (!this._muted) {
      this.startMusic(mode);
    } else {
      this._currentMode = mode;
    }
  }
}
