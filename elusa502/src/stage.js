/* elusa 502 – „POV: Du riechst zu gut“  ·  Szenen (nutzt lib.js) */
'use strict';
const CREAM = '#F6EEDF', CREAM2 = '#EADBC3', SAND = '#D9C6A6', INKB = '#1d1814', RED = '#FF3B55';
let BOTTLE = { w: 353, h: 944 };

EMO.deadpan = { bl: [2, 4], br: [2, 4], lid: .42, eye: 1, mouth: 'flat' };
EMO.smug = { bl: [-4, 2], br: [-14, -8], lid: .34, eye: 1, mouth: 'smirk' };
EMO.dream = { bl: [-16, -20], br: [-16, -20], lid: .3, eye: 1, mouth: 'smile', happy: .3 };
EMO.wink = { bl: [-10, -6], br: [6, 10], lid: .1, eye: 1, mouth: 'smirk', happy: .2 };
EMO.bliss = { bl: [-18, -22], br: [-18, -22], lid: .9, eye: 1, mouth: 'smile', happy: .4 };

function defs2() {
  return `<defs>
  <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9D9B8"/><stop offset="1" stop-color="#FBEFE0"/></linearGradient>
  <linearGradient id="gNight2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1024"/><stop offset="1" stop-color="#151b33"/></linearGradient>
  <radialGradient id="gLux" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#FFF8EA"/><stop offset=".6" stop-color="${CREAM}"/><stop offset="1" stop-color="${CREAM2}"/></radialGradient>
  <radialGradient id="gGoldSoft"><stop offset="0" stop-color="${GOLD2}" stop-opacity=".9"/><stop offset=".5" stop-color="${GOLD}" stop-opacity=".25"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient>
  <radialGradient id="gScreen"><stop offset="0" stop-color="#bcd4ff" stop-opacity=".6"/><stop offset="1" stop-color="#bcd4ff" stop-opacity="0"/></radialGradient>
  <linearGradient id="gTape" x1="0" x2="1"><stop offset="0" stop-color="#FFD23F"/><stop offset="1" stop-color="#F5B800"/></linearGradient>
  <filter id="fSoft" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#5a4020" flood-opacity=".35"/></filter>
 </defs>`;
}

/* ---------- Figuren ---------- */
function heartEyes(hy, k) {
  if (k <= 0) return '';
  let s = '';
  for (const sd of [-1, 1]) s += `<g transform="translate(${sd * 48},${hy + 4}) scale(${f1(k * (1 + .08 * Math.sin(Date.now ? 0 : 0)))})"><path d="M0 26 C-46 -6 -34 -40 0 -18 C34 -40 46 -6 0 26 Z" fill="#FF3B6B" stroke="#b0123a" stroke-width="3"/><ellipse cx="-12" cy="-14" rx="7" ry="5" fill="#fff" opacity=".7"/></g>`;
  return s;
}
// junger Typ / Kumpel / Busfahrer (Brustbild, Hoodie oder Uniform)
function guy(o) {
  const hy = -640, hood = o.hood || '#3a4356', hoodD = o.hoodD || '#272d3b', hair = o.hair || '#1c140f';
  let s = '';
  if (!o.uniform) s += `<path d="M-150 -462 Q-176 -566 -112 -592 L112 -592 Q176 -566 150 -462 Z" fill="${hoodD}"/>`;
  s += `<path d="M-262 0 L-252 -320 Q-246 -420 -170 -450 L-74 -478 Q0 -432 74 -478 L170 -450 Q246 -420 252 -320 L262 0 Z" fill="${hood}"/>`;
  s += `<path d="M-262 0 L-252 -320 Q-246 -420 -170 -450 L-120 -464 L-150 0 Z" fill="#000" opacity=".12"/>`;
  if (o.uniform) {
    s += `<path d="M-60 -476 L0 -380 L60 -476" fill="#e9eef7"/><path d="M-14 -440 L14 -440 L20 -250 L0 -225 L-20 -250 Z" fill="#20345e"/>`;
    s += `<rect x="120" y="-360" width="70" height="44" rx="6" fill="${GOLD}"/>`;
  } else {
    s += `<path d="M-84 -476 Q0 -406 84 -476" stroke="${hoodD}" stroke-width="24" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M-34 -446 L-42 -322 M34 -446 L42 -312" stroke="#f0f0f4" stroke-width="7" stroke-linecap="round"/>`;
    s += `<path d="M-160 -20 L-128 -190 L128 -190 L160 -20" stroke="${hoodD}" stroke-width="7" fill="none"/>`;
  }
  s += `<rect x="-44" y="${hy + 100}" width="88" height="80" fill="${SKIN}"/><path d="M-44 ${hy + 132} Q0 ${hy + 156} 44 ${hy + 132}" stroke="${SKIN_D}" stroke-width="12" fill="none" opacity=".5"/>`;
  s += `<g transform="rotate(${f1(o.tilt || 0)} 0 ${hy + 120})">`;
  s += `<ellipse cx="-114" cy="${hy + 12}" rx="20" ry="30" fill="${SKIN}"/><ellipse cx="114" cy="${hy + 12}" rx="20" ry="30" fill="${SKIN}"/>`;
  s += `<path d="M-114 ${hy - 20} Q-118 ${hy + 86} -62 ${hy + 116} Q0 ${hy + 142} 62 ${hy + 116} Q118 ${hy + 86} 114 ${hy - 20} Q110 ${hy - 132} 0 ${hy - 134} Q-110 ${hy - 132} -114 ${hy - 20} Z" fill="${SKIN}"/>`;
  if (o.beard) s += `<path d="M-100 ${hy + 40} Q-96 ${hy + 130} 0 ${hy + 140} Q96 ${hy + 130} 100 ${hy + 40} Q80 ${hy + 100} 0 ${hy + 104} Q-80 ${hy + 100} -100 ${hy + 40} Z" fill="${hair}" opacity=".85"/>`;
  if (o.cap) {
    s += `<path d="M-124 ${hy - 40} Q-120 ${hy - 170} 0 ${hy - 176} Q120 ${hy - 170} 124 ${hy - 40} Z" fill="#20345e"/><path d="M-128 ${hy - 44} Q0 ${hy - 70} 168 ${hy - 30} Q170 ${hy - 10} 120 ${hy - 20} L-128 ${hy - 26} Z" fill="#162746"/><rect x="-30" y="${hy - 140}" width="60" height="34" rx="6" fill="${GOLD}"/>`;
  } else if (o.curly) {
    for (let i = 0; i < 11; i++) { const a = Math.PI * (1.02 + i * .096); s += `<circle cx="${f1(Math.cos(a) * 112)}" cy="${f1(hy - 40 + Math.sin(a) * 120)}" r="40" fill="${hair}"/>`; }
    s += `<path d="M-110 ${hy - 50} Q0 ${hy - 150} 110 ${hy - 50} Q60 ${hy - 90} 0 ${hy - 92} Q-60 ${hy - 90} -110 ${hy - 50} Z" fill="${hair}"/>`;
  } else {
    s += `<path d="M-122 ${hy - 4} C-142 ${hy - 112} -92 ${hy - 178} -10 ${hy - 178} C72 ${hy - 192} 142 ${hy - 130} 124 ${hy - 8} C116 ${hy - 58} 102 ${hy - 70} 86 ${hy - 76} L98 ${hy - 112} L62 ${hy - 92} L54 ${hy - 132} L22 ${hy - 98} L-6 ${hy - 136} L-28 ${hy - 98} L-64 ${hy - 124} L-70 ${hy - 86} C-100 ${hy - 72} -114 ${hy - 42} -122 ${hy - 4} Z" fill="${hair}"/>`;
  }
  s += face(o, hy, false);
  s += heartEyes(hy, o.hearts || 0);
  if (o.sniff) for (const k of [0, 1, 2]) s += `<path d="M${-30 + k * 30} ${hy + 18 - 26 - k * 6} q8 -14 0 -26" stroke="#9fb4c9" stroke-width="5" fill="none" opacity="${f1(o.sniff * (.6 + .4 * Math.sin(o.st * 9 + k)))}" stroke-linecap="round"/>`;
  if (o.blush) s += `<ellipse cx="-78" cy="${hy + 54}" rx="24" ry="12" fill="#FF7B8B" opacity="${f1(o.blush * .5)}"/><ellipse cx="78" cy="${hy + 54}" rx="24" ry="12" fill="#FF7B8B" opacity="${f1(o.blush * .5)}"/>`;
  s += `</g>`;
  return `<g transform="translate(${f1(o.x)},${f1(o.y)}) scale(${o.s ?? 1})">${s}</g>`;
}
function grandma(o) {
  const hy = -640, hair = '#d9d6d2';
  let s = '';
  s += `<path d="M-250 0 L-240 -310 Q-232 -410 -160 -440 L-70 -466 Q0 -430 70 -466 L160 -440 Q232 -410 240 -310 L250 0 Z" fill="#8a5a7a"/>`;
  s += `<path d="M-70 -466 L-30 -300 L0 -420 L30 -300 L70 -466" fill="#f3efe9"/><path d="M-60 -440 Q0 -380 60 -440" stroke="#fff" stroke-width="10" fill="none" stroke-dasharray="1 16" stroke-linecap="round"/>`;
  for (let i = 0; i < 4; i++) s += `<circle cx="0" cy="${-280 + i * 70}" r="11" fill="#6a3f5c"/>`;
  s += `<rect x="-40" y="${hy + 100}" width="80" height="80" fill="${SKIN_W}"/>`;
  s += `<g transform="rotate(${f1(o.tilt || 0)} 0 ${hy + 120})">`;
  s += `<circle cx="0" cy="${hy - 150}" r="60" fill="${hair}"/>`;
  s += `<path d="M-108 ${hy - 20} Q-112 ${hy + 84} -58 ${hy + 116} Q0 ${hy + 140} 58 ${hy + 116} Q112 ${hy + 84} 108 ${hy - 20} Q104 ${hy - 128} 0 ${hy - 130} Q-104 ${hy - 128} -108 ${hy - 20} Z" fill="${SKIN_W}"/>`;
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105); s += `<circle cx="${f1(Math.cos(a) * 104)}" cy="${f1(hy - 30 + Math.sin(a) * 108)}" r="34" fill="${hair}"/>`; }
  s += `<path d="M-70 ${hy + 70} q14 8 28 0 M42 ${hy + 70} q14 8 28 0" stroke="${SKIN_WD}" stroke-width="4" fill="none"/>`;
  s += face(o, hy, true);
  s += heartEyes(hy, o.hearts || 0);
  s += `<circle cx="-48" cy="${hy + 4}" r="46" fill="none" stroke="#7a5a3a" stroke-width="6"/><circle cx="48" cy="${hy + 4}" r="46" fill="none" stroke="#7a5a3a" stroke-width="6"/><path d="M-2 ${hy} Q0 ${hy - 8} 2 ${hy}" stroke="#7a5a3a" stroke-width="6"/>`;
  s += `<ellipse cx="-80" cy="${hy + 56}" rx="22" ry="12" fill="#FF7B8B" opacity=".4"/><ellipse cx="80" cy="${hy + 56}" rx="22" ry="12" fill="#FF7B8B" opacity=".4"/>`;
  s += `</g>`;
  return `<g transform="translate(${f1(o.x)},${f1(o.y)}) scale(${o.s ?? 1})">${s}</g>`;
}
const MAIN = { hood: '#2e3a52', hoodD: '#1f2839', hair: '#1c140f' };
const BUDDY = { hood: '#D2793F', hoodD: '#a85a2a', hair: '#5a3a22', curly: true };
const DRIVER = { uniform: true, hood: '#3b5f9a', hoodD: '#2b4777', cap: true, beard: true, hair: '#3a2a20' };

