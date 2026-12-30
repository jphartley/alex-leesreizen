// Hunebedden en Stonehenge artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
// The hero moves with GSAP (motion.js); the chapter scenes use only the shared m-* CSS classes.
import { C, SKINS, frame, backdrop, label, sparkle, rays, heart, cloud, treeline, tuft, flower } from '../../art-kit.js';

const slug = 'hunebedden';
const GRANITE = '#9c9989', GRANITE_D = '#706e60', GRANITE_L = '#cfc9b4', GRANITE_DEEP = '#2d2b24';
const SARSEN = '#b6b09a', SARSEN_D = '#898472', SARSEN_L = '#d7d1bb';
const BLUE = '#5e7989', BLUE_D = '#465d6b', BLUE_L = '#8ca6b5';
const HEATHER = ['#b5748a', '#cc8fa4', '#8f586c', '#dfadc0'];
const TUNICS = [C.rust, C.tunic, C.sage, C.gold, '#8f6372', '#7a6850', C.moss];

const f1 = n => +n.toFixed(1);
const at = (x, y, inner, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)})${k !== 1 ? ` scale(${k})` : ''}">${inner}</g>`;
const dim = (op, inner) => `<g opacity="${op}">${inner}</g>`;
const dl = v => v ? ` style="--d:${v}s"` : '';
const cl = (c, d = 0) => c ? ` class="${c}"${dl(d)}` : '';

// ---- Shared Neolithic & landscape helpers -----------------------------------------------------------

// A sculpted glacial erratic boulder centred on (0, 0), w wide and h tall, with sunlit top, shadow belly,
// optional velvet moss cap and pale lichen speckles.
function erratic(w, h, { moss = true, seed = 0, gleam = false } = {}) {
  const rx = f1(w / 2), ry = f1(h / 2);
  const skew = ((seed * 17) % 9 - 4) * .04 * w;
  const body = `M${f1(-rx)} ${f1(ry * .25)}Q${f1(-rx * 1.04)} ${f1(-ry * .78)} ${f1(skew - rx * .25)} ${f1(-ry)}Q${f1(skew + rx * .55)} ${f1(-ry * 1.02)} ${f1(rx * .96)} ${f1(-ry * .32)}Q${f1(rx * 1.06)} ${f1(ry * .55)} ${f1(rx * .55)} ${f1(ry * .92)}Q0 ${f1(ry * 1.05)} ${f1(-rx * .68)} ${f1(ry * .88)}Q${f1(-rx * 1.02)} ${f1(ry * .68)} ${f1(-rx)} ${f1(ry * .25)}Z`;
  const shade = `M${f1(-rx * .82)} ${f1(ry * .52)}Q0 ${f1(ry * .2)} ${f1(rx * .86)} ${f1(-ry * .22)}Q${f1(rx * 1.04)} ${f1(ry * .52)} ${f1(rx * .55)} ${f1(ry * .92)}Q0 ${f1(ry * 1.05)} ${f1(-rx * .68)} ${f1(ry * .88)}Z`;
  const rim = `M${f1(-rx * .82)} ${f1(-ry * .28)}Q${f1(-rx * .52)} ${f1(-ry * .92)} ${f1(skew + rx * .35)} ${f1(-ry * .9)}Q${f1(-rx * .1)} ${f1(-ry * .62)} ${f1(-rx * .82)} ${f1(-ry * .28)}Z`;
  const mossCap = moss
    ? `<path d="M${f1(-rx * .55)} ${f1(-ry * .72)}Q${f1(-rx * .18)} ${f1(-ry * 1.06)} ${f1(rx * .28)} ${f1(-ry * .88)}Q${f1(rx * .52)} ${f1(-ry * .72)} ${f1(rx * .36)} ${f1(-ry * .56)}Q0 ${f1(-ry * .68)} ${f1(-rx * .48)} ${f1(-ry * .52)}Z" fill="#678e59"/>
       <path d="M${f1(-rx * .36)} ${f1(-ry * .78)}Q0 ${f1(-ry * 1.02)} ${f1(rx * .2)} ${f1(-ry * .82)}Q0 ${f1(-ry * .72)} ${f1(-rx * .36)} ${f1(-ry * .78)}Z" fill="#85a86d"/>`
    : '';
  const lichen = `<circle cx="${f1(-rx * .34)}" cy="${f1(ry * .06)}" r="${f1(Math.max(1.4, w * .022))}" fill="#dcd7c2" opacity=".75"/>
    <circle cx="${f1(rx * .28)}" cy="${f1(-ry * .14)}" r="${f1(Math.max(1.2, w * .018))}" fill="#c8ccb0" opacity=".7"/>
    <circle cx="${f1(rx * .12)}" cy="${f1(ry * .26)}" r="${f1(Math.max(1.1, w * .015))}" fill="#dcd7c2" opacity=".6"/>`;
  const shine = gleam
    ? `<path class="hb-gleam" opacity="0" d="M${f1(-rx * .74)} ${f1(-ry * .38)}Q${f1(-rx * .2)} ${f1(-ry * .98)} ${f1(rx * .52)} ${f1(-ry * .74)}" stroke="#ffe9ab" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : '';
  return `<path d="${body}" fill="${GRANITE}"/><path d="${shade}" fill="${GRANITE_D}"/><path d="${rim}" fill="${GRANITE_L}"/>${mossCap}${lichen}${shine}`;
}

// A complete Drenthe hunebed centred on (0, 0) at ground level, with upright draagstenen, dark chamber
// interior, optional side portal and sculpted granite capstones (dekstenen).
function hunebedCluster({ caps = 3, span = 220, h = 76, gleam = false, portal = true } = {}) {
  const half = span / 2;
  let supports = `<ellipse cy="6" rx="${f1(half + 24)}" ry="12" fill="#2b3f2d" opacity=".28"/>
    <rect x="${f1(-half + 14)}" y="${f1(-h * .66)}" width="${f1(span - 28)}" height="${f1(h * .66)}" rx="8" fill="${GRANITE_DEEP}"/>`;
  for (let i = 0; i <= caps; i++) {
    const x = -half + 20 + (span - 40) * (i / caps);
    supports += at(x, -h * .32, `<ellipse rx="18" ry="${f1(h * .34)}" fill="#57554a"/>`);
  }
  supports += at(-half + 10, -h * .3, erratic(34, h * .64, { moss: false, seed: 1 }));
  supports += at(half - 10, -h * .3, erratic(34, h * .64, { moss: false, seed: 2 }));
  for (let i = 0; i < caps; i++) {
    const x = -half + 34 + (span - 68) * (i / Math.max(1, caps - 1));
    if (portal && caps >= 5 && i === Math.floor(caps / 2)) continue;
    supports += at(x, -h * .27, erratic(38, h * .6, { moss: false, seed: i + 3 }));
  }
  let roof = '';
  const cw = (span + 12) / caps;
  for (let i = 0; i < caps; i++) {
    const x = -half + cw * (i + .5) - 6;
    roof += at(x, -h * .76, erratic(cw * 1.08, h * .52, { moss: true, seed: i + 7, gleam }));
  }
  let gate = '';
  if (portal) {
    gate = `<rect x="-20" y="${f1(-h * .52)}" width="40" height="${f1(h * .54)}" rx="4" fill="#23211b"/>`
      + at(-22, -h * .2, erratic(26, h * .5, { moss: false, seed: 11 }))
      + at(22, -h * .2, erratic(26, h * .5, { moss: false, seed: 12 }))
      + at(0, -h * .52, erratic(62, h * .3, { moss: true, seed: 13, gleam }));
  }
  return `${supports}${roof}${gate}`;
}

// A silver birch tree standing on (x, y), h tall, with white bark, dark lenticels and airy green leaves.
function birch(x, y, h, cls = '', d = 0) {
  const marks = [.18, .31, .44, .58, .7].map((t, i) => `<path d="M${i % 2 ? -2.5 : -.5} ${f1(-h * t)}h3.5" stroke="#585046" stroke-width="1.6" stroke-linecap="round"/>`).join('');
  const crown = `<ellipse cx="-16" cy="${f1(-h * .76)}" rx="22" ry="15" fill="#6b8d5c"/>
    <ellipse cx="18" cy="${f1(-h * .73)}" rx="21" ry="14" fill="#5d7f52"/>
    <ellipse cx="0" cy="${f1(-h * .9)}" rx="26" ry="19" fill="#81a16b"/>
    <ellipse cx="-8" cy="${f1(-h * .95)}" rx="16" ry="12" fill="#9bb472"/>
    <ellipse cx="12" cy="${f1(-h * .84)}" rx="15" ry="11" fill="#769865"/>`;
  return at(x, y, `<g${cl(cls, d)}>
    <path d="M-3.5 0Q-2 ${f1(-h * .45)} -1 ${f1(-h * .82)}H3Q4 ${f1(-h * .45)} 4.5 0Z" fill="#f1ece0"/>
    <path d="M1 ${f1(-h * .82)}H3Q4 ${f1(-h * .45)} 4.5 0H1.5Z" fill="#d6ceba"/>
    <path d="M-1 ${f1(-h * .66)}L-16 ${f1(-h * .76)}M2 ${f1(-h * .62)}L17 ${f1(-h * .73)}" stroke="#dfd8c6" stroke-width="2.6" stroke-linecap="round"/>
    ${marks}${crown}</g>`);
}

// A blooming purple-rose Drenthe heather cushion on (x, y), scaled by k.
function heather(x, y, k = 1, cls = '', d = 0) {
  const dots = [[-18, -7, 0], [-11, -12, 1], [-3, -9, 2], [5, -13, 0], [13, -10, 3], [20, -6, 1], [-7, -5, 3], [9, -6, 2]]
    .map(([cx, cy, ci]) => `<circle cx="${cx}" cy="${cy}" r="4.2" fill="${HEATHER[ci]}"/>`).join('');
  return at(x, y, `<g${cl(cls, d)}><path d="M-26 0Q-22 -11 -8 -9Q2 -14 12 -9Q24 -10 26 0Z" fill="#56764f"/>${dots}</g>`, k);
}

// A Neolithic Funnel Beaker (trechterbeker) standing on (0, 0), about 54 tall at k = 1.
function funnelBeaker(x, y, k = 1) {
  const grooves = [-11, -7, -3.5, 0, 3.5, 7, 11].map(gx => `<path d="M${gx} -27Q${f1(gx * 1.12)} -15 ${f1(gx * .7)} -5" stroke="#73452b" stroke-width="1.2" fill="none" opacity=".75"/>`).join('');
  return at(x, y, `<ellipse cy="1" rx="14" ry="3.5" fill="#2c3a2b" opacity=".25"/>
    <path d="M-9 0Q-19 -12 -15 -26Q-11 -31 -12 -36L-18 -52H18L12 -36Q11 -31 15 -26Q19 -12 9 0Z" fill="#c38158"/>
    <path d="M2 -52H18L12 -36Q11 -31 15 -26Q19 -12 9 0H1Q7 -14 5 -28Q3 -35 6 -52Z" fill="#9c613e" opacity=".7"/>
    <path d="M-13 -49L-9 -35Q-12 -22 -7 -5" stroke="#e2a57d" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".65"/>
    <ellipse cy="-52" rx="18" ry="3.4" fill="#8a5334"/><ellipse cy="-52" rx="14.5" ry="2.1" fill="#593521"/>
    <path d="M-14 -45H14M-12.5 -39H12.5" stroke="#6e4128" stroke-width="1.3"/>
    <path d="M-13 -42l3-2.5 3 2.5 3-2.5 3 2.5 3-2.5 3 2.5 3-2.5 3 2.5" stroke="#6e4128" stroke-width="1.2" fill="none"/>
    ${grooves}`, k);
}

// A Neolithic timber-and-daub longhouse standing on (x, y), scaled by k, with golden thatch and smoke.
function longhouse(x, y, k = 1, smokeCls = '') {
  const posts = [-44, -28, -12, 12, 28, 44].map(px => `<rect x="${px - 2}" y="-30" width="4" height="30" fill="#75553a"/>`).join('');
  const reed = [-38, -22, -6, 10, 26, 42].map(rx => `<path d="M${rx} -58L${rx - 12} -28" stroke="#b38d4f" stroke-width="1.3" opacity=".65"/>`).join('');
  const puffs = smokeCls
    ? [0, 1, 2, 3].map(i => `<circle class="${smokeCls}" cx="${-8 - i * 3}" cy="${-74 - i * 11}" r="${4.5 + i * 1.5}" fill="#f5efe0" opacity="0"/>`).join('')
    : '';
  return at(x, y, `<ellipse cy="2" rx="64" ry="7" fill="#3b543a" opacity=".24"/>
    ${puffs}
    <rect x="-50" y="-30" width="100" height="30" fill="#dfd0b3"/>
    <rect x="16" y="-30" width="34" height="30" fill="#cbbba0"/>
    ${posts}
    <path d="M-50 -16H50" stroke="#8a6849" stroke-width="2.2"/>
    <path d="M-8 0V-19Q0 -24 8 -19V0Z" fill="#463121"/>
    <path d="M-5 0V-16Q0 -20 5 -16V0Z" fill="#e9ad57" opacity=".75"/>
    <path d="M-60 -27L-36 -64H36L60 -27Z" fill="#cca665"/>
    <path d="M8 -64H36L60 -27H18Z" fill="#aa864b"/>
    ${reed}
    <path d="M-39 -64H39" stroke="#7d5c3e" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-36 -62l-5-7M-36 -62l5-7M36 -62l-5-7M36 -62l5-7" stroke="#7d5c3e" stroke-width="2.2" stroke-linecap="round"/>`, k);
}

