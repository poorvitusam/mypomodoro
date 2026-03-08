'use strict';

// --- Timer Presets ---
const PRESETS = [
  { id: 'p1', label: '20 / 10', work: 20 * 60, workLabel: '20 min', break: 10 * 60, breakLabel: '10 min' },
  { id: 'p2', label: '45 / 10', work: 45 * 60, workLabel: '45 min', break: 10 * 60, breakLabel: '10 min' },
  { id: 'p3', label: '60 / 15', work: 60 * 60, workLabel: '60 min', break: 15 * 60, breakLabel: '15 min' },
];

// --- Themes ---
// Each theme defines a drink glass SVG, liquid color, and color palette.
// viewBox is 120 x 190 for all glasses.
// liquidTop/Bottom define the y range of the glass interior for fill calculation.
const THEMES = [
  {
    id: 'matcha',
    label: '🍵 Matcha',
    liquidColor: '#5a9e6f',
    liquidColorDark: '#3d7a50',
    foamColor: 'rgba(220,255,230,0.7)',
    glassStroke: '#7cb894',
    bgGradient: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)',
    textColor: '#2e7d32',
    accentColor: '#4caf50',
    // SVG path for the bowl outline (cup-style, slightly tapered)
    glassPaths: `
      <defs>
        <clipPath id="matcha-clip">
          <path d="M14,30 Q60,22 106,30 L100,162 Q100,172 60,174 Q20,172 20,162 Z"/>
        </clipPath>
        <linearGradient id="matcha-glass-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(255,255,255,0.35)"/>
          <stop offset="40%" stop-color="rgba(255,255,255,0.05)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0.2)"/>
        </linearGradient>
        <linearGradient id="matcha-liquid-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6dbf84"/>
          <stop offset="100%" stop-color="#3d7a50"/>
        </linearGradient>
      </defs>
      <!-- Liquid fill (clipped to glass interior) -->
      <rect id="liquid-fill" class="liquid-fill" x="0" y="30" width="120" height="144"
            fill="url(#matcha-liquid-grad)" clip-path="url(#matcha-clip)"/>
      <!-- Foam bubbles on liquid surface -->
      <g id="foam-layer" class="foam-layer" clip-path="url(#matcha-clip)" opacity="0.8">
        <circle cx="35" cy="0" r="6" fill="rgba(220,255,230,0.75)"/>
        <circle cx="55" cy="0" r="4" fill="rgba(220,255,230,0.65)"/>
        <circle cx="72" cy="0" r="5" fill="rgba(220,255,230,0.7)"/>
        <circle cx="90" cy="0" r="4" fill="rgba(220,255,230,0.6)"/>
      </g>
      <!-- Glass body outline -->
      <path d="M14,30 Q60,22 106,30 L100,162 Q100,172 60,174 Q20,172 20,162 Z"
            fill="none" stroke="#7cb894" stroke-width="2.5"/>
      <!-- Glass shine highlight (left side) -->
      <path d="M20,40 Q20,30 30,28 L28,100 Q22,90 20,40 Z"
            fill="url(#matcha-glass-grad)" opacity="0.6"/>
      <!-- Rim highlight ellipse -->
      <ellipse cx="60" cy="27" rx="46" ry="5" fill="rgba(255,255,255,0.35)"/>
    `,
    liquidTop: 26,
    liquidBottom: 172,
    description: 'A serene matcha bowl that empties during work and refills during break.',
  },
  {
    id: 'tea',
    label: '🫖 Tea',
    liquidColor: '#c8860a',
    liquidColorDark: '#8b5e07',
    foamColor: 'rgba(255,235,200,0.7)',
    glassStroke: '#d4a017',
    bgGradient: 'linear-gradient(135deg, #fdf6e3 0%, #fce4a0 100%)',
    textColor: '#7b4f00',
    accentColor: '#ff8f00',
    glassPaths: `
      <defs>
        <clipPath id="tea-clip">
          <path d="M18,28 L102,28 L98,166 Q98,175 60,176 Q22,175 22,166 Z"/>
        </clipPath>
        <linearGradient id="tea-glass-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(255,255,255,0.4)"/>
          <stop offset="40%" stop-color="rgba(255,255,255,0.05)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0.15)"/>
        </linearGradient>
        <linearGradient id="tea-liquid-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e8a020"/>
          <stop offset="100%" stop-color="#8b5e07"/>
        </linearGradient>
      </defs>
      <!-- Liquid fill (clipped to cup interior) -->
      <rect id="liquid-fill" class="liquid-fill" x="0" y="28" width="120" height="148"
            fill="url(#tea-liquid-grad)" clip-path="url(#tea-clip)"/>
      <!-- Tea ring (surface ripple) -->
      <g id="foam-layer" class="foam-layer" clip-path="url(#tea-clip)" opacity="0.5">
        <ellipse cx="60" cy="0" rx="30" ry="3" fill="rgba(255,220,150,0.6)"/>
      </g>
      <!-- Cup body outline -->
      <path d="M18,28 L102,28 L98,166 Q98,175 60,176 Q22,175 22,166 Z"
            fill="none" stroke="#d4a017" stroke-width="2.5"/>
      <!-- Cup handle -->
      <path d="M98,70 Q124,70 124,108 Q124,146 98,146"
            fill="none" stroke="#d4a017" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Cup saucer -->
      <ellipse cx="60" cy="180" rx="48" ry="6" fill="none" stroke="#d4a017" stroke-width="2"/>
      <!-- Glass shine highlight -->
      <path d="M24,38 Q24,30 32,28 L30,90 Q25,80 24,38 Z"
            fill="url(#tea-glass-grad)" opacity="0.55"/>
      <!-- Rim highlight -->
      <ellipse cx="60" cy="28" rx="42" ry="4" fill="rgba(255,255,255,0.4)"/>
    `,
    liquidTop: 28,
    liquidBottom: 175,
    description: 'A warm tea cup that drains through work and steeps back during break.',
  },
  {
    id: 'pinacola',
    label: '🍹 Piña Colada',
    liquidColor: '#f0c840',
    liquidColorDark: '#c8960a',
    foamColor: 'rgba(255,250,230,0.8)',
    glassStroke: '#e8b830',
    bgGradient: 'linear-gradient(135deg, #fffde7 0%, #fff9c4 100%)',
    textColor: '#f57f17',
    accentColor: '#ffb300',
    glassPaths: `
      <defs>
        <clipPath id="pinacola-clip">
          <path d="M6,22 Q60,16 114,22 L90,108 L88,162 L95,168 L25,168 L32,162 L30,108 Z"/>
        </clipPath>
        <linearGradient id="pina-glass-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="rgba(255,255,255,0.4)"/>
          <stop offset="40%" stop-color="rgba(255,255,255,0.05)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0.2)"/>
        </linearGradient>
        <linearGradient id="pina-liquid-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#c8960a"/>
        </linearGradient>
      </defs>
      <!-- Liquid fill (clipped to glass interior) -->
      <rect id="liquid-fill" class="liquid-fill" x="0" y="22" width="120" height="146"
            fill="url(#pina-liquid-grad)" clip-path="url(#pinacola-clip)"/>
      <!-- Cream/foam on top -->
      <g id="foam-layer" class="foam-layer" clip-path="url(#pinacola-clip)" opacity="0.75">
        <ellipse cx="60" cy="0" rx="45" ry="5" fill="rgba(255,255,240,0.8)"/>
        <circle cx="42" cy="0" r="4" fill="rgba(255,255,240,0.75)"/>
        <circle cx="60" cy="0" r="5" fill="rgba(255,255,240,0.8)"/>
        <circle cx="78" cy="0" r="4" fill="rgba(255,255,240,0.7)"/>
      </g>
      <!-- Glass outline (hurricane shape) -->
      <path d="M6,22 Q60,16 114,22 L90,108 L88,162 L95,168 L25,168 L32,162 L30,108 Z"
            fill="none" stroke="#e8b830" stroke-width="2.5"/>
      <!-- Base/stem -->
      <line x1="32" y1="162" x2="88" y2="162" stroke="#e8b830" stroke-width="2"/>
      <!-- Base platform -->
      <ellipse cx="60" cy="174" rx="40" ry="6" fill="none" stroke="#e8b830" stroke-width="2"/>
      <!-- Glass shine highlight -->
      <path d="M12,30 Q10,22 20,20 L22,85 Q14,70 12,30 Z"
            fill="url(#pina-glass-grad)" opacity="0.6"/>
      <!-- Rim highlight -->
      <ellipse cx="60" cy="20" rx="54" ry="5" fill="rgba(255,255,255,0.4)"/>
      <!-- Decorative umbrella (straw) -->
      <line x1="78" y1="18" x2="72" y2="90" stroke="#a0522d" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M62,18 Q78,10 94,14 Q84,24 66,22 Z" fill="#ff6b6b" opacity="0.8"/>
      <path d="M62,18 Q78,24 94,22 Q86,12 72,14 Z" fill="#4fc3f7" opacity="0.8"/>
    `,
    liquidTop: 20,
    liquidBottom: 166,
    description: 'A tropical Piña Colada that sips down during work and tops up during break.',
  },
];

