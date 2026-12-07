/**
 * Cybersecurity-themed multi-layer parallax & live time-of-day backdrop,
 * inspired by atmospheric depth + sweeping beacon + live traffic paths.
 */

const PALETTE_KEYS = [
  { e: -1.0, top: '#070b12', mid: '#0b1320', hor: '#122033', stars: 0.95, beam: 0.28, grid: 0.18, phase: 'Night Watch' },
  { e: -0.25, top: '#080d16', mid: '#0e1727', hor: '#17273d', stars: 0.85, beam: 0.25, grid: 0.17, phase: 'Night Watch' },
  { e: -0.05, top: '#0f1829', mid: '#1b273d', hor: '#352e27', stars: 0.45, beam: 0.22, grid: 0.15, phase: 'Dawn Audit' },
  { e: 0.15, top: '#111b29', mid: '#182638', hor: '#273342', stars: 0.18, beam: 0.14, grid: 0.13, phase: 'Day Ops' },
  { e: 1.0, top: '#0f1722', mid: '#162232', hor: '#213042', stars: 0.12, beam: 0.12, grid: 0.12, phase: 'Day Ops' }
];

function hexToRgb(h) {
  return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
}

function mixRgb(a, b, t) {
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
}

function elevationForHour(h) {
  const SR = 6.0;
  const SS = 18.5;
  if (h >= SR && h <= SS) return Math.sin(Math.PI * (h - SR) / (SS - SR));
  const tn = h >= SS ? h - SS : h + 24 - SS;
  return -Math.sin(Math.PI * tn / (24 - (SS - SR)));
}

function phaseLabel(h, e) {
  if (e < -0.14) return 'Night Watch';
  if (e < 0.08) return h < 12 ? 'Dawn Audit' : 'Dusk Recon';
  return 'Day Ops';
}

function createStarField() {
  const nodes = [];
  // Deterministic pseudo-random telemetry stars
  let s = 4219;
  const next = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 64; i++) {
    const x = (next() * 1580 + 10).toFixed(1);
    const y = (next() * 540 + 15).toFixed(1);
    const r = (0.7 + next() * 1.4).toFixed(2);
    const isAccent = i % 7 === 0;
    const isTeal = i % 11 === 0;
    const fill = isAccent ? '#e9bc55' : isTeal ? '#4fd1c0' : '#dce4ee';
    const dur = (3.2 + next() * 4.8).toFixed(2);
    const del = (-next() * 5).toFixed(2);
    nodes.push(
      `<circle class="cyber-star" cx="${x}" cy="${y}" r="${r}" fill="${fill}" style="--dur:${dur}s;--del:${del}s"/>`
    );
  }
  return nodes.join('');
}

