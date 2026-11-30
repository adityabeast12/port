// The multiverse: each universe rewrites the copy, loads its own display font,
// recolours the particles and adds its own click or cursor effect. Styling
// lives in universes.css. Inspired themes only: no character names or logos.

export const UNIVERSES = {
  console: {
    name: 'Console',
    bg: '#0a0c0b',
    particles: ['#dcebe2', '#3ee089', '#f5b23d'],
    additive: true,
    font: 'Poppins',
    boot: [['loading operator profile', 'aditya.shukla'], ['mounting agents', '4 banks live'], ['arming guardrails', 'ok'], ['connecting tracing', 'ok']],
    copy: {}, // the page's own text
  },

  web: {
    name: 'Web-slinger',
    bg: '#1d3fb3',
    particles: ['#ffffff', '#ffcc00', '#e8272f'],
    additive: true,
    font: 'Bangers',
    boot: [['web-shooters', 'loaded'], ['scanning the city', 'all quiet'], ['guardrails', 'armed'], ['villains', 'none detected']],
    copy: {
      status: 'All clear in the neighbourhood',
      'bar-cta': 'Swing by',
      'hero-role': '<span class="led"></span> AI Engineer by day · Agent builder by night',
      'hero-line': 'I spin AI agents that catch fraud before it lands.',
      'hero-btn': 'Try my agent!',
      'hero-hint': 'Click anywhere to shoot a web · scroll to dissolve the name',
      'demo-kicker': 'Issue #1',
      'demo-h2': 'Try to trick my agent',
      'demo-note': "It senses a scam before you finish typing. It's a simulation in your browser, with no real bank connected. Go on, try to break it.",
      'demo-hello': "Hey! I can check your balance, send money, add payees or block a lost card. What's the mission?",
      'deployments-kicker': 'Issue #2',
      'deployments-h2': 'Missions accomplished',
      'deployments-note': "Built for real banks. The names stay secret, like any good hero's.",
      'capabilities-kicker': 'Issue #3',
      'capabilities-h2': 'Powers unlocked',
      'guardrails-kicker': 'Issue #4',
      'guardrails-h2': 'Power without guardrails is a villain origin story',
      'guardrails-note': 'Every agent I build follows these rules from the very first commit. No exceptions.',
      'operator-kicker': 'Issue #5',
      'operator-h2': 'Origin story',
      'contact-title': 'Need a hero for your AI problem?',
      'contact-sub': 'Drop me a line. I swing back to every message personally.',
    },
  },

  sky: {
    name: 'Sky Guardian',
    bg: '#2c86ea',
    particles: ['#fff6d6', '#ffcf4a', '#ff6a55'],
    additive: true, // the name is made of sunlight against the high, dark sky
    font: 'Archivo Black',
    boot: [['cape', 'pressed'], ['x-ray on the data', 'clean'], ['flight systems', 'go'], ['guardrails', 'armed']],
    copy: {
      status: 'Skies clear · all systems go',
      'bar-cta': 'Call for help',
      'hero-role': '<span class="led"></span> AI Engineer &amp; Solutions Consultant',
      'hero-line': 'Faster than a failing request. Stronger than a prompt injection.',
      'hero-hint': 'Click anywhere for heat vision · scroll to descend through the clouds',
      'demo-kicker': 'Test of strength',
      'demo-h2': 'Try to trick my agent',
      'demo-note': 'Built to be incorruptible. This simulation runs in your browser with no real bank connected. Try your worst.',
      'demo-hello': 'Hello, citizen! I can check your balance, send money, add payees or block a lost card. How can I help?',
      'deployments-kicker': 'Rescues',
      'deployments-h2': 'Rescues completed',
      'deployments-note': "Systems built to keep banks safe. The clients' identities stay secret.",
      'capabilities-kicker': 'Abilities',
      'capabilities-h2': 'Superpowers',
      'guardrails-kicker': 'The code',
      'guardrails-h2': 'Truth, trust and the audited way',
      'guardrails-note': 'Great power needs a code. These guardrails are on in every system I ship.',
      'operator-kicker': 'Secret identity',
      'operator-h2': 'Mild-mannered engineer. Mostly.',
      'contact-title': 'Up, up and deployed.',
      'contact-sub': 'Got a problem that needs a hero? I answer every call personally.',
    },
  },

  night: {
    name: 'Night Vigilante',
    bg: '#07080a',
    particles: ['#cfd3da', '#f5c518', '#7aa2c8'],
    additive: true,
    font: 'Bebas Neue',
    boot: [['cave systems', 'online'], ['night vision', 'engaged'], ['city watch', 'all quiet'], ['guardrails', 'armed']],
    copy: {
      status: 'Watching over the banks',
      'bar-cta': 'Light the signal',
      'hero-role': '<span class="led"></span> Case file · AI Engineer &amp; Solutions Consultant',
      'hero-line': 'I work in the dark so your agents run in the light.',
      'hero-hint': 'Shine your light on the name · click to fire a grapple · scroll to vanish',
      'demo-kicker': 'Interrogation room',
      'demo-h2': 'Try to break my agent',
      'demo-note': 'It has one rule and it never breaks it. This is a simulation in your browser with no real bank connected. Do your worst.',
      'demo-hello': "I'm listening. Balance, transfers, payees or a lost card. Keep it quick.",
      'deployments-kicker': 'Case log',
      'deployments-h2': 'Cases closed',
      'deployments-note': "Systems built to protect banks. The identities stay hidden. That's the point.",
      'capabilities-kicker': 'Utility belt',
      'capabilities-h2': 'Tools of the trade',
      'guardrails-kicker': 'The one rule',
      'guardrails-h2': 'No agent operates outside the rules',
      'guardrails-note': 'Not most of the time. Every time. These safeguards are armed in every system I ship.',
      'operator-kicker': 'Behind the mask',
      'operator-h2': 'The engineer in the shadows',
      'contact-title': 'Light the signal.',
      'contact-sub': 'When your AI problem gets dark, send a message. I answer every one.',
    },
  },
};