/* ---------- Duftspur (Markenzeichen) ---------- */
function trail(t, pts, k = 1, o = {}) {
  // weicher, goldener Duftfaden entlang einer Kurve (pts: [[x,y],...]), mit Glitzer
  if (k <= .01) return '';
  const N = 60, P = [];
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1) * k, seg_ = u * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(seg_)), f = seg_ - j;
    const x = lerp(pts[j][0], pts[j + 1][0], f) + Math.sin(u * 14 + t * 2.4) * 22 * (o.wob ?? 1), y = lerp(pts[j][1], pts[j + 1][1], f) + Math.cos(u * 11 + t * 2) * 18 * (o.wob ?? 1);
    P.push([x, y]);
  }
  let d = `M${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 1; i < N - 1; i++) d += ` Q${f1(P[i][0])} ${f1(P[i][1])} ${f1((P[i][0] + P[i + 1][0]) / 2)} ${f1((P[i][1] + P[i + 1][1]) / 2)}`;
  let s = `<path d="${d}" stroke="${GOLD2}" stroke-width="34" fill="none" stroke-linecap="round" opacity=".28" filter="url(#fBlur6)"/>`;
  s += `<path d="${d}" stroke="${GOLD}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/><path d="${d}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>`;
  for (let i = 0; i < 20; i++) {
    const sp = (rnd(i * 3) + t * .2) % 1; if (sp > k) continue;
    const p = P[Math.min(N - 1, Math.floor(sp * (N - 1)))], tw = Math.abs(Math.sin(t * 5 + i)), r = 3 + 7 * tw;
    s += `<path d="M${f1(p[0])} ${f1(p[1] - r)} L${f1(p[0] + r * .25)} ${f1(p[1] - r * .25)} L${f1(p[0] + r)} ${f1(p[1])} L${f1(p[0] + r * .25)} ${f1(p[1] + r * .25)} L${f1(p[0])} ${f1(p[1] + r)} L${f1(p[0] - r * .25)} ${f1(p[1] + r * .25)} L${f1(p[0] - r)} ${f1(p[1])} L${f1(p[0] - r * .25)} ${f1(p[1] - r * .25)} Z" fill="#fff8d8" opacity="${f1(.5 + .5 * tw)}"/>`;
  }
  return s;
}

/* ---------- Kulissen ---------- */
function street(t, px = 0) {
  let s = `<rect x="-300" y="-300" width="1680" height="2520" fill="url(#gSky)"/>`;
  s += `<circle cx="${f1(820 + px * .1)}" cy="330" r="90" fill="#FFE4B8"/>`;
  const cols = ['#E9C6A8', '#D9B8C4', '#BFD0C8', '#E8D6A8', '#C9C3E0', '#E4B9A0', '#C7D6E6'];
  s += `<g transform="translate(${f1(px * .35)},0)">`;
  for (let i = -2; i < 9; i++) {
    const bx = i * 170, bh = 520 + rnd(i * 7 + 3) * 420, c = cols[((i % 7) + 7) % 7];
    s += `<rect x="${bx}" y="${1330 - bh}" width="160" height="${bh}" rx="10" fill="${c}"/>`;
    for (let r = 0; r < 6; r++) for (let q = 0; q < 2; q++) if (1330 - bh + 50 + r * 110 < 1250) s += `<rect x="${bx + 28 + q * 64}" y="${1330 - bh + 50 + r * 110}" width="40" height="60" rx="6" fill="#fff" opacity=".55"/>`;
  }
  s += `</g>`;
  s += `<g transform="translate(${f1(px * .7)},0)"><rect x="80" y="900" width="14" height="440" fill="#6b6259"/><ellipse cx="87" cy="900" rx="40" ry="14" fill="#6b6259"/><circle cx="900" cy="1120" r="120" fill="#9fc79a"/><circle cx="980" cy="1180" r="90" fill="#8ab886"/><rect x="930" y="1200" width="20" height="140" fill="#7a6250"/></g>`;
  s += `<rect x="-300" y="1330" width="1680" height="120" fill="#D8CBB8"/><rect x="-300" y="1450" width="1680" height="800" fill="#A09A92"/>`;
  for (let i = -4; i < 12; i++) s += `<rect x="${f1(i * 220 + (px * 1.2 % 220))}" y="1600" width="120" height="16" rx="8" fill="#fff" opacity=".7"/>`;
  return s;
}
function luxe(t) {
  let s = `<rect x="-300" y="-300" width="1680" height="2520" fill="url(#gLux)"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${-200 + i * 260} ${-100 + i * 40} q${200 + i * 20} ${500} ${80} ${1200} t${120} ${900}" stroke="#d9c7a8" stroke-width="${2 + i % 3}" fill="none" opacity=".35"/>`;
  return s;
}
function bottleImg(cx, cy, h, extra = '') {
  const w = h * BOTTLE.w / BOTTLE.h;
  return `<image href="../build/bottle.png" x="${f1(cx - w / 2)}" y="${f1(cy - h / 2)}" width="${f1(w)}" height="${f1(h)}" ${extra}/>`;
}
function hero(t, cx, cy, h, o = {}) {
  let s = `<ellipse cx="${cx}" cy="${f1(cy)}" rx="${f1(h * .8)}" ry="${f1(h * .7)}" fill="url(#gGoldSoft)" opacity="${f1(o.glow ?? .7)}"/>`;
  s += `<ellipse cx="${cx}" cy="${f1(cy + h * .5)}" rx="${f1(h * .26)}" ry="${f1(h * .035)}" fill="#5a4020" opacity=".25"/>`;
  s += bottleImg(cx, cy, h, 'filter="url(#fSoft)"');
  return s;
}

