// De tuinen van Haifa artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
// The hero moves with GSAP (motion.js); the chapter scenes use only the shared m-* CSS classes.
// No figure stands for the Báb, Bahá'u'lláh or any prophet: they appear only through places and
// symbols (a gate, a route map, lamps, the shrine).
import { C, SKINS, backdrop, label, sparkle, rays, heart, cloud, palm } from '../../art-kit.js';

const slug = 'bahai';
const STONE = '#efe8d8', STONE_SHADE = '#e0d5bd', TRIM = '#e2d6ba', GOLD = '#d6a640', GOLD_L = '#efcb6a', GOLD_D = '#b5852b';
const LAWN = '#8fb070', LAWN2 = '#9bbb77', WALL = '#ebe1c7', CYP = '#3f6248', CYP2 = '#33533d', WATER = '#a6cdcc', PATH = '#efe5cf';
const BLOOMS = ['#d9714f', '#e9a04a', '#e6c15a', '#d98aa0'];
const HOUSES = ['#f4efe3', '#efe6d3', '#e9dcc3', '#f7f2e8'];

const f1 = n => +n.toFixed(1);
const at = (x, y, inner, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)})${k !== 1 ? ` scale(${k})` : ''}">${inner}</g>`;
// m-pulse and m-twinkle animate opacity, so a dimmed element gets its opacity from a wrapping group.
const dim = (op, inner) => `<g opacity="${op}">${inner}</g>`;
const dl = v => v ? ` style="--d:${v}s"` : '';
const cl = (c, d) => c ? ` class="${c}"${dl(d)}` : '';
const starPath = (r, k = .5, n = 5) => 'M' + Array.from({ length: 2 * n }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * k : r; return `${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}`; }).join('L') + 'Z';

// A cypress standing on (x, y), h tall; c is an optional class (GSAP in the hero, m-sway in chapters).
const cypress = (x, y, h, c = '', d = 0) => {
  const w = f1(h * .17), m = f1(-h * .45);
  return at(x, y, `<g${cl(c, d)}><path d="M0 0C${-w} 0 ${-w} ${m} 0 ${-h}C${w} ${m} ${w} 0 0 0Z" fill="${CYP}"/><path d="M0 ${-h}C${w} ${m} ${w} 0 0 0Z" fill="${CYP2}"/></g>`);
};

// The Shrine of the Báb, standing on its own origin: the stone building with its arches, the octagon,
// the drum with windows and the golden dome. About 126 wide and 182 tall. glint names an optional shine.
function shrine(glint = '') {
  const arches = Array.from({ length: 8 }, (_, k) => { const x = -54.2 + k * 14.2; return `<path d="M${f1(x)} -3V-25Q${f1(x)} -32 ${f1(x + 4.5)} -32Q${f1(x + 9)} -32 ${f1(x + 9)} -25V-3Z" fill="#d6c8aa"/>`; }).join('');
  const oct = [-30, -15, 0, 15, 30].map(x => `<path d="M${x - 3} -53V-66Q${x} -71 ${x + 3} -66V-53Z" fill="#d3c4a5"/>`).join('');
  const drum = [-22, -13, -4.5, 4.5, 13, 22].map(x => `<path d="M${x - 2} -80V-93Q${x} -97 ${x + 2} -93V-80Z" fill="#cbbb96"/>`).join('');
  const ribs = [-22, -11, 0, 11, 22].map(x => `<path d="M${x} -104Q${f1(x * .9)} -138 0 -152" stroke="${GOLD_D}" stroke-width="1" fill="none" opacity=".55"/>`).join('');
  const pins = [-41, -20, 20, 41].map(x => `<path d="M${x - 2} -78L${x} -90L${x + 2} -78Z" fill="${TRIM}"/>`).join('');
  return `<ellipse cy="1" rx="74" ry="5" fill="#5d6b52" opacity=".18"/>
    <path d="M-60 0V-44H60V0Z" fill="${STONE}"/><path d="M38 0V-44H60V0Z" fill="${STONE_SHADE}"/>${arches}
    <path d="M-63 -43V-49H63V-43Z" fill="${TRIM}"/><circle cx="-60" cy="-52" r="3" fill="${TRIM}"/><circle cx="60" cy="-52" r="3" fill="${TRIM}"/>
    <path d="M-42 -49V-74H42V-49Z" fill="#f4efe3"/><path d="M-42 -49V-74H-32V-49ZM32 -49V-74H42V-49Z" fill="${STONE_SHADE}"/>${oct}
    <path d="M-45 -74V-78H45V-74Z" fill="${TRIM}"/>${pins}
    <path d="M-30 -78V-100H30V-78Z" fill="#f7f2e7"/><path d="M20 -78V-100H30V-78Z" fill="${STONE_SHADE}"/>${drum}
    <path d="M-33 -100V-104H33V-100Z" fill="${TRIM}"/>
    <path d="M-31 -104Q-33 -140 0 -153Q33 -140 31 -104Z" fill="${GOLD}"/>
    <path d="M12 -104Q15 -138 0 -153Q33 -140 31 -104Z" fill="${GOLD_D}" opacity=".45"/>
    <path d="M-26 -106Q-27 -134 -8 -148Q-18 -132 -17 -106Z" fill="${GOLD_L}"/>${ribs}
    ${glint ? `<g class="${glint}" opacity="0"><path d="M-21 -110Q-22 -134 -6 -146" stroke="#fff6d8" stroke-width="4" fill="none" stroke-linecap="round"/></g>` : ''}
    <path d="M-5 -152V-161H5V-152Z" fill="${GOLD_L}"/><path d="M-6.5 -161H6.5L0 -171Z" fill="${GOLD}"/><path d="M0 -171V-178" stroke="${GOLD_D}" stroke-width="1.5"/><circle cy="-179.5" r="1.8" fill="${GOLD_L}"/>`;
}

// A simple person standing on the origin, facing the viewer, about 52 tall.
function person({ skin = SKINS[0], top = C.tunic, dress = false, hair = C.hair, long = false } = {}) {
  const body = dress
    ? `<path d="M-8 -31Q-15 -10 -15 -3H15Q15 -10 8 -31Q0 -35 -8 -31Z" fill="${top}"/><path d="M-6 -3V0M6 -3V0" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`
    : `<path d="M-5 -13V0M5 -13V0" stroke="#4a4038" stroke-width="5" stroke-linecap="round"/><path d="M-10 -31Q-12 -20 -10 -12H10Q12 -20 10 -31Q0 -35 -10 -31Z" fill="${top}"/>`;
  return `${long ? `<path d="M-9.5 -42Q-11 -26 -6 -26H6Q11 -26 9.5 -42Z" fill="${hair}"/>` : ''}${body}
    <circle cy="-41" r="8.5" fill="${skin}"/><path d="M-8.8 -42Q-9 -51 0 -51Q9 -51 8.8 -42Q4 -47 -8.8 -42Z" fill="${hair}"/>
    <circle cx="-3" cy="-41" r="1.1" fill="${C.ink}"/><circle cx="3" cy="-41" r="1.1" fill="${C.ink}"/><path d="M-2.5 -37.5Q0 -35.5 2.5 -37.5" stroke="${C.ink}" stroke-width="1" fill="none" stroke-linecap="round"/>`;
}

// ---- Hero: the terraces seen from the top of Mount Carmel ------------------------------------------

