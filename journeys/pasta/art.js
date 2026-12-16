// Pasta artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page (this file needs none).
//
// The hero is a Neapolitan pasta workshop: a wooden press with a brass barrel and, under it, a round
// bronze die (trafila) with six pasta shapes in it. The die turns (.pa-spin, rotated by motion.js around
// DIE); the shape at the bottom sits at the outlet. Pressing lowers the ram (.pa-ram) and a piece
// (.pa-drop, one .pa-shape per kind) falls into the bowl, where it stays (.pa-in). An order slip on the
// wall (.pa-slip-title, .pa-line, .pa-tick) shows what to make. Behind: a window on Vesuvius, a rack of
// drying spaghetti and a pot of steaming water. The positions motion.js needs are exported.
import { C, frame, label, sparkle, heart, cloud, burst } from '../../art-kit.js';
import { hintBar } from '../../game.js';

export const startHint = 'Klik op de pastapers en maak de bestelling klaar';
// The six shapes, in their order round the die; meaning is the Dutch translation shown after a match.
export const SHAPES = [
  { name: 'penne', meaning: 'Penne betekent pennen: schuin afgesneden, als een ganzenveer.' },
  { name: 'farfalle', meaning: 'Farfalle betekent vlinders. Zie je de vleugels?' },
  { name: 'fusilli', meaning: 'Fusilli zijn spiraaltjes. Daar blijft saus goed aan plakken.' },
  { name: 'conchiglie', meaning: 'Conchiglie betekent schelpen, net als op het strand.' },
  { name: 'ravioli', meaning: 'Ravioli zijn kussentjes met een vulling van kaas of vlees.' },
  { name: 'spaghetti', meaning: 'Spaghetti betekent touwtjes. Lang, dun en lekker!' },
];
export const DIE = { x: 360, y: 412, r: 92, slot: 58 }; // the die's centre, radius and the radius of the shapes
export const OUTLET = [360, 516];                        // where a pressed piece comes out
export const BOWL = [[322, 563], [348, 557], [374, 560], [398, 565], [336, 570], [386, 571]]; // a resting place per shape

const P = { pasta: '#ecd08a', shade: '#d4b067', ridge: '#c39a52', light: '#f6e3a8' };
const BRONZE = { face: '#b98a4a', rim: '#8f6633', hole: '#6b4c2c', hub: '#d7ad66' };

// ---- Pasta shapes, centred on the origin, about 44 wide ----------------------------------------------

export function shape(k) {
  switch (SHAPES[k].name) {
    case 'penne': return `<path d="M-20 14L4 -16H22L-2 14Z" fill="${P.pasta}"/><path d="M-13 14L11 -16M-6 14L18 -16" stroke="${P.ridge}" stroke-width="1.5"/><ellipse cx="13" cy="-16" rx="9" ry="3" fill="${P.shade}"/>`;
    case 'farfalle': return `<path d="M0 0L-22 -16Q-17 -8 -24 0Q-17 8 -22 16Z" fill="${P.pasta}"/><path d="M0 0L22 -16Q17 -8 24 0Q17 8 22 16Z" fill="${P.pasta}"/>
      <path d="M-20 -12l-3 4 3 4-3 4 3 4-3 4M20 -12l3 4-3 4 3 4-3 4 3 4" stroke="${P.ridge}" stroke-width="1.4" fill="none"/><rect x="-5" y="-7" width="10" height="14" rx="3" fill="${P.shade}"/>`;
    case 'fusilli': return [0, 1, 2, 3, 4].map(i => `<ellipse cx="0" cy="${-16 + i * 8}" rx="14" ry="5" transform="rotate(-24 0 ${-16 + i * 8})" fill="${i % 2 ? P.shade : P.pasta}"/>`).join('');
    case 'conchiglie': return `<path d="M-20 6Q-22 -14 0 -18Q22 -14 20 6Q10 16 0 14Q-10 16 -20 6Z" fill="${P.pasta}"/>
      <path d="M-12 8Q-13 -6 -6 -15M0 12V-17M12 8Q13 -6 6 -15" stroke="${P.ridge}" stroke-width="1.5" fill="none"/><ellipse cx="0" cy="6" rx="10" ry="4.5" fill="${P.shade}"/>`;
    case 'ravioli': return `<rect x="-18" y="-18" width="36" height="36" rx="4" fill="${P.pasta}"/><rect x="-16" y="-16" width="32" height="32" rx="3" fill="none" stroke="${P.ridge}" stroke-width="2.4" stroke-dasharray="3 3"/><ellipse rx="10" ry="9" fill="${P.light}"/>`;
    default: return [0, 1, 2, 3, 4].map(i => `<path d="M-22 ${-12 + i * 6}Q0 ${-16 + i * 6} 22 ${-11 + i * 6}" stroke="${i % 2 ? P.shade : P.pasta}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`).join('');
  }
}