/* ---------- Meme-Effekte ---------- */
// Freeze-Zoom: harter Zoom auf einen Punkt bei der Pointe
function freezeK(t, t0, d = .75) { if (t < t0 || t > t0 + d) return 0; return Math.min(1, (t - t0) / .05) * (1 - seg(t, t0 + d - .12, t0 + d)); }
function boomFx(k) { return k > 0 ? `<rect width="1080" height="1920" fill="#000" opacity="${f1(.18 * k)}"/><rect width="1080" height="1920" fill="url(#gVig)" opacity="${f1(.8 * k)}"/>` : ''; }
function stamp(x, y, txt, k, col = RED, rot = -8, fs = 70) {
  if (k <= 0) return '';
  const sc = lerp(2.2, 1, eOut(k)), w = tw(txt, fs) * 1.08 + 60;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${f1(sc)})" opacity="${f1(clamp(k * 4))}"><rect x="${f1(-w / 2)}" y="${-fs * .78}" width="${f1(w)}" height="${f1(fs * 1.4)}" rx="14" fill="none" stroke="${col}" stroke-width="9"/><text y="${f1(fs * .32)}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${col}">${txt}</text></g>`;
}
function bubble(x, y, txt, k, o = {}) {
  if (k <= 0) return '';
  const fs = o.fs || 46, w = tw(txt, fs) * (o.wf || 1.05) + 70, h = fs * 1.9;
  return `<g transform="translate(${x},${y}) scale(${f1(eBack(k))})"><rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(h / 2)}" fill="${o.bg || '#fff'}" stroke="${INKB}" stroke-width="5"/>${o.tail !== false ? `<path d="M${o.tl || -30} ${f1(h / 2 - 3)} l-22 46 l50 -46 Z" fill="${o.bg || '#fff'}" stroke="${INKB}" stroke-width="5" stroke-linejoin="round"/><rect x="${(o.tl || -30) - 26}" y="${f1(h / 2 - 9)}" width="56" height="10" fill="${o.bg || '#fff'}"/>` : ''}<text y="${f1(fs * .35)}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${o.fg || INKB}">${txt}</text></g>`;
}
function thought(x, y, txt, k) {
  if (k <= 0) return '';
  const sc = eBack(k);
  return `<g transform="translate(${x},${y}) scale(${f1(sc)})"><circle cx="-60" cy="120" r="14" fill="#fff" stroke="${INKB}" stroke-width="4"/><circle cx="-30" cy="84" r="22" fill="#fff" stroke="${INKB}" stroke-width="4"/><ellipse cx="0" cy="0" rx="170" ry="80" fill="#fff" stroke="${INKB}" stroke-width="5"/><text y="20" text-anchor="middle" font-size="58" font-weight="900" fill="${INKB}">${txt}</text></g>`;
}
function emojiPop(x, y, e, k, size = 120) { if (k <= 0) return ''; return `<g transform="translate(${x},${y}) scale(${f1(eBack(k))}) rotate(${f1(Math.sin(k * 6) * 6)})"><text y="${size * .35}" text-anchor="middle" font-size="${size}">${e}</text></g>`; }
const DISC = `<text x="${CX}" y="1512" text-anchor="middle" font-size="22" font-weight="600" fill="${INKB}" opacity=".6">Werbung | Preis &amp; Aktion zum Zeitpunkt der Aufnahme</text>`;
const DISC_W = DISC.replace(`fill="${INKB}"`, 'fill="#fff"');

function burst(t, t0, cx, cy, col, n = 22, R = 260) {
  const dt = t - t0; if (dt < 0 || dt > .7) return '';
  const k = eOut(dt / .7); let s = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r1 = R * k, r0 = R * Math.max(0, k - .35); s += `<path d="M${f1(cx + Math.cos(a) * r0)} ${f1(cy + Math.sin(a) * r0)} L${f1(cx + Math.cos(a) * r1)} ${f1(cy + Math.sin(a) * r1)}" stroke="${col}" stroke-width="${f1(10 * (1 - k) + 2)}" stroke-linecap="round"/>`; }
  return s;
}