// A Neolithic villager standing on (0, 0), ~56 tall at k = 1.
function villager({ skin = SKINS[0], tunic = C.rust, hair = C.hair, mode = 'stand', flip = 1, longHair = false } = {}) {
  const bodyLean = mode === 'pull' ? -18 : mode === 'push' ? 16 : 0;
  const arms = mode === 'pull'
    ? `<path d="M-4 -34L18 -30M2 -31L22 -26" stroke="${skin}" stroke-width="4.2" stroke-linecap="round"/>`
    : mode === 'push'
    ? `<path d="M4 -34L22 -40M2 -29L21 -33" stroke="${skin}" stroke-width="4.2" stroke-linecap="round"/>`
    : mode === 'basket'
    ? `<path d="M-6 -34Q-14 -24 -6 -20M6 -34Q15 -25 10 -20" stroke="${skin}" stroke-width="4" fill="none" stroke-linecap="round"/>
       <path d="M-3 -24H15L12 -13H0Z" fill="#c59b61"/><path d="M-2 -24Q6 -30 14 -24" fill="#e5c365"/>`
    : `<path d="M-8 -34Q-13 -24 -9 -17M8 -34Q13 -24 9 -17" stroke="${skin}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const legs = mode === 'pull'
    ? `<path d="M-5 -14L-13 0M5 -14L12 -1" stroke="#5a4738" stroke-width="5" stroke-linecap="round"/>`
    : mode === 'push'
    ? `<path d="M-5 -14L-14 0M5 -14L11 0" stroke="#5a4738" stroke-width="5" stroke-linecap="round"/>`
    : `<path d="M-4.5 -14V0M4.5 -14V0" stroke="#5a4738" stroke-width="5" stroke-linecap="round"/>`;
  return `<g transform="scale(${flip} 1)">
    <ellipse cy="1" rx="11" ry="3" fill="#2c3e2d" opacity=".22"/>
    ${legs}
    <g transform="rotate(${bodyLean} 0 -14)">
      ${longHair ? `<path d="M-8 -44Q-11 -29 -6 -27H6Q11 -29 8 -44Z" fill="${hair}"/>` : ''}
      <path d="M-9 -36Q0 -40 9 -36L12 -13H-12Z" fill="${tunic}"/>
      <path d="M-10.5 -23H10.5" stroke="#6d4f37" stroke-width="2.6"/>
      <circle cy="-45" r="8" fill="${skin}"/>
      <path d="M-8.5 -46Q-8 -55 0 -55Q8.5 -55 8.5 -46Q3 -50 -8.5 -46Z" fill="${hair}"/>
      <circle cx="3" cy="-45" r="1.1" fill="${C.ink}"/>
      ${arms}
    </g></g>`;
}

// A Stonehenge sarsen trilithon (two weathered uprights + horizontal lintel) centred on (0, 0) at ground.
function sarsenTrilithon(w, h, { rimGlow = false, dark = false } = {}) {
  const uw = w * .28, gap = w * .24, lh = h * .21, uh = h - lh;
  const f = dark ? '#475048' : SARSEN, d = dark ? '#343b35' : SARSEN_D, l = rimGlow ? '#f5cf84' : SARSEN_L;
  const lx = -gap / 2 - uw, rx = gap / 2;
  return `<rect x="${f1(lx)}" y="${f1(-uh)}" width="${f1(uw)}" height="${f1(uh)}" rx="2.5" fill="${f}"/>
    <rect x="${f1(lx + uw * .68)}" y="${f1(-uh)}" width="${f1(uw * .32)}" height="${f1(uh)}" fill="${d}"/>
    <rect x="${f1(rx)}" y="${f1(-uh)}" width="${f1(uw)}" height="${f1(uh)}" rx="2.5" fill="${f}"/>
    <rect x="${f1(rx + uw * .68)}" y="${f1(-uh)}" width="${f1(uw * .32)}" height="${f1(uh)}" fill="${d}"/>
    ${rimGlow ? `<path d="M${f1(lx + uw)} ${f1(-uh)}V0M${f1(rx)} ${f1(-uh)}V0" stroke="${l}" stroke-width="2.4"/>` : `<path d="M${f1(lx + 1.5)} ${f1(-uh)}V0M${f1(rx + 1.5)} ${f1(-uh)}V0" stroke="${l}" stroke-width="2" opacity=".7"/>`}
    <rect x="${f1(-w / 2 - 3)}" y="${f1(-h)}" width="${f1(w + 6)}" height="${f1(lh)}" rx="3" fill="${f}"/>
    <rect x="${f1(w * .22)}" y="${f1(-h)}" width="${f1(w * .28 + 3)}" height="${f1(lh)}" rx="2" fill="${d}"/>
    <path d="M${f1(-w / 2 - 1)} ${f1(-h + 1.5)}H${f1(w / 2 + 1)}" stroke="${l}" stroke-width="2.4"/>`;
}

// A smaller Welsh bluestone pillar standing on (x, y), h tall, with pale dolerite speckles.
function bluestone(x, y, w, h, dark = false) {
  const f = dark ? '#3d4c56' : BLUE, d = dark ? '#2d3941' : BLUE_D, l = dark ? '#7c96a4' : BLUE_L;
  return at(x, y, `<path d="M${f1(-w / 2)} 0L${f1(-w * .43)} ${f1(-h + 4)}Q0 ${f1(-h - 2)} ${f1(w * .43)} ${f1(-h + 4)}L${f1(w / 2)} 0Z" fill="${f}"/>
    <path d="M${f1(w * .14)} ${f1(-h + 2)}L${f1(w * .43)} ${f1(-h + 4)}L${f1(w / 2)} 0H${f1(w * .16)}Z" fill="${d}"/>
    <path d="M${f1(-w * .42)} ${f1(-h + 4)}Q0 ${f1(-h - 1)} ${f1(w * .2)} ${f1(-h + 2)}" stroke="${l}" stroke-width="1.6" fill="none"/>
    <circle cx="${f1(-w * .14)}" cy="${f1(-h * .62)}" r="1.1" fill="#d3e3ea" opacity=".75"/>
    <circle cx="${f1(w * .08)}" cy="${f1(-h * .36)}" r="1" fill="#d3e3ea" opacity=".7"/>
    <circle cx="${f1(-w * .1)}" cy="${f1(-h * .22)}" r=".9" fill="#d3e3ea" opacity=".65"/>`);
}

// ---- Hero & Chapter 1: Neolithic settlement, Stonehenge ridge & Drenthe hunebed ---------------------

function neolithicHero(id) {
  const p = `${slug}-${id}`;
  const distCircle = at(532, 264, `
    ${sarsenTrilithon(30, 34, { rimGlow: true, dark: true })}
    ${at(-36, 3, sarsenTrilithon(24, 27, { rimGlow: true, dark: true }))}
    ${at(36, 3, sarsenTrilithon(24, 27, { rimGlow: true, dark: true }))}
    <rect x="-58" y="-19" width="7" height="22" rx="1.5" fill="#475048"/>
    <rect x="51" y="-19" width="7" height="22" rx="1.5" fill="#475048"/>`);

  let wheat = `<path d="M342 426Q430 416 518 428L508 442Q430 434 350 440Z" fill="#c8a458"/>`;
  for (let i = 0; i < 22; i++) {
    const wx = 352 + i * 7.4, wy = 432 + (i % 3) * 2.5, wh = 20 + (i % 4) * 3;
    wheat += at(wx, wy, `<g class="hb-wheat"><path d="M0 0Q2 ${f1(-wh * .55)} 4 ${-wh}" stroke="#d9b45a" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="4" cy="${-wh - 2}" rx="2.3" ry="5" transform="rotate(12 4 ${-wh - 2})" fill="#ecd07a"/></g>`);
  }
  let fence = `<path d="M340 436H522M340 441H522" stroke="#856345" stroke-width="1.8"/>`;
  for (let x = 344; x <= 520; x += 16) fence += `<path d="M${x} 445V431" stroke="#6c4e35" stroke-width="2.2" stroke-linecap="round"/>`;

  const cow = (x, y, coat, k = 1, flip = 1) => at(x, y, `<g transform="scale(${flip} 1)">
    <ellipse cy="1" rx="16" ry="3" fill="#3a5238" opacity=".22"/>
    <path d="M-11 -9V0M-6 -9V0M7 -9V0M12 -9V0" stroke="#5b4332" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cy="-12" rx="15" ry="8.5" fill="${coat}"/>
    <ellipse cx="15" cy="-14" rx="6.5" ry="5" fill="${coat}"/>
    <path d="M16 -18Q19 -24 23 -21M13 -18Q10 -23 7 -20" stroke="#efe6cf" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="17.5" cy="-15" r="1" fill="${C.ink}"/></g>`, k);

  const bird = (x, y, k = 1) => at(x, y, `<g class="hb-bird"><path class="hb-wing" d="M-8 0Q-4 -5 0 0Q4 -5 8 0" stroke="#5e6b63" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>`, k);

  const stoneAxe = at(272, 616, `<path d="M-18 4L18 -8" stroke="#8a6544" stroke-width="5" stroke-linecap="round"/>
    <path d="M4 -14L17 -18Q23 -9 16 1L3 -2Z" fill="#8f968b"/><path d="M14 -17L19 -16Q23 -9 17 0" stroke="#cfd5c9" stroke-width="1.8" fill="none"/>
    <path d="M2 -11L8 -1M6 -12L2 0" stroke="#63462d" stroke-width="1.6"/>`);

  return `<svg data-scene="hunebedden" viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panorama van de nieuwe steentijd in Europa: op een verre heuvelkam schijnt de ochtendzon door de stenen poorten van Stonehenge. In het groene dal staan huizen van hout en leem met rieten daken, rijp graan en grazend vee. Vooraan op de bloeiende heide ligt een groot bemost hunebed met een trechterbeker en een stenen bijl">
  <defs>
    <linearGradient id="${p}-sky" x2="0" y2="1">
      <stop stop-color="#bdd0c9"/><stop offset=".42" stop-color="#e3dfc7"/><stop offset=".78" stop-color="#f5deb0"/><stop offset="1" stop-color="#f7ca90"/>
    </linearGradient>
    <radialGradient id="${p}-halo">
      <stop stop-color="#fff5cf" stop-opacity=".95"/><stop offset=".38" stop-color="#fbdca0" stop-opacity=".55"/><stop offset="1" stop-color="#f6c982" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-beam" x2="0" y2="1">
      <stop stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#f7dda0" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${p}-heath" x2="0" y2="1">
      <stop stop-color="#6f8f5f"/><stop offset=".52" stop-color="#4b6c46"/><stop offset="1" stop-color="#2d4732"/>
    </linearGradient>
  </defs>

  <rect width="720" height="320" fill="url(#${p}-sky)"/>
  <circle class="hb-sun" cx="532" cy="242" r="128" fill="url(#${p}-halo)"/>
  <circle cx="532" cy="242" r="28" fill="#f9dc94"/><circle cx="532" cy="242" r="19" fill="#fff3cc"/>

  ${cloud(168, 108, 1.05, 'hb-cloud')}${cloud(372, 82, .74, 'hb-cloud')}${cloud(646, 136, .66, 'hb-cloud')}
  ${bird(252, 152, .95)}${bird(282, 166, .78)}${bird(612, 178, .85)}

  <g class="hb-layer">
    <path d="M-10 292Q120 256 260 278Q390 296 470 264Q532 246 604 266Q672 284 730 272V370H-10Z" fill="#9cb1a2"/>
    <path d="M350 326Q448 258 532 258Q616 258 730 318V370H350Z" fill="#7c947b"/>
    ${distCircle}
    <g class="hb-beam" opacity=".35">
      <path d="M518 256L458 346H494L526 258ZM532 256L516 348H552L538 256ZM546 256L574 346H608L552 258Z" fill="url(#${p}-beam)"/>
    </g>
  </g>

  <g class="hb-layer">
    ${treeline(368, 326, 26, '#5c7e5d', '', -20, 390)}
    <path d="M-10 356Q180 332 370 354Q550 374 730 346V520H-10Z" fill="#8dab72"/>
    <path d="M-10 416Q220 388 450 414Q610 432 730 406V540H-10Z" fill="#789862"/>
    <path d="M265 390Q246 418 278 446Q308 472 272 508H302Q334 470 298 442Q268 416 276 390Z" fill="#e2cfa9" opacity=".78"/>
    ${longhouse(144, 404, .92, 'hb-puff')}
    ${longhouse(268, 390, .74, 'hb-puff')}
    ${wheat}${fence}
    ${cow(566, 422, '#9e6c4d', .95, -1)}${cow(620, 432, '#dfd3bd', .84, -1)}
    ${at(324, 434, villager({ skin: SKINS[0], tunic: C.tunic, hair: C.hair }), .52)}
    ${flower(492, 464, C.cream)}${flower(538, 458, '#f5d98e')}
  </g>

  <g class="hb-layer">
    <path d="M-10 498Q160 462 356 484Q548 506 730 474V770H-10Z" fill="url(#${p}-heath)"/>
    <ellipse cx="430" cy="566" rx="228" ry="38" fill="#dcc8a0" opacity=".48"/>
    ${birch(58, 536, 178, 'hb-tree')}${birch(678, 522, 146, 'hb-tree')}
    ${heather(112, 548, 1.05)}${heather(622, 548, 1.1)}${heather(566, 616, 1.25)}${heather(148, 636, 1.2)}
    ${tuft(92, 594, '#5a8054', 'hb-tuft')}${tuft(648, 598, '#5a8054', 'hb-tuft')}${tuft(336, 634, '#4e7349', 'hb-tuft')}
    ${at(454, 566, hunebedCluster({ caps: 3, span: 236, h: 86, gleam: true, portal: true }))}
    ${at(228, 618, erratic(88, 28, { moss: false, seed: 5 }))}
    ${funnelBeaker(216, 606, .78)}
    ${stoneAxe}
    ${at(154, 608, villager({ skin: SKINS[4], tunic: C.rust, hair: '#4d3524', mode: 'basket', longHair: true }), 1.18)}
    ${heather(446, 648, 1.35)}${heather(296, 662, 1.15)}
  </g>
  </svg>`;
}

// ---- Chapter 2: Types of Neolithic monuments & communal stone-raising -------------------------------

function monumentTypes() {
  const p = `${slug}-types`;
  const archPath = cx => `M${cx - 92} 252V138Q${cx - 92} 66 ${cx} 66Q${cx + 92} 66 ${cx + 92} 138V252Z`;

  const arch0 = `<g clip-path="url(#${p}-a0)">
    <rect x="46" y="62" width="196" height="194" fill="url(#${p}-sky)"/>
    <path d="M46 196Q144 182 242 196V256H46Z" fill="#7d9d66"/>
    <path d="M62 216Q144 128 226 216Z" fill="#688a56"/>
    <path d="M74 216Q144 140 210 216" stroke="#85a66d" stroke-width="3" fill="none" opacity=".6"/>
    <rect x="118" y="180" width="52" height="36" rx="3" fill="${GRANITE_DEEP}"/>
    ${at(118, 198, erratic(24, 34, { moss: false, seed: 1 }))}
    ${at(170, 198, erratic(24, 34, { moss: false, seed: 2 }))}
    ${at(144, 176, erratic(74, 24, { moss: true, seed: 4 }))}
    ${[-56, -34, 34, 56].map((dx, i) => at(144 + dx, 215, erratic(15, 14, { moss: false, seed: i }))).join('')}
    ${heather(88, 236, .68)}${heather(202, 238, .65)}
  </g>`;

  const menhir = (x, y, w, h, s) => at(x, y, `<ellipse cy="2" rx="${f1(w * .7)}" ry="3" fill="#3a5239" opacity=".25"/>
    <path d="M${f1(-w / 2)} 0L${f1(-w * .38)} ${f1(-h + 6)}Q0 ${f1(-h - 4)} ${f1(w * .36)} ${f1(-h + 8)}L${f1(w / 2)} 0Z" fill="${GRANITE}"/>
    <path d="M${f1(w * .1)} ${f1(-h + 4)}L${f1(w * .36)} ${f1(-h + 8)}L${f1(w / 2)} 0H${f1(w * .14)}Z" fill="${GRANITE_D}"/>
    <path d="M${f1(-w * .36)} ${f1(-h + 6)}Q0 ${f1(-h - 2)} ${f1(w * .12)} ${f1(-h + 4)}" stroke="${GRANITE_L}" stroke-width="1.8" fill="none"/>
    ${s ? `<circle cx="0" cy="${f1(-h * .45)}" r="1.5" fill="#dcd7c2"/>` : ''}`);
  const arch1 = `<g clip-path="url(#${p}-a1)">
    <rect x="264" y="62" width="196" height="194" fill="url(#${p}-sky)"/>
    <circle cx="394" cy="118" r="18" fill="#f8de9c" opacity=".85"/>
    <path d="M264 176Q360 162 456 176V256H264Z" fill="#89a770"/>
    <path d="M264 202Q360 190 456 204V256H264Z" fill="#6f8f5b"/>
    ${[[-64, 178, 8, 22], [-38, 175, 8, 24], [-14, 174, 8, 25], [14, 174, 8, 25], [38, 175, 8, 24], [64, 178, 8, 22]]
      .map(([dx, y, w, h], i) => menhir(360 + dx, y, w, h, i % 2)).join('')}
    ${menhir(304, 236, 22, 68, 1)}${menhir(346, 220, 16, 48, 0)}${menhir(382, 220, 16, 50, 1)}${menhir(420, 238, 22, 72, 0)}
  </g>`;

  const tinyDots = [[-18, -4, C.rust], [-6, -9, C.tunic], [8, -8, C.gold], [18, -2, C.sage], [-10, 6, '#8f6372'], [6, 7, C.rust], [0, -1, C.cream]]
    .map(([dx, dy, c]) => `<circle cx="${576 + dx}" cy="${184 + dy}" r="3.2" fill="${c}"/><circle cx="${576 + dx}" cy="${179 + dy}" r="2.1" fill="${SKINS[0]}"/>`).join('');
  const arch2 = `<g clip-path="url(#${p}-a2)">
    <rect x="480" y="62" width="196" height="194" fill="url(#${p}-sky)"/>
    <path d="M480 132Q576 122 672 132V256H480Z" fill="#84a36d"/>
    <ellipse cx="576" cy="186" rx="74" ry="42" fill="#e6dac0"/>
    <ellipse cx="576" cy="186" rx="60" ry="33" fill="#637b52"/>
    <ellipse cx="576" cy="186" rx="48" ry="25" fill="#89a770"/>
    <rect x="566" y="138" width="20" height="22" fill="#89a770"/>
    <rect x="566" y="208" width="20" height="22" fill="#89a770"/>
    ${tinyDots}
  </g>`;

  // Pullers stand along the slope of the rope so every hand grips the rope cleanly
  const pullers = [128, 182, 236, 290, 344].map((x, i) => {
    const ropeY = 458 + (418 - x) / (418 - 108) * (546 - 458);
    return at(x - 16, ropeY + 32, `<g class="m-bob"${dl(-i * .35)}>${villager({ skin: SKINS[i % 6], tunic: TUNICS[i], hair: i % 2 ? C.hair : '#3b2c22', mode: 'pull', longHair: i % 2 === 1 })}</g>`, 1.06);
  }).join('');
  const pushers = [556, 594].map((x, i) =>
    at(x, 566 + i * 5, `<g class="m-bob"${dl(-1 - i * .4)}>${villager({ skin: SKINS[(i + 3) % 6], tunic: TUNICS[i + 5], hair: '#4a3525', mode: 'push', flip: -1 })}</g>`, 1.04)).join('');

  const fire = at(638, 562, `
    <circle class="m-pulse" cy="-14" r="30" fill="url(#${p}-fire)"/>
    <path d="M-12 2L10 -4M-10 -4L12 2" stroke="#6d4c33" stroke-width="4" stroke-linecap="round"/>
    <g class="m-flicker"><path d="M0 0Q-9 -7 -6 -18Q-2 -26 0 -32Q3 -25 6 -18Q9 -7 0 0Z" fill="#eb9b42"/><path d="M0 -1Q-5 -5 -3 -13Q0 -20 3 -13Q5 -5 0 -1Z" fill="#fce19c"/></g>`);

  const defs = `<clipPath id="${p}-a0"><path d="${archPath(144)}"/></clipPath>
    <clipPath id="${p}-a1"><path d="${archPath(360)}"/></clipPath>
    <clipPath id="${p}-a2"><path d="${archPath(576)}"/></clipPath>
    <clipPath id="${p}-panel"><rect x="44" y="316" width="632" height="296" rx="16"/></clipPath>
    <linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#c6d7d2"/><stop offset=".65" stop-color="#ebe4cc"/><stop offset="1" stop-color="#f4dfb5"/></linearGradient>
    <radialGradient id="${p}-fire"><stop stop-color="#ffe29a" stop-opacity=".75"/><stop offset=".5" stop-color="#f5c068" stop-opacity=".3"/><stop offset="1" stop-color="#f5c068" stop-opacity="0"/></radialGradient>`;

  return frame('Drie boogvensters tonen soorten neolithische monumenten: een hunebed onder een heuvel van aarde, rijen menhirs en een ronde greppel met een wal. Daaronder trekken en duwen zeven gewone mensen uit verschillende dorpen samen met touwen en houten palen een grote steen rechtop bij een kampvuur', `
    <rect width="720" height="650" fill="#eadcc7"/>
    ${label(360, 42, 'SOORTEN MONUMENTEN IN EUROPA', 14, '#75654c')}
    ${arch0}${arch1}${arch2}
    ${[144, 360, 576].map(cx => `<path d="${archPath(cx)}" fill="none" stroke="#f7f0de" stroke-width="5"/><path d="${archPath(cx)}" fill="none" stroke="#c8b38b" stroke-width="1.8"/>`).join('')}
    ${label(144, 276, 'HUNEBED', 13, '#5d4f3c')}${label(360, 276, 'MENHIRS', 13, '#5d4f3c')}${label(576, 276, 'GREPPEL & WAL', 13, '#5d4f3c')}

    <rect x="40" y="312" width="640" height="304" rx="18" fill="#d3bf99"/>
    <g clip-path="url(#${p}-panel)">
      <rect x="44" y="316" width="632" height="170" fill="url(#${p}-sky)"/>
      ${cloud(190, 362, .72, 'm-drift')}${cloud(540, 352, .64, 'm-drift')}
      ${treeline(454, 420, 24, '#628360', '', 30, 690)}
      <path d="M44 448Q260 430 480 446Q600 456 676 442V616H44Z" fill="#86a56e"/>
      <path d="M44 516Q340 496 676 518V616H44Z" fill="#6d8d59"/>
      <ellipse cx="472" cy="566" rx="48" ry="12" fill="#4f3e2e"/>
      <path d="M404 568V470M418 470L366 568" stroke="#856142" stroke-width="7" stroke-linecap="round"/>
      <g transform="translate(472 564) rotate(-24)">
        <path d="M-24 6L-20 -148Q0 -162 20 -146L24 6Z" fill="${GRANITE}"/>
        <path d="M6 -150L20 -146L24 6H8Z" fill="${GRANITE_D}"/>
        <path d="M-19 -146Q0 -158 10 -148" stroke="${GRANITE_L}" stroke-width="3" fill="none"/>
        <rect x="-23" y="-124" width="46" height="9" rx="3" fill="#8b6745"/>
      </g>
      <path d="M418 456L92 548M420 462L96 554" stroke="#c8aa74" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M482 522L608 548" stroke="#856142" stroke-width="6.5" stroke-linecap="round"/>
      ${pullers}${pushers}
      ${fire}
      ${funnelBeaker(606, 582, .54)}
    </g>
    <rect x="206" y="326" width="308" height="26" rx="13" fill="#fbf5e4" stroke="#c8b38b" stroke-width="1.4"/>
    ${label(360, 344, 'SAMENWERKING VAN VEEL DORPEN', 12, '#6b5a42')}`, defs);
}

// ---- Chapter 3: Building Stonehenge (bluestones from Wales, sarsens, sledges & timber crib) ---------

function stonehengeBuild() {
  const p = `${slug}-build`;
  let crib = '';
  for (let i = 0; i < 6; i++) {
    const y = 418 - i * 16;
    crib += `<rect x="268" y="${y}" width="78" height="6" rx="2" fill="${i % 2 ? '#9d7651' : '#825f3f'}"/>`;
  }
  crib += `<path d="M278 424V322M336 424V322" stroke="#6e4f34" stroke-width="4.5"/>`;

  const rollers = [242, 282, 322, 362, 402].map(rx => `<ellipse cx="${rx}" cy="566" rx="7" ry="5" fill="#7a583b"/><circle cx="${rx + 2}" cy="566" r="3.5" fill="#cfa978"/>`).join('');
  const sledge = `<g>
    ${rollers}
    <path d="M232 558H402Q418 558 426 544" stroke="#8a6543" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="248" y="502" width="136" height="50" rx="6" fill="${SARSEN}"/>
    <rect x="342" y="502" width="42" height="50" rx="4" fill="${SARSEN_D}"/>
    <path d="M254 505H378" stroke="${SARSEN_L}" stroke-width="3"/>
    <path d="M278 502V556M348 502V556" stroke="#b9965e" stroke-width="3.5"/>
    <path d="M422 542L604 538M422 547L604 543" stroke="#c8aa74" stroke-width="3" stroke-linecap="round"/>
  </g>`;

  const haulers = [466, 514, 562, 610].map((x, i) =>
    at(x, 569, `<g class="m-bob"${dl(-i * .4)}>${villager({ skin: SKINS[i % 6], tunic: TUNICS[(i + 1) % 7], hair: '#4a3525', mode: 'pull', flip: -1, longHair: i === 2 })}</g>`, .98)).join('');

  const mapCard = `<g>
    <rect x="28" y="26" width="218" height="142" rx="12" fill="#fbf5e4" stroke="#c7b28a" stroke-width="2"/>
    <rect x="36" y="34" width="202" height="126" rx="8" fill="#d3e1dc"/>
    <path d="M88 42L148 42L168 72L198 84L214 114L196 132L146 138L108 148L78 146L96 128L124 122L92 114L72 102L86 84L74 68L96 62Z" fill="#c5d2a6" stroke="#93a67c" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="84" cy="104" r="5" fill="${BLUE}"/>
    <circle cx="148" cy="112" r="4.5" fill="#9c7e4c"/>
    <circle cx="148" cy="126" r="5.5" fill="${C.rust}"/>
    <path d="M89 106Q118 122 142 125" stroke="${BLUE}" stroke-width="2.2" stroke-dasharray="4 3" fill="none"/>
    <path d="M148 116V122" stroke="#7a5e3a" stroke-width="2.2"/>
    ${label(84, 93, 'WALES', 10, '#36505e')}
    ${label(112, 138, '240 KM', 10, '#36505e')}
    ${label(184, 114, '20 KM', 10, '#6d5637')}
    ${label(188, 132, 'STONEHENGE', 9.5, C.rust)}
  </g>`;

  const callout = (x, y, w, text, tx, ty, col) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 3"/>
    <circle cx="${tx}" cy="${ty}" r="3.2" fill="${col}"/>
    <rect x="${f1(x - w / 2)}" y="${y - 14}" width="${w}" height="24" rx="12" fill="#fbf5e4" stroke="${col}" stroke-width="1.5"/>
    ${label(x, y + 3, text, 11, col)}`;

  const defs = `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#bfd1cd"/><stop offset=".62" stop-color="#eae3ca"/><stop offset="1" stop-color="#f5dfb4"/></linearGradient>`;

  return frame('De bouw van Stonehenge op een groene vlakte: rondom ligt een witte ronde wal met greppel. In het midden staan hoge zandstenen sarsens met liggers erbovenop en kleinere blauwe stenen ervoor. Links staat een kaartje met Wales op 240 kilometer en een houten stelling; vooraan trekken bouwers een steen op een houten slede over rollen voort', `
    <rect width="720" height="330" fill="url(#${p}-sky)"/>
    ${cloud(356, 74, .95, 'm-drift')}${cloud(596, 102, .8, 'm-drift')}
    <path d="M-10 278Q140 256 290 274Q460 292 730 268V350H-10Z" fill="#a2b6a2"/>
    ${treeline(304, 272, 24, '#6b8b69', '', -10, 250)}
    <path d="M-10 298Q220 276 460 290Q610 298 730 284V650H-10Z" fill="#8daa72"/>
    <path d="M-10 390Q360 368 730 394V650H-10Z" fill="#75945f"/>

    <ellipse cx="458" cy="398" rx="242" ry="66" fill="#e8dec4"/>
    <ellipse cx="458" cy="398" rx="218" ry="55" fill="#6b8456"/>
    <ellipse cx="458" cy="400" rx="198" ry="47" fill="#89a770"/>
    <rect x="614" y="382" width="76" height="32" fill="#89a770"/>

    ${at(420, 392, sarsenTrilithon(74, 114))}
    ${at(506, 396, sarsenTrilithon(80, 124))}
    ${at(592, 404, sarsenTrilithon(70, 106))}

    <rect x="334" y="294" width="22" height="104" rx="2.5" fill="${SARSEN}"/>
    <rect x="372" y="294" width="22" height="104" rx="2.5" fill="${SARSEN}"/>
    ${crib}
    <g transform="translate(342 284) rotate(-8)">
      <rect x="-34" y="-12" width="78" height="20" rx="3" fill="${SARSEN}"/>
      <path d="M-32 -10H42" stroke="${SARSEN_L}" stroke-width="2.2"/>
    </g>
    ${at(292, 322, villager({ skin: SKINS[1], tunic: C.rust, mode: 'push' }), .66)}
    ${at(318, 322, villager({ skin: SKINS[3], tunic: C.tunic, mode: 'push' }), .66)}

    ${bluestone(398, 418, 15, 44)}${bluestone(436, 424, 16, 48)}${bluestone(476, 426, 16, 46)}${bluestone(518, 424, 15, 45)}${bluestone(556, 418, 15, 42)}

    ${tuft(78, 486, '#5c8052', 'm-sway')}${tuft(146, 536, '#5c8052', 'm-sway')}${flower(108, 514, C.cream)}${flower(656, 512, '#f5d98e')}
    ${sledge}${haulers}
    ${at(204, 566, villager({ skin: SKINS[2], tunic: C.sage, mode: 'push' }), .96)}

    ${mapCard}
    ${callout(568, 214, 168, 'SARSENS · ZO’N 20 KM', 518, 272, '#6d5839')}
    ${callout(468, 468, 174, 'BLAUWE STENEN · 240 KM', 476, 420, '#395564')}
    ${callout(126, 362, 186, 'GREPPEL & WAL · 3000 V.CHR.', 224, 396, '#5c6b49')}`, defs);
}

