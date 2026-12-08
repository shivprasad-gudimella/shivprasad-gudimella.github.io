/**
 * Offensive cybersecurity telemetry & network-perimeter parallax backdrop.
 * Restrained tactical slate palette, passive-recon scanline, and live packet traces.
 */

const PALETTE_KEYS = [
  { e: -1.0, top: '#070a0e', mid: '#0b1016', hor: '#101822', stars: 0.75, sweep: 0.30, grid: 0.16 },
  { e: -0.25, top: '#080c11', mid: '#0c1219', hor: '#121b26', stars: 0.65, sweep: 0.28, grid: 0.15 },
  { e: -0.05, top: '#0c1118', mid: '#121a24', hor: '#1b2633', stars: 0.42, sweep: 0.24, grid: 0.14 },
  { e: 0.15, top: '#0e141c', mid: '#141e29', hor: '#1d2a38', stars: 0.22, sweep: 0.18, grid: 0.13 },
  { e: 1.0, top: '#101720', mid: '#16212d', hor: '#202e3d', stars: 0.15, sweep: 0.15, grid: 0.12 }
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
  if (e < -0.14) return 'Midnight Op';
  if (e < 0.08) return h < 12 ? 'Pre-Dawn Recon' : 'Dusk Intrusion';
  return 'Daylight Audit';
}

function createStarField() {
  const nodes = [];
  let s = 4219;
  const next = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 52; i++) {
    const x = (next() * 1560 + 20).toFixed(1);
    const y = (next() * 540 + 20).toFixed(1);
    const r = (0.7 + next() * 0.9).toFixed(2);
    const fill = i % 9 === 0 ? '#4fd1c0' : i % 13 === 0 ? '#e9bc55' : '#8fa2b7';
    const dur = (3.4 + next() * 4.6).toFixed(2);
    const del = (-next() * 5).toFixed(2);
    nodes.push(
      `<circle class="cyber-star" cx="${x}" cy="${y}" r="${r}" fill="${fill}" style="--dur:${dur}s;--del:${del}s"/>`
    );
  }
  return nodes.join('');
}

