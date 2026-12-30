// Illustrations for journey 40 (kalender): the Arch of Janus with tear-off calendar & hidden-gods word game,
// shifted Roman month plaques & Caesar's 445-day scroll, Babylon's 7 celestial bodies & Dutch weekday shields,
// Earth's orbit & October 1582's skipped 10 days, and the 17th-century Holland–Utrecht border post.
import { C, SKINS, frame, at, dim, dl, backdrop, label, sparkle, rays, heart, cloud, palm, burst } from '../../art-kit.js';
import { hintBar } from '../../game.js';

// Word-game rounds and layout constants shared with motion.js.
export const WORDS = [
  { clue: 'MAART · OORLOGSGOD', word: 'MARS', tiles: ['M', 'A', 'R', 'S'] },
  { clue: 'WOENSDAG · OPPERGOD', word: 'WODAN', tiles: ['W', 'O', 'D', 'A', 'N'] },
  { clue: 'JANUARI · TWEE GEZICHTEN', word: 'JANUS', tiles: ['J', 'A', 'N', 'U', 'S', 'R'] },
];
export const MAX_SLOTS = 5, MAX_TILES = 6, SLOT_Y = 338, LEDGE_Y = 490;
export const slotX = (n, i) => 360 + (i - (n - 1) / 2) * 58;
export const tileX = (n, i) => 360 + (i - (n - 1) / 2) * 70;
export const FIREWORKS = [
  { x: 184, y: 132, fill: '#f6d56b' },
  { x: 360, y: 96, fill: '#e6a8b2' },
  { x: 536, y: 136, fill: '#d9e7ad' },
];

// Two-faced Janus medallion centred on (0, 0): left profile looks back, right profile looks ahead.
const janusMedallion = () => `
  <circle r="44" fill="#cbb793"/><circle r="39" fill="#efe6cf"/>
  <circle class="janus-left" cx="-14" cy="0" r="24" fill="${C.yellow}" opacity=".18"/>
  <circle class="janus-right" cx="14" cy="0" r="24" fill="${C.yellow}" opacity=".18"/>
  <path d="M0 -28V28" stroke="#b59d76" stroke-width="1.6"/>
  <path d="M-2 -18H-16L-24 -6L-19 -4L-19 7Q-19 15 -9 16H-2Z" fill="#d7ab86"/>
  <path d="M2 -18H16L24 -6L19 -4L19 7Q19 15 9 16H2Z" fill="#dfba96"/>
  <circle cx="-12" cy="-7" r="2" fill="${C.ink}"/><circle cx="12" cy="-7" r="2" fill="${C.ink}"/>
  <path d="M-16 6q4 2 7 0M9 6q4 2 7 0" stroke="${C.ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <path d="M-18 -17Q-9 -27 0 -22Q9 -27 18 -17L15 -11Q0 -17 -15 -11Z" fill="${C.gold}"/>
  <path d="M-10 -24l4-6 6 4 6-4 4 6Z" fill="#e5c158"/>`;

const lantern = (x, y) => at(x, y, `<g class="lantern">
  <path d="M0 0V22" stroke="#8c6a4c" stroke-width="2.5"/>
  <circle class="lantern-glow" cy="36" r="22" fill="${C.glow}" opacity=".38"/>
  <rect x="-11" y="21" width="22" height="28" rx="6" fill="#f6d56b"/>
  <rect x="-7" y="25" width="14" height="20" rx="4" fill="#fff7d6"/>
  <path d="M-13 21H13L9 16H-9ZM-10 49H10L6 54H-6Z" fill="#7a5b3e"/>
</g>`);