// ---- Chapter 4: Stonehenge aligned with the solstices, rituals & burial mounds ----------------------

function solstice() {
  const p = `${slug}-sol`;
  const stars = Array.from({ length: 24 }, (_, i) => {
    const x = 32 + (i * 139) % 656, y = 22 + (i * 67) % 165;
    return `<circle class="m-twinkle"${dl(-(i % 6) * .7)} cx="${x}" cy="${y}" r="${f1(.9 + (i % 3) * .45)}" fill="#fff6dc"/>`;
  }).join('');

  const brazier = (x, y, d) => at(x, y, `
    <circle class="m-pulse"${dl(d)} cy="-32" r="34" fill="url(#${p}-fire)"/>
    <path d="M-9 0L-3 -22M9 0L3 -22M0 0V-22" stroke="#3c352f" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-12 -22H12L8 -15H-8Z" fill="#5e4b3c"/>
    <g class="m-flicker"${dl(d)}>
      <path d="M0 -21Q-8 -28 -5 -38Q-2 -46 0 -52Q3 -46 5 -38Q8 -28 0 -21Z" fill="#ef9c42"/>
      <path d="M0 -22Q-4 -27 -2.5 -34Q0 -41 2.5 -34Q4 -27 0 -22Z" fill="#fff0b8"/>
    </g>`);

  const watcher = (x, y, cloak, head, k = 1) => at(x, y, `
    <ellipse cy="1" rx="12" ry="3" fill="#1e2920" opacity=".35"/>
    <path d="M-11 0Q-13 -24 -7 -38Q0 -42 7 -38Q13 -24 11 0Z" fill="${cloak}"/>
    <path d="M-7 -38Q0 -34 7 -38" stroke="#f3d69c" stroke-width="1.8" fill="none" opacity=".7"/>
    <circle cy="-46" r="7.5" fill="${head}"/>`, k);

  const crowd = [
    [138, 566, '#6e4e44', '#3a2a21', 1.08], [176, 578, '#4e6372', '#5c412e', .96],
    [214, 558, '#7a6544', '#2e241f', 1.02], [508, 560, '#546b56', '#3d2c22', 1.04],
    [548, 576, '#7b535c', '#634833', .94], [588, 564, '#8c6b45', '#2d231e', 1.1],
    [248, 496, '#48564d', '#2f2620', .72], [472, 498, '#584c58', '#2f2620', .74],
  ].map(([x, y, c, h, k]) => watcher(x, y, c, h, k)).join('');

  const defs = `<linearGradient id="${p}-sky" x2="0" y2="1">
      <stop stop-color="#3c4c63"/><stop offset=".36" stop-color="#856e7c"/><stop offset=".68" stop-color="#d89670"/><stop offset=".9" stop-color="#f6cc7e"/><stop offset="1" stop-color="#fff4c8"/>
    </linearGradient>
    <radialGradient id="${p}-halo">
      <stop stop-color="#fff8d8" stop-opacity=".98"/><stop offset=".35" stop-color="#fbd98a" stop-opacity=".6"/><stop offset="1" stop-color="#f4b766" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-fire">
      <stop stop-color="#ffe29a" stop-opacity=".75"/><stop offset=".5" stop-color="#f4b762" stop-opacity=".28"/><stop offset="1" stop-color="#f4b762" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-beam" x2="0" y2="1">
      <stop stop-color="#fff4c4" stop-opacity=".72"/><stop offset=".55" stop-color="#f8d486" stop-opacity=".32"/><stop offset="1" stop-color="#f8d486" stop-opacity="0"/>
    </linearGradient>`;

  return frame('Stonehenge bij de zonnewende onder een paars-gouden hemel: de zon schijnt precies langs de verre hielsteen midden door de grote stenen poort en werpt een gouden lichtbaan over het gras. Links en rechts op de heuvels liggen ronde grafheuvels, en mensen staan bij brandende vuurschalen te kijken', `
    <rect width="720" height="352" fill="url(#${p}-sky)"/>
    ${stars}

    <circle cx="360" cy="322" r="158" fill="url(#${p}-halo)"/>
    ${dim(.32, at(360, 322, `<g class="m-spin">${rays(18, 64, 152, '#ffe8aa', 4)}</g>`))}
    <circle cx="360" cy="322" r="27" fill="#ffe29a"/><circle cx="360" cy="322" r="18" fill="#fff9df"/>

    <path d="M-10 342Q130 326 260 338H460Q590 326 730 342V650H-10Z" fill="#51664c"/>
    <path d="M24 342Q74 306 124 342ZM134 344Q170 320 206 344ZM514 344Q550 320 586 344ZM596 342Q646 306 696 342Z" fill="#435640"/>
    <path d="M28 340Q74 308 120 340M138 342Q170 322 202 342M518 342Q550 322 582 342M600 340Q646 308 692 340" stroke="#e9bf78" stroke-width="1.8" fill="none" opacity=".75"/>

    <path d="M-10 412Q360 392 730 412V650H-10Z" fill="#3d523b"/>
    <path d="M354 342L357 316L365 319L364 342Z" fill="#363e38"/>

    <path d="M336 342H384L504 650H216Z" fill="url(#${p}-beam)"/>

    ${at(194, 418, sarsenTrilithon(86, 134, { rimGlow: true, dark: true }))}
    ${at(526, 418, sarsenTrilithon(86, 134, { rimGlow: true, dark: true }))}
    ${at(274, 404, sarsenTrilithon(76, 148, { rimGlow: true, dark: true }))}
    ${at(446, 404, sarsenTrilithon(76, 148, { rimGlow: true, dark: true }))}
    ${at(360, 412, sarsenTrilithon(108, 178, { rimGlow: true, dark: true }))}

    ${bluestone(240, 428, 15, 48, true)}${bluestone(304, 432, 16, 52, true)}${bluestone(416, 432, 16, 52, true)}${bluestone(480, 428, 15, 48, true)}

    <path d="M168 418L60 580H148L222 418ZM552 418L660 580H572L498 418Z" fill="#273628" opacity=".45"/>

    ${brazier(274, 542, 0)}${brazier(446, 542, -1.2)}
    ${crowd}

    ${label(78, 294, 'GRAFHEUVELS', 11, '#f7e5be')}
    ${label(642, 294, 'GRAFHEUVELS', 11, '#f7e5be')}
    <rect x="218" y="34" width="284" height="26" rx="13" fill="#2f3c4e" opacity=".72"/>
    ${label(360, 52, 'ZONNEWENDE · LANGSTE & KORTSTE DAG', 11.5, '#fae8be')}`, defs);
}

