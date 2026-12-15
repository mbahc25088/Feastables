/* ==========================================================================
   FEAST EDIBLES · V2 HYBRID STUDIO AUDIO & FX ENGINE (DROP 1)
   Auto-detects your real MP3s in ./audio/ OR ./ (no renaming required!)
   + Layered Web Audio Synth Fallback + Infinite MISSION PASSED Loop
   ========================================================================== */

window.GaudyFX = (() => {
  let ctx = null;
  let audioEnabled = true;
  let bgmAudio = null;
  let bgmPlaying = false;
  let missionLoopAudio = null;
  let missionSynthTimer = null;

  // Checks clean names in audio/ AND your exact uploaded filenames in audio/ or root ./
  const TRACKS = {
    netflix: [
      'audio/netflix.mp3',
      'audio/netflix-tudum-sfx-n-c.mp3',
      'netflix-tudum-sfx-n-c.mp3'
    ],
    sf2: [
      'audio/sf2-select.mp3',
      'audio/street-fighter-ii-confirm.mp3',
      'street-fighter-ii-confirm.mp3'
    ],
    busted: [
      'audio/busted.mp3',
      'audio/gta-v-wastedbusted-sound-effect_GcEdnlM.mp3',
      'gta-v-wastedbusted-sound-effect_GcEdnlM.mp3'
    ],
    mission: [
      'audio/mission-passed.mp3',
      'audio/gta-san-andreas-mission-complete-sound-hq.mp3',
      'gta-san-andreas-mission-complete-sound-hq.mp3'
    ],
    bgm: [
      'audio/bgm.mp3',
      'audio/Wice - Star Fighter Official Video - Magnatron 2.0 is OUT NOW.mp3',
      'Wice - Star Fighter Official Video - Magnatron 2.0 is OUT NOW.mp3'
    ]
  };

  function ensureCtx() {
    if (!audioEnabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tryPlayCandidates(urls, { loop = false, onSuccess = null, onFail = null } = {}) {
    if (!audioEnabled) return;
    let idx = 0;
    function next() {
      if (idx >= urls.length) {
        if (onFail) onFail();
        return;
      }
      const src = encodeURI(urls[idx++]);
      const a = new Audio(src);
      a.loop = loop;
      a.volume = 1.0; // Uncapped so you dial exact volume on the presentation PC mixer
      a.play().then(() => {
        if (onSuccess) onSuccess(a);
      }).catch(() => {
        next();
      });
    }
    next();
  }

  // --- LAYERED WEB AUDIO SYNTH FALLBACKS ---
  function tone(freq, type, dur, gainVal = 0.16, delay = 0, slideTo = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function playWhoosh() {
    const c = ensureCtx();
    if (!c) return;
    const len = c.sampleRate * 0.14;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(480, c.currentTime);
    f.frequency.exponentialRampToValueAtTime(2200, c.currentTime + 0.13);
    const g = c.createGain();
    g.gain.setValueAtTime(0.14, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.14);
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start();
  }

  function playBeatPop() {
    tone(520, 'triangle', 0.06, 0.09, 0, 880);
  }

  function playKaChing() {
    tone(1318.5, 'sine', 0.11, 0.13, 0);
    tone(2093.0, 'triangle', 0.32, 0.15, 0.08);
    tone(2637.0, 'sine', 0.36, 0.09, 0.11);
  }

  function playBuzzer() {
    tone(140, 'sawtooth', 0.16, 0.18, 0, 95);
    tone(115, 'sawtooth', 0.22, 0.18, 0.14, 75);
  }

  function playNetflixTadum() {
    tryPlayCandidates(TRACKS.netflix, {
      onFail: () => {
        tone(98, 'triangle', 0.28, 0.34, 0, 49);
        tone(65.4, 'sawtooth', 1.5, 0.26, 0.22, 58);
        tone(130.8, 'triangle', 1.5, 0.20, 0.22);
        tone(261.6, 'sine', 1.3, 0.12, 0.25);
      }
    });
  }

  function playSF2Select() {
    tryPlayCandidates(TRACKS.sf2, {
      onFail: () => {
        tone(523.25, 'square', 0.07, 0.12, 0);
        tone(659.25, 'square', 0.07, 0.12, 0.06);
        tone(1046.5, 'square', 0.22, 0.14, 0.12);
      }
    });
  }

  function playBusted() {
    tryPlayCandidates(TRACKS.busted, {
      onFail: () => {
        tone(160, 'sawtooth', 0.35, 0.25, 0, 55);
        tone(80, 'triangle', 0.9, 0.30, 0.18, 38);
      }
    });
  }

  // --- INFINITE MISSION PASSED LOOP ON FINAL VERDICT ---
  function startMissionPassedInfinite() {
    stopBGM();
    stopMissionLoop();
    tryPlayCandidates(TRACKS.mission, {
      loop: true,
      onSuccess: (a) => { missionLoopAudio = a; },
      onFail: () => {
        const playChord = () => {
          [261.63, 329.63, 392.0, 493.88, 587.33].forEach((n, i) => {
            tone(n, 'triangle', 1.6, 0.11, i * 0.06);
            tone(n * 0.5, 'sine', 1.7, 0.09, i * 0.06);
          });
        };
        playChord();
        missionSynthTimer = setInterval(playChord, 4200);
      }
    });
  }

  function stopMissionLoop() {
    if (missionLoopAudio) {
      missionLoopAudio.pause();
      missionLoopAudio.currentTime = 0;
      missionLoopAudio = null;
    }
    if (missionSynthTimer) {
      clearInterval(missionSynthTimer);
      missionSynthTimer = null;
    }
  }

  // --- BACKGROUND SYNTHWAVE TRACK (UNRESTRICTED VOLUME FOR PC MIXER) ---
  function startBGM() {
    if (!audioEnabled || bgmPlaying) return;
    tryPlayCandidates(TRACKS.bgm, {
      loop: true,
      onSuccess: (a) => {
        bgmAudio = a;
        bgmPlaying = true;
        const b = document.getElementById('btn-bgm');
        if (b) b.classList.add('active');
      }
    });
  }

  function stopBGM() {
    if (bgmAudio) {
      bgmAudio.pause();
      bgmPlaying = false;
      const b = document.getElementById('btn-bgm');
      if (b) b.classList.remove('active');
    }
  }

  function toggleBGM() {
    if (bgmPlaying && bgmAudio) {
      stopBGM();
      return false;
    }
    startBGM();
    return true;
  }

  function setAudio(enabled) {
    audioEnabled = enabled;
    if (!enabled) {
      stopBGM();
      stopMissionLoop();
    }
  }

  // --- VISUAL FX: SHAKE, RED ALERT, ODOMETERS, BARS, CONFETTI, PARTICLES ---
  function triggerShake() {
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
  }

  function flashRedAlert(ms = 1400) {
    document.body.classList.add('red-alert');
    setTimeout(() => document.body.classList.remove('red-alert'), ms);
  }

  function animateOdometers(container) {
    if (!container) return;
    container.querySelectorAll('[data-count]:not([data-counted])').forEach((el) => {
      el.dataset.counted = '1';
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const start = performance.now();
      (function step(now) {
        const p = Math.min((now - start) / 700, 1);
        const cur = target * (1 - Math.pow(1 - p, 3));
        el.textContent = prefix + cur.toLocaleString('en-IN', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        }) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.classList.add('locked');
      })(start);
    });
  }

  function animateBars(container) {
    if (!container) return;
    requestAnimationFrame(() => {
      container.querySelectorAll('.bar-fill[data-w]').forEach((b) => {
        b.style.width = b.dataset.w;
      });
    });
  }

  let confettiPieces = [];
  let confettiRunning = false;

  function fireConfetti(count = 160) {
    const canvas = document.getElementById('gaudy-confetti');
    if (!canvas) return;
    const c = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#ffc400', '#39ff14', '#00f0ff', '#ff2a85', '#ffffff', '#ff9900'];
    for (let i = 0; i < count; i++) {
      const left = i % 2 === 0;
      confettiPieces.push({
        x: left ? 0 : canvas.width,
        y: canvas.height * 0.72,
        vx: (left ? 1 : -1) * (7 + Math.random() * 15),
        vy: -(11 + Math.random() * 15),
        w: 8 + Math.random() * 7,
        h: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        color: colors[i % colors.length],
        life: 150 + Math.random() * 70
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      (function loop() {
        c.clearRect(0, 0, canvas.width, canvas.height);
        confettiPieces = confettiPieces.filter((p) => p.life > 0);
        confettiPieces.forEach((p) => {
          p.x += p.vx; p.y += p.vy; p.vy += 0.34; p.vx *= 0.99; p.rot += p.vr; p.life--;
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
          c.fillStyle = p.color; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          c.restore();
        });
        if (confettiPieces.length > 0) requestAnimationFrame(loop);
        else confettiRunning = false;
      })();
    }
  }

  function initParticles() {
    const canvas = document.getElementById('gaudy-particles');
    if (!canvas) return;
    const c = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
    const dots = Array.from({ length: 56 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1.4 + Math.random() * 2.8,
      vy: -(0.3 + Math.random() * 0.7),
      vx: (Math.random() - 0.5) * 0.4,
      color: Math.random() > 0.45 ? 'rgba(255,196,0,0.5)' : 'rgba(57,255,20,0.42)'
    }));
    (function draw() {
      c.clearRect(0, 0, w, h);
      dots.forEach((d) => {
        d.x += d.vx; d.y += d.vy;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        c.fillStyle = d.color; c.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  function showGTABanner(title, subtitle, { isBusted = false, infiniteMission = false } = {}) {
    const ov = document.getElementById('gta-overlay');
    if (!ov) return;
    ov.innerHTML = `<div class="gta-main ${isBusted ? 'busted' : ''}">${title}</div><div class="gta-sub">${subtitle}</div>`;
    ov.classList.add('show');
    if (isBusted) {
      playBusted();
      triggerShake();
      flashRedAlert(1800);
      setTimeout(() => ov.classList.remove('show'), 2200);
    } else if (infiniteMission) {
      startMissionPassedInfinite();
      fireConfetti(220);
      setTimeout(() => ov.classList.remove('show'), 3600);
    } else {
      fireConfetti(140);
      setTimeout(() => ov.classList.remove('show'), 2400);
    }
  }

  return {
    playNetflixTadum,
    playWhoosh,
    playBeatPop,
    playSF2Select,
    playBuzzer,
    playKaChing,
    playBusted,
    startMissionPassedInfinite,
    stopMissionLoop,
    startBGM,
    stopBGM,
    toggleBGM,
    setAudio,
    triggerShake,
    flashRedAlert,
    animateOdometers,
    animateBars,
    fireConfetti,
    initParticles,
    showGTABanner
  };
})();