export function hero(id = 'hero') {
  const sky = `kalender-${id}-sky`, archShadow = `kalender-${id}-arch`;
  const stars = [[88, 118, .9], [148, 86, .7], [242, 108, .8], [478, 104, .8], [562, 88, .7], [608, 138, .9], [104, 182, .7], [628, 194, .75]];
  const slots = Array.from({ length: MAX_SLOTS }, (_, i) => `
    <g class="slot" transform="translate(${slotX(MAX_SLOTS, i)} ${SLOT_Y})">
      <rect class="slot-box" x="-24" y="-27" width="48" height="54" rx="8" fill="#efe8d2" stroke="#bba882" stroke-width="2"/>
      <text class="slot-char" y="9" text-anchor="middle" font-family="sans-serif" font-size="25" font-weight="700" fill="${C.green}"></text>
    </g>`).join('');
  const tiles = Array.from({ length: MAX_TILES }, (_, i) => `
    <g class="letter-tile" transform="translate(${tileX(MAX_TILES, i)} ${LEDGE_Y})" opacity="0">
      <rect class="tile-ring" x="-33" y="-36" width="66" height="72" rx="13" fill="none" stroke="#f6d56b" stroke-width="3.5" opacity="0"/>
      <rect x="-29" y="-29" width="58" height="62" rx="10" fill="#8b6b4a" opacity=".32"/>
      <rect class="tile-card" x="-29" y="-32" width="58" height="62" rx="10" fill="${C.paper}"/>
      <path d="M-21 -23H21" stroke="#e4dac1" stroke-width="2" stroke-linecap="round"/>
      <text class="tile-char" y="9" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="700" fill="${C.ink}"></text>
    </g>`).join('');
  const fws = FIREWORKS.map(({ x, y, fill }) => `
    <g class="fw" transform="translate(${x} ${y})" opacity="0">
      <g class="fw-rays">${rays(14, 10, 48, fill, 2.6)}<circle r="9" fill="#fffbe6"/></g>
    </g>`).join('');

  return `<svg viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" data-scene="kalender" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Onder een winterse avondhemel staat de stenen boog van de Romeinse god Janus, met één gezicht naar links en één naar rechts. In de boog hangt een scheurkalender met 31 december boven 1 januari tussen warme lantaarns, met sterren en daken op de achtergrond">
  <defs>
    <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ece6cf"/>
      <stop offset="23%" stop-color="#c6d3bf"/>
      <stop offset="56%" stop-color="#4e7361"/>
      <stop offset="100%" stop-color="#223e31"/>
    </linearGradient>
    <linearGradient id="${archShadow}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2c4d3d"/>
      <stop offset="100%" stop-color="#1d352a"/>
    </linearGradient>
  </defs>
  <rect width="720" height="760" fill="url(#${sky})"/>

  <g class="layer">
    <path d="M74 146a20 20 0 1 1 0 34a16 16 0 1 0 0-34Z" fill="#f7eed0" opacity=".88"/>
    <circle cx="648" cy="162" r="18" fill="#f4d87c" opacity=".32"/>
    <circle cx="648" cy="162" r="8" fill="#fff6d2" opacity=".85"/>
    ${stars.map(([x, y, s]) => `<g class="sky-star" transform="translate(${x} ${y}) scale(${s})"><path d="M0 -9L2.5 -2.5L9 0L2.5 2.5L0 9L-2.5 2.5L-9 0L-2.5 -2.5Z" fill="#fff8df"/></g>`).join('')}
    ${fws}
  </g>

  <g class="layer">
    <path d="M0 548Q120 510 250 534Q460 500 720 542V620H0Z" fill="#355847"/>
    <path d="M24 558V496l18-18 18 18v62ZM60 558V484l22-24 22 24v74ZM104 558V504l16-15 16 15v54Z" fill="#294739"/>
    <path d="M582 556V498h38v58ZM626 556V482q20-26 40 0v74ZM672 556V506l18-16 18 16v50Z" fill="#294739"/>
    <g fill="#f3d678" opacity=".82">
      <rect x="36" y="510" width="7" height="10" rx="1.5"/><rect x="74" y="498" width="8" height="11" rx="1.5"/><rect x="86" y="516" width="7" height="10" rx="1.5"/>
      <rect x="596" y="512" width="8" height="11" rx="1.5"/><rect x="640" y="498" width="8" height="11" rx="1.5"/><rect x="684" y="518" width="7" height="10" rx="1.5"/>
    </g>
    <g class="eve-sparks" fill="#f6d56b" opacity=".7">
      <circle cx="84" cy="446" r="3"/><circle cx="96" cy="432" r="2.2"/><circle cx="646" cy="442" r="3"/><circle cx="632" cy="428" r="2.2"/>
    </g>
  </g>

  <g class="layer">
    <rect x="0" y="576" width="720" height="184" fill="#1f392c"/>
    <ellipse cx="360" cy="584" rx="284" ry="20" fill="#182e23" opacity=".6"/>

    <rect x="112" y="556" width="496" height="28" rx="4" fill="#bda884"/>
    <rect x="132" y="534" width="456" height="24" rx="3" fill="#d3c09e"/>

    <path d="M148 534V228L360 128L572 228V534Z" fill="#e5d7bb"/>
    <path d="M134 232L360 120L586 232L574 248L360 144L146 248Z" fill="#cbb692"/>
    <rect x="156" y="236" width="54" height="298" fill="#d8c7a7"/>
    <rect x="510" y="236" width="54" height="298" fill="#d8c7a7"/>
    <g stroke="#c2ae8b" stroke-width="2" opacity=".7">
      <path d="M172 252V520M194 252V520M526 252V520M548 252V520"/>
    </g>
    <rect x="148" y="228" width="70" height="14" rx="3" fill="#c4af8a"/>
    <rect x="502" y="228" width="70" height="14" rx="3" fill="#c4af8a"/>

    <path d="M210 534V348A150 150 0 0 1 510 348V534Z" fill="url(#${archShadow})"/>
    <path d="M204 534V348A156 156 0 0 1 516 348V534" fill="none" stroke="#c8b38f" stroke-width="10"/>
    ${label(183, 218, '21 DEC', 10, '#6e5e44')}
    ${label(537, 218, '1 JAN', 10, '#6e5e44')}
    ${at(360, 184, janusMedallion())}

    ${lantern(242, 266)}
    ${lantern(478, 266)}

    <g class="cal-pad">
      <path d="M316 242V268M404 242V268" stroke="#c9a24a" stroke-width="4" stroke-linecap="round"/>
      <rect x="282" y="264" width="156" height="156" rx="12" fill="#8b6b4a" opacity=".35"/>
      <g class="leaf-jan">
        <rect x="282" y="260" width="156" height="154" rx="12" fill="${C.paper}"/>
        <path d="M282 296H438V272a12 12 0 0 0-12-12H294a12 12 0 0 0-12 12Z" fill="${C.sage}"/>
        ${label(360, 284, 'NIEUWJAAR', 12, C.paper)}
        ${label(360, 352, '1 JAN', 34, C.green)}
        ${label(360, 386, 'EEN NIEUW BEGIN', 11, '#687366')}
      </g>
      <g class="leaf-dec-wrap">
        <g class="leaf-dec">
          <rect x="282" y="260" width="156" height="154" rx="12" fill="#fbf5e3"/>
          <path d="M282 296H438V272a12 12 0 0 0-12-12H294a12 12 0 0 0-12 12Z" fill="${C.rust}"/>
          ${label(360, 284, 'OUDEJAARSAVOND', 11.5, C.paper)}
          ${label(360, 352, '31 DEC', 32, C.ink)}
          ${label(360, 386, 'MIDDERNACHT', 11, '#7b6b58')}
        </g>
      </g>
      <circle cx="316" cy="272" r="5" fill="#e5c158"/><circle cx="404" cy="272" r="5" fill="#e5c158"/>
    </g>

    <g class="word-board" opacity="0">
      <rect x="242" y="254" width="236" height="30" rx="15" fill="#efe6cf" opacity=".95"/>
      <text class="clue-text" x="360" y="274" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700" fill="${C.green}">MAART · OORLOGSGOD</text>
      ${slots}
    </g>

    <rect x="138" y="520" width="444" height="18" rx="4" fill="#c7b28e"/>
    <g class="rest-garland">
      <path d="M214 484Q287 512 360 488Q433 512 506 484" fill="none" stroke="#5f866e" stroke-width="7" stroke-linecap="round"/>
      <circle cx="250" cy="495" r="5" fill="${C.rust}"/><circle cx="320" cy="496" r="5" fill="${C.yellow}"/>
      <circle cx="398" cy="496" r="5" fill="${C.rust}"/><circle cx="468" cy="495" r="5" fill="${C.yellow}"/>
    </g>
    ${tiles}
  </g>

  ${burst(12, 12, 38)}
  ${hintBar('Klik op de boog van Janus en zoek de verborgen goden!', { y: 590 })}
</svg>`;
}