// --- App State ---
const State = Object.freeze({
  IDLE: 'idle',
  WORK_RUNNING: 'work-running',
  WORK_PAUSED: 'work-paused',
  BREAK_RUNNING: 'break-running',
  BREAK_PAUSED: 'break-paused',
});

class PomodoroApp {
  constructor(isPopup = false) {
    this.isPopup = isPopup;
    this.audio = new AudioManager();
    this.preset = PRESETS[0];
    this.theme = THEMES[0];
    this.state = State.IDLE;
    this.remaining = this.preset.work;
    this._intervalId = null;
    this._sessionCount = 0;

    this._initDOM();
    this._render();
  }

  // ── DOM helpers ──────────────────────────────────────────────────────────────

  _initDOM() {
    this._buildPresetSelector();
    this._buildThemeSelector();
    this._buildGlass();
    this._bindControls();
  }

  _buildPresetSelector() {
    const container = document.getElementById('preset-selector');
    if (!container) return;
    container.innerHTML = '';
    PRESETS.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'preset-btn' + (p.id === this.preset.id ? ' active' : '');
      btn.dataset.presetId = p.id;
      btn.innerHTML = `<span class="preset-label">${p.label}</span><span class="preset-hint">work / break (min)</span>`;
      btn.addEventListener('click', () => this._onPresetClick(p.id));
      container.appendChild(btn);
    });
  }

  _buildThemeSelector() {
    const container = document.getElementById('theme-selector');
    if (!container) return;
    container.innerHTML = '';
    THEMES.forEach(t => {
      const btn = document.createElement('button');
      btn.className = 'theme-btn' + (t.id === this.theme.id ? ' active' : '');
      btn.dataset.themeId = t.id;
      btn.textContent = t.label;
      btn.addEventListener('click', () => this._onThemeClick(t.id));
      container.appendChild(btn);
    });
  }

  _buildGlass() {
    const container = document.getElementById('glass-container');
    if (!container) return;
    container.innerHTML = `
      <svg id="drink-svg" viewBox="0 0 120 190" xmlns="http://www.w3.org/2000/svg"
           class="drink-svg" role="img" aria-label="Drink level animation">
        ${this.theme.glassPaths}
      </svg>
    `;
  }

  _bindControls() {
    const btn = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };
    btn('btn-start-pause', () => this._onStartPause());
    btn('btn-reset', () => this._onReset());
    btn('btn-mute', () => this._onMute());
  }

  // ── State transitions ─────────────────────────────────────────────────────────

  _onPresetClick(presetId) {
    if (this.state !== State.IDLE) return; // only change when idle
    this.preset = PRESETS.find(p => p.id === presetId) || this.preset;
    this.remaining = this.preset.work;
    this._buildPresetSelector();
    this._render();
  }

  _onThemeClick(themeId) {
    this.theme = THEMES.find(t => t.id === themeId) || this.theme;
    this._buildThemeSelector();
    this._buildGlass();
    this._applyThemeColors();
    this._updateFillLevel();
    this._render();
  }

  _onStartPause() {
    this.audio._ensureCtx(); // requires user gesture
    switch (this.state) {
      case State.IDLE:
        this.state = State.WORK_RUNNING;
        this.remaining = this.preset.work;
        this.audio.startMusic('work');
        this._startInterval();
        break;
      case State.WORK_RUNNING:
        this.state = State.WORK_PAUSED;
        this.audio.stopMusic();
        this._stopInterval();
        break;
      case State.WORK_PAUSED:
        this.state = State.WORK_RUNNING;
        this.audio.resumeMusic('work');
        this._startInterval();
        break;
      case State.BREAK_RUNNING:
        this.state = State.BREAK_PAUSED;
        this.audio.stopMusic();
        this._stopInterval();
        break;
      case State.BREAK_PAUSED:
        this.state = State.BREAK_RUNNING;
        this.audio.resumeMusic('break');
        this._startInterval();
        break;
    }
    this._render();
  }

  _onReset() {
    this._stopInterval();
    this.audio.stopMusic();
    this.state = State.IDLE;
    this.remaining = this.preset.work;
    this._render();
  }

  _onMute() {
    const muted = this.audio.toggleMute();
    const btn = document.getElementById('btn-mute');
    if (btn) {
      btn.textContent = muted ? '🔇 Unmute' : '🎵 Mute Jazz';
      btn.classList.toggle('muted', muted);
    }
  }

  _startInterval() {
    this._stopInterval();
    this._intervalId = setInterval(() => this._tick(), 1000);
  }

  _stopInterval() {
    if (this._intervalId !== null) {
      clearInterval(this._intervalId);
      this._intervalId = null;
    }
  }

  _tick() {
    if (this.remaining > 0) {
      this.remaining--;
      this._updateFillLevel();
      this._updateTimerDisplay();
      this._updateStatusText();
    } else {
      this._onPhaseComplete();
    }
  }

  _onPhaseComplete() {
    this._stopInterval();
    if (this.state === State.WORK_RUNNING) {
      // Work done → start break
      this._sessionCount++;
      this.state = State.BREAK_RUNNING;
      this.remaining = this.preset.break;
      this.audio.stopMusic();
      this.audio.startMusic('break');
      this._startInterval();
    } else if (this.state === State.BREAK_RUNNING) {
      // Break done → alert + reset to idle work session
      this.audio.stopMusic();
      this.audio.playAlert();
      this.state = State.IDLE;
      this.remaining = this.preset.work;
      this._updateFillLevel(); // glass full again
      this._showBreakCompleteNotice();
    }
    this._render();
  }

  _showBreakCompleteNotice() {
    const notice = document.getElementById('phase-notice');
    if (!notice) return;
    notice.textContent = '☀️ Break complete! Ready for another session.';
    notice.classList.add('visible');
    setTimeout(() => notice.classList.remove('visible'), 5000);

    // Browser notification (if granted)
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('MyPomodoro', {
        body: 'Break complete! Time to focus again. 🍵',
        icon: 'icons/icon48.png',
      });
    }
  }

  // ── Rendering ─────────────────────────────────────────────────────────────────

  _getFillLevel() {
    switch (this.state) {
      case State.IDLE:
        return 1.0;
      case State.WORK_RUNNING:
      case State.WORK_PAUSED:
        return this.remaining / this.preset.work;
      case State.BREAK_RUNNING:
      case State.BREAK_PAUSED:
        return 1 - (this.remaining / this.preset.break);
      default:
        return 1.0;
    }
  }

  _updateFillLevel() {
    const svg = document.getElementById('drink-svg');
    if (!svg) return;
    const liquidRect = document.getElementById('liquid-fill');
    if (!liquidRect) return;

    const f = this._getFillLevel();
    const t = this.theme;
    const totalH = t.liquidBottom - t.liquidTop;
    const newH = Math.max(0, f * totalH);
    const newY = t.liquidBottom - newH;

    // Use setAttribute for SVG geometry (CSS transitions handle the animation)
    liquidRect.setAttribute('y', newY.toFixed(2));
    liquidRect.setAttribute('height', newH.toFixed(2));

    // Move foam layer to sit on top of liquid surface
    const foamLayer = svg.getElementById('foam-layer');
    if (foamLayer) {
      foamLayer.setAttribute('transform', `translate(0, ${newY.toFixed(2)})`);
    }
  }

  _updateTimerDisplay() {
    const el = document.getElementById('timer-display');
    if (!el) return;
    const mins = Math.floor(this.remaining / 60);
    const secs = this.remaining % 60;
    el.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  _updateStatusText() {
    const el = document.getElementById('status-text');
    if (!el) return;
    switch (this.state) {
      case State.IDLE:         el.textContent = 'Ready'; break;
      case State.WORK_RUNNING: el.textContent = '🎯 Focus time'; break;
      case State.WORK_PAUSED:  el.textContent = '⏸ Focus paused'; break;
      case State.BREAK_RUNNING:el.textContent = '☕ Break time'; break;
      case State.BREAK_PAUSED: el.textContent = '⏸ Break paused'; break;
    }
  }

  _applyThemeColors() {
    const root = document.documentElement;
    const t = this.theme;
    root.style.setProperty('--theme-text', t.textColor);
    root.style.setProperty('--theme-accent', t.accentColor);
    root.style.setProperty('--theme-bg', t.bgGradient);
  }

  _render() {
    this._applyThemeColors();
    this._updateFillLevel();
    this._updateTimerDisplay();
    this._updateStatusText();

    // Start/Pause button label
    const startPauseBtn = document.getElementById('btn-start-pause');
    if (startPauseBtn) {
      switch (this.state) {
        case State.IDLE:          startPauseBtn.textContent = '▶ Start'; break;
        case State.WORK_RUNNING:  startPauseBtn.textContent = '⏸ Pause'; break;
        case State.WORK_PAUSED:   startPauseBtn.textContent = '▶ Resume'; break;
        case State.BREAK_RUNNING: startPauseBtn.textContent = '⏸ Pause'; break;
        case State.BREAK_PAUSED:  startPauseBtn.textContent = '▶ Resume'; break;
      }
    }

    // Phase badge
    const phaseBadge = document.getElementById('phase-badge');
    if (phaseBadge) {
      const isBreak = this.state === State.BREAK_RUNNING || this.state === State.BREAK_PAUSED;
      const isWork  = this.state === State.WORK_RUNNING  || this.state === State.WORK_PAUSED;
      phaseBadge.textContent = isWork ? 'WORK' : isBreak ? 'BREAK' : '';
      phaseBadge.className = 'phase-badge' + (isWork ? ' work' : isBreak ? ' break' : '');
    }

    // Session counter
    const sessionEl = document.getElementById('session-count');
    if (sessionEl) {
      sessionEl.textContent = `Sessions: ${this._sessionCount}`;
    }

    // Disable preset buttons when timer is running
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.disabled = this.state !== State.IDLE;
    });

    // Body background
    document.body.style.background = this.theme.bgGradient;
  }
}

// ── Boot ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Request notification permission
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }

  const isPopup = document.body.classList.contains('popup');
  window.app = new PomodoroApp(isPopup);
});