function buildBackdropMarkup() {
  return `
    <div class="cyber-layer cyber-grid" data-depth="0.08"></div>
    <div class="cyber-layer cyber-stars" data-depth="0.14">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" focusable="false">
        ${createStarField()}
      </svg>
    </div>
    <div class="cyber-layer" data-depth="0.22">
      <div class="cyber-beam-wrap">
        <div class="cyber-beam"></div>
      </div>
    </div>
    <div class="cyber-layer" data-depth="0.34">
      <svg class="cyber-horizon" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id="skylineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#141d2b" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#090d14" stop-opacity="0.98"/>
          </linearGradient>
          <radialGradient id="pktAmber">
            <stop offset="0%" stop-color="#fff4d1" stop-opacity="1"/>
            <stop offset="40%" stop-color="#e9bc55" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#e9bc55" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="pktTeal">
            <stop offset="0%" stop-color="#d8fff9" stop-opacity="1"/>
            <stop offset="40%" stop-color="#4fd1c0" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#4fd1c0" stop-opacity="0"/>
          </radialGradient>
          <path id="fiberA" d="M-40,795 C240,745 480,820 790,775 C1090,730 1320,790 1640,745"/>
          <path id="fiberB" d="M1640,835 C1320,795 1040,860 760,815 C460,770 220,835 -40,815"/>
          <path id="fiberC" d="M180,870 C470,825 760,735 1080,765 C1240,780 1344,660 1344,660"/>
        </defs>

        <!-- Distant perimeter ridge & server monoliths -->
        <path d="M0,1000 L0,835 L95,835 L95,785 L155,785 L155,820 L230,820 L230,750 L295,750 L295,805 L385,805 L385,770 L455,770 L455,825 L570,825 L570,740 L640,740 L640,790 L745,790 L745,725 L805,725 L805,785 L920,785 L920,755 L995,755 L995,815 L1120,815 L1120,735 L1195,735 L1195,795 L1315,795 L1315,695 L1375,695 L1375,780 L1475,780 L1475,810 L1600,810 L1600,1000 Z" fill="url(#skylineGrad)"/>

        <!-- Watchtower / SOC beacon mast -->
        <line x1="1344" y1="695" x2="1344" y2="660" stroke="#465568" stroke-width="2.5"/>
        <circle class="cyber-beacon-ring" cx="1344" cy="660" r="8" fill="none" stroke="#e9bc55" stroke-width="1.4"/>
        <circle cx="1344" cy="660" r="3.2" fill="#e9bc55"/>

        <!-- Middle relay node (anomalous until host is isolated) -->
        <line x1="775" y1="725" x2="775" y2="700" stroke="#465568" stroke-width="2"/>
        <circle class="cyber-beacon-ring anomaly-ring" cx="775" cy="700" r="7" fill="none" stroke="#ef4444" stroke-width="1.3"/>
        <circle class="anomaly-led" cx="775" cy="700" r="2.8" fill="#ef4444"/>

        <!-- Fiber conduit lines -->
        <use href="#fiberA" fill="none" stroke="#4fd1c0" stroke-opacity="0.16" stroke-width="1.2" stroke-dasharray="4 7"/>
        <use href="#fiberB" fill="none" stroke="#e9bc55" stroke-opacity="0.14" stroke-width="1.2" stroke-dasharray="3 8"/>
        <use href="#fiberC" fill="none" stroke="#4fd1c0" stroke-opacity="0.12" stroke-width="1"/>

        <!-- Animated telemetry packets -->
        <g>
          <circle r="11" fill="url(#pktTeal)">
            <animateMotion dur="19s" repeatCount="indefinite" begin="-3s"><mpath href="#fiberA"/></animateMotion>
          </circle>
          <circle r="2.2" fill="#d8fff9">
            <animateMotion dur="19s" repeatCount="indefinite" begin="-3s"><mpath href="#fiberA"/></animateMotion>
          </circle>

          <circle r="10" fill="url(#pktAmber)">
            <animateMotion dur="24s" repeatCount="indefinite" begin="-11s"><mpath href="#fiberB"/></animateMotion>
          </circle>
          <circle r="2" fill="#fff4d1">
            <animateMotion dur="24s" repeatCount="indefinite" begin="-11s"><mpath href="#fiberB"/></animateMotion>
          </circle>

          <circle r="9" fill="url(#pktTeal)">
            <animateMotion dur="15s" repeatCount="indefinite" begin="-6s"><mpath href="#fiberC"/></animateMotion>
          </circle>
          <circle r="1.8" fill="#4fd1c0">
            <animateMotion dur="15s" repeatCount="indefinite" begin="-6s"><mpath href="#fiberC"/></animateMotion>
          </circle>
        </g>

        <!-- Rack status LEDs along the perimeter -->
        <g opacity="0.72">
          <rect x="248" y="768" width="3" height="2" fill="#4fd1c0"/>
          <rect x="256" y="768" width="3" height="2" fill="#e9bc55"/>
          <rect x="588" y="758" width="3" height="2" fill="#4fd1c0"/>
          <rect x="596" y="758" width="3" height="2" fill="#4fd1c0"/>
          <rect x="760" y="744" width="3" height="2" class="anomaly-led" fill="#ef4444"/>
          <rect x="1142" y="752" width="3" height="2" fill="#e9bc55"/>
          <rect x="1150" y="752" width="3" height="2" fill="#4fd1c0"/>
          <rect x="1332" y="716" width="3" height="2" fill="#e9bc55"/>
          <rect x="1340" y="716" width="3" height="2" fill="#4fd1c0"/>
        </g>
      </svg>
    </div>
  `;
}

