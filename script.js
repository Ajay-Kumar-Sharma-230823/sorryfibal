/* ════════════════════════════════════════════════════
   SORRY  ·  Cinematic JS  ·  GSAP-Powered
   ════════════════════════════════════════════════════ */

'use strict';

// ─── Wait for GSAP ───────────────────────────────────
window.addEventListener('load', init);

function init() {
  setupEntrance();
  setupParticles();
  setupBlinking();
  setupDogInteraction();
  setupForgiveButton();
  setupMusic();
  setupParallax();
  setupAmbientFloats();
}

// ─── DOM refs ────────────────────────────────────────
const body          = document.getElementById('body');
const gradMesh      = document.getElementById('gradMesh');
const dogWrap       = document.getElementById('dogWrap');
const dogSvg        = document.getElementById('dogSvg');
const mouthSad      = document.getElementById('mouthSad');
const mouthHappy    = document.getElementById('mouthHappy');
const browL         = document.getElementById('browL');
const browR         = document.getElementById('browR');
const blushL        = document.getElementById('blushL');
const blushR        = document.getElementById('blushR');
const tear1         = document.getElementById('tear1');
const tear1shine    = document.getElementById('tear1shine');
const eyelidL       = document.getElementById('eyelidL');
const eyelidR       = document.getElementById('eyelidR');
const dogAura       = document.getElementById('dogAura');
const lightBeam     = document.getElementById('lightBeam');
const tapHint       = document.getElementById('tapHint');
const forgiveBtn    = document.getElementById('forgiveBtn');
const forgivenOverlay = document.getElementById('forgivenOverlay');
const yayEmoji      = document.getElementById('yayEmoji');
const backBtn       = document.getElementById('backBtn');
const fxLayer       = document.getElementById('fxLayer');
const bgCanvas      = document.getElementById('bgCanvas');
const celebCanvas   = document.getElementById('celebCanvas');
const musicBtn      = document.getElementById('musicBtn');
const musicOn       = document.getElementById('musicOn');
const musicOff      = document.getElementById('musicOff');
const topBadge      = document.getElementById('topBadge');
const sorryLetters  = document.querySelectorAll('.sl');
const bottom        = document.getElementById('bottom');
const footer        = document.querySelector('.footer');
const dogEarL       = document.getElementById('dogEarL');
const dogEarR       = document.getElementById('dogEarR');
const dogHeadG      = document.getElementById('dogHeadG');
const dogSign       = document.getElementById('dogSign');

// ─── State ────────────────────────────────────────────
let isHappy = false;
let tapTimeout = null;

// ════════════════════════════════════════════════════
// 1. CINEMATIC ENTRANCE
// ════════════════════════════════════════════════════
function setupEntrance() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Badge
  tl.fromTo(topBadge,
    { opacity: 0, y: -20 },
    { opacity: 1, y: 0, duration: 0.8 },
    0.3
  );

  // Music button
  tl.fromTo(musicBtn,
    { opacity: 0, scale: 0.7 },
    { opacity: 1, scale: 1, duration: 0.6 },
    0.5
  );

  // SORRY letters — stagger cinematic reveal
  tl.fromTo(sorryLetters,
    { opacity: 0, x: -30, scale: 0.75, rotation: -8 },
    {
      opacity: 1, x: 0, scale: 1, rotation: 0,
      duration: 0.55,
      stagger: { each: 0.08, ease: 'power2.out' }
    },
    0.6
  );

  // Dog entrance
  tl.fromTo(dogWrap,
    { opacity: 0, scale: 0.72, y: 50 },
    { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'back.out(1.6)' },
    0.5
  );

  // Bottom section
  tl.fromTo(bottom,
    { opacity: 0, y: 28 },
    { opacity: 1, y: 0, duration: 0.8 },
    1.5
  );

  // Footer
  tl.fromTo(footer,
    { opacity: 0 },
    { opacity: 1, duration: 0.6 },
    1.9
  );

  // After entrance: start continuous dog animations
  tl.call(startDogIdleAnimations, [], 1.6);
}