/* ---------- Helfer ---------- */
let D = null, CH = null;
function wt(key, occ = 0, fb = null) { const k = norm(key); let c = 0; for (const w of D.words) if (norm(w.word).startsWith(k)) { if (c === occ) return w.start; c++; } return fb; }
function wEnd(key, occ = 0, fb = null) { const k = norm(key); let c = 0; for (const w of D.words) if (norm(w.word).startsWith(k)) { if (c === occ) return w.end; c++; } return fb; }
function blinkAt(t, off = 0) { const p = (t + off) % 3.2; return p < .13 ? Math.sin(p / .13 * Math.PI) : 0; }
const SC = {};

/* e01 – POV: Du riechst zu gut … Problem */
SC.e01 = {
  setup() { D.Gu = wt('gut'); D.Pr = wt('problem'); },
  sfx() { return [{ t: .05, type: 'shimmer', dur: 2 }, { t: D.Pr, type: 'boom' }, { t: D.Pr, type: 'scratch', gain: .35 }]; },
  render(t) {
    const px = -t * 40;
    let w = street(t, px);
    const g = Object.assign({ x: 520, y: 1720, s: 1.0, emo: t < D.Pr ? 'smug' : 'shock', look: t < D.Pr ? [.3, -.2] : [0, 0], blink: t < D.Pr ? blinkAt(t, .6) : 0, tilt: Math.sin(t * 3) * 2 }, MAIN);
    w += trail(t, [[520, 1100], [380, 900], [200, 760], [-100, 700]], seg(t, .2, 1.8));
    w += trail(t + 3, [[560, 1080], [720, 880], [920, 820], [1200, 760]], seg(t, .5, 2.2), { wob: .8 });
    w += guy(g);
    const fk = freezeK(t, D.Pr, D.duration);
    if (fk > 0) w += stamp(CX, 520, '⚠ PROBLEM', seg(t, D.Pr, D.Pr + .2), RED, -6, 80);
    w = cam(w, { z: 1.02 + .03 * t + fk * .45, fx: lerp(540, 520, fk), fy: lerp(980, 1000, fk), r: fk ? -2 : 0 });
    return { world: w, fx: boomFx(fk) + `<text x="70" y="300" font-size="66" font-weight="900" fill="${INKB}" opacity="${f1(1 - fk)}">POV:</text>` };
  },
};

/* e02 – Busfahrer */
SC.e02 = {
  setup() { D.Tr = wt('trägst'); },
  sfx() { return [{ t: 0, type: 'hiss' }, { t: .6, type: 'sniff' }, { t: D.Tr, type: 'boom' }]; },
  render(t) {
    let w = `<rect x="-300" y="-300" width="1680" height="2520" fill="#d9d2c4"/>`;
    // Windschutzscheibe mit Straße
    w += `<clipPath id="ws"><rect x="40" y="300" width="1000" height="560" rx="40"/></clipPath><g clip-path="url(#ws)"><g transform="translate(0,-420) scale(1,.9)">${street(t, -400)}</g></g>`;
    w += `<rect x="40" y="300" width="1000" height="560" rx="40" fill="none" stroke="#3a3f4a" stroke-width="26"/>`;
    w += `<rect x="-100" y="860" width="1300" height="1200" fill="#4a5060"/><rect x="-100" y="860" width="1300" height="30" fill="#2d323d"/>`;
    // Fahrer dreht sich um, Herzaugen
    const turned = seg(t, .4, .9), hk = seg(t, 1.0, 1.4);
    const fk = freezeK(t, D.Tr, D.duration);
    w += guy(Object.assign({ x: 380, y: 1640, s: .95, emo: hk > 0 ? 'dream' : 'neutral', look: [lerp(-.6, .8, turned), 0], blink: 0, tilt: lerp(-4, 8, turned), hearts: eBack(hk) * (1 + .1 * Math.sin(t * 10)), blush: hk }, DRIVER));
    w += `<g transform="translate(170,1560) scale(.75)"><circle r="160" fill="none" stroke="#22262e" stroke-width="30"/><path d="M-150 0 L150 0" stroke="#22262e" stroke-width="22"/></g>`;
    w += trail(t, [[1100, 1100], [900, 980], [640, 960], [420, 1010]], seg(t, 0, .9));
    w += stamp(800, 520, '⏸ BUS', seg(t, .2, .45), RED, 6, 64);
    if (fk > 0) w += emojiPop(700, 760, '😍', seg(t, D.Tr, D.Tr + .25), 140);
    w = cam(w, { z: 1.03 + .03 * t + fk * .5, fx: lerp(540, 380, fk), fy: lerp(980, 1000, fk) });
    return { world: w, fx: boomFx(fk) };
  },
};

/* e03 – Oma an der Kasse */
SC.e03 = {
  setup() { D.Nu = wt('nummer'); D.En = wt('enkelin'); D.Sa = wt('sagt'); D.Si = wt('sie'); },
  sfx() { return [{ t: .05, type: 'beep' }, { t: .5, type: 'beep' }, { t: D.Nu, type: 'pop' }, { t: D.En, type: 'pop' }, { t: D.Si, type: 'boom' }]; },
  render(t) {
    let w = `<rect x="-300" y="-300" width="1680" height="2520" fill="#eef0ea"/>`;
    for (let r = 0; r < 4; r++) { w += `<rect x="-100" y="${380 + r * 170}" width="1300" height="14" fill="#c9ccc4"/>`; for (let i = 0; i < 16; i++) w += `<rect x="${-80 + i * 80 + (r % 2) * 30}" y="${380 + r * 170 - 90 - rnd(i + r * 20) * 30}" width="64" height="${f1(90 + rnd(i + r * 20) * 30)}" rx="6" fill="${['#E86A5A', '#5AA3E8', '#F2C84B', '#7CC47F', '#C27AE0', '#F29B4B'][(i + r) % 6]}" opacity=".85"/>`; }
    // Kassenband + Scanner
    w += `<rect x="-100" y="1250" width="1300" height="800" fill="#cfc8bb"/><rect x="-100" y="1250" width="1300" height="110" fill="#2b2f38"/>`;
    for (let i = 0; i < 14; i++) w += `<rect x="${f1(-100 + ((i * 110 + t * 160) % 1400))}" y="1262" width="8" height="86" fill="#3a3f4a"/>`;
    w += `<rect x="70" y="1050" width="180" height="140" rx="12" fill="#333"/><rect x="88" y="1068" width="144" height="70" rx="6" fill="#7CFFB2" opacity=".7"/><text x="160" y="1116" text-anchor="middle" font-size="34" font-weight="800" fill="#103020">4,99</text>`;
    const fk = freezeK(t, D.Si, D.duration);
    w += grandma({ x: 330, y: 1700, s: .95, emo: t >= D.Sa ? 'wink' : 'dream', look: [.8, -.1], blink: 0, tilt: 5, hearts: t < D.Sa ? eBack(seg(t, .2, .6)) * .9 : 0 });
    // Oma hält Handy hin
    const hk = eBack(seg(t, D.Nu - .25, D.Nu + .15));
    if (hk > 0) w += `<g transform="translate(${f1(lerp(300, 560, hk))},1140) rotate(-12)"><rect x="-70" y="-120" width="140" height="240" rx="22" fill="#222"/><rect x="-60" y="-108" width="120" height="216" rx="14" fill="#f1f3f7"/><text y="-50" text-anchor="middle" font-size="22" font-weight="800" fill="#555">Neuer Kontakt</text><rect x="-44" y="-20" width="88" height="20" rx="6" fill="#ddd"/><text y="70" text-anchor="middle" font-size="50">📱</text></g>`;
    w += guy(Object.assign({ x: 820, y: 1760, s: .85, emo: 'deadpan', look: [-.7, 0], blink: blinkAt(t, .2) }, MAIN));
    w += trail(t, [[820, 1150], [640, 1060], [420, 1040]], seg(t, 0, .8), { wob: .6 });
    w += bubble(300, 560, '„Für meine Enkelin!“ 😇', seg(t, D.En - .05, D.En + .25), { fs: 44, tl: -40 });
    if (fk > 0) w += emojiPop(560, 700, '😏', seg(t, D.Si, D.Si + .25), 150);
    w = cam(w, { z: 1.02 + .02 * t + fk * .55, fx: lerp(540, 330, fk), fy: lerp(990, 1010, fk) });
    return { world: w, fx: boomFx(fk) };
  },
};