// Chapter 2: Shifted numbered months (Sept–Dec) + Julius Caesar's 445-day year and July/August.
function chapterMonths() {
  const shifted = [
    ['SEPT', '7', '9'],
    ['OKT', '8', '10'],
    ['NOV', '9', '11'],
    ['DEC', '10', '12'],
  ];
  return frame('Bovenaan schuiven januari en februari vóór maart, zodat september, oktober, november en december van plek zeven tot tien opschuiven naar negen tot twaalf. Onderaan staan een boekrol met 445 dagen voor het jaar 46 voor Christus van Julius Caesar en de twee zomermaanden juli en augustus', `
    ${backdrop('#f6f2e4', '#ebe3cc')}
    <rect x="74" y="102" width="572" height="196" rx="16" fill="#f9f5e8"/>
    ${label(360, 132, 'DE OUDE TELLING VANAF MAART', 12, '#6b7565')}

    <g class="m-float">
      <rect x="96" y="156" width="58" height="72" rx="8" fill="#d7e4c7"/>
      ${label(125, 188, 'JAN', 14, C.green)}
      ${label(125, 210, 'NIEUW', 9.5, C.sage)}
      <rect x="160" y="156" width="58" height="72" rx="8" fill="#d7e4c7"/>
      ${label(189, 188, 'FEB', 14, C.green)}
      ${label(189, 210, 'NIEUW', 9.5, C.sage)}
    </g>

    <rect x="232" y="156" width="64" height="72" rx="8" fill="#e5d5bc"/>
    ${label(264, 186, 'MRT', 14, C.ink)}
    ${label(264, 209, 'MARS · 1→3', 9.5, '#7c654d')}

    <path d="M214 252H598" stroke="${C.rust}" stroke-width="3" stroke-dasharray="5 5"/>
    <path d="M594 246l12 6-12 6Z" fill="${C.rust}"/>
    ${label(408, 274, '+2 PLEKKEN OPGESCHOVEN', 11, C.rust)}

    ${shifted.map(([m, oldN, newN], i) => {
      const x = 316 + i * 78;
      return `<g transform="translate(${x} 156)">
        <rect width="70" height="72" rx="8" fill="#ead6c2"/>
        ${label(35, 26, m, 14, C.ink)}
        ${label(20, 52, oldN, 12, '#8b7765')}
        <path d="M30 48h10" stroke="${C.rust}" stroke-width="2"/>
        ${label(51, 53, newN, 14, C.rust)}
      </g>`;
    }).join('')}

    <g transform="translate(215 445)">
      <circle r="92" fill="#e2dac1"/>
      ${dim(.55, `<circle class="m-pulse" r="82" fill="${C.glow}"/>`)}
      <path d="M-56 -22Q-66 -58 -24 -70M56 -22Q66 -58 24 -70" stroke="${C.moss}" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="-66" y="-36" width="132" height="78" rx="8" fill="${C.paper}"/>
      <rect x="-74" y="-42" width="148" height="12" rx="6" fill="#c7a26b"/>
      <rect x="-74" y="36" width="148" height="12" rx="6" fill="#c7a26b"/>
      ${label(0, -8, '445 DAGEN', 18, C.green)}
      ${label(0, 14, '46 V.CHR. · CAESAR', 10.5, '#687366')}
      <rect x="-42" y="56" width="84" height="26" rx="13" fill="${C.green}"/>
      ${label(0, 74, '5 → JULI', 11.5, C.paper)}
    </g>

    <g transform="translate(505 445)">
      <circle r="92" fill="#e2dac1"/>
      <g class="m-spin">${rays(12, 54, 76, '#e5c365', 3.5)}</g>
      <circle r="52" fill="${C.paper}"/>
      <path d="M-26 10L-18 -14L-6 2L0 -18L6 2L18 -14L26 10Z" fill="${C.gold}"/>
      <rect x="-26" y="10" width="52" height="7" rx="2" fill="#b68d38"/>
      ${label(0, 34, 'KEIZER', 10.5, '#687366')}
      <rect x="-56" y="56" width="112" height="26" rx="13" fill="${C.rust}"/>
      ${label(0, 74, '6 → AUGUSTUS', 11.5, C.paper)}
    </g>

    ${sparkle(96, 356, 1.1, -1.2, C.gold)}
    ${sparkle(624, 352, 1, -2.6, C.gold)}
  `);
}