// ════════════════════════════════════════════════════
// 2. DOG IDLE ANIMATIONS (GSAP)
// ════════════════════════════════════════════════════
function startDogIdleAnimations() {
  // Floating
  gsap.to(dogWrap, {
    y: -14, duration: 3.8,
    repeat: -1, yoyo: true,
    ease: 'sine.inOut'
  });

  // Breathing (slight scale)
  gsap.to(dogWrap, {
    scaleX: 1.022, scaleY: 0.985, duration: 2.8,
    repeat: -1, yoyo: true,
    ease: 'sine.inOut'
  });

  // head gentle tilt
  gsap.to(dogHeadG, {
    rotation: 4, duration: 5.5,
    repeat: -1, yoyo: true,
    ease: 'power1.inOut',
    transformOrigin: '200px 280px'
  });

  // Letter floating drift — each letter slightly different phase
  sorryLetters.forEach((l, i) => {
    gsap.to(l, {
      y: -(4 + i * 0.5),
      duration: 2.5 + i * 0.18,
      repeat: -1, yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.09
    });
  });

  // Aura gentle pulse
  gsap.to(dogAura, {
    scale: 1.18,
    opacity: 0.85,
    duration: 3,
    repeat: -1, yoyo: true,
    ease: 'sine.inOut'
  });

  // Ear subtle flop
  gsap.to(dogEarL, {
    rotation: 5, duration: 4.8,
    repeat: -1, yoyo: true,
    ease: 'power1.inOut',
    transformOrigin: '145px 140px'
  });
  gsap.to(dogEarR, {
    rotation: -5, duration: 5.2,
    repeat: -1, yoyo: true,
    ease: 'power1.inOut',
    transformOrigin: '255px 140px'
  });
}

// ════════════════════════════════════════════════════
// 3. BACKGROUND PARTICLE SYSTEM
// ════════════════════════════════════════════════════
function setupParticles() {
  const ctx = bgCanvas.getContext('2d');
  const particles = [];

  function resize() {
    bgCanvas.width  = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x    = Math.random() * bgCanvas.width;
      this.y    = init ? Math.random() * bgCanvas.height : bgCanvas.height + 10;
      this.r    = Math.random() * 2.2 + 0.5;
      this.vx   = (Math.random() - 0.5) * 0.45;
      this.vy   = -(Math.random() * 0.55 + 0.12);
      this.life = 0;
      this.maxLife = Math.random() * 220 + 110;
      const h = isHappy
        ? Math.floor(Math.random() * 60 + 300) // pinks
        : Math.floor(Math.random() * 50 + 260); // purples
      this.hue = h;
    }
    update() {
      this.x += this.vx; this.y += this.vy; this.life++;
      this.alpha = Math.sin(this.life / this.maxLife * Math.PI) * 0.65;
      if (this.y < -10 || this.life >= this.maxLife) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue},85%,78%,${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 90; i++) particles.push(new Particle());

  (function loop() {
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  })();
}

// ════════════════════════════════════════════════════
// 4. BLINKING EYES
// ════════════════════════════════════════════════════
function setupBlinking() {
  function scheduleBlink() {
    const delay = Math.random() * 4500 + 2000;
    setTimeout(doBlink, delay);
  }
  function doBlink() {
    const steps = [0,6,14,26,33,26,14,6,0];
    let s = 0;
    const iv = setInterval(() => {
      if (s >= steps.length) { clearInterval(iv); scheduleBlink(); return; }
      eyelidL.setAttribute('ry', steps[s]);
      eyelidR.setAttribute('ry', steps[s]);
      s++;
    }, 42);
  }
  scheduleBlink();
}