/* e04 – Ex schreibt um 2 Uhr nachts */
SC.e04 = {
  setup() { D.Ex = wt('ex'); D.He = wt('hey'); D.Ge = wt('gesehen'); },
  sfx() { return [{ t: D.Ex + .2, type: 'buzz' }, { t: D.He - .05, type: 'ping' }, { t: wEnd('gesehen') + .1, type: 'boom', gain: .7 }]; },
  render(t) {
    let w = `<rect x="-300" y="-300" width="1680" height="2520" fill="url(#gNight2)"/>`;
    for (let i = 0; i < 40; i++) w += `<circle cx="${f1(rnd(i) * 1080)}" cy="${f1(rnd(i * 3) * 700)}" r="${f1(1 + rnd(i * 7) * 2.5)}" fill="#fff" opacity="${f1(.3 + .5 * Math.abs(Math.sin(t * 2 + i)))}"/>`;
    const pk = eOut(seg(t, 0, .5));
    w += `<g transform="translate(${CX},${f1(lerp(1500, 880, pk))}) rotate(${f1(lerp(6, -3, pk))})">`;
    w += `<rect x="-300" y="-560" width="600" height="1120" rx="80" fill="#07080c" stroke="#2c313d" stroke-width="6"/><rect x="-282" y="-542" width="564" height="1084" rx="64" fill="#1b2142"/>`;
    w += `<text y="-330" text-anchor="middle" font-size="150" font-weight="600" fill="#fff">02:00</text><text y="-270" text-anchor="middle" font-size="30" font-weight="600" fill="#cfd6e4">Samstag, 6. Dezember</text>`;
    const nk = seg(t, D.Ex + .15, D.Ex + .5);
    if (nk > 0) w += `<g transform="translate(0,${f1(-120 + (1 - eOut(nk)) * -60)})" opacity="${f1(nk)}"><rect x="-250" y="-70" width="500" height="150" rx="32" fill="#f1f3f7" opacity=".95"/><circle cx="-190" cy="5" r="38" fill="#c0587a"/><text x="-190" y="18" text-anchor="middle" font-size="36">💔</text><text x="-136" y="-18" font-size="30" font-weight="800" fill="#111">Ex</text><text x="-136" y="26" font-size="28" font-weight="600" fill="#333">${t >= D.He ? 'Hey … lange nicht gesehen' : 'schreibt …'}</text></g>`;
    w += `</g>`;
    w += `<ellipse cx="${CX}" cy="900" rx="520" ry="700" fill="url(#gScreen)" opacity=".18"/>`;
    const ek = seg(t, wEnd('gesehen') + .1, wEnd('gesehen') + .35);
    w += emojiPop(780, 520, '👀', ek, 170);
    w = cam(w, { z: 1.0 + .03 * t + (ek > 0 ? .08 : 0), fx: CX, fy: 900 });
    return { world: w, fx: '' };
  },
};

/* e05 – Kumpel riecht an der Jacke */
SC.e05 = {
  setup() { D.Ja = wt('jacke'); D.Ri = wt('riechen'); },
  sfx() { return [{ t: D.Ja, type: 'whoosh', gain: .5 }, { t: D.Ri - .3, type: 'sniff' }, { t: D.Ri + .1, type: 'sniff' }, { t: D.Ri, type: 'boom' }]; },
  render(t) {
    let w = `<rect x="-300" y="-300" width="1680" height="2520" fill="#F3E6D3"/><rect x="-300" y="1300" width="1680" height="900" fill="#d8c5a8"/>`;
    w += `<rect x="740" y="420" width="240" height="320" rx="10" fill="#e9d7bb" stroke="#c9b190" stroke-width="10"/><circle cx="860" cy="580" r="60" fill="#d7c09c"/>`;
    const jk = eOut(seg(t, D.Ja - .2, D.Ja + .4));
    const fk = freezeK(t, D.Ri, D.duration);
    const sniff = t > D.Ri - .4 ? 1 : 0;
    w += guy(Object.assign({ x: 250, y: 1760, s: .8, emo: 'deadpan', look: [.8, 0], blink: blinkAt(t, .4) }, MAIN));
    w += guy(Object.assign({ x: 680, y: 1720, s: 1.0, emo: sniff ? 'bliss' : 'smile', look: [-.4, 0], blink: 0, tilt: sniff ? -8 : 0, sniff, st: t, blush: sniff }, BUDDY));
    // Jacke (Hoodie der Hauptfigur) in den Händen des Kumpels, bis zur Nase
    if (jk > 0) {
      const jx = lerp(300, 670, jk), jy = lerp(1300, 1250 - 20 * sniff, jk);
      w += `<g transform="translate(${f1(jx)},${f1(jy)}) rotate(${f1(lerp(-20, -6, jk))})"><path d="M-130 -70 Q0 -110 130 -70 L150 90 Q0 120 -150 90 Z" fill="${MAIN.hood}"/><path d="M-130 -70 L-210 40 L-160 70 L-120 0" fill="${MAIN.hood}"/><path d="M130 -70 L210 40 L160 70 L120 0" fill="${MAIN.hood}"/><path d="M-40 -80 Q0 -40 40 -80" stroke="${MAIN.hoodD}" stroke-width="12" fill="none"/></g>`;
      w += hand(jx - 120, jy + 20, -20, .9, {}) + hand(jx + 120, jy + 20, 20, .9, {});
    }
    w += trail(t, [[640, 1100], [700, 950], [690, 860]], sniff ? seg(t, D.Ri - .4, D.Ri + .4) : 0, { wob: .5 });
    if (fk > 0) w += emojiPop(880, 640, '🤤', seg(t, D.Ri, D.Ri + .25), 140);
    w = cam(w, { z: 1.03 + .02 * t + fk * .5, fx: lerp(540, 680, fk), fy: lerp(990, 1040, fk) });
    return { world: w, fx: boomFx(fk) };
  },
};