// ---- Chapter 5a: Borger D27 in Drenthe heather + Funnel Beaker medallion ----------------------------

function borger() {
  const p = `${slug}-borger`;
  const callout = (x, y, w, text, tx, ty) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="#6c593d" stroke-width="1.6" stroke-dasharray="3 3"/>
    <circle cx="${tx}" cy="${ty}" r="3.2" fill="#6c593d"/>
    <rect x="${f1(x - w / 2)}" y="${y - 14}" width="${w}" height="24" rx="12" fill="#fbf5e4" stroke="#c8b38b" stroke-width="1.5"/>
    ${label(x, y + 3, text, 11, '#5d4d36')}`;

  const beakerInset = `<g>
    <circle cx="118" cy="548" r="68" fill="#fbf5e4" stroke="#c8b38b" stroke-width="2.5"/>
    <circle cx="118" cy="548" r="61" fill="#efe3c6"/>
    ${funnelBeaker(118, 582, 1.28)}
    <rect x="48" y="604" width="140" height="22" rx="11" fill="#fbf5e4" stroke="#c8b38b" stroke-width="1.4"/>
    ${label(118, 619, 'TRECHTERBEKER', 10.5, '#6b563b')}
  </g>`;

  const defs = `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#c6d9d4"/><stop offset=".62" stop-color="#ece5ce"/><stop offset="1" stop-color="#f5e0b7"/></linearGradient>
    <radialGradient id="${p}-sun"><stop stop-color="#fff4cc" stop-opacity=".85"/><stop offset="1" stop-color="#f5e0b7" stop-opacity="0"/></radialGradient>`;

  return frame('Het grootste hunebed van Nederland bij Borger in Drenthe, omringd door witte berkebomen en paarse heide: een lange rij zware granieten draagstenen vormt de muren en negen grote bemoste dekstenen vormen het dak van ruim twintig meter lang. Linksonder toont een medaillon een versierde trechterbeker', `
    <rect width="720" height="320" fill="url(#${p}-sky)"/>
    <circle cx="596" cy="118" r="96" fill="url(#${p}-sun)"/>
    ${cloud(210, 84, .92, 'm-drift')}${cloud(506, 68, 1.05, 'm-drift')}
    ${treeline(316, 276, 24, '#5d7f5e')}
    <path d="M-10 308Q200 288 420 306Q590 320 730 298V650H-10Z" fill="#88a66f"/>
    <path d="M-10 392Q360 368 730 396V650H-10Z" fill="#688956"/>
    <path d="M394 476Q438 548 532 650H466Q394 554 366 476Z" fill="#dfcda6" opacity=".48"/>
    <ellipse cx="394" cy="434" rx="284" ry="48" fill="#e1cfa8" opacity=".68"/>

    ${birch(68, 396, 196, 'm-sway', -1)}${birch(666, 388, 184, 'm-sway', -3.2)}${birch(626, 366, 132, 'm-sway', -2)}

    ${at(394, 428, hunebedCluster({ caps: 7, span: 446, h: 92, portal: true }))}

    ${heather(254, 488, 1.15)}${heather(592, 486, 1.2)}${heather(648, 548, 1.3)}${heather(546, 594, 1.22)}${heather(312, 594, 1.15)}
    ${tuft(224, 512, '#53764d', 'm-sway')}${tuft(556, 528, '#53764d', 'm-sway')}

    <path d="M172 468H616M172 462V474M616 462V474" stroke="#5d4d36" stroke-width="2"/>
    <rect x="292" y="456" width="204" height="24" rx="12" fill="#fbf5e4" stroke="#c8b38b" stroke-width="1.4"/>
    ${label(394, 472, 'BORGER · RUIM 20 METER LANG', 11, '#5d4d36')}

    ${callout(328, 248, 150, 'DEKSTENEN (DAK)', 358, 344)}
    ${callout(512, 276, 170, 'DRAAGSTENEN (MUREN)', 518, 398)}

    ${beakerInset}`, defs);
}

// ---- Chapter 5b: How Funnelbeaker farmers pushed a capstone up a wooden ramp ------------------------

function hunebedBuild() {
  const p = `${slug}-bouw`;
  let logs = '';
  for (let i = 0; i < 14; i++) {
    const t = i / 13, lx = 118 + t * 304, ly = 498 - t * 132;
    logs += `<circle cx="${f1(lx)}" cy="${f1(ly)}" r="5" fill="#7c593b"/><circle cx="${f1(lx + 1.2)}" cy="${f1(ly - 1)}" r="2.8" fill="#cda676"/>`;
  }

  // Pullers stand along the angled rope (350,398 -> 648,464) so their hands grip the rope directly
  const pullers = [516, 562, 608, 654].map((x, i) => {
    const ropeY = 398 + (x - 20 - 350) / (648 - 350) * (464 - 398);
    return at(x, ropeY + 29, `<g class="m-bob"${dl(-i * .35)}>${villager({ skin: SKINS[i % 6], tunic: TUNICS[i], hair: '#4a3525', mode: 'pull', flip: -1, longHair: i % 2 === 1 })}</g>`, .95);
  }).join('');
  const pushers = [166, 204].map((x, i) =>
    at(x, 488 - i * 16, `<g class="m-bob"${dl(-1.2 - i * .4)}>${villager({ skin: SKINS[(i + 2) % 6], tunic: TUNICS[i + 4], hair: C.hair, mode: 'push' })}</g>`, .95)).join('');

  const mound = at(548, 314, `
    <path d="M-84 0Q0 -62 84 0Z" fill="#6b8c58"/>
    <rect x="-18" y="-24" width="36" height="24" rx="3" fill="${GRANITE_DEEP}"/>
    ${at(-18, -11, erratic(16, 22, { moss: false, seed: 1 }))}
    ${at(18, -11, erratic(16, 22, { moss: false, seed: 2 }))}
    ${at(0, -26, erratic(48, 16, { moss: true, seed: 3 }))}
    ${[-72, -50, -28, 28, 50, 72].map((dx, i) => at(dx, 0, erratic(13, 11, { moss: false, seed: i }))).join('')}`);

  const defs = `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#c6d9d4"/><stop offset=".62" stop-color="#ece5ce"/><stop offset="1" stop-color="#f5e0b7"/></linearGradient>`;

  return frame('De bouw van een hunebed in Drenthe tussen 3350 en 3050 voor Christus: tegen de staande draagstenen ligt een schuine helling van aarde en houten stammen. Vier boeren trekken met touwen en twee duwen met hefbomen een enorme zwerfkei op een slede omhoog als deksteen. Op de achtergrond ligt een tweede hunebed nog onder zijn heuvel van aarde', `
    <rect width="720" height="316" fill="url(#${p}-sky)"/>
    ${cloud(186, 78, .88, 'm-drift')}${cloud(468, 66, .95, 'm-drift')}
    ${treeline(310, 274, 24, '#5d7f5e', '', -20, 460)}
    <path d="M-10 304Q240 286 480 302Q620 312 730 298V650H-10Z" fill="#88a66f"/>
    ${mound}
    <path d="M-10 426Q360 404 730 428V650H-10Z" fill="#6b8c58"/>

    ${birch(58, 432, 168, 'm-sway', -1.5)}${birch(674, 412, 144, 'm-sway', -3)}

    <rect x="424" y="364" width="124" height="72" rx="6" fill="${GRANITE_DEEP}"/>
    ${[432, 468, 504, 540].map((sx, i) => at(sx, 406, erratic(34, 62, { moss: false, seed: i + 2 }))).join('')}
    ${at(522, 356, erratic(66, 36, { moss: false, seed: 9 }))}

    <path d="M96 508L426 364V442L276 508Z" fill="#cbb080"/>
    <path d="M276 508L426 442V454L96 508Z" fill="#b49562"/>
    <path d="M96 508L426 364L431 372L104 514Z" fill="#946f48"/>
    ${logs}

    <g transform="translate(292 418) rotate(-23.2)">
      <path d="M-54 6H54Q66 6 72 -4" stroke="#7d593a" stroke-width="6.5" fill="none" stroke-linecap="round"/>
      ${at(0, -24, erratic(96, 54, { moss: false, seed: 6 }))}
      <path d="M-24 -48V6M22 -48V6" stroke="#c5a46c" stroke-width="3.2"/>
    </g>
    <path d="M350 398L648 464M348 404L644 470" stroke="#ccb07a" stroke-width="3" stroke-linecap="round"/>
    <path d="M152 486L252 438" stroke="#785538" stroke-width="5.5" stroke-linecap="round"/>

    ${pushers}${pullers}
    ${heather(128, 566, 1.15)}${heather(356, 582, 1.25)}${heather(588, 566, 1.2)}
    ${funnelBeaker(444, 558, .72)}

    <rect x="204" y="216" width="166" height="24" rx="12" fill="#fbf5e4" stroke="#c8b38b" stroke-width="1.4"/>
    ${label(287, 232, 'ZWERFKEI ALS DEKSTEEN', 10.8, '#5d4d36')}
    <path d="M287 240V376" stroke="#6c593d" stroke-width="1.5" stroke-dasharray="3 3"/>

    <rect x="196" y="522" width="146" height="24" rx="12" fill="#fbf5e4" stroke="#c8b38b" stroke-width="1.4"/>
    ${label(269, 538, 'HOUTEN HELLING', 11, '#5d4d36')}

    ${label(548, 240, 'HEUVEL VAN AARDE', 11, '#4c6343')}`, defs);
}