// Chapter 3: Babylonian stargazers, 7 visible celestial bodies, and the 7 Dutch weekday names.
function chapterWeek() {
  const bodies = [
    { x: 184, y: 234, r: 15, fill: '#f4cc5c', name: 'ZON', extra: rays(8, 17, 25, '#f4cc5c', 2.2) },
    { x: 232, y: 176, r: 12, fill: '#f5efd8', name: 'MAAN', crescent: true },
    { x: 294, y: 140, r: 9, fill: '#d67d63', name: 'MARS' },
    { x: 360, y: 126, r: 8, fill: '#cfd8c4', name: 'MERC.' },
    { x: 426, y: 140, r: 12, fill: '#e6be7e', name: 'JUPITER' },
    { x: 488, y: 176, r: 10, fill: '#eab4be', name: 'VENUS' },
    { x: 536, y: 234, r: 11, fill: '#e5c56b', name: 'SATURNUS', ring: true },
  ];
  const days = [
    ['ZO', 'ZON', '#f4cc5c'],
    ['MA', 'MAAN', '#d8dec9'],
    ['DI', 'THINGSUS', '#d8cbb4'],
    ['WO', 'WODAN', '#c8d8c4'],
    ['DO', 'DONAR', '#d7dfbe'],
    ['VR', 'FRIA', '#ead0d5'],
    ['ZA', 'SATURNUS', '#f2d680'],
  ];
  return frame('Boven een Babylonische trappentoren en palmbomen staan zeven hemellichamen aan de nachthemel: de zon, de maan en vijf planeten. Daaronder staan de zeven Nederlandse weekdagen, met Germaanse goden van dinsdag tot en met vrijdag en de Romeinse planeetgod Saturnus bij zaterdag', `
    ${backdrop('#f5f1e3', '#244134')}
    ${sparkle(204, 268, .8, -.7, '#fff6d6')}
    ${sparkle(332, 198, .75, -2.1, '#fff6d6')}
    ${sparkle(468, 214, .8, -3.2, '#fff6d6')}

    ${bodies.map((b, i) => `<g transform="translate(${b.x} ${b.y})">
      ${dim(.35, `<circle class="m-pulse"${dl(-i * .6)} r="${b.r + 9}" fill="${C.glow}"/>`)}
      ${b.extra ?? ''}
      ${b.ring ? `<ellipse rx="22" ry="6.5" fill="none" stroke="#f7e4a3" stroke-width="3" transform="rotate(-18)"/>` : ''}
      ${b.crescent
        ? `<path d="M4 -12a12 12 0 1 0 6 22a10 10 0 1 1-6-22Z" fill="${b.fill}"/>`
        : `<circle r="${b.r}" fill="${b.fill}"/>`}
      ${label(0, b.r + 18, b.name, 9.5, '#e8e2cc')}
    </g>`).join('')}

    <g transform="translate(360 404)">
      <rect x="-112" y="-32" width="224" height="34" rx="3" fill="#b89062"/>
      <rect x="-82" y="-64" width="164" height="34" rx="3" fill="#ca9f6e"/>
      <rect x="-52" y="-94" width="104" height="32" rx="3" fill="#dab282"/>
      <rect x="-24" y="-116" width="48" height="24" rx="2" fill="#ead0a8"/>
      <path d="M-14 2V-94H14V2Z" fill="#9a744a"/>
      ${label(0, -10, 'BABYLONIË', 11, '#fff6df')}
    </g>
    ${palm(206, 404, 62, -8, { k: .72, cls: 'm-sway' })}
    ${palm(514, 404, 58, 8, { k: .68, cls: 'm-sway' })}

    <rect x="52" y="454" width="616" height="128" rx="16" fill="#faf6e8"/>
    ${label(360, 480, 'GERMAANSE GODEN · BEHALVE OP ZATERDAG', 11.5, C.green)}
    ${days.map(([short, god, bg], i) => {
      const x = 100 + i * 86.5, sat = short === 'ZA';
      return `<g transform="translate(${x} 530)">
        <rect x="-38" y="-34" width="76" height="68" rx="10" fill="${bg}" ${sat ? `stroke="${C.rust}" stroke-width="2.5"` : ''}/>
        ${label(0, -8, short, 17, C.ink)}
        ${label(0, 16, god, 9, sat ? C.rust : '#546254')}
      </g>`;
    }).join('')}
    ${heart(532, 502, .22, C.rust)}
  `);
}