/* e06 – Jeder denkt 200 € */
SC.e06 = {
  setup() { D.Zw = wt('200'); },
  sfx() { return [{ t: .2, type: 'pop' }, { t: .5, type: 'pop' }, { t: .8, type: 'pop' }, { t: D.Zw, type: 'cash' }]; },
  render(t) {
    let w = `<rect x="-300" y="-300" width="1680" height="2520" fill="#F3E6D3"/>`;
    w += guy(Object.assign({ x: 200, y: 1560, s: .55, emo: 'dream', look: [.3, -.3], hearts: .8, blink: 0 }, DRIVER));
    w += grandma({ x: 520, y: 1600, s: .55, emo: 'dream', look: [0, -.3], hearts: .8, blink: 0 });
    w += guy(Object.assign({ x: 830, y: 1560, s: .55, emo: 'bliss', look: [-.3, -.3], blink: 0, blush: 1 }, BUDDY));
    w += thought(220, 640, '200 €?', seg(t, .2, .45)) + thought(560, 470, '250 €?!', seg(t, .5, .75)) + thought(800, 700, '300 €!', seg(t, .8, 1.05));
    const zk = eBack(seg(t, D.Zw - .05, D.Zw + .3));
    if (zk > 0) w += `<g transform="translate(${CX},1170) rotate(-5) scale(${f1(zk)})"><path d="M-220 -80 L170 -80 L240 0 L170 80 L-220 80 Z" fill="${GOLD}" stroke="${INKB}" stroke-width="6"/><circle cx="160" cy="0" r="16" fill="#F3E6D3" stroke="${INKB}" stroke-width="5"/><text x="-30" y="26" text-anchor="middle" font-size="84" font-weight="900" fill="${INKB}">200 €</text></g>`;
    w = cam(w, { z: 1.0 + .03 * t, fx: CX, fy: 960 });
    return { world: w, fx: '' };
  },
};

/* e07 – Bro. Es ist elusa 502. (Reveal) */
SC.e07 = {
  setup() { D.Br = wt('bro'); D.El = wt('elusa'); D.Fz = wt('502'); },
  sfx() { return [{ t: D.Br - .05, type: 'scratch' }, { t: D.El - .1, type: 'mark_reveal' }, { t: D.El - .1, type: 'whoosh' }, { t: D.Fz, type: 'boomsoft' }, { t: D.Fz, type: 'shimmer', dur: 1.5 }]; },
  render(t) {
    let w = '', fx = '';
    if (t < D.El - .1) {
      w += `<rect x="-300" y="-300" width="1680" height="2520" fill="#F3E6D3"/>`;
      w += guy(Object.assign({ x: 520, y: 1780, s: 1.1, emo: 'deadpan', look: [0, 0], blink: 0 }, MAIN));
      w = cam(w, { z: 1.5, fx: 520, fy: 1100 });
      fx += `<rect width="1080" height="1920" fill="#000" opacity=".1"/>`;
    } else {
      const lt = t - (D.El - .1), dk = eOut(seg(lt, 0, .45));
      w += luxe(t);
      w += rays(t, CX, 900, .6 * dk, GOLD, 14);
      w += `<g transform="translate(0,${f1((1 - dk) * -700)})">${hero(t, CX, 900, 820)}</g>`;
      const nk = eBack(seg(t, D.Fz - .05, D.Fz + .3));
      if (nk > 0) w += `<g transform="translate(${CX},380) scale(${f1(nk)})"><text text-anchor="middle" font-family="Cormorant" font-size="190" font-weight="600" fill="${INKB}" letter-spacing="8">502</text><text y="60" text-anchor="middle" font-size="40" font-weight="500" fill="${INKB}" letter-spacing="16">ELUSA · EXTRAIT</text></g>`;
      w += sparkleField(t, 40, .8, 3, [80, 200, 860, 1200]);
      w = cam(w, { z: 1.0 + .03 * lt, fx: CX, fy: 900 });
      fx += flashRect(.7 * (1 - seg(lt, 0, .18)), '#fff');
    }
    return { world: w, fx };
  },
};
function rays(t, cx, cy, k, col = GOLD, n = 14) {
  let s = `<g transform="translate(${cx},${cy}) rotate(${f1(t * 10)})" opacity="${f1(k)}">`;
  for (let i = 0; i < n; i++) s += `<path d="M0 0 L-70 -1200 L70 -1200 Z" fill="${col}" opacity=".12" transform="rotate(${i / n * 360})"/>`;
  return s + `</g>`;
}

/* e08 – Extrait de Parfum, 30 % Duftöl, keine Füllöle */
function card(x, y, icon, l1, l2, k) {
  if (k <= 0) return '';
  const kk = eBack(k);
  return `<g transform="translate(${f1(lerp(x + (x < CX ? -300 : 300), x, eOut(k)))},${y}) scale(${f1(kk)})" opacity="${f1(clamp(k * 3))}" filter="url(#fSoft)"><rect x="-200" y="-90" width="400" height="180" rx="30" fill="#fff"/><text x="-120" y="22" text-anchor="middle" font-size="70">${icon}</text><text x="-60" y="-8" font-size="38" font-weight="900" fill="${INKB}">${l1}</text><text x="-60" y="38" font-size="30" font-weight="600" fill="#6b5a46">${l2}</text></g>`;
}
SC.e08 = {
  setup() { D.Ex = wt('extrait'); D.Dr = wt('30'); D.Fu = wt('füllöle'); },
  sfx() { return [{ t: D.Ex, type: 'pop' }, { t: D.Dr, type: 'pop' }, { t: D.Fu, type: 'pop' }]; },
  render(t) {
    let w = luxe(t) + hero(t, CX, 820, 700, { glow: .55 });
    w += card(290, 1180, '✨', 'Extrait', 'de Parfum', seg(t, D.Ex - .05, D.Ex + .3));
    w += card(700, 1180, '💧', 'bis 30 %', 'Duftöl', seg(t, D.Dr - .05, D.Dr + .3));
    w += card(CX, 380, '🚫', '0 Füllöle', 'nur Duft', seg(t, D.Fu - .05, D.Fu + .3));
    w += trail(t, [[CX, 520], [CX - 160, 360], [CX - 60, 160]], .9, { wob: .7 });
    w = cam(w, { z: 1 + .02 * t, fx: CX, fy: 900 });
    return { world: w, fx: '', subY: 1400 };
  },
};