// ---- Workshop pieces -----------------------------------------------------------------------------------

// The bronze die with the six shapes; slot k sits at the outlet (bottom) when the die is turned by -60k°.
const die = () => `<g transform="translate(${DIE.x} ${DIE.y})">
  <circle r="${DIE.r + 6}" fill="${BRONZE.rim}"/>
  <g class="pa-spin"><circle r="${DIE.r}" fill="${BRONZE.face}"/><circle r="${DIE.r - 10}" fill="none" stroke="${BRONZE.rim}" stroke-width="2" opacity=".5"/>
    ${SHAPES.map((_, k) => `<g transform="rotate(${k * 60}) translate(0 ${DIE.slot})"><circle r="25" fill="${BRONZE.hole}"/><g transform="scale(.8)">${shape(k)}</g></g>`).join('')}
    <circle r="16" fill="${BRONZE.hub}"/><circle r="6" fill="${BRONZE.rim}"/></g>
  <circle class="pa-ring" cy="${DIE.slot}" r="29" fill="none" stroke="${C.glow}" stroke-width="4" opacity=".75"/>
</g>
<path d="M${OUTLET[0] - 9} ${OUTLET[1] + 4}L${OUTLET[0]} ${OUTLET[1] - 8}L${OUTLET[0] + 9} ${OUTLET[1] + 4}Z" fill="${C.rust}"/>`;

// The wooden press: two posts, a beam, a screw with a T-handle, and the brass barrel with its ram.
const press = () => `<rect x="222" y="104" width="276" height="34" rx="6" fill="${C.woodDark}"/>
  <rect x="236" y="120" width="26" height="440" fill="${C.wood}"/><rect x="458" y="120" width="26" height="440" fill="${C.wood}"/>
  <rect x="226" y="548" width="46" height="14" rx="3" fill="${C.woodDark}"/><rect x="448" y="548" width="46" height="14" rx="3" fill="${C.woodDark}"/>
  <g class="pa-ram">
    <rect x="353" y="40" width="14" height="196" fill="#8e8a7c"/>
    ${Array.from({ length: 11 }, (_, i) => `<path d="M353 ${48 + i * 9}l14 5" stroke="#6e6a5e" stroke-width="2"/>`).join('')}
    <g transform="translate(360 52)"><g class="pa-handle"><rect x="-76" y="-6" width="152" height="12" rx="6" fill="${C.woodDark}"/><circle cx="-76" r="11" fill="${C.wood}"/><circle cx="76" r="11" fill="${C.wood}"/></g></g>
  </g>
  <rect x="300" y="226" width="120" height="104" rx="8" fill="#c9a65a"/>
  <rect x="300" y="226" width="22" height="104" rx="8" fill="#e0c27c" opacity=".7"/><rect x="396" y="226" width="24" height="104" rx="8" fill="#a8873f" opacity=".6"/>
  <rect x="292" y="220" width="136" height="14" rx="4" fill="#b08e47"/><rect x="292" y="318" width="136" height="12" rx="4" fill="#b08e47"/>
  <path d="M262 272H300M420 272H458" stroke="${C.woodDark}" stroke-width="10"/>`;