function haifa(id) {
  const p = `${slug}-${id}`;
  const strip = y => 12 + (y - 334) * .56; // half-width of the axis below the shrine

  // The city: rows of small white houses, smaller towards the sea, with trees and a few red roofs.
  let city = '';
  for (let r = 0; r < 7; r++) {
    const y = 340 + r * 18, s = .55 + r * .2;
    for (let x = -10 + (r * 13) % 20, i = 0; x < 730; i++) {
      const w = f1((10 + (i * 7 + r * 3) % 7) * s), h = f1((7 + (i * 5 + r) % 6) * s);
      if (Math.abs(x + w / 2 - 360) > strip(y) + 10 + w / 2) {
        if ((i + r) % 4 === 3) city += `<circle cx="${f1(x + w / 2)}" cy="${f1(y - 4 * s)}" r="${f1(5 * s)}" fill="${i % 2 ? '#7f9a6e' : '#8aa577'}"/>`;
        else city += `<path d="M${f1(x)} ${y}V${f1(y - h)}H${f1(x + w)}V${y}Z" fill="${HOUSES[(i + r) % 4]}"/><path d="M${f1(x + w * .7)} ${y}V${f1(y - h)}H${f1(x + w)}V${y}Z" fill="#d9ccb0" opacity=".6"/>`
          + (i % 5 === 1 ? `<path d="M${f1(x - 1)} ${f1(y - h)}L${f1(x + w / 2)} ${f1(y - h - 4 * s)}L${f1(x + w + 1)} ${f1(y - h)}Z" fill="#c0775c"/>` : '');
      }
      x += w + (2 + (i % 3) * 2) * s;
    }
  }

  // The boulevard to the sea and the lower terraces below the shrine.
  let lower = `<path d="M354 334H366L382 362H338Z" fill="#e9dfc8"/>`;
  for (let k = 0; k < 6; k++) { const y = 337 + k * 4.4, x = strip(y) - 4; lower += `<path d="M${f1(360 - x - 4 - k)} ${f1(y)}h${f1(3 + k * .6)}v${f1(2 + k * .4)}h${f1(-3 - k * .6)}ZM${f1(360 + x + 1 + k)} ${f1(y)}h${f1(3 + k * .6)}v${f1(2 + k * .4)}h${f1(-3 - k * .6)}Z" fill="#c0775c"/>`; }
  const ly = [362, 372, 384, 398, 414, 430, 450];
  for (let j = 0; j < 6; j++) {
    const y0 = ly[j], y1 = ly[j + 1], h0 = strip(y0) + 4, h1 = strip(y1) + 4;
    lower += `<path d="M${f1(360 - h0)} ${y0}H${f1(360 + h0)}L${f1(360 + h1)} ${y1}H${f1(360 - h1)}Z" fill="${j % 2 ? LAWN : LAWN2}"/><path d="M${f1(360 - h0)} ${y0}H${f1(360 + h0)}" stroke="${WALL}" stroke-width="${f1(1 + j * .4)}"/>`
      + cypress(360 - h0 + 2, y0 + 1, 7 + j * 2) + cypress(360 + h0 - 2, y0 + 1, 7 + j * 2);
  }
  lower += `<path d="M357 362H363L369 450H351Z" fill="${PATH}"/>`;

  // The woods on both sides of the gardens.
  const tops = Array.from({ length: 34 }, (_, i) => { const x = (i * 53 + 17) % 760 - 20, y = 456 + (i * 37) % 70, r = 11 + (i % 4) * 4; return Math.abs(x - 360) < 96 ? '' : `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#5d7d58', '#78966a', '#6a8a62'][i % 3]}"/>`; }).join('');
  const woods = `<path d="M-10 770V462Q40 444 90 456T190 452T290 458Q330 452 360 456Q390 452 430 458T530 452T630 456T730 450V770Z" fill="#6b8a63"/>${tops}`;

  // The near terraces: curved lawns with a stone wall, flower beds, a hedge, fountains and cypresses.
  const ys = [470, 498, 534, 582, 644, 722, 812], hw = [116, 156, 206, 270, 350, 440, 540];
  const cv = j => (ys[j + 1] ? ys[j + 1] - ys[j] : 90) * .3;
  const sw = y => 14 + (y - 470) * .16;
  const arcY = (y, c, half, x) => { const t = (x - (360 - half)) / (2 * half); return y - c + 4 * c * t * (1 - t); };
  const arc = (y, c, half) => `M${f1(360 - half)} ${f1(y - c)}Q360 ${f1(y + c)} ${f1(360 + half)} ${f1(y - c)}`;
  let bands = '', lamps = '', glows = '';
  for (let j = 0; j < 6; j++) {
    const y0 = ys[j], y1 = ys[j + 1], h0 = hw[j], h1 = hw[j + 1], c0 = cv(j), c1 = cv(j + 1), bh = y1 - y0, t = bh * .2;
    const lerp = f => h0 + (h1 - h0) * f;
    bands += `<path d="${arc(y0, c0, h0)}L${f1(360 + h1)} ${f1(y1 - c1)}Q360 ${f1(y1 + c1)} ${f1(360 - h1)} ${f1(y1 - c1)}Z" fill="${j % 2 ? LAWN2 : LAWN}"/>`;
    bands += `<path d="${arc(y0, c0, h0)}L${f1(360 + lerp(.2))} ${f1(y0 - c0 + t)}Q360 ${f1(y0 + c0 + t)} ${f1(360 - lerp(.2))} ${f1(y0 - c0 + t)}Z" fill="${WALL}"/>`;
    bands += `<path d="${arc(y0 + t, c0, lerp(.2))}" stroke="#d3c6a6" stroke-width="${f1(.8 + j * .3)}" fill="none"/>`;
    const yh = y0 + t + bh * .66;
    bands += `<path d="${arc(yh, c0, lerp(.66))}" stroke="#6f9463" stroke-width="${f1(2 + j * 1.2)}" fill="none" stroke-linecap="round"/>`;
    const yr = y0 + t + bh * .26, half = lerp(.4);
    for (let x = 360 - half + 14, k = 0; x < 360 + half - 14; x += 7 + j * 3, k++) {
      if (Math.abs(x - 360) < sw(yr) + 12) continue;
      bands += `<circle cx="${f1(x)}" cy="${f1(arcY(yr, c0, half, x))}" r="${f1(1.6 + j * .55)}" fill="${BLOOMS[(k + j) % 4]}"/>`;
    }
    const yf = y0 + t + bh * .46;
    for (const s of [-1, 1]) {
      const x = 360 + s * (sw(yf) + 26 + j * 10), y = arcY(yf, c0, lerp(.46), x), rx = 4 + j * 1.7;
      bands += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx + 1.5)}" ry="${f1((rx + 1.5) * .38)}" fill="${WALL}"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx * .36)}" fill="${WATER}"/>`
        + at(x, y - 1, `<path class="jet" d="M0 0V${f1(-6 - j * 3)}M0 ${f1(-6 - j * 3)}Q${f1(-3 - j)} ${f1(-4 - j * 2)} ${f1(-4 - j * 1.2)} 0M0 ${f1(-6 - j * 3)}Q${f1(3 + j)} ${f1(-4 - j * 2)} ${f1(4 + j * 1.2)} 0" stroke="#f3faf8" stroke-width="${f1(1 + j * .3)}" fill="none" stroke-linecap="round" opacity=".9"/>`);
      const cx = 360 + s * (h0 - 10 - j * 2);
      if (cx > 0 && cx < 720) bands += cypress(cx, y0 - c0 + 3, 22 + j * 11, 'cypress');
    }
    const ly0 = y0 + 1, lx = sw(ly0) + 10 + j * 2, lr = f1(1.6 + j * .5);
    glows += `<g class="lamp-glow" opacity="0"><circle cx="${f1(360 - lx)}" cy="${ly0}" r="${f1(lr * 4)}" fill="#fbe7a4"/><circle cx="${f1(360 + lx)}" cy="${ly0}" r="${f1(lr * 4)}" fill="#fbe7a4"/></g>`;
    lamps += `<g class="lamp" opacity=".35"><circle cx="${f1(360 - lx)}" cy="${ly0}" r="${lr}" fill="#fff3c8"/><circle cx="${f1(360 + lx)}" cy="${ly0}" r="${lr}" fill="#fff3c8"/></g>`;
  }
  let steps = '';
  for (let j = 0; j < 6; j++) {
    const n = 2 + j;
    for (let k = 1; k <= n; k++) { const y = ys[j] + (ys[j + 1] - ys[j]) * k / (n + 1); if (y < 770) steps += `<path d="M${f1(360 - sw(y))} ${f1(y)}H${f1(360 + sw(y))}" stroke="#dacdb0" stroke-width="${f1(.8 + j * .25)}"/>`; }
  }
  const stairs = `<path d="M346 470H374L422 770H298Z" fill="${PATH}"/>${steps}
    <path d="M344 470H341L286 770H295ZM376 470H379L434 770H425Z" fill="${WATER}"/>
    <path class="flow" d="M342.5 470L290.5 770M377.5 470L429.5 770" stroke="#f1faf8" stroke-width="1.6" stroke-dasharray="3 9" stroke-linecap="round"/>`;

  const shimmer = Array.from({ length: 7 }, (_, k) => { const y = 247 + k * 11, w = 34 - k * 3, dx = k % 2 ? 6 : -5; return `<path class="shimmer" d="M${160 + dx - w} ${y}H${160 + dx + w}" stroke="#fbe7b8" stroke-width="2" stroke-linecap="round" opacity=".8"/>`; }).join('');
  const gull = (x, y, k = 1) => at(x, y, `<g class="gull"><path class="gull-wing" d="M-9 0Q-4.5 -6 0 0Q4.5 -6 9 0" stroke="#6a7772" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`, k);
  const ship = (x, y, k) => at(x, y, `<g class="ship"><path d="M-30 4H30" stroke="#e6ede6" stroke-width="1.5" opacity=".8"/><path d="M-22 0H22L17 7H-17Z" fill="#6f7d7a"/><path d="M-12 0V-6H8V0Z" fill="#f4efe2"/><path d="M-6 -6V-10H2V-6Z" fill="#e9e2d0"/><path d="M4 -10V-15" stroke="${C.rust}" stroke-width="2.5"/></g>`, k);
  const sail = (x, y) => at(x, y, `<g class="ship"><path d="M-8 0H8L6 3H-6Z" fill="#7d6a56"/><path d="M0 -1V-16L9 -2Z" fill="#fbf6e6"/><path d="M-1 -2V-12L-7 -2Z" fill="#f1e6cc"/></g>`);

  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van de bahá’í-tuinen in Haifa, gezien vanaf de top van de berg Karmel: terrassen vol gras, bloemen, fonteinen en cypressen lopen omlaag naar het graf van de Báb met zijn gouden koepel. Langs de trap stroomt water. Daarachter liggen de witte stad, de zee met schepen en aan de overkant van de baai Akko. De zon staat laag boven zee">
  <defs>
    <linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#bccfcb"/><stop offset=".45" stop-color="#e2dfc8"/><stop offset=".85" stop-color="#f4dbb0"/><stop offset="1" stop-color="#f6d4a2"/></linearGradient>
    <linearGradient id="${p}-sea" x2="0" y2="1"><stop stop-color="#a9c2bc"/><stop offset="1" stop-color="#c4d3c4"/></linearGradient>
    <radialGradient id="${p}-halo"><stop stop-color="#fff2c8" stop-opacity=".95"/><stop offset=".35" stop-color="#fbe2a4" stop-opacity=".5"/><stop offset="1" stop-color="#f6d08a" stop-opacity="0"/></radialGradient>
  </defs>
  <path fill="url(#${p}-sky)" d="M0 0H720V250H0Z"/>
  <circle class="sun-glow" cx="160" cy="226" r="120" fill="url(#${p}-halo)"/>
  <circle cx="160" cy="226" r="24" fill="#f8dc9a"/><circle cx="160" cy="226" r="17" fill="#fbe9bf"/>
  ${cloud(520, 112, 1.1, 'drift')}${cloud(300, 74, .7, 'drift')}${cloud(676, 182, .6, 'drift')}
  ${gull(236, 150)}${gull(268, 166, .8)}${gull(566, 176, .9)}
  <path fill="url(#${p}-sea)" d="M-10 240H730V344H-10Z"/>
  ${shimmer}
  <path d="M420 249Q560 239 730 236V254Q600 254 420 251Z" fill="#a4b4a0" opacity=".85"/>
  <path d="M592 247V240H616V247Z" fill="#b6b6a0"/><path d="M609 240V230H612V240Z" fill="#b6b6a0"/><circle cx="598" cy="239" r="3.5" fill="#b6b6a0"/>
  ${label(604, 225, 'AKKO', 10, '#6f7f76')}
  ${ship(286, 294, .9)}${ship(526, 276, .6)}${sail(440, 310)}
  <path d="M-10 318H168Q188 318 196 311" stroke="#e0d8c4" stroke-width="3" fill="none"/>
  <g class="layer"><path d="M-10 336Q180 326 360 330T730 334V470H-10Z" fill="#e6dac0"/><path d="M-10 336Q180 326 360 330T730 334" stroke="#efe6cf" stroke-width="2" fill="none"/>${city}</g>
  <g class="layer">${lower}</g>
  <g class="layer">${woods}</g>
  <g class="layer">
    <ellipse cx="360" cy="467" rx="104" ry="9" fill="#e9e0c8"/>
    ${palm(226, 470, 74, -8, { k: .72 })}${palm(494, 470, 70, 8, { k: .72 })}
    ${cypress(262, 468, 48, 'cypress')}${cypress(284, 468, 40, 'cypress')}${cypress(436, 468, 40, 'cypress')}${cypress(458, 468, 48, 'cypress')}
    <circle class="dome-glow" cx="360" cy="340" r="52" fill="#fbe3a0" opacity="0"/>
    ${at(360, 468, shrine('dome-glint'))}
  </g>
  <g class="layer">${bands}${stairs}${glows}${lamps}</g>
  </svg>`;
}