// ════════════════════════════════════════════════════
// 5. DOG TAP INTERACTION
// ════════════════════════════════════════════════════
function setupDogInteraction() {
  function handleTap(e) {
    if (isHappy) return;
    e.stopPropagation();

    // Haptic
    if (navigator.vibrate) navigator.vibrate([12, 8, 12]);

    // Jump
    gsap.fromTo(dogWrap,
      { y: gsap.getProperty(dogWrap, 'y') },
      { y: -38, duration: 0.28, ease: 'power3.out',
        onComplete: () => {
          gsap.to(dogWrap, {
            y: -14, duration: 0.55, ease: 'bounce.out'
          });
        }
      }
    );

    // Hide tap hint
    gsap.to(tapHint, { opacity: 0, duration: 0.4 });

    // Spawn hearts from dog
    const rect = dogWrap.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top  + rect.height * 0.3;
    spawnFloatables(['❤️','🐾','💗','✨'], cx, cy, 3);

    // Aura flash
    gsap.fromTo(dogAura,
      { opacity: 1.4, scale: 1.3 },
      { opacity: 0.75, scale: 1, duration: 0.9, ease: 'power2.out' }
    );

    playChime();
  }

  dogWrap.addEventListener('click', handleTap);
  dogWrap.addEventListener('touchstart', e => {
    e.preventDefault();
    handleTap(e);
  }, { passive: false });
  dogWrap.addEventListener('contextmenu', e => e.preventDefault());
}

// ════════════════════════════════════════════════════
// 6. FORGIVE BUTTON → MAIN MAGIC MOMENT
// ════════════════════════════════════════════════════
function setupForgiveButton() {
  forgiveBtn.addEventListener('click', triggerForgive);
}

function triggerForgive() {
  if (isHappy) return;
  isHappy = true;

  // Haptic burst
  if (navigator.vibrate) navigator.vibrate([20, 40, 20, 60, 40]);

  // Kill idle floating (will restart in happy mode)
  gsap.killTweensOf(dogWrap);

  // ── MASTER FORGIVE TIMELINE ──
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Phase 1 (0–0.5s): Dog reacts — jump
  tl.to(dogWrap, {
    y: -55, scale: 1.08, duration: 0.42, ease: 'back.out(2)'
  }, 0);

  // Phase 2 (0.3s): Transform dog face (sad → happy)
  tl.to(mouthSad,   { opacity: 0, duration: 0.3 }, 0.3)
    .to(mouthHappy, { opacity: 1, duration: 0.35 }, 0.35)
    // Eyebrows up (happy)
    .to(browL, { attr: { d: 'M 135 168 Q 150 156 172 166' }, duration: 0.45 }, 0.3)
    .to(browR, { attr: { d: 'M 228 166 Q 250 156 265 168' }, duration: 0.45 }, 0.3)
    // Hide tear
    .to([tear1, tear1shine], { opacity: 0, duration: 0.4 }, 0.2)
    // Bigger blush
    .to(blushL, { attr: { rx: 29, ry: 20 }, fill: 'rgba(255,90,140,0.45)', duration: 0.5 }, 0.3)
    .to(blushR, { attr: { rx: 29, ry: 20 }, fill: 'rgba(255,90,140,0.45)', duration: 0.5 }, 0.3);

  // Phase 3 (0.4s): Environment — switch to happy state
  tl.call(() => {
    body.classList.remove('sad-state');
    body.classList.add('happy-state');
  }, [], 0.4);

  // Phase 4 (0.5–1.2s): Dog settles into happy float
  tl.to(dogWrap, {
    y: -20, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.45)'
  }, 0.55);

  // Phase 5 (0.4s): Celebration burst
  tl.call(() => {
    burstFloatables();
    startCelebrationCanvas();
    glowWave();
  }, [], 0.5);

  // Phase 6 (1.3s): Show forgiven overlay
  tl.call(() => {
    forgivenOverlay.classList.add('active');
    gsap.fromTo(yayEmoji,
      { scale: 0, rotation: -15 },
      { scale: 1, rotation: 0, duration: 0.75, ease: 'elastic.out(1, 0.45)', delay: 0.1 }
    );
    gsap.fromTo(backBtn,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.5)', delay: 0.6 }
    );
  }, [], 1.3);

  // Happy dog float restart
  tl.call(() => {
    gsap.to(dogWrap, {
      y: -22, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });
  }, [], 1.0);

  // Sound
  playForgiveSound();
}