// ---- Completion: Starry twilight over a serene Drenthe hunebed --------------------------------------

function evening() {
  const p = `${slug}-eve`;
  const stars = Array.from({ length: 28 }, (_, i) => {
    const x = 145 + (i * 131) % 430, y = 102 + (i * 73) % 175;
    return `<circle class="m-twinkle"${dl(-(i % 7) * .75)} cx="${x}" cy="${y}" r="${f1(.85 + (i % 3) * .5)}" fill="#fbf3dc"/>`;
  }).join('');

  const fire = at(256, 446, `
    <circle class="m-pulse" cy="-12" r="36" fill="url(#${p}-fire)"/>
    <path d="M-11 2L9 -3M-9 -3L11 2" stroke="#5d402b" stroke-width="3.6" stroke-linecap="round"/>
    <g class="m-flicker"><path d="M0 0Q-8 -6 -5 -16Q-2 -23 0 -28Q2 -23 5 -16Q8 -6 0 0Z" fill="#ef9e44"/><path d="M0 -1Q-4 -4 -2.5 -11Q0 -17 2.5 -11Q4 -4 0 -1Z" fill="#fff0bc"/></g>`);

  const defs = `<clipPath id="${p}-disc"><circle cx="360" cy="315" r="223"/></clipPath>
    <linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#394d63"/><stop offset=".62" stop-color="#6f8089"/><stop offset="1" stop-color="#dfba8c"/></linearGradient>
    <radialGradient id="${p}-fire"><stop stop-color="#ffe39c" stop-opacity=".75"/><stop offset=".5" stop-color="#f4b762" stop-opacity=".28"/><stop offset="1" stop-color="#f4b762" stop-opacity="0"/></radialGradient>`;

  return frame('Avond boven de Drentse heide in een rond medaillon: onder een sterrenhemel met maansikkel ligt een bemost hunebed tussen twee berkebomen, verlicht door een rustig kampvuurtje, met een trechterbeker ernaast en een zwevend hartje erboven', `
    ${backdrop('#e6dcc6', '#f3ead6')}
    <g clip-path="url(#${p}-disc)">
      <rect x="120" y="80" width="480" height="310" fill="url(#${p}-sky)"/>
      ${stars}
      <path d="M484 156A22 22 0 1 1 462 126A17.5 17.5 0 1 0 484 156Z" fill="#f7e7b6"/>
      <path d="M120 356Q260 334 400 348Q510 358 600 342V550H120Z" fill="#526d4e"/>
      <path d="M120 404Q360 384 600 408V550H120Z" fill="#3f593e"/>
      ${birch(196, 412, 138, 'm-sway', -1)}${birch(528, 416, 126, 'm-sway', -3)}
      ${at(392, 418, hunebedCluster({ caps: 3, span: 196, h: 72, portal: true }))}
      ${fire}
      ${funnelBeaker(298, 456, .62)}
      ${heather(214, 484, 1.05)}${heather(472, 488, 1.15)}${heather(352, 506, 1.1)}
    </g>
    <g class="m-float"${dl(-1.8)}>${heart(360, 212, .56, '#e3b0b8')}</g>
    ${sparkle(154, 548, .6, -1)}${sparkle(568, 536, .5, -2.6)}`, defs);
}

export const hero = id => neolithicHero(id);
export const chapter = (i, variant) => {
  if (i === 1) return monumentTypes();
  if (i === 2) return stonehengeBuild();
  if (i === 3) return solstice();
  if (i === 4) return variant === 'bouw' ? hunebedBuild() : borger();
  return '';
};
export const completion = () => evening();
export const card = () => neolithicHero('card');
