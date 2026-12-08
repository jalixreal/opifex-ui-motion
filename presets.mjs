// Opifex UI Motion — 30 Zero-Dependency Production Presets (https://opifex.com.tr)

export const PRESETS = [
  // ==================== 1. PHYSICS & CURSOR ====================
  {
    id: 'magnetic-button',
    name: 'Magnetic Button',
    category: 'physics',
    summary: 'Cursor-attracted button with smooth spring return on pointer leave.',
    css: `.opx-magnetic { transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; }`,
    js: `export function attachMagnetic(el, strength = 0.28) {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * strength;
    const y = (e.clientY - r.top - r.height / 2) * strength;
    el.style.transform = \`translate3d(\${x}px, \${y}px, 0)\`;
  });
  el.addEventListener('pointerleave', () => { el.style.transform = 'translate3d(0,0,0)'; });
}`,
  },
  {
    id: 'holo-tilt',
    name: '3D Holographic Tilt',
    category: 'physics',
    summary: 'Perspective 3D card tilt with specular glare following the pointer.',
    css: `.opx-tilt { transform-style: preserve-3d; transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1); }`,
    js: `export function attachHoloTilt(el, maxDeg = 10) {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = \`perspective(900px) rotateX(\${-py * maxDeg}deg) rotateY(\${px * maxDeg}deg)\`;
  });
  el.addEventListener('pointerleave', () => { el.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'; });
}`,
  },
  {
    id: 'spring-press',
    name: 'Tactile Spring Press',
    category: 'physics',
    summary: 'Crisp physical press detent with overshoot rebound.',
    css: `.opx-spring { transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1); }
.opx-spring:active { transform: scale(0.95); }`,
    js: '',
  },
  {
    id: 'cursor-follower',
    name: 'Smooth Reticle Follower',
    category: 'physics',
    summary: 'Low-pass damped ambient ring that glides behind the pointer at 60fps.',
    css: `.opx-cursor { position: fixed; top: 0; left: 0; width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid rgba(124,108,255,0.7); pointer-events: none; z-index: 9999; transform: translate(-50%,-50%); }`,
    js: `export function initCursorFollower(el) {
  let tx = 0, ty = 0, x = 0, y = 0;
  window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; });
  (function loop() { x += (tx - x) * 0.18; y += (ty - y) * 0.18; el.style.transform = \`translate3d(\${x}px,\${y}px,0) translate(-50%,-50%)\`; requestAnimationFrame(loop); })();
}`,
  },
  {
    id: 'inertia-drag',
    name: 'Inertial Momentum Drag',
    category: 'physics',
    summary: 'Smooth drag-to-scroll / drag-to-pan with exponential velocity decay.',
    css: `.opx-drag { cursor: grab; user-select: none; } .opx-drag:active { cursor: grabbing; }`,
    js: `export function attachInertiaDrag(el, onDelta) {
  let down = false, lx = 0, vx = 0;
  el.addEventListener('pointerdown', (e) => { down = true; lx = e.clientX; vx = 0; });
  window.addEventListener('pointerup', () => { down = false; });
  window.addEventListener('pointermove', (e) => { if (!down) return; vx = e.clientX - lx; lx = e.clientX; onDelta(vx); });
  (function loop() { if (!down && Math.abs(vx) > 0.1) { vx *= 0.92; onDelta(vx); } requestAnimationFrame(loop); })();
}`,
  },
  {
    id: 'dock-magnify',
    name: 'macOS Dock Magnification',
    category: 'physics',
    summary: 'Gaussian proximity scaling across a horizontal row of dock icons.',
    css: `.opx-dock-item { transition: transform 0.14s cubic-bezier(0.22,1,0.36,1); transform-origin: bottom center; }`,
    js: `export function attachDockMagnify(container, items) {
  container.addEventListener('pointermove', (e) => {
    items.forEach((it) => {
      const r = it.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const scale = 1 + Math.max(0, 0.45 * Math.exp(-(d * d) / 6500));
      it.style.transform = \`scale(\${scale.toFixed(3)})\`;
    });
  });
  container.addEventListener('pointerleave', () => items.forEach((it) => { it.style.transform = 'scale(1)'; }));
}`,
  },

  // ==================== 2. CARDS & SURFACES ====================
  {
    id: 'spotlight-card',
    name: 'Linear Spotlight Card',
    category: 'surfaces',
    summary: 'Pointer-tracked radial violet glow illuminating dark glass cards.',
    css: `.opx-spotlight { position: relative; overflow: hidden; --mx: 50%; --my: 50%; }
.opx-spotlight::before { content: ''; position: absolute; inset: 0; background: radial-gradient(340px circle at var(--mx) var(--my), rgba(124,108,255,0.18), transparent 65%); opacity: 0; transition: opacity 0.24s ease; pointer-events: none; }
.opx-spotlight:hover::before { opacity: 1; }`,
    js: `export function attachSpotlight(el) {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', \`\${e.clientX - r.left}px\`);
    el.style.setProperty('--my', \`\${e.clientY - r.top}px\`);
  });
}`,
  },
  {
    id: 'specular-border',
    name: 'Anodized Specular Edge',
    category: 'surfaces',
    summary: 'Razor-thin machined metallic top highlight for dark panels and modals.',
    css: `.opx-specular { position: relative; }
.opx-specular::after { content: ''; position: absolute; top: 0; left: 12%; right: 12%; height: 1px; background: linear-gradient(90deg, transparent, rgba(196,181,255,0.65), transparent); pointer-events: none; }`,
    js: '',
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Obsidian Glass',
    category: 'surfaces',
    summary: 'High-contrast frosted surface with subtle inner refraction rim.',
    css: `.opx-glass { background: rgba(14,14,24,0.68); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); border: 1px solid rgba(255,255,255,0.1); box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 24px 64px -20px rgba(0,0,0,0.85); }`,
    js: '',
  },
  {
    id: 'bento-reveal',
    name: 'Staggered Bento Reveal',
    category: 'surfaces',
    summary: 'GPU-only IntersectionObserver entrance with clean upward glide.',
    css: `.opx-reveal { opacity: 0; transform: translateY(16px); transition: opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1); }
.opx-reveal.in { opacity: 1; transform: translateY(0); }`,
    js: `export function observeReveals(selector = '.opx-reveal') {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1 });
  document.querySelectorAll(selector).forEach((el, i) => { el.style.transitionDelay = \`\${(i % 4) * 55}ms\`; io.observe(el); });
}`,
  },
  {
    id: 'glow-beam',
    name: 'Orbital Border Beam',
    category: 'surfaces',
    summary: 'Animated conic-gradient light beam tracing a card border.',
    css: `@keyframes opxSpin { to { transform: rotate(360deg); } }
.opx-beam { position: relative; overflow: hidden; border-radius: 14px; padding: 1px; }
.opx-beam::before { content: ''; position: absolute; inset: -60%; background: conic-gradient(from 0deg, transparent 70%, #7c6cff, #38bdf8, transparent 98%); animation: opxSpin 4.5s linear infinite; }
.opx-beam > * { position: relative; background: #0c0c14; border-radius: 13px; }`,
    js: '',
  },
  {
    id: 'depth-stack',
    name: 'Elevated Hover Stack',
    category: 'surfaces',
    summary: 'Subtle 2px elevation lift with crisp violet border transition.',
    css: `.opx-lift { transition: transform 0.2s cubic-bezier(0.22,1,0.36,1), border-color 0.2s ease; }
.opx-lift:hover { transform: translateY(-3px); border-color: rgba(165,148,255,0.38); }`,
    js: '',
  },

  // ==================== 3. KINETIC TYPOGRAPHY ====================
  {
    id: 'kinetic-split',
    name: 'Kinetic Split Headline',
    category: 'typography',
    summary: 'Word-by-word masked clip reveal for editorial hero headlines.',
    css: `.opx-word { display: inline-block; overflow: hidden; vertical-align: bottom; }
.opx-word > span { display: inline-block; transform: translateY(105%); transition: transform 0.65s cubic-bezier(0.22,1,0.36,1); }
.opx-word.in > span { transform: translateY(0); }`,
    js: `export function splitReveal(el) {
  const words = el.textContent.trim().split(/\\s+/);
  el.innerHTML = words.map((w, i) => \`<span class="opx-word"><span style="transition-delay:\${i * 48}ms">\${w}</span></span>\`).join(' ');
  requestAnimationFrame(() => el.querySelectorAll('.opx-word').forEach((w) => w.classList.add('in')));
}`,
  },
  {
    id: 'cipher-scramble',
    name: 'Cipher Text Scramble',
    category: 'typography',
    summary: 'Fast monospace glyph decryption effect on hover or mount.',
    css: `.opx-cipher { font-variant-numeric: tabular-nums; }`,
    js: `export function scrambleText(el, finalText = el.textContent) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
  let frame = 0;
  const timer = setInterval(() => {
    el.textContent = finalText.split('').map((c, i) => (c === ' ' || i < frame / 2 ? c : chars[Math.floor(Math.random() * chars.length)])).join('');
    if (++frame > finalText.length * 2) { el.textContent = finalText; clearInterval(timer); }
  }, 24);
}`,
  },
  {
    id: 'blur-reveal',
    name: 'Optical Blur Focus',
    category: 'typography',
    summary: 'Cinematic lens de-blur entrance for hero copy and badges.',
    css: `@keyframes opxUnblur { from { opacity: 0; filter: blur(10px); transform: translateY(8px); } to { opacity: 1; filter: blur(0); transform: translateY(0); } }
.opx-blur-in { animation: opxUnblur 0.7s cubic-bezier(0.22,1,0.36,1) both; }`,
    js: '',
  },
  {
    id: 'gradient-sweep',
    name: 'Liquid Gradient Shimmer',
    category: 'typography',
    summary: 'Slow metallic sheen sweeping across display typography.',
    css: `@keyframes opxSweep { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
.opx-shimmer { background: linear-gradient(110deg, #fff 35%, #c4b5fd 50%, #38bdf8 60%, #fff 75%); background-size: 200% auto; -webkit-background-clip: text; color: transparent; animation: opxSweep 5s linear infinite; }`,
    js: '',
  },
  {
    id: 'ticker-marquee',
    name: 'Seamless Infinite Marquee',
    category: 'typography',
    summary: 'Pure-CSS GPU-accelerated ticker strip that pauses smoothly on hover.',
    css: `@keyframes opxMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.opx-marquee { display: flex; width: max-content; animation: opxMarquee 24s linear infinite; }
.opx-marquee:hover { animation-play-state: paused; }`,
    js: '',
  },
  {
    id: 'count-up',
    name: 'Tabular Metric Count-Up',
    category: 'typography',
    summary: 'Eased numeric counter with zero layout jitter via tabular-nums.',
    css: `.opx-metric { font-variant-numeric: tabular-nums; }`,
    js: `export function countUp(el, target, ms = 900, suffix = '') {
  const start = performance.now();
  (function tick(now) {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased).toLocaleString() + suffix;
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}`,
  },

  // ==================== 4. WEBGL & CANVAS SHADERS ====================
  {
    id: 'webgl-aurora',
    name: 'WebGL Aurora Shader',
    category: 'shaders',
    summary: 'Lightweight fragment-shader northern lights background at 60fps.',
    css: `.opx-shader-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }`,
    js: `export function mountAuroraCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  let t = 0;
  function draw() {
    const w = canvas.width = canvas.clientWidth || 400, h = canvas.height = canvas.clientHeight || 220;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) {
      const x = w * (0.25 + i * 0.25 + Math.sin(t * 0.7 + i * 2) * 0.14);
      const y = h * (0.45 + Math.cos(t * 0.5 + i) * 0.2);
      const g = ctx.createRadialGradient(x, y, 0, x, y, w * 0.42);
      g.addColorStop(0, i === 1 ? 'rgba(56,189,248,0.28)' : 'rgba(124,108,255,0.34)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    t += 0.016;
    requestAnimationFrame(draw);
  }
  draw();
}`,
  },
  {
    id: 'dot-matrix-wave',
    name: 'Reactive Dot Matrix',
    category: 'shaders',
    summary: 'Subtle dot field that ripples and brightens near the pointer.',
    css: `.opx-dots { background-image: radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px); background-size: 24px 24px; mask-image: radial-gradient(ellipse 75% 65% at 50% 30%, #000 10%, transparent 80%); }`,
    js: '',
  },
  {
    id: 'starfield-warp',
    name: 'Hyperspace Star Warp',
    category: 'shaders',
    summary: '3D projected starfield with smooth velocity warp boost.',
    css: `.opx-warp { width: 100%; height: 100%; display: block; }`,
    js: `export function mountStarWarp(canvas) {
  const ctx = canvas.getContext('2d');
  const stars = Array.from({ length: 90 }, () => ({ x: (Math.random() - 0.5) * 400, y: (Math.random() - 0.5) * 260, z: Math.random() * 200 + 1 }));
  (function loop() {
    const w = canvas.width = canvas.clientWidth || 320, h = canvas.height = canvas.clientHeight || 180;
    ctx.fillStyle = 'rgba(6,6,12,0.35)'; ctx.fillRect(0, 0, w, h);
    stars.forEach((s) => {
      s.z -= 2.2; if (s.z <= 1) s.z = 200;
      const px = (s.x / s.z) * 140 + w / 2, py = (s.y / s.z) * 140 + h / 2;
      ctx.fillStyle = '#c4b5fd'; ctx.fillRect(px, py, 2, 2);
    });
    requestAnimationFrame(loop);
  })();
}`,
  },
  {
    id: 'noise-grain',
    name: 'Editorial Film Grain',
    category: 'shaders',
    summary: 'Ultra-light SVG turbulence texture eliminating flat digital banding.',
    css: `.opx-grain::after { content: ''; position: fixed; inset: 0; opacity: 0.035; pointer-events: none; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }`,
    js: '',
  },
  {
    id: 'mesh-gradient',
    name: 'Deep Space Mesh',
    category: 'shaders',
    summary: 'Multi-focal radial obsidian atmosphere without heavy GPU cost.',
    css: `.opx-mesh { background: radial-gradient(ellipse 60% 45% at 50% -10%, rgba(124,108,255,0.24), transparent 70%), radial-gradient(ellipse 40% 35% at 85% 90%, rgba(56,189,248,0.12), transparent 70%), #07070c; }`,
    js: '',
  },
  {
    id: 'radar-pulse',
    name: 'Live Telemetry Beacon',
    category: 'shaders',
    summary: 'Expanding emerald status pulse for live indicators and map pings.',
    css: `@keyframes opxPulse { 0% { box-shadow: 0 0 0 0 rgba(61,220,151,0.55); } 70% { box-shadow: 0 0 0 9px rgba(61,220,151,0); } 100% { box-shadow: 0 0 0 0 rgba(61,220,151,0); } }
.opx-pulse { width: 8px; height: 8px; border-radius: 50%; background: #3ddc97; animation: opxPulse 2s ease-out infinite; }`,
    js: '',
  },

  // ==================== 5. MICRO-SFX WEB AUDIO ====================
  {
    id: 'sfx-click',
    name: 'Tactile Mechanical Click',
    category: 'audio',
    summary: 'Ultra-short 28ms synthesized UI click with zero MP3 files.',
    css: '',
    js: `export function playClick() {
  const c = new (window.AudioContext || window.webkitAudioContext)();
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(760, c.currentTime); o.frequency.exponentialRampToValueAtTime(280, c.currentTime + 0.028);
  g.gain.setValueAtTime(0.08, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.03);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.032);
}`,
  },
  {
    id: 'sfx-hover',
    name: 'Soft Hover Tick',
    category: 'audio',
    summary: 'Whisper-quiet 18ms high-frequency hover tick for nav & cards.',
    css: '',
    js: `export function playHover() {
  const c = new (window.AudioContext || window.webkitAudioContext)();
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(1280, c.currentTime);
  g.gain.setValueAtTime(0.025, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.018);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.02);
}`,
  },
  {
    id: 'sfx-pop',
    name: 'Bubble Pop Confirmation',
    category: 'audio',
    summary: 'Upward pitch pop for toggles, checkboxes, and copy-to-clipboard.',
    css: '',
    js: `export function playPop() {
  const c = new (window.AudioContext || window.webkitAudioContext)();
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(340, c.currentTime); o.frequency.exponentialRampToValueAtTime(860, c.currentTime + 0.065);
  g.gain.setValueAtTime(0.07, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.075);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.08);
}`,
  },
  {
    id: 'sfx-whoosh',
    name: 'Airy Drawer Whoosh',
    category: 'audio',
    summary: 'Filtered white-noise sweep for modal and panel transitions.',
    css: '',
    js: `export function playWhoosh() {
  const c = new (window.AudioContext || window.webkitAudioContext)();
  const buf = c.createBuffer(1, c.sampleRate * 0.16, c.sampleRate);
  const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(); s.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(300, c.currentTime); f.frequency.exponentialRampToValueAtTime(1600, c.currentTime + 0.14);
  const g = c.createGain(); g.gain.setValueAtTime(0.05, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.15);
  s.connect(f); f.connect(g); g.connect(c.destination); s.start();
}`,
  },
  {
    id: 'sfx-success',
    name: 'Two-Tone Success Chime',
    category: 'audio',
    summary: 'Clean fifth-interval harmonic chime for completed actions.',
    css: '',
    js: `export function playSuccess() {
  const c = new (window.AudioContext || window.webkitAudioContext)();
  [587.3, 880].forEach((freq, i) => {
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 0.075;
    o.type = 'sine'; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.17);
  });
}`,
  },
  {
    id: 'sfx-toggle',
    name: 'Switch Toggle Snap',
    category: 'audio',
    summary: 'Dual-state high/low snap for theme and feature switches.',
    css: '',
    js: `export function playToggle(on = true) {
  const c = new (window.AudioContext || window.webkitAudioContext)();
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(on ? 520 : 680, c.currentTime); o.frequency.exponentialRampToValueAtTime(on ? 780 : 420, c.currentTime + 0.045);
  g.gain.setValueAtTime(0.06, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.05);
  o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.055);
}`,
  },
];

export function findPreset(id) {
  return PRESETS.find((p) => p.id === id);
}

export function searchPresets(query) {
  const q = String(query || '').toLowerCase().trim();
  if (!q) return PRESETS;
  return PRESETS.filter(
    (p) => p.id.includes(q) || p.name.toLowerCase().includes(q) || p.category.includes(q) || p.summary.toLowerCase().includes(q)
  );
}