// ════════════════════════════════════════════════════
// 7. FLOATABLES (hearts, paws)
// ════════════════════════════════════════════════════
function spawnFloatables(emojis, cx, cy, count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'floatable';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const ox = (Math.random() - 0.5) * 90;
      const oy = (Math.random() * 20);
      el.style.cssText = `
        left: ${cx + ox}px;
        top:  ${cy + oy}px;
        font-size: ${Math.random() * 0.8 + 1.1}rem;
        --dur: ${(Math.random() * 0.8 + 1.8).toFixed(2)}s;
        --delay: ${(Math.random() * 0.2).toFixed(2)}s;
        position: fixed;
      `;
      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }, i * 110);
  }
}

function burstFloatables() {
  const items = ['❤️','🐾','💗','✨','💕','🌸','⭐','💖','🐾','✨','💫','🦋'];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.42;
  for (let i = 0; i < 22; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'floatable';
      el.textContent = items[Math.floor(Math.random() * items.length)];
      const angle = (Math.PI * 2 * i / 22) + Math.random() * 0.5;
      const dist  = Math.random() * 140 + 60;
      el.style.cssText = `
        left: ${cx + Math.cos(angle) * dist * 0.5}px;
        top:  ${cy + Math.sin(angle) * dist * 0.4}px;
        font-size: ${Math.random() * 1.2 + 0.9}rem;
        --dur: ${(Math.random() * 1.2 + 1.8).toFixed(2)}s;
        --delay: ${(Math.random() * 0.5).toFixed(2)}s;
        position: fixed;
      `;
      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }, i * 60 + Math.random() * 80);
  }
}

// ════════════════════════════════════════════════════
// 8. GLOW WAVE EFFECT
// ════════════════════════════════════════════════════
function glowWave() {
  const wave = document.createElement('div');
  wave.style.cssText = `
    position: fixed;
    top: 50%; left: 50%;
    width: 10px; height: 10px;
    margin: -5px;
    border-radius: 50%;
    background: transparent;
    border: 4px solid rgba(255,200,120,0.8);
    pointer-events: none;
    z-index: 100;
    transform: scale(0);
  `;
  document.body.appendChild(wave);

  gsap.to(wave, {
    scale: 180,
    opacity: 0,
    duration: 1.6,
    ease: 'power2.out',
    onComplete: () => wave.remove()
  });
}

// ════════════════════════════════════════════════════
// 9. CELEBRATION CANVAS CONFETTI
// ════════════════════════════════════════════════════
function startCelebrationCanvas() {
  celebCanvas.width  = window.innerWidth;
  celebCanvas.height = window.innerHeight;
  const ctx = celebCanvas.getContext('2d');

  const colors = [
    '#ff6b9d','#c77dff','#74c7ec','#ffb347',
    '#ffffff','#5e81f4','#ff8fab','#fbbf24',
    '#34d399','#f87171','#a78bfa','#60a5fa'
  ];

  const pieces = [];
  const stars  = [];

  // Confetti pieces (600)
  for (let i = 0; i < 140; i++) {
    pieces.push({
      x: window.innerWidth * 0.5 + (Math.random()-0.5)*80,
      y: window.innerHeight * 0.42,
      w: Math.random()*10+5,
      h: Math.random()*6+3,
      color: colors[Math.floor(Math.random()*colors.length)],
      vx: (Math.random()-0.5)*12,
      vy: Math.random()*-12 - 4,
      gravity: 0.35,
      rot: Math.random()*Math.PI*2,
      rotV: (Math.random()-0.5)*0.18,
      shape: Math.random()<0.35 ? 'circle' : 'rect',
      alpha: 1
    });
  }

  // Star sparks
  for (let i = 0; i < 40; i++) {
    const angle = Math.random()*Math.PI*2;
    const speed = Math.random()*7+3;
    stars.push({
      x: window.innerWidth*0.5,
      y: window.innerHeight*0.42,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed - 3,
      r: Math.random()*5+3,
      color: colors[Math.floor(Math.random()*colors.length)],
      alpha: 1
    });
  }

  let frame = 0;
  const maxFrames = 280;

  (function loop() {
    if (frame >= maxFrames) {
      ctx.clearRect(0,0,celebCanvas.width,celebCanvas.height);
      return;
    }
    ctx.clearRect(0,0,celebCanvas.width,celebCanvas.height);
    const progress = frame / maxFrames;

    pieces.forEach(p => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha * (1 - progress));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.w/2, 0, Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += p.gravity;
      p.rot += p.rotV;
      p.vx *= 0.99;
      if (p.y > window.innerHeight + 30) {
        p.y = -20;
        p.x = Math.random()*window.innerWidth;
        p.vy = -4;
      }
    });

    stars.forEach(s => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.alpha * (1 - progress * 2));
      ctx.fillStyle = s.color;
      drawStar5(ctx, s.x, s.y, s.r);
      ctx.restore();
      s.x += s.vx; s.y += s.vy; s.vy += 0.1;
      s.alpha -= 0.018;
    });

    frame++;
    requestAnimationFrame(loop);
  })();
}