// The bowl: the back rim, the resting pieces (.pa-in, one per shape), the win sauce, then the front.
const bowl = () => `<ellipse cx="360" cy="566" rx="76" ry="14" fill="#e3d8c3"/>
  <ellipse cx="360" cy="568" rx="68" ry="10" fill="#d4c7ad"/>
  ${BOWL.map(([x, y], k) => `<g class="pa-in" data-k="${k}" opacity="0"><g transform="translate(${x} ${y}) scale(.6)">${shape(k)}</g></g>`).join('')}
  <g class="pa-sauce" opacity="0"><path d="M318 560Q330 544 352 548Q366 540 382 548Q404 546 404 562Q380 570 360 566Q336 572 318 560Z" fill="${C.rust}"/>
    <path d="M362 546q8 -10 18 -6q-4 10 -18 6Z" fill="${C.moss}"/><circle cx="340" cy="556" r="3" fill="#d58a6a"/><circle cx="388" cy="557" r="2.5" fill="#d58a6a"/></g>
  <path d="M284 566Q290 616 360 620Q430 616 436 566Q400 580 360 580Q320 580 284 566Z" fill="#f4efe2"/>
  <path d="M296 590Q360 606 424 590" stroke="#7fa0a8" stroke-width="4" fill="none" opacity=".7"/>`;

// The order slip on the wall: a title and three lines, each with a tick.
const slip = first => `<g transform="rotate(-3 118 410)">
  <rect x="44" y="318" width="150" height="196" rx="4" fill="#fbf6e6"/><rect x="44" y="318" width="150" height="196" rx="4" fill="none" stroke="#e1d5b8" stroke-width="2"/>
  <circle cx="119" cy="330" r="6" fill="${C.rust}"/>
  <text class="pa-slip-title" x="119" y="364" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" letter-spacing="1" fill="${C.sage}">UIT DE PERS</text>
  <path d="M60 376H178" stroke="#e1d5b8" stroke-width="2"/>
  ${[0, 1, 2].map(i => `<text class="pa-line" x="80" y="${412 + i * 38}" font-family="sans-serif" font-size="18" font-weight="700" fill="${C.ink}">${i === 0 ? first : ''}</text>
  <path class="pa-tick" d="M58 ${405 + i * 38}l6 6 11 -13" stroke="${C.moss}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`).join('')}