/* e09 – bis zu 12 Stunden (laut Hersteller) */
SC.e09 = {
  setup() { D.Zw = wt('12'); },
  sfx() { const s = []; for (let x = .2; x < D.Zw; x += .14) s.push({ t: x, type: 'tick' }); s.push({ t: D.Zw, type: 'ding' }); return s; },
  render(t) {
    const k = eIO(seg(t, .2, D.Zw + .1));
    let w = luxe(t) + hero(t, CX, 800, 540, { glow: .5 });
    const R = 360, a = k * 2 * Math.PI * .999;
    w += `<circle cx="${CX}" cy="800" r="${R}" fill="none" stroke="#e6d6bb" stroke-width="22"/>`;
    w += `<path d="M${CX} ${800 - R} A${R} ${R} 0 ${k > .5 ? 1 : 0} 1 ${f1(CX + R * Math.sin(a))} ${f1(800 - R * Math.cos(a))}" stroke="${GOLD}" stroke-width="22" fill="none" stroke-linecap="round"/>`;
    for (let h = 0; h < 12; h++) { const ang = h / 12 * Math.PI * 2; w += `<text x="${f1(CX + Math.sin(ang) * (R + 56))}" y="${f1(800 - Math.cos(ang) * (R + 56) + 14)}" text-anchor="middle" font-size="34" font-weight="800" fill="${h / 12 <= k ? INKB : '#c9b89a'}">${h === 0 ? 12 : h}</text>`; }
    const nk = eBack(seg(t, D.Zw - .05, D.Zw + .3));
    if (nk > 0) w += `<g transform="translate(${CX},290) scale(${f1(nk)})"><rect x="-200" y="-62" width="400" height="104" rx="52" fill="${INKB}"/><text y="10" text-anchor="middle" font-size="54" font-weight="900" fill="${GOLD2}">bis 12 h*</text></g>`;
    w = cam(w, { z: 1 + .02 * t, fx: CX, fy: 900 });
    return { world: w, fx: `<text x="${CX}" y="1520" text-anchor="middle" font-size="24" font-weight="600" fill="${INKB}" opacity=".6">*laut Hersteller</text>`, subY: 1420 };
  },
};

/* e10 – PLOT TWIST: 3 für weniger als 2 */
SC.e10 = {
  setup() { D.Pl = wt('plot'); D.Dr = wt('3'); D.Zw = wt('2'); },
  sfx() { return [{ t: D.Pl - .05, type: 'glitch' }, { t: D.Pl, type: 'mark_twist' }, { t: D.Dr, type: 'whoosh' }, { t: D.Dr + .15, type: 'whoosh' }, { t: D.Dr + .3, type: 'whoosh' }, { t: D.Zw, type: 'boom' }]; },
  render(t) {
    let w = luxe(t), fx = '';
    if (t < D.Dr - .05) w += `<g opacity="${f1(t < D.Pl - .05 ? 1 : .25)}">${hero(t, CX, 860, 640, { glow: .5 })}</g>`;
    const gk = t >= D.Pl - .05 && t < D.Dr;
    if (gk) {
      const jx = (rnd(Math.floor(t * 30)) - .5) * 30;
      for (const [c, dx] of [['#ff2a6d', -10], ['#05d9e8', 10], [INKB, 0]]) w += `<text x="${f1(CX + jx + dx)}" y="900" text-anchor="middle" font-size="170" font-weight="900" fill="${c}" opacity="${c === INKB ? 1 : .7}" letter-spacing="-4">PLOT</text><text x="${f1(CX - jx + dx)}" y="1070" text-anchor="middle" font-size="170" font-weight="900" fill="${c}" opacity="${c === INKB ? 1 : .7}" letter-spacing="-4">TWIST</text>`;
      fx += `<rect width="1080" height="1920" fill="#000" opacity="${f1(.06 + .06 * rnd(Math.floor(t * 30) * 3))}"/>`;
    }
    if (t >= D.Dr - .05) {
      for (let i = 0; i < 3; i++) { const k = eOut(seg(t, D.Dr + i * .15, D.Dr + i * .15 + .35)); if (k <= 0) continue; const x = [260, CX, 730][i]; w += `<g transform="translate(${f1(lerp(1500, x, k))},720) rotate(${f1((i - 1) * 6 * k)})">${hero(t, 0, 0, 520, { glow: .4 })}</g>`; }
      const zk = eBack(seg(t, D.Zw - .05, D.Zw + .3));
      if (zk > 0) w += `<g transform="translate(${CX},1120) scale(${f1(zk)}) rotate(-3)"><rect x="-330" y="-90" width="660" height="180" rx="40" fill="${INKB}"/><text y="34" text-anchor="middle" font-size="96" font-weight="900" fill="${GOLD2}">3 für &lt; 2</text></g>`;
    }
    const sh = shakeXY(t, D.Zw, .3, 16);
    w = cam(w, { z: 1 + .02 * t, fx: CX, fy: 900, sx: sh[0], sy: sh[1] });
    return { world: w, fx: fx + DISC, subY: 1400 };
  },
};

/* e11 – 40 % Rabatt, Versand gratis */
SC.e11 = {
  setup() { D.Vi = wt('40'); D.Gr = wt('gratis'); },
  sfx() { return [{ t: D.Vi, type: 'stamp' }, { t: D.Vi + .02, type: 'cash' }, { t: D.Gr - .4, type: 'truck', dur: 1.2 }]; },
  render(t) {
    let w = luxe(t);
    w += `<g opacity=".45">${hero(t, 300, 820, 420, { glow: .3 })}${hero(t, 780, 820, 420, { glow: .3 })}</g>${hero(t, CX, 780, 520, { glow: .5 })}`;
    w += stamp(CX, 620, '−40 %', seg(t, D.Vi, D.Vi + .2), RED, -10, 150);
    w += burst(t, D.Vi, CX, 620, RED, 20, 380);
    const tk = seg(t, D.Gr - .5, D.Gr + .5);
    if (tk > 0) w += `<g transform="translate(${f1(lerp(-300, 1400, tk))},1180)"><rect x="-150" y="-80" width="200" height="130" rx="14" fill="${INKB}"/><path d="M50 -40 L120 -40 L160 10 L160 50 L50 50 Z" fill="${INKB}"/><circle cx="-90" cy="60" r="28" fill="#555"/><circle cx="110" cy="60" r="28" fill="#555"/><text x="-50" y="0" text-anchor="middle" font-size="28" font-weight="900" fill="${GOLD2}">GRATIS</text></g>`;
    w = cam(w, { z: 1 + .02 * t + .08 * (1 - eOut(seg(t, D.Vi, D.Vi + .3))) * (t >= D.Vi ? 1 : 0), fx: CX, fy: 900 });
    return { world: w, fx: DISC, subY: 1400 };
  },
};