function drawStar5(ctx, cx, cy, r) {
  const inner = r * 0.42;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i%2===0 ? r : inner;
    const angle  = i * Math.PI/5 - Math.PI/2;
    i===0
      ? ctx.moveTo(cx+Math.cos(angle)*radius, cy+Math.sin(angle)*radius)
      : ctx.lineTo(cx+Math.cos(angle)*radius, cy+Math.sin(angle)*radius);
  }
  ctx.closePath();
  ctx.fill();
}

// ════════════════════════════════════════════════════
// 10. AMBIENT FLOATS (periodic sparkles)
// ════════════════════════════════════════════════════
function setupAmbientFloats() {
  const ambient = ['✨','💫','⭐','🌟'];
  setInterval(() => {
    if (isHappy) return; // celebration handles its own
    const el = document.createElement('div');
    el.className = 'floatable';
    el.textContent = ambient[Math.floor(Math.random()*ambient.length)];
    el.style.cssText = `
      left: ${8 + Math.random()*84}%;
      top:  ${55 + Math.random()*35}%;
      font-size: ${Math.random()*0.5+0.75}rem;
      --dur: ${(Math.random()*1.5+3).toFixed(1)}s;
      opacity: 0.45;
      position: absolute;
    `;
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 5500);
  }, 3800);
}

// ════════════════════════════════════════════════════
// 11. AUDIO — Web Audio API
// ════════════════════════════════════════════════════
let audioCtx = null;
let masterGain = null;
let musicPlaying = false;
let oscNodes = [];

function ensureAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
  masterGain.connect(audioCtx.destination);
}

function startAmbient() {
  ensureAudio();
  if (oscNodes.length) return;

  // Soft pad: C-E-G-B chord with reverb tail
  const freqs = [261.63, 329.63, 392.00, 493.88, 523.25];
  const reverbGain = audioCtx.createGain();
  reverbGain.gain.setValueAtTime(0.45, audioCtx.currentTime);

  const reverbNode = audioCtx.createConvolver();
  const len = audioCtx.sampleRate * 3.5;
  const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++)
      d[i] = (Math.random()*2-1) * Math.pow(1-i/len, 2.8);
  }
  reverbNode.buffer = buf;

  freqs.forEach((f, i) => {
    const osc   = audioCtx.createOscillator();
    const gain  = audioCtx.createGain();
    osc.type = i < 3 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(f + (Math.random()-0.5)*2, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.05/freqs.length, audioCtx.currentTime);
    osc.connect(gain);
    gain.connect(masterGain);
    gain.connect(reverbNode);
    reverbNode.connect(reverbGain);
    reverbGain.connect(masterGain);
    osc.start();
    oscNodes.push(osc);
  });
}

function stopAmbient() {
  oscNodes.forEach(o => { try { o.stop(); } catch(e){} });
  oscNodes = [];
}