// Closed contour lines share a silhouette, like adjacent elevations on a survey map.
function drawContours() {
  return Array.from({ length: 18 }, (_, index) => {
    const radius = 72 + index * 16;
    const points = Array.from({ length: 96 }, (_, step) => {
      const angle = step * Math.PI / 48;
      const ridge = radius * (1 + .15 * Math.sin(angle * 3) + .08 * Math.cos(angle * 5 + index * .04));
      const x = 410 + ridge * Math.cos(angle) * 1.32;
      const y = 170 + ridge * Math.sin(angle) * .72;
      return `${step ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    return `<path d="${points.join(' ')}Z" stroke-width="${index % 5 === 0 ? 1.4 : .7}"/>`;
  }).join('');
}

function buildBackdropMarkup() {
  return `
    <div class="cyber-layer cyber-grid" data-depth="0.06"></div>
    <svg class="survey-contours" viewBox="0 0 740 480" fill="none" focusable="false">
      ${drawContours()}
    </svg>
    <div class="cyber-layer cyber-stars" data-depth="0.12">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" focusable="false">
        ${createStarField()}
      </svg>
    </div>
    <div class="cyber-layer" data-depth="0.18">
      <div class="cyber-scanline"></div>
    </div>
    <div class="cyber-layer" data-depth="0.28">
      <svg class="cyber-horizon" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id="skylineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#111822" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#070a0e" stop-opacity="0.99"/>
          </linearGradient>
          <radialGradient id="pktTeal">
            <stop offset="0%" stop-color="#d8fff9" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#4fd1c0" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#4fd1c0" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="pktAmber">
            <stop offset="0%" stop-color="#fff4d1" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#e9bc55" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#e9bc55" stop-opacity="0"/>
          </radialGradient>
          <path id="attackPathA" d="M-40,795 C250,745 490,810 775,715 C1020,765 1290,725 1640,760"/>
          <path id="attackPathB" d="M1640,835 C1320,790 1040,855 760,805 C460,760 220,830 -40,815"/>
        </defs>

        <!-- Target infrastructure & server-rack perimeter skyline -->
        <path d="M0,1000 L0,845 L95,845 L95,795 L155,795 L155,830 L230,830 L230,765 L295,765 L295,815 L385,815 L385,780 L455,780 L455,835 L570,835 L570,750 L640,750 L640,800 L745,800 L745,735 L805,735 L805,795 L920,795 L920,765 L995,765 L995,825 L1120,825 L1120,745 L1195,745 L1195,805 L1282,805 L1282,705 L1342,705 L1342,790 L1475,790 L1475,820 L1600,820 L1600,1000 Z" fill="url(#skylineGrad)"/>

        <!-- Target relay node (turns teal when isolated in Case File) -->
        <line x1="775" y1="735" x2="775" y2="712" stroke="#3c4a5c" stroke-width="2"/>
        <circle class="cyber-beacon-ring target-ring" cx="775" cy="712" r="6" fill="none" stroke="#ef4444" stroke-width="1.2"/>
        <circle class="target-led" cx="775" cy="712" r="2.4" fill="#ef4444"/>

        <!-- Network conduit traces -->
        <use href="#attackPathA" fill="none" stroke="#4fd1c0" stroke-opacity="0.16" stroke-width="1.1" stroke-dasharray="4 7"/>
        <use href="#attackPathB" fill="none" stroke="#e9bc55" stroke-opacity="0.14" stroke-width="1.1" stroke-dasharray="3 8"/>

        <!-- Crisp packet traces -->
        <g class="packet-traces">
          <circle r="7" fill="url(#pktTeal)">
            <animateMotion dur="18s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>
          <circle r="1.8" fill="#4fd1c0">
            <animateMotion dur="18s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>

          <circle r="7" fill="url(#pktAmber)">
            <animateMotion dur="24s" repeatCount="indefinite" begin="-10s"><mpath href="#attackPathB"/></animateMotion>
          </circle>
          <circle r="1.8" fill="#e9bc55">
            <animateMotion dur="24s" repeatCount="indefinite" begin="-10s"><mpath href="#attackPathB"/></animateMotion>
          </circle>
        </g>

        <!-- Restrained rack status LEDs -->
        <g opacity="0.65">
          <rect x="248" y="782" width="2.5" height="1.8" fill="#4fd1c0"/>
          <rect x="256" y="782" width="2.5" height="1.8" fill="#e9bc55"/>
          <rect x="588" y="768" width="2.5" height="1.8" fill="#4fd1c0"/>
          <rect x="760" y="754" width="2.5" height="1.8" class="target-led" fill="#ef4444"/>
          <rect x="1142" y="762" width="2.5" height="1.8" fill="#4fd1c0"/>
          <rect x="1300" y="724" width="2.5" height="1.8" fill="#e9bc55"/>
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
    root.style.setProperty('--sweep-o', (a.sweep + (b.sweep - a.sweep) * t).toFixed(3));
    root.style.setProperty('--grid-o', (a.grid + (b.grid - a.grid) * t).toFixed(3));
    return phaseLabel(hour, e);
  }

  let liveMode = true;
  const watchWrap = document.createElement('div');
  watchWrap.className = 'watch-control';
  watchWrap.innerHTML = `
    <button class="watch-btn" type="button" aria-expanded="false" aria-label="Toggle operation window time-of-day control">
      <span class="watch-dot" aria-hidden="true"></span>
      <span class="watch-time">--:--</span>
      <span class="watch-phase"></span>
    </button>
    <div class="watch-panel" hidden>
      <div class="watch-panel-head">
        <span>Op Window</span>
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

  btn.addEventListener('click', (event) => {
    event.stopPropagation();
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

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const layers = [...backdrop.querySelectorAll('[data-depth]')];
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;

  function tickParallax() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    const scrollShift = Math.min(window.scrollY * 0.03, 30);

    for (const layer of layers) {
      const depth = parseFloat(layer.dataset.depth || '0.1');
      const tx = (currentX * depth * 28).toFixed(2);
      const ty = (currentY * depth * 20 - scrollShift * depth).toFixed(2);
      layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }

    if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
      rafId = window.requestAnimationFrame(tickParallax);
    } else {
      rafId = null;
    }
  }

  function requestParallax() {
    if (!motionPreference.matches && rafId === null) {
      rafId = window.requestAnimationFrame(tickParallax);
    }
  }

  function trackPointer(e) {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    requestParallax();
  }

  function syncMotion() {
    window.removeEventListener('pointermove', trackPointer);
    window.removeEventListener('scroll', requestParallax);
    if (motionPreference.matches) {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = null;
      layers.forEach(layer => layer.style.removeProperty('transform'));
      backdrop.querySelector('.cyber-horizon').pauseAnimations();
    } else {
      backdrop.querySelector('.cyber-horizon').unpauseAnimations();
      window.addEventListener('pointermove', trackPointer, { passive: true });
      window.addEventListener('scroll', requestParallax, { passive: true });
    }
  }
  motionPreference.addEventListener('change', syncMotion);
  syncMotion();

  return {
    setContained(contained) {
      backdrop.classList.toggle('is-contained', Boolean(contained));
    },
    destroy() {
      window.clearInterval(liveTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      motionPreference.removeEventListener('change', syncMotion);
      window.removeEventListener('pointermove', trackPointer);
      window.removeEventListener('scroll', requestParallax);
      backdrop.remove();
    }
  };
}