/* e12 – Einen für dich, Tasche, Kumpel (Jacke zurück) */
SC.e12 = {
  setup() { D.Di = wt('dich'); D.Ta = wt('tasche'); D.Ku = wt('kumpel'); D.Zu = wt('zurückgibt'); },
  sfx() { return [{ t: D.Di, type: 'pop' }, { t: D.Ta, type: 'pop' }, { t: D.Ku, type: 'pop' }, { t: D.Zu - .2, type: 'whoosh' }, { t: D.Zu + .25, type: 'boom', gain: .7 }]; },
  render(t) {
    let w = luxe(t);
    const col = (i, t0, lab, extra) => { const k = eBack(seg(t, t0 - .05, t0 + .3)); if (k <= 0) return ''; const x = [230, CX, 760][i]; return `<g transform="translate(${x},0)"><g transform="translate(0,560) scale(${f1(k)})">${hero(t, 0, 0, 420, { glow: .35 })}</g><g transform="translate(0,${i === 1 ? 950 : 870}) scale(${f1(k)})"><rect x="-140" y="-36" width="280" height="72" rx="36" fill="${INKB}"/><text y="11" text-anchor="middle" font-size="29" font-weight="800" fill="${GOLD2}">${lab}</text></g>${extra || ''}</g>`; };
    w += col(0, D.Di, 'für dich', guy(Object.assign({ x: 0, y: 1330, s: .42, emo: 'smug', look: [.3, 0], blink: 0 }, MAIN)));
    w += col(1, D.Ta, 'für die Tasche', `<g transform="translate(0,1170)"><path d="M-110 -40 L110 -40 L130 120 L-130 120 Z" fill="#c9a77a" stroke="${INKB}" stroke-width="5"/><path d="M-60 -40 Q0 -140 60 -40" stroke="${INKB}" stroke-width="10" fill="none"/></g>`);
    const back = seg(t, D.Zu - .25, D.Zu + .25);
    w += col(2, D.Ku, 'für deinen Kumpel', guy(Object.assign({ x: 0, y: 1330, s: .42, emo: back > 0 ? 'neutral' : 'bliss', look: [-.4, 0], blink: 0, blush: back > 0 ? 0 : 1 }, BUDDY)));
    if (back > 0) { const jx = lerp(760, 230, eIO(back)), jy = 1120 - Math.sin(back * Math.PI) * 260; w += `<g transform="translate(${f1(jx)},${f1(jy)}) rotate(${f1(back * 540)}) scale(.5)"><path d="M-130 -70 Q0 -110 130 -70 L150 90 Q0 120 -150 90 Z" fill="${MAIN.hood}"/><path d="M-130 -70 L-210 40 L-160 70 L-120 0" fill="${MAIN.hood}"/><path d="M130 -70 L210 40 L160 70 L120 0" fill="${MAIN.hood}"/></g>`; }
    if (t > D.Zu + .25) w += emojiPop(230, 1000, '🧥✅', seg(t, D.Zu + .25, D.Zu + .5), 90);
    w = cam(w, { z: 1 + .02 * t, fx: CX, fy: 900 });
    return { world: w, fx: DISC, subY: 1420 };
  },
};

/* e13 – Geld zurück */
SC.e13 = {
  setup() { D.Ge = wt('geld'); },
  sfx() { return [{ t: D.Ge, type: 'ding' }]; },
  render(t) {
    let w = luxe(t);
    const k = eBack(seg(t, D.Ge - .1, D.Ge + .3));
    w += `<g transform="translate(${CX},800) scale(${f1(Math.max(.001, k))})" filter="url(#fSoft)"><path d="M0 -260 L220 -180 L220 20 Q220 200 0 290 Q-220 200 -220 20 L-220 -180 Z" fill="${INKB}"/><path d="M0 -220 L180 -154 L180 18 Q180 168 0 246 Q-180 168 -180 18 L-180 -154 Z" fill="none" stroke="${GOLD}" stroke-width="8"/><text y="-30" text-anchor="middle" font-size="96">💸</text><text y="70" text-anchor="middle" font-size="46" font-weight="900" fill="${GOLD2}">GELD</text><text y="124" text-anchor="middle" font-size="46" font-weight="900" fill="${GOLD2}">ZURÜCK</text></g>`;
    // vor dem Schild: Flasche groß in der Mitte + fragendes Emoji, dann wandert sie in die Ecke
    const mv = eIO(seg(t, D.Ge - .25, D.Ge + .2));
    w = luxe(t) + `<g transform="translate(${f1(lerp(CX, 860, mv))},${f1(lerp(860, 1080, mv))})">${hero(t, 0, 0, lerp(700, 300, mv), { glow: lerp(.6, .3, mv) })}</g>` + w.slice(luxe(t).length);
    if (mv < 1) w += emojiPop(780, 470, '🤔', seg(t, .05, .3) * (1 - mv), 150);
    w = cam(w, { z: 1 + .03 * t, fx: CX, fy: 900 });
    return { world: w, fx: DISC, subY: 1400 };
  },
};

/* e14 – Auf eigene Gefahr. Link im Warenkorb. */
SC.e14 = {
  setup() { D.Ge = wt('gefahr'); D.Wk = wt('warenkorb'); },
  sfx() { return [{ t: D.Ge - .1, type: 'siren' }, { t: D.Ge, type: 'stamp' }, { t: D.Wk, type: 'ding' }]; },
  render(t) {
    let w = luxe(t);
    w += hero(t, CX, 860, 760, { glow: .8 });
    w += trail(t, [[CX, 520], [CX + 200, 360], [CX + 80, 160]], 1, { wob: .8 }) + trail(t + 2, [[CX, 520], [CX - 200, 380], [CX - 120, 180]], 1, { wob: .8 });
    const tk = eOut(seg(t, D.Ge - .15, D.Ge + .25));
    const tape = (y, rot, d) => `<g transform="translate(${f1(CX + (1 - tk) * d)},${y}) rotate(${rot})"><rect x="-900" y="-55" width="1800" height="110" fill="url(#gTape)" stroke="${INKB}" stroke-width="6"/>${[...Array(4)].map((_, i) => `<text x="${-840 + i * 560}" y="18" text-anchor="middle" font-size="44" font-weight="900" fill="${INKB}">⚠ AUF EIGENE GEFAHR</text>`).join('')}</g>`;
    if (tk > 0) w += tape(640, -12, -1600) + tape(1080, 9, 1600);
    const ck = eBack(seg(t, D.Wk - .05, D.Wk + .3));
    if (ck > 0) w += `<g transform="translate(${CX},1185) scale(${f1(ck)})"><rect x="-250" y="-62" width="500" height="124" rx="62" fill="${INKB}"/><text y="20" text-anchor="middle" font-size="54" font-weight="900" fill="${GOLD2}">🛒 Warenkorb</text></g>`;
    w = cam(w, { z: 1 + .03 * t, fx: CX, fy: 900 });
    return { world: w, fx: DISC, subY: 1420 };
  },
};

/* ---------- API ---------- */
let SCN = null;
window.setup = function (data) {
  D = JSON.parse(JSON.stringify(data));
  if (data.bottle) BOTTLE = data.bottle;
  SCN = SC[D.id]; SCN.setup.call(SCN);
  CH = buildChunks(D.words || []);
  return true;
};
window.info = function () { return { sfx: SCN.sfx.call(SCN).filter(s => s.t != null && !isNaN(s.t)) }; };
window.renderFrame = function (t) {
  UID = 0;
  const r = SCN.render.call(SCN, t);
  const world = document.getElementById('world');
  world.style.filter = r.sat != null ? `saturate(${r.sat})` : 'none';
  world.innerHTML = defs() + defs2() + r.world;
  document.getElementById('fx').innerHTML = defs() + defs2() + (r.fx || '') + vignette(.35) + grain(t, 40);
  document.getElementById('subs').innerHTML = subtitles(t, D.words || [], CH, r.subY || 1420, D.duration);
  return true;
};
window.guides = on => document.body.classList.toggle('guides', !!on);