// Chapter 4: Earth's 365d 5h 49m orbit + October 1582 skipping 10 days (4 Oct -> 15 Oct) + 400-year rule.
function chapterGregorian() {
  const row1 = [1, 2, 3, 4, 5, 6, 7], row2 = [8, 9, 10, 11, 12, 13, 14], row3 = [15, 16, 17, 18, 19, 20, 21];
  const cell = (d, col, y) => {
    const x = 166 + col * 64;
    const skipped = d >= 5 && d <= 14, jumpFrom = d === 4, jumpTo = d === 15;
    return `<g transform="translate(${x} ${y})">
      <rect x="-26" y="-17" width="52" height="34" rx="7" fill="${jumpTo ? '#f4d575' : jumpFrom ? '#d7e5c6' : skipped ? '#efe9d8' : '#faf6ea'}"/>
      ${label(0, 5, String(d), 14, skipped ? '#b6ae9b' : C.ink)}
      ${skipped ? `<path d="M-16 8L16 -8" stroke="${C.rust}" stroke-width="2.2" stroke-linecap="round"/>` : ''}
    </g>`;
  };
  return frame('Bovenaan draait de aarde om de zon met het bijschrift 365 dagen, 5 uur en 49 minuten. Onderaan hangt het kalenderblad van oktober 1582 waarop 5 tot en met 14 oktober zijn doorgestreept, zodat op donderdag 4 oktober meteen vrijdag 15 oktober volgt, met onderaan 1900 geen schrikkeljaar en 2000 wel', `
    ${backdrop('#f6f2e4', '#e5ecd8')}

    <g transform="translate(360 166)">
      <ellipse rx="198" ry="62" fill="none" stroke="#8ea48c" stroke-width="2.5" stroke-dasharray="6 6"/>
      <g class="m-spin">${rays(12, 24, 38, '#ebbf52', 3)}</g>
      <circle r="22" fill="#f3cd63"/>
      <g transform="translate(174 -30)">
        <g class="m-float">
          <circle r="16" fill="#4f8699"/>
          <path d="M-8 -6q8-6 14 2q-3 9-11 8ZM2 4q7 0 9 7q-7 4-11-2Z" fill="#6f9c6b"/>
        </g>
      </g>
      <rect x="-126" y="42" width="252" height="28" rx="14" fill="${C.paper}"/>
      ${label(0, 61, '365 DAGEN · 5 UUR · 49 MIN', 11.5, C.green)}
    </g>

    <g>
      <rect x="116" y="256" width="488" height="252" rx="14" fill="${C.paper}"/>
      <path d="M116 298H604V270a14 14 0 0 0-14-14H130a14 14 0 0 0-14 14Z" fill="${C.green}"/>
      ${label(360, 283, 'OKTOBER 1582 · PAUS GREGORIUS XIII', 12.5, C.paper)}
      ${row1.map((d, i) => cell(d, i, 336)).join('')}
      ${row2.map((d, i) => cell(d, i, 386)).join('')}
      ${row3.map((d, i) => cell(d, i, 436)).join('')}
      ${label(360, 486, 'DO 4 OKT  →  METEEN VR 15 OKT (-10 DAGEN)', 11.5, C.rust)}
    </g>

    <g transform="translate(360 558)">
      <rect x="-220" y="-20" width="128" height="38" rx="19" fill="#e6e1d0"/>
      ${label(-156, 4, '1900 · GEEN', 11.5, '#6d6658')}
      <rect x="-68" y="-20" width="136" height="38" rx="19" fill="#d7e6c3"/>
      ${label(0, 4, '2000 · WEL (÷400)', 11.5, C.green)}
      <rect x="92" y="-20" width="128" height="38" rx="19" fill="#e6e1d0"/>
      ${label(156, 4, '2100 · GEEN', 11.5, '#6d6658')}
    </g>
  `);
}

