/**
 * Offensive / Red-Team multi-layer parallax & live time-of-day backdrop,
 * inspired by atmospheric depth + sweeping beacon + live traffic paths.
 */

const PALETTE_KEYS = [
  { e: -1.0, top: '#09070c', mid: '#130d18', hor: '#25121c', stars: 0.98, beam: 0.72, grid: 0.30 },
  { e: -0.25, top: '#0c0a12', mid: '#17111e', hor: '#2d1622', stars: 0.88, beam: 0.65, grid: 0.28 },
  { e: -0.05, top: '#141222', mid: '#2b1c2d', hor: '#5c2824', stars: 0.48, beam: 0.56, grid: 0.24 },
  { e: 0.15, top: '#151d2e', mid: '#212e42', hor: '#3b3336', stars: 0.20, beam: 0.38, grid: 0.20 },
  { e: 1.0, top: '#182436', mid: '#24344a', hor: '#354354', stars: 0.12, beam: 0.30, grid: 0.18 }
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
  for (let i = 0; i < 72; i++) {
    const x = (next() * 1580 + 10).toFixed(1);
    const y = (next() * 580 + 15).toFixed(1);
    const r = (0.8 + next() * 1.5).toFixed(2);
    const isRed = i % 6 === 0;
    const isAmber = i % 9 === 0;
    const fill = isRed ? '#ef4444' : isAmber ? '#e9bc55' : '#e2e6ec';
    const dur = (2.8 + next() * 4.4).toFixed(2);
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
            <stop offset="0%" stop-color="#191622" stop-opacity="0.94"/>
            <stop offset="100%" stop-color="#090a0e" stop-opacity="0.99"/>
          </linearGradient>
          <radialGradient id="pktRed">
            <stop offset="0%" stop-color="#ffd9d9" stop-opacity="1"/>
            <stop offset="38%" stop-color="#ef4444" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="pktAmber">
            <stop offset="0%" stop-color="#fff4d1" stop-opacity="1"/>
            <stop offset="38%" stop-color="#e9bc55" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#e9bc55" stop-opacity="0"/>
          </radialGradient>
          <path id="attackPathA" d="M-40,785 C250,720 490,805 775,700 C1020,760 1290,715 1640,750"/>
          <path id="attackPathB" d="M1640,825 C1320,775 1040,850 760,795 C460,745 220,825 -40,805"/>
          <path id="attackPathC" d="M160,865 C470,810 770,710 1090,755 C1240,775 1312,645 1312,645"/>
        </defs>

        <!-- Target infrastructure & server-rack perimeter skyline -->
        <path d="M0,1000 L0,835 L95,835 L95,785 L155,785 L155,820 L230,820 L230,750 L295,750 L295,805 L385,805 L385,770 L455,770 L455,825 L570,825 L570,740 L640,740 L640,790 L745,790 L745,725 L805,725 L805,785 L920,785 L920,755 L995,755 L995,815 L1120,815 L1120,735 L1195,735 L1195,795 L1282,795 L1282,685 L1342,685 L1342,780 L1475,780 L1475,810 L1600,810 L1600,1000 Z" fill="url(#skylineGrad)"/>

        <!-- Recon / C2 sweeping tower mast -->
        <line x1="1312" y1="685" x2="1312" y2="645" stroke="#5a4b52" stroke-width="2.5"/>
        <circle class="cyber-beacon-ring" cx="1312" cy="645" r="9" fill="none" stroke="#ef4444" stroke-width="1.5"/>
        <circle cx="1312" cy="645" r="3.4" fill="#ef4444"/>

        <!-- Compromised target relay (turns amber when isolated in Case File) -->
        <line x1="775" y1="725" x2="775" y2="700" stroke="#5a4b52" stroke-width="2"/>
        <circle class="cyber-beacon-ring target-ring" cx="775" cy="700" r="8" fill="none" stroke="#ef4444" stroke-width="1.4"/>
        <circle class="target-led" cx="775" cy="700" r="3" fill="#ef4444"/>

        <!-- Attack-vector & probe paths -->
        <use href="#attackPathA" fill="none" stroke="#ef4444" stroke-opacity="0.22" stroke-width="1.3" stroke-dasharray="5 7"/>
        <use href="#attackPathB" fill="none" stroke="#e9bc55" stroke-opacity="0.18" stroke-width="1.2" stroke-dasharray="3 8"/>
        <use href="#attackPathC" fill="none" stroke="#ef4444" stroke-opacity="0.15" stroke-width="1.1"/>

        <!-- Animated probe & exfil packets -->
        <g>
          <circle r="13" fill="url(#pktRed)">
            <animateMotion dur="16s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>
          <circle r="2.6" fill="#ffd9d9">
            <animateMotion dur="16s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>

          <circle r="12" fill="url(#pktAmber)">
            <animateMotion dur="22s" repeatCount="indefinite" begin="-9s"><mpath href="#attackPathB"/></animateMotion>
          </circle>
          <circle r="2.4" fill="#fff4d1">
            <animateMotion dur="22s" repeatCount="indefinite" begin="-9s"><mpath href="#attackPathB"/></animateMotion>
          </circle>

          <circle r="11" fill="url(#pktRed)">
            <animateMotion dur="13s" repeatCount="indefinite" begin="-5s"><mpath href="#attackPathC"/></animateMotion>
          </circle>
          <circle r="2.2" fill="#ef4444">
            <animateMotion dur="13s" repeatCount="indefinite" begin="-5s"><mpath href="#attackPathC"/></animateMotion>
          </circle>
        </g>

        <!-- Target rack LEDs -->
        <g opacity="0.82">
          <rect x="248" y="768" width="3" height="2" fill="#ef4444"/>
          <rect x="256" y="768" width="3" height="2" fill="#e9bc55"/>
          <rect x="588" y="758" width="3" height="2" fill="#e9bc55"/>
          <rect x="596" y="758" width="3" height="2" fill="#ef4444"/>
          <rect x="760" y="744" width="3" height="2" class="target-led" fill="#ef4444"/>
          <rect x="1142" y="752" width="3" height="2" fill="#e9bc55"/>
          <rect x="1150" y="752" width="3" height="2" fill="#ef4444"/>
          <rect x="1300" y="706" width="3" height="2" fill="#e9bc55"/>
          <rect x="1308" y="706" width="3" height="2" fill="#ef4444"/>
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
      const tx = (currentX * depth * 34).toFixed(2);
      const ty = (currentY * depth * 24 - scrollShift * depth).toFixed(2);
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