// ---- Chapter 2: the Gate, Shiraz 1844 ---------------------------------------------------------------

function gate() {
  const p = `${slug}-gate`;
  const A = 'M300 500V310Q300 250 360 212Q420 250 420 310V500Z';
  const diamonds = Array.from({ length: 12 }, (_, i) => { const x = 261 + i * 18; return `<path d="M${x} 184l6-7 6 7-6 7Z" fill="${i % 2 ? C.gold : '#efe4c8'}"/>`; }).join('');
  const tile = (x, y) => at(x, y, `<path d="M-9 -9H9V9H-9Z" fill="#efe4c8"/><path d="M0 -12.7L12.7 0L0 12.7L-12.7 0Z" fill="#efe4c8"/><circle r="4.5" fill="${C.gold}"/>`);
  const bolts = [[C.rust, '#9c5a46'], [C.yellow, '#c9a24a'], [C.rose, '#b07884'], [C.tunic, C.tunicDark], [C.sage, '#40664f']];
  const stall = at(140, 500, `<path d="M-50 0V-30M50 0V-30" stroke="${C.woodDark}" stroke-width="4"/><path d="M-56 -30H56V-38H-56Z" fill="${C.woodDark}"/>
    ${bolts.map(([a, b], i) => { const x = -44 + i * 18; return `<rect x="${x}" y="-60" width="16" height="22" rx="3" fill="${a}"/><ellipse cx="${x + 8}" cy="-60" rx="8" ry="3" fill="${b}"/>`; }).join('')}
    ${bolts.slice(0, 3).map(([a, b], i) => { const x = -34 + i * 22; return `<rect x="${x}" y="-80" width="18" height="20" rx="3" fill="${b}"/><ellipse cx="${x + 9}" cy="-80" rx="9" ry="3" fill="${a}"/>`; }).join('')}
    <path d="M-60 -118V-30M60 -118V-30" stroke="${C.woodDark}" stroke-width="3"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-64 + i * 21.3} -120H${-64 + (i + 1) * 21.3}L${-62 + (i + 1) * 21.3} -104H${-62 + i * 21.3}Z" fill="${i % 2 ? C.cream : C.rust}"/>`).join('')}
    <path d="M-64 -104Q-53 -96 -43 -104Q-32 -96 -21 -104Q-11 -96 0 -104Q11 -96 21 -104Q32 -96 43 -104Q53 -96 64 -104" fill="${C.rust}"/>
    <path d="M22 -38V-52M14 -52H30M14 -52L10 -44H18ZM30 -52L26 -44H34Z" stroke="${C.gold}" stroke-width="1.5" fill="none"/>`);
  const pot = (x, s) => at(x, 500, `<path d="M-14 0L-18 -26H18L14 0Z" fill="${C.rust}"/><path d="M-20 -26H20V-31H-20Z" fill="#9c5a46"/>
    <g class="m-sway"${dl(-s)}><path d="M0 -31V-48" stroke="${C.moss}" stroke-width="2"/><circle cx="0" cy="-58" r="17" fill="#5f8a5c"/><circle cx="-10" cy="-48" r="10" fill="#6f9463"/><circle cx="11" cy="-48" r="10" fill="#4f7766"/>
    ${[[-8, -62], [6, -66], [10, -50], [-12, -46], [0, -52]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.6" fill="#d98aa0"/><circle cx="${a}" cy="${b}" r="1.4" fill="#f3c7d0"/>`).join('')}</g>`);
  const bird = (x, y, d) => `<g class="m-drift"${dl(d)}><path d="M${x - 8} ${y}q4-5 8 0q4-5 8 0" stroke="#7a6a50" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  return `<svg viewBox="0 0 720 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een hoge poort met blauwgroene tegels en gouden versieringen in Shiraz. Door de open boog loopt een pad tussen cypressen naar een helder licht aan de horizon. Links van de poort staat een koopmanskraam met rollen gekleurde stof en een weegschaal, rechts staan potten met rozen">
  <defs><clipPath id="${p}-arch"><path d="${A}"/></clipPath><linearGradient id="${p}-dawn" x2="0" y2="1"><stop stop-color="#cfdccf"/><stop offset=".6" stop-color="#f6e2b6"/><stop offset="1" stop-color="#f3cf98"/></linearGradient></defs>
  ${backdrop('#eadcc7', '#f4e8d2')}
  ${label(360, 128, 'SHIRAZ · 1844', 15, '#7a6a50')}
  ${bird(176, 176, 0)}${bird(552, 150, -5)}${bird(590, 186, -9)}
  <path d="M80 500Q360 490 640 500V548Q360 560 80 548Z" fill="#dcc8a2"/>
  <path d="M240 150H480V500H240Z" fill="#6f9a94"/><path d="M252 162H468V500H252Z" fill="none" stroke="#efe4c8" stroke-width="3"/>
  <path d="M252 170H468V198H252Z" fill="#5d8580"/>${diamonds}
  ${tile(276, 236)}${tile(444, 236)}${tile(276, 290)}${tile(444, 290)}${tile(276, 344)}${tile(444, 344)}
  <path d="M262 400H286V500H262ZM434 400H458V500H434Z" fill="#5d8580"/><path d="M266 410h16M266 420h16M438 410h16M438 420h16" stroke="#efe4c8" stroke-width="2"/>
  <g clip-path="url(#${p}-arch)">
    <path d="M290 200H430V500H290Z" fill="url(#${p}-dawn)"/>
    <path d="M290 424Q330 410 360 418Q392 408 430 422V500H290Z" fill="#c9b48a"/>
    ${dim(.6, `<circle class="m-pulse" cx="360" cy="414" r="46" fill="#fbe7b0"/>`)}
    ${at(360, 414, `<g class="m-spin">${rays(12, 22, 46, '#fbe7b0', 3)}</g><circle r="15" fill="#fbe7b4"/><circle r="9" fill="#fff4d6"/>`)}
    <path d="M300 432Q330 426 360 430Q392 424 420 432V500H300Z" fill="#b39e74"/>
    <path d="M326 500H394L364 430H356Z" fill="#ecdab2"/>
    ${cypress(318, 476, 34, 'm-sway', -1)}${cypress(402, 476, 34, 'm-sway', -3)}${cypress(338, 446, 18, 'm-sway', -2)}${cypress(382, 446, 18, 'm-sway', -4)}
  </g>
  <path d="${A}" fill="none" stroke="#efe4c8" stroke-width="6"/><path d="M292 500V308Q292 244 360 202Q428 244 428 308V500" fill="none" stroke="${C.gold}" stroke-width="2"/>
  <path d="M284 500H436V508H284Z" fill="#e6d8b8"/><path d="M272 508H448V516H272Z" fill="#d9c9a6"/>
  ${cypress(214, 504, 150, 'm-sway', -2)}${cypress(506, 504, 150, 'm-sway', -5)}
  ${stall}${pot(566, 1)}${pot(616, 3)}
  ${sparkle(360, 176, .6, -1, C.gold)}
  </svg>`;
}

// ---- Chapter 3: the route of the exile --------------------------------------------------------------

function exile() {
  const p = `${slug}-map`;
  const P = (lon, lat) => [f1(110 + (lon - 24) * 16.5), f1(92 + (44 - lat) * 26)];
  const poly = pts => 'M' + pts.map(([a, b]) => P(a, b).join(' ')).join('L') + 'Z';
  const line = pts => 'M' + pts.map(([a, b]) => P(a, b).join(' ')).join('L');
  const seas = [
    [[22, 36.4], [23.2, 36.5], [23.9, 37.7], [23.2, 38.2], [22.9, 39.4], [23.3, 39.9], [24, 40.8], [26.2, 40.6], [26.6, 40.1], [26.2, 39.4], [26.9, 38.4], [27.3, 37.3], [28.2, 36.7], [29.6, 36.2], [30.6, 36.8], [32, 36.1], [33.6, 36.2], [34.8, 36.8], [36.1, 36.7], [35.8, 35.4], [35.9, 34.6], [35.5, 33.9], [35.1, 33], [34.6, 31.8], [34.2, 31.3], [32.3, 31.2], [30.5, 31.5], [29, 30.9], [25.2, 31.6], [22, 32]],
    [[26.7, 40.4], [27.5, 40.8], [29, 41], [29.9, 40.7], [28.6, 40.4], [27.4, 40.3]],
    [[28, 41.6], [29.1, 41.25], [31.2, 41.1], [33.3, 42], [35.1, 42], [36.6, 41.4], [38.4, 40.9], [40.1, 41], [41.5, 41.5], [41.7, 42.6], [40, 43.4], [38.5, 44.4], [37, 45.5], [30, 46], [28.6, 43.5], [27.9, 42.5]],
    [[47.5, 45.5], [47.3, 43.5], [47.6, 42], [49, 40.6], [49.5, 40.2], [49, 38.5], [48.9, 37.6], [50.3, 37.2], [51.5, 36.8], [53.9, 36.9], [53.9, 38], [53, 39.5], [53.2, 40.6], [52.8, 41.7], [54.5, 42.3], [55, 45.5]],
    [[48, 30.4], [48.9, 30], [50.1, 30.1], [50.8, 28.9], [51.4, 27.9], [52.6, 27.4], [54.5, 26.6], [56, 27], [56.5, 24], [51.6, 24.2], [51.6, 25.8], [50.8, 24.8], [50.3, 26], [49.5, 27], [48.6, 28], [48, 29.3]],
  ].map(s => `<path d="${poly(s)}" fill="#c6d6ca" stroke="#9fb7a9" stroke-width="1.5" stroke-linejoin="round"/>`).join('');
  const rivers = [
    [[42, 37.2], [43.1, 36.3], [44.4, 33.3], [46, 32], [47.5, 31], [48, 30.4]],
    [[38.5, 38.4], [38.3, 36.5], [40.1, 35.3], [41.5, 34.4], [43.3, 32.6], [45.3, 31.5], [47, 31], [47.5, 31]],
  ].map(r => `<path d="${line(r)}" stroke="#9fb7a9" stroke-width="1.6" fill="none" stroke-linejoin="round"/>`).join('');
  const grid = [30, 40, 50].map(lon => `<path d="M${P(lon, 46)[0]} 70V580" stroke="#dccfae" stroke-dasharray="2 6"/>`).join('') + [30, 35, 40].map(lat => `<path d="M80 ${P(24, lat)[1]}H640" stroke="#dccfae" stroke-dasharray="2 6"/>`).join('');
  const T = [562, 308], B = [447, 370], I = [192, 170], E = [153, 152], A = [293, 381];
  const route = `M${T}Q510 350 ${B}Q360 210 ${I}Q170 150 ${E}C140 240 190 350 ${A}`.replace(/,/g, ' ');
  const dot = ([x, y], n) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.rust}"/>${label(x, y + 4.5, n, 11, C.cream)}`;
  const boat = at(176, 292, `<g class="m-bob"><path d="M-12 0H12L8 5H-8Z" fill="${C.woodDark}"/><path d="M0 -1V-20L11 -3Z" fill="${C.paper}"/><path d="M-1 -3V-15L-9 -3Z" fill="#efe2c4"/></g>`);
  const akko = at(A[0] + 2, A[1] - 2, `${dim(.55, `<circle class="m-pulse" r="22" fill="${C.yellow}"/>`)}`);
  return `<svg viewBox="0 0 720 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een oude kaart van het Midden-Oosten met zeeën, rivieren en een gestippelde route met vijf genummerde steden: Teheran, Bagdad, Istanbul, Edirne en ten slotte Akko aan de Middellandse Zee, waar een scheepje heen vaart. Over Turkije staat Ottomaanse Rijk">
  <defs><clipPath id="${p}-clip"><rect x="80" y="70" width="560" height="510" rx="10"/></clipPath></defs>
  <rect width="720" height="650" fill="#eadcc7"/>
  <rect x="68" y="58" width="584" height="534" rx="16" fill="#d6c39d"/><rect x="80" y="70" width="560" height="510" rx="10" fill="#f1e6cc"/>
  <g clip-path="url(#${p}-clip)">
    ${grid}${seas}${rivers}
    ${label(250, 266, 'OTTOMAANSE RIJK', 14, '#a08a64')}${label(590, 432, 'PERZIË', 14, '#a08a64')}
    ${label(292, 128, 'Zwarte Zee', 11, '#6f8f80')}${label(186, 372, 'Middellandse Zee', 11, '#6f8f80')}
    <path d="${route}" stroke="#f1e6cc" stroke-width="6" fill="none"/>
    <path d="${route}" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round" fill="none"/>
    ${boat}${akko}
    ${dot(T, '1')}${dot(B, '2')}${dot(I, '3')}${dot(E, '4')}${dot(A, '5')}
    ${label(562, 290, 'TEHERAN', 12, '#5c4f3d')}${label(447, 396, 'BAGDAD', 12, '#5c4f3d')}${label(206, 186, 'ISTANBUL', 12, '#5c4f3d', 'start')}${label(140, 136, 'EDIRNE', 12, '#5c4f3d')}${label(304, 408, 'AKKO', 13, '#5c4f3d')}
    ${at(588, 526, `<circle r="20" fill="#efe2c4" stroke="#c9b48a"/><path d="M0 -16L5 0L0 16L-5 0Z" fill="#c9b48a"/><path d="M0 -16L5 0H-5Z" fill="${C.rust}"/>${label(0, -24, 'N', 11, '#7a6a50')}`)}
  </g>
  <path d="M228 540H492V572H228Z" fill="#f7efda" stroke="#c9b48a" stroke-width="1.5"/>${label(360, 561, 'DE REIS VAN BAHÁ’U’LLÁH', 13, '#7a6a50')}
  </svg>`;
}

// ---- Chapter 4: one source ------------------------------------------------------------------------

function source() {
  const xs = [160, 260, 360, 460, 560];
  const streams = xs.map(x => { const d = `M${f1(360 + (x - 360) * .12)} 246C${f1(360 + (x - 360) * .4)} 300 ${x} 330 ${x} 404`; return `<path d="${d}" stroke="${WATER}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#eef7f5" stroke-width="2" stroke-dasharray="4 12" fill="none" stroke-linecap="round"/>`; }).join('');
  const holders = [C.rust, C.tunic, C.gold, C.sage, C.rose];
  const flame = (x, y, d) => at(x, y, `<g class="m-flicker"${dl(d)}><path d="M0 0Q-6 -4 -4 -11Q-2 -16 0 -21Q2 -16 4 -11Q6 -4 0 0Z" fill="#eea24c"/><path d="M0 -1Q-3 -3 -2 -8Q0 -12 2 -8Q3 -3 0 -1Z" fill="#fbe3a4"/></g>`);
  const lamps = xs.map((x, i) => `<ellipse cx="${x}" cy="412" rx="28" ry="9" fill="${C.stoneLight}"/><ellipse cx="${x}" cy="411" rx="24" ry="7" fill="${WATER}"/>
    ${dim(.5, `<circle class="m-pulse"${dl(-i * .9)} cx="${x}" cy="436" r="22" fill="#fbe7a4"/>`)}
    <path d="M${x - 12} 462H${x + 12}L${x + 8} 452H${x - 8}Z" fill="${holders[i]}"/><path d="M${x - 5} 452V438H${x + 5}V452Z" fill="${C.cream}"/>${flame(x, 437, -i * .3)}`).join('');
  const tops = [C.tunic, C.rose, C.sage, C.rust, C.gold, C.purple, C.moss];
  const hairs = ['#3b2a20', C.hair, '#2f2622', C.blond, '#3b2a20', '#5a3a28', '#2f2622'];
  const skins = [1, 0, 5, 2, 3, 4, 1].map(i => SKINS[i]);
  const X = k => 180 + k * 60, Y = 574, k1 = 1.3, sh = Y - 30 * k1, hand = Y - 15 * k1;
  let arms = '';
  for (let k = 0; k < 7; k++) {
    const x = X(k);
    arms += k < 6 ? `<path d="M${f1(x + 9 * k1)} ${f1(sh)}Q${x + 20} ${f1(hand + 2)} ${x + 28} ${f1(hand)}" stroke="${tops[k]}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<path d="M${f1(x + 9 * k1)} ${f1(sh)}Q${x + 18} ${f1(hand)} ${x + 16} ${Y - 8}" stroke="${tops[k]}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${x + 16}" cy="${Y - 7}" r="3.5" fill="${skins[k]}"/>`;
    arms += k > 0 ? `<path d="M${f1(x - 9 * k1)} ${f1(sh)}Q${x - 20} ${f1(hand + 2)} ${x - 28} ${f1(hand)}" stroke="${tops[k]}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${x - 30}" cy="${f1(hand)}" r="4" fill="${skins[k]}"/>` : `<path d="M${f1(x - 9 * k1)} ${f1(sh)}Q${x - 18} ${f1(hand)} ${x - 16} ${Y - 8}" stroke="${tops[k]}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${x - 16}" cy="${Y - 7}" r="3.5" fill="${skins[k]}"/>`;
  }
  const people = Array.from({ length: 7 }, (_, k) => at(X(k), Y, person({ skin: skins[k], top: tops[k], dress: k % 2 === 1, long: k % 2 === 1, hair: hairs[k] }), k1)).join('');
  return `<svg viewBox="0 0 720 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bovenaan straalt een gouden negenpuntige ster. Daaronder ontspringt een bron tussen de stenen. Uit de bron stromen vijf beekjes naar vijf vijvertjes, en bij elk vijvertje brandt een kaarsje in een andere kleur. Onderaan staan zeven mensen met verschillende huidskleuren hand in hand">
  ${backdrop('#e6dcc6', '#f3ead6')}
  ${dim(.5, `<circle class="m-pulse" cx="360" cy="128" r="54" fill="#fbe7a4"/>`)}
  ${at(360, 128, `<g class="m-spin">${rays(18, 34, 58, '#f3dc9a', 3)}</g><path d="${starPath(28, .62, 9)}" fill="${C.yellow}"/><path d="${starPath(14, .62, 9)}" fill="#f6e3a6"/>`)}
  ${sparkle(268, 120, .6, -1, C.gold)}${sparkle(458, 150, .5, -3, C.gold)}
  <path d="M300 246Q302 216 330 210Q350 196 372 206Q404 204 420 226Q426 240 420 248Z" fill="${C.stone}"/><path d="M372 206Q404 204 420 226Q426 240 420 248H396Q402 226 372 206Z" fill="${C.stoneDark}"/>
  <ellipse cx="360" cy="246" rx="58" ry="12" fill="${C.stoneLight}"/><ellipse cx="360" cy="244" rx="50" ry="9" fill="${WATER}"/>
  <g class="m-float"><path d="M352 238Q356 226 360 222Q364 226 368 238" stroke="#eef7f5" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  ${streams}${lamps}
  <g class="m-bob">${arms}${people}</g>
  </svg>`;
}

// ---- Chapter 5: where Bahá'ís live ----------------------------------------------------------------

function world() {
  const p = `${slug}-world`;
  const P = (lon, lat) => [f1(360 + lon * 1.84), f1(236 - lat * 1.84)];
  const poly = pts => 'M' + pts.map(([a, b]) => P(a, b).join(' ')).join('L') + 'Z';
  const land = [
    [[-168, 66], [-162, 70], [-140, 70], [-125, 72], [-95, 72], [-80, 74], [-62, 66], [-56, 52], [-66, 45], [-70, 42], [-76, 38], [-81, 31], [-80, 25], [-82, 29], [-90, 30], [-97, 27], [-97, 21], [-92, 18], [-88, 21], [-86, 15], [-83, 9], [-78, 8], [-84, 10], [-92, 14], [-105, 20], [-110, 24], [-112, 30], [-117, 32], [-124, 40], [-124, 48], [-133, 55], [-145, 60], [-155, 58], [-165, 60]],
    [[-55, 60], [-44, 60], [-20, 70], [-20, 80], [-60, 82], [-70, 78], [-55, 70]],
    [[-79, 8], [-72, 12], [-62, 10], [-50, 0], [-35, -5], [-39, -15], [-48, -26], [-58, -38], [-65, -42], [-68, -52], [-74, -52], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0]],
    [[-10, 36], [-9, 43], [-2, 43.5], [-4.5, 48.5], [2, 51], [5, 53], [8, 54], [10, 57.5], [5, 62], [14, 68], [25, 71], [40, 68], [60, 69], [70, 73], [80, 73], [100, 77], [115, 74], [140, 72], [160, 70], [180, 68], [180, 65], [170, 60], [162, 56], [156, 51], [150, 59], [141, 53], [140, 48], [132, 43], [129, 35], [126, 37], [122, 40], [118, 38], [122, 31], [120, 25], [110, 21], [108, 16], [109, 12], [105, 9], [100, 13], [100, 7], [103, 1.3], [98, 8], [98, 16], [94, 18], [92, 22], [88, 22], [80, 15], [78, 8], [73, 17], [72, 21], [67, 25], [57, 25], [56, 27], [51, 26], [48, 30], [50, 26], [51, 24], [56, 24], [59, 22], [52, 16], [45, 13], [43, 13], [39, 21], [35, 28], [34.5, 30], [34.5, 31.5], [35.5, 34], [36, 36.7], [32, 36], [28, 36.7], [26.5, 39], [26, 40.5], [23, 40], [22.5, 37], [21, 39], [19.5, 41.5], [15.5, 44], [13.5, 45.7], [12.3, 44.5], [16, 41.5], [18.5, 40], [16, 38], [15.6, 40.5], [11, 42.5], [9, 44.3], [3.5, 43.3], [3, 42], [0, 39], [-0.5, 38], [-2, 36.7], [-5.5, 36]],
    [[-17, 21], [-16, 28], [-10, 30], [-6, 35.8], [10, 37], [11, 33.5], [20, 30.5], [32, 31.3], [34.5, 29.5], [35, 24], [37, 18], [43, 12], [51, 11.8], [51, 10], [42, -1], [40, -10], [40.5, -15], [35, -24], [32.5, -28], [28, -33], [20, -34.8], [18, -32], [12, -18], [13.5, -11], [12, -5], [9, -1], [9.5, 4], [6, 4.3], [-2, 5], [-8, 4.5], [-13, 8], [-17, 14.5], [-16.5, 19]],
    [[44, -25], [47, -25], [50, -15], [49, -12], [44, -16]],
    [[114, -22], [122, -18], [130, -12], [137, -12], [136, -15], [142, -10.7], [145, -15], [153, -25], [150, -37], [141, -38.5], [135, -35], [131, -31.5], [115, -34], [114, -26]],
    [[172, -34.5], [178, -37.5], [174, -41.5], [167, -46.5], [171, -44]],
    [[95, 5.5], [106, -6], [104, -5.5], [96, 3]], [[109, 1.5], [117, 7], [119, 1], [116, -4], [110, -3]], [[105.5, -6], [114.5, -7.7], [106, -6.9]],
    [[131, -1], [141, -2.5], [150, -10], [141, -9], [137, -5]], [[120, 18.5], [122, 13], [126, 7], [125, 10], [121, 16]],
    [[130, 31], [135, 34], [140, 36], [142, 40], [141, 45.5], [140, 42], [136, 36], [131, 34]],
    [[-5.5, 50], [1.5, 51], [0, 53], [-3, 58.5], [-6, 57], [-3, 54.5], [-5, 52]], [[-10, 52], [-6, 52.2], [-6, 55], [-8, 55]], [[80, 9.8], [81.8, 7.5], [81, 6], [79.8, 7]],
  ].map(l => `<path d="${poly(l)}" fill="#c3cfa7" stroke-linejoin="round"/>`).join('');
  // Shares of the world's Bahá'ís per region; the circle's area follows the share.
  const groups = [[22, -2, 29.9], [79, 22, 26.8], [115, 2, 12.7], [-62, -10, 12.2], [-98, 40, 7.6], [38, 30, 6.2], [14, 50, 2], [140, -27, 1.6], [120, 37, .9]];
  const bubbles = groups.map(([lon, lat, pct], i) => { const [x, y] = P(lon, lat), r = f1(8.5 * Math.sqrt(pct)); return `${dim(.5, `<circle class="m-pulse"${dl(-i * .7)} cx="${x}" cy="${y}" r="${r}" fill="${C.rust}"/>`)}<circle cx="${x}" cy="${y}" r="2.5" fill="#9c5a46"/>`; }).join('');
  const [ax, ay] = P(22, -2), [sx, sy] = P(79, 22), [hx, hy] = P(35, 32.8), [dx, dy] = P(77.2, 28.6);
  const lotusMark = at(dx, dy, `<path d="M0 0Q-3 -5 0 -10Q3 -5 0 0ZM0 0Q-8 -2 -9 -7Q-3 -6 0 0ZM0 0Q8 -2 9 -7Q3 -6 0 0Z" fill="${C.paper}"/>`);
  const petal = (cx, h, w, lean, fill) => `<path d="M${cx - w} 0Q${f1(cx - w * 1.1)} ${f1(-h * .6)} ${f1(cx + lean)} ${-h}Q${f1(cx + w * 1.1)} ${f1(-h * .6)} ${cx + w} 0Z" fill="${fill}"/>`;
  const temple = at(360, 588, `<ellipse cx="-222" cy="6" rx="64" ry="9" fill="${WATER}"/><ellipse cx="222" cy="6" rx="64" ry="9" fill="${WATER}"/>
    <path d="M-150 0H150V10H-150Z" fill="#d9d0bb"/><path d="M-164 10H164V18H-164Z" fill="#cbc2ab"/>
    ${[-110, -55, 0, 55, 110].map(x => petal(x, 50, 34, x * .25, '#e8e0cd')).join('')}
    ${[-70, -24, 24, 70].map(x => petal(x, 80, 30, x * .1, '#f1ebdd')).join('')}
    ${[-30, 0, 30].map(x => petal(x, 106, 24, -x * .25, '#fbf8f0')).join('')}
    ${[-110, -55, 55, 110].map(x => `<path d="M${x} -2Q${f1(x * 1.05)} -24 ${f1(x * 1.25)} -48" stroke="#d6ccb4" stroke-width="1.2" fill="none"/>`).join('')}`);
  return `<svg viewBox="0 0 720 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een wereldkaart met cirkels: hoe groter de cirkel, hoe meer bahá’ís er wonen. De grootste cirkels liggen over Afrika ten zuiden van de Sahara, met 30 procent, en over Zuid-Azië, met 27 procent. In India staat een lotusbloempje voor Delhi en bij Israël een sterretje voor Haifa. Onderaan staat de witte lotustempel tussen twee vijvers">
  <defs><clipPath id="${p}-clip"><rect x="24" y="76" width="672" height="280" rx="14"/></clipPath></defs>
  <rect width="720" height="650" fill="#eadcc7"/>
  ${label(360, 56, 'WAAR WONEN DE BAHÁ’ÍS?', 15, '#7a6a50')}
  <rect x="24" y="76" width="672" height="280" rx="14" fill="#dbe4d8"/>
  <g clip-path="url(#${p}-clip)">
    <path d="M24 236H696" stroke="#c4d0c2" stroke-dasharray="3 7"/><path d="M24 192.8H696M24 279.2H696" stroke="#cfd9cc" stroke-dasharray="2 8"/>
    ${land}${bubbles}
    ${label(ax, ay + 6, '30%', 17, C.paper)}${label(sx + 8, sy + 22, '27%', 17, C.paper)}
    ${lotusMark}
    ${at(hx, hy, `<path d="${starPath(7, .45)}" fill="${C.yellow}" stroke="#9c7a2e" stroke-width="1"/>`)}${label(hx - 10, hy - 8, 'HAIFA', 10, '#5c4f3d', 'end')}
  </g>
  ${dim(.5, `<circle class="m-pulse" cx="360" cy="520" r="70" fill="#f7e6bc"/>`)}
  ${temple}
  ${label(360, 628, 'DE LOTUSTEMPEL IN DELHI', 13, '#7a6a50')}
  ${sparkle(170, 480, .6, -1)}${sparkle(560, 470, .5, -3)}
  </svg>`;
}