function playChime() {
  try {
    ensureAudio();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(880, audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.07);
    o.frequency.exponentialRampToValueAtTime(880,  audioCtx.currentTime + 0.35);
    g.gain.setValueAtTime(0, audioCtx.currentTime);
    g.gain.linearRampToValueAtTime(0.14, audioCtx.currentTime + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.65);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.7);
  } catch(e) {}
}

function playForgiveSound() {
  try {
    ensureAudio();
    const melody = [523.25,659.25,783.99,1046.50,1318.51,1568];
    melody.forEach((f, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      const t = audioCtx.currentTime + i*0.11;
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.18, t+0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t+0.9);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t+1);
    });
  } catch(e) {}
}

function setupMusic() {
  musicBtn.addEventListener('click', () => {
    ensureAudio();
    if (musicPlaying) {
      masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime+1.5);
      setTimeout(stopAmbient, 1600);
      musicPlaying = false;
      musicOn.style.display  = 'none';
      musicOff.style.display = '';
    } else {
      startAmbient();
      masterGain.gain.linearRampToValueAtTime(0.7, audioCtx.currentTime+1.5);
      musicPlaying = true;
      musicOn.style.display  = '';
      musicOff.style.display = 'none';
    }
  });
}

// ════════════════════════════════════════════════════
// 12. PARALLAX TILT
// ════════════════════════════════════════════════════
function setupParallax() {
  const sorryRail = document.getElementById('sorryRail');
  const dogStage  = document.getElementById('dogStage');

  function applyTilt(gx, gy) {
    const tx = Math.max(-12, Math.min(12, gx));
    const ty = Math.max(-12, Math.min(12, gy - 18));
    gsap.to(sorryRail, {
      x: tx * 0.7, y: ty * 0.35, duration: 0.6, ease: 'power1.out'
    });
    gsap.to(dogStage, {
      x: -tx * 0.5, y: -ty * 0.28, duration: 0.6, ease: 'power1.out'
    });
  }

  // Mobile device orientation
  window.addEventListener('deviceorientation', e => {
    if (e.gamma != null) applyTilt(e.gamma, e.beta || 0);
  });

  // Desktop mouse parallax
  document.addEventListener('mousemove', e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    applyTilt((e.clientX-cx)/cx*10, (e.clientY-cy)/cy*8);
  });

  // Scroll parallax on letters
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    sorryLetters.forEach((l, i) => {
      gsap.to(l, {
        y: -sy * (0.025 + i*0.004),
        duration: 0.3, ease: 'power1.out'
      });
    });
  }, { passive: true });
}

// ════════════════════════════════════════════════════
// 13. RESET
// ════════════════════════════════════════════════════
function resetExperience() {
  isHappy = false;

  // Remove overlay
  forgivenOverlay.classList.remove('active');
  yayEmoji.style.transform = 'scale(0)';

  // Restore body state
  body.classList.remove('happy-state');
  body.classList.add('sad-state');

  // Restore dog face
  gsap.to(mouthSad,   { opacity: 1, duration: 0.4 });
  gsap.to(mouthHappy, { opacity: 0, duration: 0.3 });
  gsap.to([tear1, tear1shine], { opacity: 0.8, duration: 0.4 });
  gsap.to(browL,  {
    attr: { d: 'M 132 180 Q 148 168 170 175' }, duration: 0.4
  });
  gsap.to(browR,  {
    attr: { d: 'M 230 175 Q 252 168 268 180' }, duration: 0.4
  });
  gsap.to(blushL, { attr: { rx: 24, ry: 16 }, duration: 0.4 });
  gsap.to(blushR, { attr: { rx: 24, ry: 16 }, duration: 0.4 });

  // Restore dog position
  gsap.killTweensOf(dogWrap);
  gsap.to(dogWrap, {
    y: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out',
    onComplete: startDogIdleAnimations
  });
  gsap.to(tapHint, { opacity: 1, duration: 0.6 });

  // Clear celebration canvas
  const ctx = celebCanvas.getContext('2d');
  ctx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);
}

// expose for onclick
window.resetExperience = resetExperience;

console.log('🐾 Sorry experience ready. Made with care & GSAP.');