// Chapter 5: 17th-century border between Holland (15 mei) and Utrecht (5 mei) in a patchwork polder.
function chapterBorder() {
  const sky = 'kalender-ch5-sky';
  return frame('Een Nederlands polderlandschap als een bonte lappendeken van groene en gouden velden, met links een molen in Holland en rechts een kerktoren in Utrecht. Midden op de dijk staat een grenspaal met twee borden: Holland 15 mei en Utrecht 5 mei, waar een zeventiende-eeuwse reiziger tien dagen terug in de tijd stapt', `
    <rect width="720" height="320" fill="url(#${sky})"/>
    ${cloud(165, 96, .95, 'm-drift')}
    ${cloud(545, 112, .85, 'm-drift')}

    <rect y="300" width="720" height="350" fill="#c9d7b2"/>
    <path d="M0 336L240 318L198 446L0 462Z" fill="#b7ca9f"/>
    <path d="M240 318L470 332L512 452L198 446Z" fill="#dfd4aa"/>
    <path d="M470 332L720 316V458L512 452Z" fill="#9fb98f"/>
    <path d="M0 462L270 448L232 580H0Z" fill="#d7c99f"/>
    <path d="M270 448L520 454L568 584H232Z" fill="#aec49b"/>
    <path d="M520 454L720 458V590H568Z" fill="#cfbe96"/>
    <path d="M0 404Q360 386 720 408V430Q360 408 0 426Z" fill="#7aa3a8" opacity=".82"/>

    <g transform="translate(126 296)">
      <path d="M-22 24L-14 -44H14L22 24Z" fill="#8f6d4d"/>
      <path d="M-16 -44Q0 -62 16 -44Z" fill="#5e4936"/>
      <g transform="translate(0 -38)">
        <g class="m-spin">
          <path d="M0 -56V56M-56 0H56" stroke="#6b4e35" stroke-width="4"/>
          <rect x="2" y="-52" width="11" height="42" fill="#f7f1df" opacity=".9"/>
          <rect x="-13" y="10" width="11" height="42" fill="#f7f1df" opacity=".9"/>
          <rect x="10" y="2" width="42" height="11" fill="#f7f1df" opacity=".9"/>
          <rect x="-52" y="-13" width="42" height="11" fill="#f7f1df" opacity=".9"/>
        </g>
      </g>
    </g>

    <g transform="translate(598 298)">
      <rect x="-22" y="-66" width="44" height="90" fill="#9e8772"/>
      <rect x="-16" y="-108" width="32" height="44" fill="#b29a84"/>
      <path d="M-18 -108L0 -138L18 -108Z" fill="#5d6e64"/>
      <rect x="-6" y="-92" width="12" height="22" rx="6" fill="#ebe5d3"/>
      <rect x="-8" y="-44" width="16" height="26" rx="8" fill="#ebe5d3"/>
    </g>

    <path d="M0 536Q360 500 720 538V650H0Z" fill="#7d9972"/>
    <path d="M60 564Q360 526 660 566" fill="none" stroke="#e4d6b5" stroke-width="34" stroke-linecap="round"/>
    <path d="M360 312V640" stroke="${C.paper}" stroke-width="3.5" stroke-dasharray="8 8" opacity=".9"/>

    <g transform="translate(360 492)">
      <rect x="-9" y="-186" width="18" height="196" rx="4" fill="#efe9d6"/>
      <path d="M-9 -150H9V-126H-9ZM-9 -102H9V-78H-9ZM-9 -54H9V-30H-9Z" fill="${C.rust}"/>
      <circle cy="-192" r="12" fill="${C.gold}"/>

      <path d="M-10 -168H-188L-206 -146L-188 -124H-10Z" fill="${C.green}"/>
      ${label(-104, -149, '← HOLLAND', 12, '#d9e7ad')}
      ${label(-104, -132, '15 MEI (NIEUW)', 12.5, C.paper)}

      <path d="M10 -154H188L206 -132L188 -110H10Z" fill="${C.rust}"/>
      ${label(104, -135, 'UTRECHT →', 12, '#fde8cf')}
      ${label(104, -118, '5 MEI (OUD)', 12.5, C.paper)}
    </g>

    <g transform="translate(426 548)">
      <g class="m-bob">
        <ellipse rx="22" ry="6" fill="#3a5239" opacity=".28"/>
        <path d="M-9 -4V-32M8 -4V-32" stroke="#4d4035" stroke-width="8" stroke-linecap="round"/>
        <path d="M-22 -28Q-16 -68 0 -72Q18 -68 24 -26Z" fill="#4f6d82"/>
        <path d="M-14 -68Q0 -60 14 -68L12 -58Q0 -52 -12 -58Z" fill="${C.paper}"/>
        <circle cy="-82" r="12" fill="${SKINS[0]}"/>
        <ellipse cy="-91" rx="22" ry="5" fill="#3c352f"/>
        <path d="M-13 -91Q-11 -106 0 -106Q11 -106 13 -91Z" fill="#3c352f"/>
        <circle cx="5" cy="-82" r="1.8" fill="${C.ink}"/>
      </g>
    </g>

    <rect x="234" y="592" width="252" height="34" rx="17" fill="${C.paper}"/>
    ${label(360, 614, '10 DAGEN TERUG IN DE TIJD!', 12.5, C.green)}
  `, `<linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dfe8d5"/><stop offset="100%" stop-color="#f5f0dc"/></linearGradient>`);
}