export function mountCyberBackdrop(navElement) {
  const backdrop = document.createElement('div');
  backdrop.id = 'cyber-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.innerHTML = buildBackdropMarkup();
  document.body.prepend(backdrop);

  const root = document.documentElement;
  const parsedKeys = PALETTE_KEYS.map((k) => ({
    ...k,
    topRgb: hexToRgb(k.top),
    midRgb: hexToRgb(k.mid),
    horRgb: hexToRgb(k.hor)
  }));

  function applyHour(hour) {
    const e = elevationForHour(hour);
    let i = 0;
    while (i < parsedKeys.length - 2 && e > parsedKeys[i + 1].e) i++;
    const a = parsedKeys[i];
    const b = parsedKeys[i + 1];
    const t = Math.min(1, Math.max(0, (e - a.e) / (b.e - a.e)));

    root.style.setProperty('--sky-top', mixRgb(a.topRgb, b.topRgb, t));
    root.style.setProperty('--sky-mid', mixRgb(a.midRgb, b.midRgb, t));
    root.style.setProperty('--sky-hor', mixRgb(a.horRgb, b.horRgb, t));
    root.style.setProperty('--stars-o', (a.stars + (b.stars - a.stars) * t).toFixed(3));
    root.style.setProperty('--beam-o', (a.beam + (b.beam - a.beam) * t).toFixed(3));
    root.style.setProperty('--grid-o', (a.grid + (b.grid - a.grid) * t).toFixed(3));
    return phaseLabel(hour, e);
  }

  // Mount compact Watch / Time-of-day control in nav
  let liveMode = true;
  const watchWrap = document.createElement('div');
  watchWrap.className = 'watch-control';
  watchWrap.innerHTML = `
    <button class="watch-btn" type="button" aria-expanded="false" aria-label="Toggle SOC watch time-of-day control">
      <span class="watch-dot" aria-hidden="true"></span>
      <span class="watch-time">--:--</span>
      <span class="watch-phase"></span>
    </button>
    <div class="watch-panel" hidden>
      <div class="watch-panel-head">
        <span>SOC Watch Cycle</span>
        <button class="watch-live" type="button" hidden>Live</button>
      </div>
      <input class="watch-range" type="range" min="0" max="1435" step="5" value="720" aria-label="Time of day">
      <div class="watch-ticks" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
    </div>
  `;

  if (navElement) {
    navElement.appendChild(watchWrap);
  }

  const btn = watchWrap.querySelector('.watch-btn');
  const panel = watchWrap.querySelector('.watch-panel');
  const timeEl = watchWrap.querySelector('.watch-time');
  const phaseEl = watchWrap.querySelector('.watch-phase');
  const range = watchWrap.querySelector('.watch-range');
  const liveBtn = watchWrap.querySelector('.watch-live');

  function formatMinutes(mins) {
    const hh = String(Math.floor(mins / 60) % 24).padStart(2, '0');
    const mm = String(mins % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function syncLive() {
    if (!liveMode) return;
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    range.value = String(mins);
    timeEl.textContent = formatMinutes(mins);
    phaseEl.textContent = applyHour(mins / 60);
  }

  syncLive();
  const liveTimer = window.setInterval(syncLive, 30000);

  btn.addEventListener('click', () => {
    const open = panel.hasAttribute('hidden');
    if (open) {
      panel.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      panel.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', (event) => {
    if (!watchWrap.contains(event.target) && !panel.hasAttribute('hidden')) {
      panel.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  range.addEventListener('input', () => {
    liveMode = false;
    liveBtn.removeAttribute('hidden');
    const mins = Number(range.value);
    timeEl.textContent = formatMinutes(mins);
    phaseEl.textContent = applyHour(mins / 60);
  });

  liveBtn.addEventListener('click', () => {
    liveMode = true;
    liveBtn.setAttribute('hidden', '');
    syncLive();
  });

  // Smooth pointer + scroll parallax (disabled for reduced motion)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layers = [...backdrop.querySelectorAll('[data-depth]')];
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;

  function tickParallax() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    const scrollShift = Math.min(window.scrollY * 0.035, 36);

    for (const layer of layers) {
      const depth = parseFloat(layer.dataset.depth || '0.1');
      const tx = (currentX * depth * 32).toFixed(2);
      const ty = (currentY * depth * 22 - scrollShift * depth).toFixed(2);
      layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }

    if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
      rafId = window.requestAnimationFrame(tickParallax);
    } else {
      rafId = null;
    }
  }

  function requestParallax() {
    if (!reduceMotion && rafId === null) {
      rafId = window.requestAnimationFrame(tickParallax);
    }
  }

  if (!reduceMotion) {
    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetY = (e.clientY / window.innerHeight - 0.5) * 2;
        requestParallax();
      },
      { passive: true }
    );
    window.addEventListener('scroll', requestParallax, { passive: true });
  }

  return {
    setContained(contained) {
      backdrop.classList.toggle('is-contained', Boolean(contained));
    },
    destroy() {
      window.clearInterval(liveTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      backdrop.remove();
    }
  };
}