/* ---------------- Copy ---------------- */
const original = new Map(); // data-t key → the page's own HTML

export function applyCopy(u) {
  document.querySelectorAll('[data-t]').forEach((el) => {
    const key = el.dataset.t;
    if (!original.has(key)) original.set(key, el.innerHTML);
    el.innerHTML = UNIVERSES[u].copy[key] ?? original.get(key);
  });
}

/* ---------------- Fonts ----------------
   Universe fonts are self-hosted (declared in universes.css); the browser only
   downloads one when its universe is first opened. */
export async function loadFont(u) {
  try {
    await Promise.race([document.fonts.load(`400 100px "${UNIVERSES[u].font}"`), new Promise((r) => setTimeout(r, 2500))]);
  } catch { /* fall back silently */ }
}

/* ---------------- Effects ---------------- */
const NS = 'http://www.w3.org/2000/svg';
const layer = () => document.querySelector('.fx-layer');
const svgEl = (tag, attrs) => {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
};
const skip = (target) => target.closest('input, textarea, [data-verse], .agent, .agent-fab, .buddy');

// Web-slinger: a web line shoots from the nearest bottom corner and splats where you click.
function shootWeb(x, y) {
  const svg = svgEl('svg', {});
  const fromX = x < innerWidth / 2 ? 0 : innerWidth;
  const line = svgEl('line', { x1: fromX, y1: innerHeight, x2: x, y2: y, stroke: '#fff', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
  const len = Math.hypot(x - fromX, y - innerHeight);
  line.style.strokeDasharray = len;
  line.style.strokeDashoffset = len;
  line.style.transition = 'stroke-dashoffset .14s linear';
  const splat = svgEl('g', { transform: `translate(${x} ${y}) scale(0.2)`, stroke: '#fff', 'stroke-width': 2, fill: 'none' });
  splat.style.transition = 'transform .18s cubic-bezier(.2,1.6,.4,1)';
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    splat.appendChild(svgEl('line', { x1: 0, y1: 0, x2: Math.cos(a) * 34, y2: Math.sin(a) * 34 }));
  }
  [12, 22, 32].forEach((r) => {
    const pts = Array.from({ length: 11 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      const rr = r * (i % 2 ? 0.86 : 1);
      return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
    });
    splat.appendChild(svgEl('polyline', { points: pts.join(' ') }));
  });
  svg.append(line, splat);
  svg.style.filter = 'drop-shadow(1px 1px 0 #111)';
  svg.style.transition = 'opacity .5s ease .7s';
  layer().appendChild(svg);
  requestAnimationFrame(() => {
    line.style.strokeDashoffset = 0;
    setTimeout(() => { splat.setAttribute('transform', `translate(${x} ${y}) scale(1)`); }, 120);
    setTimeout(() => { svg.style.opacity = 0; }, 60);
  });
  setTimeout(() => svg.remove(), 1400);
}

// Sky Guardian: two heat-vision beams from above converge on the point.
function heatVision(x, y) {
  const svg = svgEl('svg', {});
  const eyeY = -40;
  const cx = Math.min(Math.max(x, 60), innerWidth - 60);
  const defs = svgEl('defs', {});
  const f = svgEl('filter', { id: 'glow', x: '-50%', y: '-50%', width: '200%', height: '200%' });
  f.appendChild(svgEl('feGaussianBlur', { stdDeviation: 3 }));
  defs.appendChild(f);
  svg.appendChild(defs);
  [-16, 16].forEach((dx) => {
    svg.appendChild(svgEl('line', { x1: cx + dx, y1: eyeY, x2: x + dx / 6, y2: y, stroke: '#ff2a12', 'stroke-width': 12, opacity: 0.6, filter: 'url(#glow)' }));
    svg.appendChild(svgEl('line', { x1: cx + dx, y1: eyeY, x2: x + dx / 6, y2: y, stroke: '#ff3b1f', 'stroke-width': 4 }));
    svg.appendChild(svgEl('line', { x1: cx + dx, y1: eyeY, x2: x + dx / 6, y2: y, stroke: '#fff1c2', 'stroke-width': 1.5 }));
  });
  svg.appendChild(svgEl('circle', { cx: x, cy: y, r: 22, fill: '#ff3b1f', opacity: 0.75, filter: 'url(#glow)' }));
  svg.appendChild(svgEl('circle', { cx: x, cy: y, r: 5, fill: '#fff8dc' }));
  svg.style.transition = 'opacity .35s ease .35s';
  layer().appendChild(svg);
  requestAnimationFrame(() => { svg.style.opacity = 0; });
  setTimeout(() => svg.remove(), 800);
  // A scorch mark that glows and cools after the beams stop.
  const mark = svgEl('svg', {});
  const ember = svgEl('circle', { cx: x, cy: y, r: 9, fill: '#ffb347', filter: 'url(#glow)' });
  const core = svgEl('circle', { cx: x, cy: y, r: 3, fill: '#fff4c2' });
  const mdefs = svgEl('defs', {});
  const mf = svgEl('filter', { id: 'glow', x: '-100%', y: '-100%', width: '300%', height: '300%' });
  mf.appendChild(svgEl('feGaussianBlur', { stdDeviation: 4 }));
  mdefs.appendChild(mf);
  mark.append(mdefs, ember, core);
  mark.style.transition = 'opacity 1.4s ease .5s';
  layer().appendChild(mark);
  requestAnimationFrame(() => { mark.style.opacity = 0; });
  setTimeout(() => mark.remove(), 2100);
}

// Night Vigilante: a grapple line fires up to the rooftops from where you click.
function grapple(x, y) {
  const svg = svgEl('svg', {});
  const topX = x + (x < innerWidth / 2 ? 60 : -60);
  const line = svgEl('line', { x1: x, y1: y, x2: topX, y2: -10, stroke: '#d7dbe3', 'stroke-width': 2 });
  const len = Math.hypot(topX - x, y + 10);
  line.style.strokeDasharray = len;
  line.style.strokeDashoffset = len;
  line.style.transition = 'stroke-dashoffset .16s cubic-bezier(.2,.8,.3,1)';
  // The hook: three short prongs at the top end of the line.
  const hook = svgEl('g', { transform: `translate(${topX} 6)`, stroke: '#f5c518', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: 0 });
  hook.append(svgEl('path', { d: 'M0 0 L0 14 M0 14 L-9 6 M0 14 L9 6' }));
  hook.style.transition = 'opacity .1s ease .14s';
  const spark = svgEl('circle', { cx: x, cy: y, r: 3, fill: '#f5c518' });
  spark.style.transition = 'r .3s ease, opacity .3s ease';
  svg.append(line, hook, spark);
  svg.style.filter = 'drop-shadow(0 0 4px rgba(245,197,24,.6))';
  svg.style.transition = 'opacity .45s ease .55s';
  layer().appendChild(svg);
  requestAnimationFrame(() => {
    line.style.strokeDashoffset = 0;
    hook.setAttribute('opacity', 1);
    spark.setAttribute('r', 18);
    spark.style.opacity = 0;
    svg.style.opacity = 0;
  });
  setTimeout(() => svg.remove(), 1200);
}

let current = 'console';
export function setEffectsUniverse(u) { current = u; }

// exclude: extra selector for targets that should never fire an effect
// (pages full of controls pass their buttons and panels here).
export function mountEffects({ reduced = false, exclude = '' } = {}) {
  if (reduced) return;
  addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || skip(e.target) || (exclude && e.target.closest(exclude))) return;
    if (current === 'web') shootWeb(e.clientX, e.clientY);
    else if (current === 'sky') heatVision(e.clientX, e.clientY);
    else if (current === 'night') grapple(e.clientX, e.clientY);
  }, { passive: true });

  // Sky Guardian: the altimeter drops as you scroll down through the hero.
  const alt = document.querySelector('[data-alt]');
  const hero = document.querySelector('.hero');
  let altTick = false;
  addEventListener('scroll', () => {
    if (current !== 'sky' || altTick || !alt) return;
    altTick = true;
    requestAnimationFrame(() => {
      if (!hero) { altTick = false; return; }
      const total = hero.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / total));
      alt.textContent = Math.round((30000 - p * 29000) / 100) * 100 + '';
      alt.textContent = Number(alt.textContent).toLocaleString('en-US');
      alt.parentElement.lastChild.textContent = p > 0.02 ? ' ft · descending' : ' ft · climbing';
      altTick = false;
    });
  }, { passive: true });

  // Night Vigilante: the flashlight follows the cursor or finger, and sweeps
  // across the name on its own when nobody is moving it. It is drawn into a
  // small canvas that the browser scales up (the light is soft anyway), so a
  // frame costs a few thousand pixels instead of repainting the whole hero:
  // smooth at 120 Hz on a phone. CSS gradients remain as the fallback.
  const spot = document.querySelector('.spot');
  if (!spot) return; // pages without the hero flashlight
  const cv = document.createElement('canvas');
  cv.className = 'spot__cv';
  const g = cv.getContext && cv.getContext('2d');
  if (g) { spot.append(cv); spot.classList.add('spot--cv'); }
  const Q = 0.5; // canvas pixels per CSS pixel
  // Phones and tablets have no cursor to aim with: a bigger pool and lighter
  // darkness keep the whole name readable while the light sweeps across it.
  const touch = window.matchMedia('(hover: none)').matches;
  const DARK = touch ? [0.42, 0.72, 0.8] : [0.55, 0.9, 0.95];
  let sw = 0, sh = 0;
  const fit = () => {
    sw = spot.clientWidth; sh = spot.clientHeight;
    if (!g || !sw) return;
    cv.width = Math.max(1, Math.round(sw * Q)); cv.height = Math.max(1, Math.round(sh * Q));
  };
  if (g) new ResizeObserver(() => { fit(); last && draw(last[0], last[1]); }).observe(spot);
  let last = null;
  const D = Math.PI / 180;
  function draw(mx, my) {
    last = [mx, my];
    if (!sw) fit();
    const W = cv.width, H = cv.height;
    if (!W || !H) return;
    const r = (touch ? Math.max(120, Math.min(sw, sh) * 0.4) : Math.min(185, Math.max(110, innerWidth * 0.15))) * Q; // desktop matches --r in universes.css
    const x = mx * Q, y = my * Q;
    g.clearRect(0, 0, W, H);
    // darkness, with a clear hole where the light falls
    const m = g.createRadialGradient(x, y, 0, x, y, r * 3);
    m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.24, 'rgba(0,0,0,0)');
    m.addColorStop(0.35, `rgba(0,0,0,${DARK[0]})`); m.addColorStop(0.567, `rgba(0,0,0,${DARK[1]})`); m.addColorStop(1, `rgba(0,0,0,${DARK[2]})`);
    g.fillStyle = m; g.fillRect(0, 0, W, H);
    // the beam: a soft wedge from just below the screen up to the pool
    const ax = W / 2, ay = H * 1.04, dx = x - ax, dy = y - ay, len = Math.hypot(dx, dy);
    if (len > 1) {
      const ang = Math.atan2(dy, dx), spread = Math.atan2(r * 0.8, len);
      const lg = g.createLinearGradient(ax, ay, x, y);
      lg.addColorStop(0, 'rgba(255,228,160,0.034)'); lg.addColorStop(0.5, 'rgba(255,228,160,0.034)'); lg.addColorStop(0.97, 'rgba(255,228,160,0)');
      g.fillStyle = lg;
      // three nested wedges give the edges a soft 3-degree falloff
      for (const extra of [0.25, 1.5, 2.75]) {
        const half = spread + extra * D;
        g.beginPath(); g.moveTo(ax, ay);
        g.lineTo(ax + Math.cos(ang - half) * len * 1.02, ay + Math.sin(ang - half) * len * 1.02);
        g.lineTo(ax + Math.cos(ang + half) * len * 1.02, ay + Math.sin(ang + half) * len * 1.02);
        g.closePath(); g.fill();
      }
    }
    // the warm pool of light, with a brighter rim like a real torch
    const pr = r * 1.02, pg = g.createRadialGradient(x, y, 0, x, y, pr);
    pg.addColorStop(0, 'rgba(255,226,150,0.13)'); pg.addColorStop(0.588, 'rgba(255,214,120,0.06)');
    pg.addColorStop(0.863, 'rgba(255,236,180,0.16)'); pg.addColorStop(1, 'rgba(255,214,120,0)');
    g.fillStyle = pg; g.fillRect(x - pr, y - pr, pr * 2, pr * 2);
  }
  let lastMove = -1e9;
  const aim = (x, y) => {
    const r = spot.getBoundingClientRect();
    const mx = x - r.left;
    const my = y - r.top;
    if (g) { draw(mx, my); return; }
    spot.style.setProperty('--mx', mx + 'px');
    spot.style.setProperty('--my', my + 'px');
    // Aim the beam cone from just below the bottom centre to the light pool.
    const dx = mx - r.width / 2;
    const dy = r.height * 1.04 - my;
    const len = Math.hypot(dx, dy);
    const radius = Math.min(185, Math.max(110, innerWidth * 0.15)); // matches --r in universes.css
    spot.style.setProperty('--len', len + 'px');
    spot.style.setProperty('--ang', (Math.atan2(dx, dy) * 180) / Math.PI + 'deg');
    spot.style.setProperty('--spread', (Math.atan2(radius * 0.8, len) * 180) / Math.PI + 'deg');
  };
  // Pointer events can arrive faster than the screen refreshes: draw once per frame.
  let want = null;
  addEventListener('pointermove', (e) => {
    if (current !== 'night') return;
    lastMove = performance.now();
    want = [e.clientX, e.clientY];
  }, { passive: true });
  const sweep = (t) => {
    requestAnimationFrame(sweep);
    if (current !== 'night' || document.hidden) return;
    if (want) { aim(want[0], want[1]); want = null; return; }
    if (t - lastMove < 2500) return;
    const r = spot.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const k = t / 2600, portrait = r.height > r.width * 1.2; // on a phone the name wraps onto two lines
    aim(r.left + r.width * (0.5 + Math.sin(k) * (portrait ? 0.28 : 0.34)), r.top + r.height * (portrait ? 0.45 + Math.sin(k * 1.7) * 0.12 : 0.36 + Math.sin(k * 1.7) * 0.08));
  };
  requestAnimationFrame(sweep);
}