// ---- Chapter 6: the shrine and its gardens ---------------------------------------------------------

function shrineGarden() {
  const p = `${slug}-shrine`;
  const tag = (x, y, year, lx, ly) => `<path d="M${x} ${y}L${lx} ${ly}" stroke="${C.gold}" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="${lx}" cy="${ly}" r="3" fill="${C.gold}"/><rect x="${x - 30}" y="${y - 14}" width="60" height="26" rx="7" fill="${C.paper}" stroke="${C.gold}" stroke-width="1.5"/>${label(x, y + 5, year, 14, '#6d5a3a')}`;
  const beds = (y, half, n, r, d) => Array.from({ length: n }, (_, i) => { const x = 360 - half + (2 * half) * i / (n - 1); return Math.abs(x - 360) < 34 ? '' : `<circle class="m-twinkle"${dl(d - i * .4)} cx="${f1(x)}" cy="${y}" r="${r}" fill="${BLOOMS[i % 4]}"/>`; }).join('');
  const walkers = [[300, 522, 0, 1], [326, 528, 1, .72], [428, 510, 2, .9]].map(([x, y, k, s]) => at(x, y, `<g class="m-bob"${dl(-k * 2)}>${person([{ skin: SKINS[3], top: C.sage, hair: '#2f2622' }, { skin: SKINS[0], top: C.rust, dress: true, long: true, hair: C.blond }, { skin: SKINS[5], top: C.purple, dress: true, long: true, hair: '#2f2622' }][k])}</g>`, s)).join('');
  return `<svg viewBox="0 0 720 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Het graf van de Báb van dichtbij: een wit stenen gebouw met bogen, een achthoekige toren en een gouden koepel, tussen cypressen en palmen. Labels wijzen naar het gebouw uit 1909, de koepel uit 1953 en de terrassen die in 2001 klaar waren. Op het pad door de bloemperken wandelen drie bezoekers">
  <defs><clipPath id="${p}-disc"><circle cx="360" cy="315" r="223"/></clipPath><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#cddbd3"/><stop offset=".7" stop-color="#f3e2bc"/><stop offset="1" stop-color="#f1d6a6"/></linearGradient></defs>
  ${backdrop('#e6dcc6', '#f3ead6')}
  <g clip-path="url(#${p}-disc)">
    <path d="M100 80H620V560H100Z" fill="url(#${p}-sky)"/>
    <path d="M100 300Q360 290 620 300V560H100Z" fill="#b4c7bd"/>
    <path d="M100 330Q360 320 620 330V560H100Z" fill="#6b8a63"/>
    ${[[150, 342, 18], [190, 336, 14], [530, 338, 16], [572, 344, 20], [120, 360, 16], [600, 362, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d7d58"/>`).join('')}
    ${palm(196, 412, 110, -10, { k: .95, cls: 'm-sway' })}${palm(526, 412, 104, 10, { k: .9, cls: 'm-sway' })}
    ${cypress(232, 412, 86, 'm-sway', -1)}${cypress(258, 412, 68, 'm-sway', -3)}${cypress(462, 412, 68, 'm-sway', -2)}${cypress(488, 412, 86, 'm-sway', -4)}
    ${dim(.5, `<circle class="m-pulse" cx="360" cy="226" r="66" fill="#fbe3a0"/>`)}
    ${at(360, 410, shrine(), 1.45)}
    <path d="M100 410Q360 400 620 410V424Q360 416 100 424Z" fill="${WALL}"/>
    <path d="M100 424Q360 416 620 424V560H100Z" fill="${LAWN}"/>
    <path d="M100 462Q360 454 620 462V472Q360 464 100 472Z" fill="${WALL}"/>
    <path d="M100 472Q360 464 620 472V560H100Z" fill="${LAWN2}"/>
    ${beds(440, 230, 22, 4, 0)}${beds(492, 250, 22, 5, -2)}
    <path d="M332 420H388L424 560H296Z" fill="${PATH}"/><path d="M324 466H396M318 490H402M312 514H408" stroke="#dacdb0" stroke-width="1.5"/>
    ${walkers}
  </g>
  ${tag(150, 360, '1909', 290, 385)}${tag(588, 168, '1953', 392, 228)}${tag(604, 470, '2001', 530, 452)}
  </svg>`;
}

// ---- Completion: the gardens at night ----------------------------------------------------------------

function night() {
  const p = `${slug}-night`;
  const stars = Array.from({ length: 30 }, (_, i) => { const x = 140 + (i * 137) % 440, y = 100 + (i * 71) % 170; return `<circle class="m-twinkle"${dl(-(i % 7) * .8)} cx="${x}" cy="${y}" r="${f1(.8 + (i % 3) * .5)}" fill="#fbf3dc"/>`; }).join('');
  // From the foot of the mountain: terraces climb behind the shrine and spread out in front of it.
  let up = '', down = '', lights = '';
  for (let j = 0; j < 8; j++) {
    const y = 300 - j * 16, h = 108 - j * 11;
    up += `<path d="M${360 - h} ${y}Q360 ${y + 5} ${360 + h} ${y}V${y + 4}Q360 ${y + 9} ${360 - h} ${y + 4}Z" fill="#7d8f74"/>`;
    lights += `<circle class="m-twinkle"${dl(-j * .5)} cx="${360 - 8 - j * .3}" cy="${y + 2}" r="1.6" fill="#fde9a8"/><circle class="m-twinkle"${dl(-j * .5 - .2)} cx="${360 + 8 + j * .3}" cy="${y + 2}" r="1.6" fill="#fde9a8"/>`;
  }
  for (let j = 0; j < 6; j++) {
    const y = 400 + j * 26, h = 130 + j * 30;
    down += `<path d="M${360 - h} ${y}Q360 ${y + 10} ${360 + h} ${y}V${y + 7}Q360 ${y + 17} ${360 - h} ${y + 7}Z" fill="#7d8f74"/>`;
    lights += `<circle class="m-twinkle"${dl(-j * .6)} cx="${360 - 30 - j * 7}" cy="${y + 6}" r="${f1(2 + j * .4)}" fill="#fde9a8"/><circle class="m-twinkle"${dl(-j * .6 - .3)} cx="${360 + 30 + j * 7}" cy="${y + 6}" r="${f1(2 + j * .4)}" fill="#fde9a8"/>`;
  }
  const dove = (x, y, d, flip = 1) => at(x, y, `<g class="m-float"${dl(d)}><g transform="scale(${flip} 1)"><path d="M-14 0Q-4 -4 6 -2Q12 -6 16 -4Q14 0 10 1Q2 8 -10 4Z" fill="#fbf8f0"/><path d="M-4 -2Q-10 -16 -2 -20Q2 -10 4 -2Z" fill="#efe9dc"/><circle cx="12" cy="-4" r=".9" fill="${C.ink}"/><path d="M16 -4L19 -3L16 -2Z" fill="${C.gold}"/></g></g>`);
  return `<svg viewBox="0 0 720 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="De tuinen op de berg Karmel in de avond, gezien vanaf de voet van de berg. De terrassen en de trap zijn verlicht met lampjes, en het graf met de gouden koepel straalt in het midden. Aan de hemel staan sterren en een maansikkel, er vliegen twee witte duiven en er zweeft een hartje">
  <defs><clipPath id="${p}-disc"><circle cx="360" cy="315" r="223"/></clipPath><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#3f5264"/><stop offset=".7" stop-color="#6f8086"/><stop offset="1" stop-color="#9a9c8c"/></linearGradient></defs>
  ${backdrop('#e6dcc6', '#f3ead6')}
  <g clip-path="url(#${p}-disc)">
    <path d="M100 80H620V560H100Z" fill="url(#${p}-sky)"/>
    ${stars}
    <path d="M520 150A24 24 0 1 1 496 118A19 19 0 1 0 520 150Z" fill="#f6e6b6"/>
    <path d="M100 330Q200 250 300 196Q360 168 420 196Q520 250 620 330V560H100Z" fill="#4f6650"/>
    ${up}
    <path d="M354 186H366L372 300H348Z" fill="#cfc4a4"/>
    ${dim(.4, `<circle class="m-pulse" cx="360" cy="320" r="62" fill="#f8d98a"/>`)}
    ${at(360, 392, shrine(), .95)}
    <path d="M100 392Q360 386 620 392V560H100Z" fill="#5f7a5c"/>
    ${down}
    <path d="M348 392H372L404 560H316Z" fill="#d9ceaf"/>
    ${lights}
    ${dove(240, 190, 0)}${dove(274, 214, -3, -1)}
  </g>
  <g class="m-float"${dl(-2)}>${heart(470, 214, .55, '#e3b0b8')}</g>
  ${sparkle(150, 560, .6, -1)}${sparkle(578, 540, .5, -2.5)}
  </svg>`;
}

export const hero = id => haifa(id);
export const chapter = i => [null, gate, exile, source, world, shrineGarden][i]();
export const completion = () => night();
export const card = () => haifa('card');