</g>`;

const vesuvius = () => `<rect x="56" y="96" width="160" height="176" rx="4" fill="${C.woodDark}"/>
  <rect x="66" y="106" width="140" height="156" fill="#dfe7dc"/>
  <path d="M66 222L112 168Q128 158 144 168L206 220V262H66Z" fill="#9aa892"/><path d="M118 165Q128 160 138 165L130 174Z" fill="#7d8b77"/>
  <path class="pa-plume" d="M128 160Q120 140 132 128Q146 118 140 104" stroke="#f3efe2" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>
  <rect x="66" y="230" width="140" height="32" fill="#a8c3c2"/>
  <path d="M136 106V262M66 184H206" stroke="${C.woodDark}" stroke-width="6"/>`;

const rack = () => `<rect x="514" y="118" width="10" height="200" fill="${C.woodDark}"/><rect x="684" y="118" width="10" height="200" fill="${C.woodDark}"/>
  <rect x="508" y="124" width="192" height="8" rx="4" fill="${C.wood}"/>
  <g class="pa-strands">${Array.from({ length: 21 }, (_, i) => `<path d="M${532 + i * 7.5} 130Q${530 + i * 7.5} ${210 + (i % 4) * 6} ${533 + i * 7.5} ${276 + (i % 5) * 8}" stroke="${i % 3 ? P.pasta : P.shade}" stroke-width="2.6" fill="none"/>`).join('')}</g>`;

const pot = () => `<g class="pa-steam">${[0, 1, 2].map(i => `<path d="M${590 + i * 24} 470q-10 -18 0 -36q10 -18 0 -36" stroke="#fbf6e6" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>`).join('')}</g>
  <path d="M560 486H676L668 556Q618 566 568 556Z" fill="#5d6b6a"/><rect x="552" y="478" width="132" height="12" rx="5" fill="#4b5756"/>
  <path d="M574 562L586 580H652L664 562Z" fill="#4b5756"/>
  <path class="pa-flame" d="M600 586q8 -18 18 -2q10 -16 18 2Z" fill="${C.yellow}" opacity=".85"/>`;

// ---- Hero: the pasta workshop in Naples ------------------------------------------------------------------

function workshop({ game = true } = {}) {
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een Napolitaanse pastawerkplaats met een houten pers en een bronzen schijf met zes pastavormen, een kom, een rek met spaghetti en een raam met uitzicht op de Vesuvius">
  <rect width="720" height="760" fill="#efe2c6"/>
  <rect y="430" width="720" height="130" fill="#e6d5b3"/><path d="M0 430H720" stroke="#d8c59f" stroke-width="4"/>
  ${vesuvius()}${rack()}
  <rect y="560" width="720" height="200" fill="#c9a27a"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 80} 560L${i * 80 - 40} 760" stroke="#b78f68" stroke-width="2"/>`).join('')}
  <path d="M0 640H720" stroke="#b78f68" stroke-width="2"/>
  ${slip(SHAPES[0].name)}${press()}${pot()}
  <ellipse cx="360" cy="618" rx="84" ry="8" fill="${C.ink}" opacity=".12"/>
  ${die()}${bowl()}
  <g class="pa-drop" opacity="0">${SHAPES.map((_, k) => `<g class="pa-shape" data-k="${k}" opacity="0">${shape(k)}</g>`).join('')}</g>
  ${burst(10, 12, 38)}
  <rect class="pa-veil" width="720" height="760" fill="#f7f5ed" opacity="0"/>
  ${game ? hintBar(startHint) : ''}</svg>`;
}
export const hero = () => workshop();
export const card = () => workshop({ game: false });

// ---- Chapters 2 to 6 and the completion ------------------------------------------------------------------

function camel(x, y, k = 1, pack = C.rust) {
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-30 -56l-4 56M-14 -56l2 56M18 -56l-2 56M32 -56l4 56" stroke="#b08f68" stroke-width="7" stroke-linecap="round"/>
    <path d="M-42 -60Q-34 -98 -8 -82Q6 -104 28 -80Q42 -72 40 -56Q0 -46 -42 -56Z" fill="#c9a77c"/>
    <path d="M34 -66Q56 -80 56 -102L68 -104Q74 -96 64 -94Q62 -72 44 -56Z" fill="#c9a77c"/><circle cx="64" cy="-100" r="1.8" fill="${C.ink}"/>
    <rect x="-24" y="-100" width="36" height="22" rx="5" fill="${pack}"/><path d="M-24 -90H12" stroke="${C.cream}" stroke-width="2" opacity=".6"/></g>`;
}
function ship(x, y, k = 1) {
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-60 0H60L44 22H-44Z" fill="${C.woodDark}"/><path d="M0 0V-96" stroke="${C.woodDark}" stroke-width="5"/>
    <path d="M2 -92Q46 -60 40 -8H2Z" fill="${C.cream}"/><path d="M-2 -80L-40 -10H-2Z" fill="#efe3c6"/></g>`;
}

// Chapter 2: a caravan and a ship carry goods west along a dotted route, with strings of itriyya drying.
function silkRoad() {
  return frame('Een karavaan kamelen trekt door de woestijn langs een stippellijn naar het westen, terwijl een schip over zee vaart', `<rect width="720" height="650" fill="#f1e4c6"/>
    <circle cx="590" cy="120" r="46" fill="#f3d39a"/>${cloud(200, 110, .8, 'm-drift')}
    <path d="M400 330Q560 300 720 320V650H400Z" fill="#a8c3c2"/>
    <path d="M0 330Q120 300 250 324Q360 344 450 326Q490 420 446 520Q420 600 450 650H0Z" fill="#e2c894"/>
    <path d="M440 330Q520 316 720 326" stroke="#c6dad6" stroke-width="3" fill="none"/>
    <path d="M30 420Q180 380 300 410Q400 436 520 400Q600 376 690 390" stroke="${C.rust}" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round" fill="none"/>
    ${label(70, 470, 'CHINA', 15, '#8a6a4a')}${label(650, 450, 'SICILIË', 15, '#4f6f73')}
    <g class="m-drift">${camel(150, 520, .7)}${camel(250, 530, .7, C.olive)}${camel(350, 520, .7, C.gold)}</g>
    <g class="m-bob">${ship(590, 360, .8)}</g>
    <path d="M0 560Q180 540 360 556Q420 560 440 650H0Z" fill="#d7b981"/>
    <g transform="translate(70 590)"><path d="M0 0V-70M120 0V-70M-6 -66H126" stroke="${C.woodDark}" stroke-width="5"/>
      ${Array.from({ length: 12 }, (_, i) => `<path class="m-sway" style="--d:${-i * .3}s" d="M${8 + i * 9.5} -66v${30 + (i % 3) * 6}" stroke="${P.pasta}" stroke-width="2.4"/>`).join('')}</g>
    ${label(130, 630, 'ITRIYYA', 12, '#8a6a4a')}`);
}

// Chapter 3: Genoa harbour, a basket full of macaroni on the quay while Polo's ship is still far away.
function genoa() {
  return frame('In de haven van Genua staat een mand vol macaroni op de kade, terwijl ver op zee een schip nog onderweg is', `<rect width="720" height="650" fill="#e9e6d6"/>
    <path d="M0 300H720V650H0Z" fill="#a8c3c2"/>
    <path d="M0 240L60 200 110 220 170 170 240 210 300 190V300H0Z" fill="#c7c2a6"/>
    ${[20, 80, 140, 200, 250].map((x, i) => `<rect x="${x}" y="${220 - (i % 3) * 22}" width="46" height="${90 + (i % 3) * 22}" fill="${['#e7c9a0', '#d9a98a', '#efdcb4'][i % 3]}"/><rect x="${x + 14}" y="${240 - (i % 3) * 22}" width="12" height="16" fill="#8f7a62" opacity=".6"/>`).join('')}
    <rect x="232" y="150" width="22" height="160" fill="#e8e0c8"/><path d="M228 150h30l-15 -26Z" fill="${C.rust}"/>
    <g class="m-bob" style="--d:-2s">${ship(600, 330, .55)}</g>
    <path d="M520 336q20 -6 40 0" stroke="#c6dad6" stroke-width="3" fill="none"/>
    <path d="M0 440H460L500 650H0Z" fill="#b9ab8c"/><path d="M0 440H460" stroke="#a3967a" stroke-width="5"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${i * 80} 440L${i * 80 + 20} 650" stroke="#a89a7d" stroke-width="2"/>`).join('')}
    <g class="m-float" style="--d:-1s"><g transform="translate(250 560)">
      <path d="M-90 -70H90L70 20H-70Z" fill="#c69e64"/>
      ${Array.from({ length: 6 }, (_, i) => `<path d="M-84 ${-56 + i * 13}H84" stroke="#a87f48" stroke-width="3"/>`).join('')}
      ${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${-64 + i * 16} ${-78 - (i % 3) * 6}) rotate(${-30 + i * 9}) scale(.7)">${shape(i % 2 ? 0 : 2)}</g>`).join('')}
      <rect x="40" y="-30" width="66" height="32" rx="3" fill="#fbf6e6" transform="rotate(8 40 -30)"/>
      <text x="74" y="-6" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="${C.ink}" transform="rotate(8 40 -30)">1279</text></g></g>
    ${label(130, 140, 'GENUA', 15, '#687366')}
    <text x="600" y="250" text-anchor="middle" font-family="sans-serif" font-size="42" font-weight="700" fill="${C.rust}" opacity=".7" class="m-float">?</text>`);
}

// Chapter 4: north and south. Green hills with eggs and nests of tagliatelle; a sunny wheat field with pasta drying.
function regions() {
  const nest = (x, y) => `<g transform="translate(${x} ${y})">${[0, 1, 2, 3].map(i => `<ellipse rx="${26 - i * 5}" ry="${10 - i * 2}" cy="${-i * 2}" fill="none" stroke="${i % 2 ? P.shade : P.pasta}" stroke-width="5"/>`).join('')}</g>`;
  const egg = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="17" fill="#fbf6e6"/>`;
  return frame('Links groene heuvels met eieren en nestjes tagliatelle, rechts een zonnig tarweveld waar pasta in de zon droogt', `<rect width="720" height="650" fill="#eee6cf"/>
    <rect width="360" height="650" fill="#dfe8d4"/><rect x="360" width="360" height="650" fill="#f4e3b8"/>
    <circle cx="560" cy="130" r="56" fill="#f3cf86" class="m-float"/>
    <path d="M0 330Q90 270 180 310Q270 260 360 300V650H0Z" fill="#9fb889"/><path d="M0 400Q120 360 240 392Q300 404 360 380V650H0Z" fill="#87a477"/>
    <path d="M360 340Q480 320 600 336Q660 344 720 330V650H360Z" fill="#e3c77d"/>
    ${Array.from({ length: 14 }, (_, i) => `<path class="m-sway" style="--d:${-i * .4}s" d="M${380 + i * 24} 420v-46m0 0l-5 -8m5 8l5 -8m-5 0l-4 -8m4 8l4 -8" stroke="#c9a24a" stroke-width="2.6" fill="none"/>`).join('')}
    <rect x="40" y="470" width="280" height="110" rx="10" fill="#d9bf95"/>
    ${nest(110, 522)}${nest(190, 530)}${egg(258, 515)}${egg(282, 528)}${egg(238, 534)}
    <path d="M70 560H160" stroke="${C.woodDark}" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(420 470)"><path d="M0 110V0M240 110V0M-6 6H246" stroke="${C.woodDark}" stroke-width="6"/>
      ${Array.from({ length: 22 }, (_, i) => `<path class="m-sway" style="--d:${-i * .2}s" d="M${10 + i * 10.5} 6v${70 + (i % 4) * 6}" stroke="${i % 3 ? P.pasta : P.shade}" stroke-width="2.8"/>`).join('')}</g>
    ${label(180, 80, 'NOORD', 18, '#517c67')}${label(540, 260, 'ZUID', 18, '#a5793f')}
    <path d="M360 0V650" stroke="#fbf6e6" stroke-width="6"/>`);
}