export function chapter(i) {
  if (i === 1) return chapterMonths();
  if (i === 2) return chapterWeek();
  if (i === 3) return chapterGregorian();
  return chapterBorder();
}

export function completion() {
  const sky = 'kalender-done-sky';
  return frame('Feestelijke oudejaarshemel boven Nederlandse daken en de gouden medaille van Janus, met een vaandel voor 1 januari en zacht vuurwerk', `
    <rect width="720" height="650" fill="url(#${sky})"/>
    <g transform="translate(182 162)">${dim(.85, `<g class="m-pulse">${rays(14, 12, 54, '#f6d56b', 2.8)}<circle r="10" fill="#fffbe6"/></g>`)}</g>
    <g transform="translate(538 154)">${dim(.85, `<g class="m-pulse"${dl(-1.8)}>${rays(14, 12, 50, '#e6a8b2', 2.8)}<circle r="10" fill="#fffbe6"/></g>`)}</g>
    <g transform="translate(360 108)">${dim(.9, `<g class="m-pulse"${dl(-3.1)}>${rays(16, 14, 62, '#d9e7ad', 3)}<circle r="11" fill="#fffbe6"/></g>`)}</g>
    ${sparkle(116, 224, 1.1, -.8, '#fff7d6')}
    ${sparkle(608, 228, 1.1, -2.3, '#fff7d6')}
    ${sparkle(272, 198, .9, -1.5, '#f6d56b')}
    ${sparkle(452, 196, .9, -2.9, '#f6d56b')}

    ${at(360, 268, janusMedallion(), 1.25)}
    <g transform="translate(360 398)">
      <rect x="-136" y="-36" width="272" height="74" rx="14" fill="${C.paper}"/>
      ${label(0, -4, '1 JANUARI', 26, C.green)}
      ${label(0, 22, 'GELUKKIG LEESJAAR, ALEX!', 11.5, C.rust)}
    </g>
    ${heart(360, 468, .5, '#e6a8b2')}

    <path d="M0 556Q180 526 360 546Q540 524 720 554V650H0Z" fill="#1d352a"/>
    <path d="M84 566V502l22-22 22 22v64ZM136 566V488l26-26 26 26v78ZM532 566V492l24-24 24 24v74ZM588 566V506l20-20 20 20v60Z" fill="#274638"/>
    <g fill="#f6d56b" opacity=".85">
      <rect x="100" y="516" width="9" height="13" rx="2"/><rect x="154" y="504" width="10" height="14" rx="2"/>
      <rect x="548" y="508" width="10" height="14" rx="2"/><rect x="602" y="520" width="9" height="13" rx="2"/>
    </g>
  `, `<linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#274739"/><stop offset="58%" stop-color="#3c6250"/><stop offset="100%" stop-color="#244033"/></linearGradient>`);
}

export function card() {
  return hero('card');
}