// Chapter 5: a Naples street seller with a steaming cauldron, a boy eating macaroni with his hands.
function naples() {
  return frame('Een straatverkoper in Napels schept dampende macaroni uit een grote ketel, en een jongen eet de lange slierten met zijn handen', `<rect width="720" height="650" fill="#f0e1c4"/>
    <path d="M0 250L120 160Q150 140 180 160L330 250Z" fill="#b9b39b"/><path class="m-steam" d="M150 150q-8 -20 6 -36" stroke="#f3efe2" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${[[360, 120, '#e7c9a0'], [470, 90, '#d9a98a'], [590, 130, '#efdcb4']].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="110" height="${330 - y}" fill="${f}"/>${[0, 1].map(r => [0, 1].map(c => `<rect x="${x + 20 + c * 46}" y="${y + 30 + r * 70}" width="24" height="36" fill="#8f7a62" opacity=".55"/>`).join('')).join('')}`).join('')}
    <path d="M380 250H690" stroke="#8c6a4c" stroke-width="3"/>
    ${Array.from({ length: 26 }, (_, i) => `<path class="m-sway" style="--d:${-i * .25}s" d="M${386 + i * 11.5} 250v${40 + (i % 4) * 8}" stroke="${i % 3 ? P.pasta : P.shade}" stroke-width="2.4"/>`).join('')}
    <path d="M0 330H720V650H0Z" fill="#c8b08a"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 90} 330L${i * 90 - 50} 650" stroke="#b49b75" stroke-width="2"/>`).join('')}
    <g transform="translate(250 520)">
      <g class="m-steam">${[0, 1, 2].map(i => `<path style="--d:${-i}s" d="M${-30 + i * 30} -100q-10 -20 0 -40q10 -20 0 -40" stroke="#fbf6e6" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>
      <path d="M-70 -90H70L60 0Q0 12 -60 0Z" fill="#5d6b6a"/><rect x="-78" y="-98" width="156" height="14" rx="6" fill="#4b5756"/>
      <path d="M-40 0L-50 30M40 0L50 30" stroke="#4b5756" stroke-width="8"/><path d="M-30 22q10 -22 22 -2q12 -20 22 2q12 -18 18 4Z" fill="${C.yellow}"/>
    </g>
    <g transform="translate(130 560)"><path d="M-22 -110L22 -110L18 -40H-18Z" fill="#f4efe2"/><circle cy="-128" r="18" fill="#c99572"/>
      <path d="M-18 -142Q0 -164 18 -142Z" fill="#fbf6e6"/><path d="M-18 -40L-16 0M18 -40L16 0" stroke="#5f7f9b" stroke-width="12"/>
      <path d="M18 -100L58 -118" stroke="#f4efe2" stroke-width="10" stroke-linecap="round"/><path d="M58 -118L112 -112" stroke="${C.woodDark}" stroke-width="5"/><ellipse cx="116" cy="-110" rx="12" ry="5" fill="${C.woodDark}"/></g>
    <g class="m-bob"><g transform="translate(480 560)">
      <path d="M-20 -86L20 -86L16 -30H-16Z" fill="${C.rust}"/><circle cy="-104" r="17" fill="#e3b9a0"/><path d="M-16 -114Q0 -128 16 -114Q10 -120 0 -120Q-10 -120 -16 -114Z" fill="${C.hair}"/>
      <path d="M-16 -30L-14 0M16 -30L14 0" stroke="#4d6a84" stroke-width="11"/>
      <path d="M16 -76L24 -142" stroke="${C.rust}" stroke-width="9" stroke-linecap="round"/><circle cx="24" cy="-146" r="6" fill="#e3b9a0"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${20 + i * 3} -146Q${12 + i * 4} -124 ${4 + i * 3} -110" stroke="${P.pasta}" stroke-width="2.6" fill="none"/>`).join('')}
      <ellipse cx="2" cy="-100" rx="4" ry="3" fill="#b76e55"/></g></g>
    ${label(560, 620, 'NAPELS', 15, '#7a6248')}`);
}

// Chapter 6: a plate of spaghetti with tomato sauce, tomatoes and basil, pesto and a few shapes.
function sauce() {
  const tomato = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.rust}"/><path d="M${x - 6} ${y - r + 2}l6 4 6 -4 -6 -3Z" fill="${C.moss}"/>`;
  return frame('Een bord spaghetti met tomatensaus en basilicum, met tomaten, een potje pesto en een paar pastavormen eromheen', `<rect width="720" height="650" fill="#f2e7cd"/>
    <path d="M0 0H720V650H0Z" fill="url(#pasta-cloth)"/>
    <ellipse cx="360" cy="350" rx="210" ry="150" fill="#e3d8c3"/><ellipse cx="360" cy="340" rx="200" ry="140" fill="#fbf6e6"/><ellipse cx="360" cy="340" rx="150" ry="100" fill="#f1ead8"/>
    ${Array.from({ length: 18 }, (_, i) => `<path d="M${260 + (i % 6) * 10} ${300 + i * 4}Q360 ${250 + i * 8} ${460 - (i % 5) * 9} ${310 + i * 3}" stroke="${i % 3 ? P.pasta : P.shade}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M300 320Q330 280 370 294Q410 284 422 318Q400 346 362 340Q326 348 300 320Z" fill="${C.rust}"/>
    <g class="m-float"><path d="M352 290q14 -20 34 -10q-8 18 -34 10Z" fill="${C.moss}"/><path d="M346 296q-18 -14 -32 0q16 12 32 0Z" fill="#7fa36e"/></g>
    <g class="m-steam">${[0, 1, 2].map(i => `<path style="--d:${-i * 1.3}s" d="M${320 + i * 40} 250q-10 -20 0 -40q10 -20 0 -40" stroke="#fbf6e6" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>
    ${tomato(120, 520, 34)}${tomato(180, 560, 24)}${tomato(600, 140, 28)}
    <g transform="translate(600 520)"><rect x="-36" y="-56" width="72" height="70" rx="10" fill="#7fa36e"/><rect x="-40" y="-70" width="80" height="18" rx="5" fill="${C.woodDark}"/>${label(0, -12, 'PESTO', 13, '#f4efe2')}</g>
    ${[[110, 130, 1], [190, 90, 3], [640, 300, 4], [80, 330, 5]].map(([x, y, k]) => `<g class="m-bob" style="--d:${-x / 100}s"><g transform="translate(${x} ${y}) scale(1.1)">${shape(k)}</g></g>`).join('')}
    ${sparkle(250, 190, 1.2, -1)}${sparkle(500, 520, 1, -2)}`,
    `<pattern id="pasta-cloth" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#f2e7cd"/><rect width="30" height="30" fill="#ead6c4"/><rect x="30" y="30" width="30" height="30" fill="#ead6c4"/></pattern>`);
}

export const chapter = i => [null, silkRoad, genoa, regions, naples, sauce][i]();

export const completion = () => frame('Twee kommen pasta naast elkaar op een tafel, met stoom die de vorm van een hartje maakt', `<rect width="720" height="650" fill="#f0e2c6"/>
  <rect y="380" width="720" height="270" fill="#c9a27a"/><path d="M0 380H720" stroke="#b78f68" stroke-width="4"/>
  ${[[260, 1.1], [470, .9]].map(([x, k]) => `<g transform="translate(${x} 430) scale(${k})">
    <ellipse cy="-4" rx="86" ry="16" fill="#e3d8c3"/>${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${-44 + i * 22} ${-10 - (i % 2) * 6}) scale(.7)">${shape((i + Math.round(x / 100)) % 6)}</g>`).join('')}
    <path d="M-86 -4Q-80 58 0 62Q80 58 86 -4Q50 12 0 12Q-50 12 -86 -4Z" fill="#f4efe2"/><path d="M-72 26Q0 46 72 26" stroke="#7fa0a8" stroke-width="4" fill="none" opacity=".7"/></g>`).join('')}
  <g class="m-steam"><path d="M250 380q-10 -24 0 -48" stroke="#fbf6e6" stroke-width="6" fill="none" stroke-linecap="round"/><path style="--d:-1.5s" d="M480 390q10 -24 0 -48" stroke="#fbf6e6" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  <g class="m-float">${heart(365, 230, 2.2, C.rose)}</g>
  ${sparkle(170, 180, 1.2, -1)}${sparkle(560, 170, 1, -2)}${sparkle(610, 290, .8, -3)}
`);
