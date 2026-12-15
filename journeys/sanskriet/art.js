// Sanskriet en Devanagari artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
// The Devanagari letters are real text in a Devanagari system font (macOS, iOS, Windows and Android all
// ship one), so Alex learns the true letter shapes rather than a drawing of them.
import { C, cloud, sparkle, heart, burst } from '../../art-kit.js';
import { hintBar } from '../../game.js';

const slug = 'sanskriet';
export const DEVA = 'Kohinoor Devanagari, Devanagari Sangam MN, Devanagari MT, Noto Sans Devanagari, Nirmala UI, Mangal, sans-serif';

// The three letters of the game: kamala (कमल) means lotus.
export const LETTERS = [{ glyph: 'क', sound: 'ka' }, { glyph: 'म', sound: 'ma' }, { glyph: 'ल', sound: 'la' }];

// The washing line, and where the tiles go: hanging on it, in the answer row over the pond, big in the
// middle for a new letter, and the progress pills at the top. A tile's origin is its centre; PIN is the
// point on the line it hangs from (its peg), which is also where it turns when it sways.
export const ROPE = { x0: 70, x1: 650, y: 172, sag: 22 };
export const ropeY = x => { const t = (x - ROPE.x0) / (ROPE.x1 - ROPE.x0); return ROPE.y + 4 * ROPE.sag * t * (1 - t); };
export const PIN = -62;
export const HANG = [230, 360, 490].map(x => ({ x, y: ropeY(x) - PIN }));
export const ROW = [190, 360, 530].map(x => ({ x, y: 588 }));
export const CENTRE = { x: 360, y: 396, s: 1.7 };
export const PROG = [222, 314, 406, 498].map(x => ({ x, y: 110 }));
export const LOTUS = { x: 360, y: 612 };

const deva = (x, y, size, glyph, fill = C.green, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${DEVA}" font-size="${size}" font-weight="600" fill="${fill}"${extra}>${glyph}</text>`;
const sans = (x, y, size, text, fill = '#687366', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="sans-serif" font-size="${size}" font-weight="700" fill="${fill}"${extra}>${text}</text>`;

// A letter card: a cream card with the letter, its sound underneath (hidden until revealed), a selection
// ring and a wooden peg for the washing line.
const tile = (k, { x, y }) => `<g class="tile" transform="translate(${x} ${y})">
  <rect x="-45" y="-52" width="96" height="116" rx="14" fill="${C.green}" opacity=".14"/>
  <rect class="tile-ring" x="-56" y="-66" width="112" height="132" rx="19" fill="none" stroke="${C.yellow}" stroke-width="5" opacity="0"/>
  <rect class="tile-card" x="-48" y="-58" width="96" height="116" rx="14" fill="${C.paper}" stroke="#eadcc7" stroke-width="2"/>
  ${deva(0, 16, 64, LETTERS[k].glyph)}
  ${sans(0, 47, 16, LETTERS[k].sound, C.woodDark, ' class="tile-roman" opacity="0"')}
  <g class="tile-pin"><rect x="-5" y="${PIN - 11}" width="10" height="22" rx="2" fill="${C.wood}"/><path d="M0 ${PIN - 11}v22" stroke="${C.woodDark}" stroke-width="1.5"/><circle cy="${PIN}" r="2" fill="${C.woodDark}"/></g>
</g>`;

// Lotus petals stand on their base at the origin, so GSAP can grow them from the bottom.
const PETAL = 'M0 0C-15 -10 -15 -44 0 -62C15 -44 15 -10 0 0Z';
const openLotus = (cls = '') => `${[-78, -52, -26, 26, 52, 78].map(a => `<g transform="rotate(${a})"><path class="${cls}" d="${PETAL}" fill="${C.pink}"/></g>`).join('')}
  ${[-40, 0, 40].map(a => `<g transform="rotate(${a}) scale(.9)"><path class="${cls}" d="${PETAL}" fill="#eec3c8"/></g>`).join('')}
  <ellipse cy="-16" rx="13" ry="6" fill="${C.yellow}"/>`;
const bud = () => `<g transform="rotate(-16)"><path d="${PETAL}" fill="#d99aa6"/></g><g transform="rotate(16)"><path d="${PETAL}" fill="#d99aa6"/></g><path d="M0 0C-17 -12 -16 -50 0 -70C16 -50 17 -12 0 0Z" fill="${C.pink}"/>`;
// A lily pad with its little notch, centred on its origin.
const pad = (x, y, rx, fill = C.moss, cls = 'pad') => `<g transform="translate(${x} ${y})"><path class="${cls}" d="M0 0L${(rx * .5).toFixed(1)} ${(-rx * .26).toFixed(1)}A${rx} ${(rx * .3).toFixed(1)} 0 1 0 ${(rx * .82).toFixed(1)} ${(-rx * .17).toFixed(1)}Z" fill="${fill}"/></g>`;
// A small Hindu temple with a curved tower (shikhara) standing on (x, y).
const temple = (x, y, k, fill) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${fill}"><path d="M-46 0V-34H46V0Z"/><path d="M-30 -34C-30 -80 -14 -112 0 -124C14 -112 30 -80 30 -34Z"/><path d="M-50 -34h100v-6h-100Z"/><circle cy="-130" r="6"/><path d="M0 -136v-12" stroke="${fill}" stroke-width="2"/><path d="M-14 0v-20q14-12 28 0v20Z" fill="#8e9a7e"/></g>`;
const dragonfly = () => `<g transform="translate(170 470)"><g class="fly"><g opacity=".85"><ellipse cx="-7" cy="-5" rx="11" ry="3" fill="#ffffff" opacity=".8" transform="rotate(-20 -7 -5)"/><ellipse cx="7" cy="-5" rx="11" ry="3" fill="#ffffff" opacity=".8" transform="rotate(20 7 -5)"/><path d="M0 -4v22" stroke="#517c67" stroke-width="3" stroke-linecap="round"/><circle cy="-6" r="3" fill="#284f3d"/></g></g></g>`;

function pond(id) {
  const p = `${slug}-${id}`;
  const rope = `M${ROPE.x0} ${ROPE.y}Q360 ${ROPE.y + 2 * ROPE.sag} ${ROPE.x1} ${ROPE.y}`;
  const post = x => `<path d="M${x} 500V152" stroke="${C.woodDark}" stroke-width="12" stroke-linecap="round"/><path d="M${x - 2} 490V160" stroke="${C.wood}" stroke-width="3" opacity=".7"/><circle cx="${x}" cy="146" r="9" fill="${C.wood}"/>`;
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een waslijn tussen twee houten palen boven een vijver met lotusbloemen. Aan de lijn hangen drie kaartjes met de Devanagari-letters ka, ma en la, die samen het woord kamala vormen: lotus. Op een heuvel in de verte staat een tempel">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#efdcb8"/><stop offset=".6" stop-color="#f6eedb"/></linearGradient>
  <linearGradient id="${p}-water" x2="0" y2="1"><stop stop-color="#b3cbb9"/><stop offset="1" stop-color="#76a08b"/></linearGradient>
  <radialGradient id="${p}-glow"><stop stop-color="#fff3c9" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></radialGradient></defs>
  <path fill="url(#${p}-sky)" d="M0 0H720V500H0Z"/>
  <circle class="sun-glow" cx="566" cy="300" r="92" fill="url(#${p}-glow)"/>
  <circle cx="566" cy="300" r="44" fill="#f5dc9a"/>
  ${cloud(150, 108, 1.1)}${cloud(590, 96, .8)}${cloud(120, 330, .7)}
  <path class="layer" d="M0 470V408Q90 372 190 396T380 386Q470 360 560 384T720 378V470Z" fill="#c4ccaa"/>
  <g class="layer">${temple(600, 392, .62, '#a3b294')}<circle cx="520" cy="392" r="16" fill="#a3b294"/><circle cx="680" cy="388" r="20" fill="#a3b294"/><circle cx="96" cy="398" r="18" fill="#b2bd9f"/></g>
  <path class="layer" d="M0 500V456Q120 436 250 452T500 448Q620 436 720 450V500Z" fill="${C.olive}"/>
  <path fill="url(#${p}-water)" d="M0 490Q180 478 360 486T720 484V760H0Z"/>
  <g class="ripples" fill="none" stroke="#e3ede2" stroke-width="2.5" stroke-linecap="round" opacity=".6"><path d="M200 520q18-5 36 0M450 512q22-6 44 0M260 690q18-5 36 0M560 610q18-5 36 0M120 640q16-5 32 0"/></g>
  ${post(ROPE.x0)}${post(ROPE.x1)}
  <path class="rope-glow" d="${rope}" fill="none" stroke="#f3d97a" stroke-width="12" stroke-linecap="round" opacity="0"/>
  <path d="${rope}" fill="none" stroke="#6b5a48" stroke-width="3"/>
  <g class="slots" opacity="0">${HANG.map(({ x, y }, k) => `<rect x="${x - 48}" y="${y - 58}" width="96" height="116" rx="14" fill="${C.cream}" fill-opacity=".55" stroke="${C.sage}" stroke-width="2" stroke-dasharray="5 7"/>${sans(x, y + 84, 17, LETTERS[k].sound, C.sage)}`).join('')}</g>
  <g class="word">${sans(360, 352, 18, 'ka · ma · la = lotus', C.sage)}</g>
  ${pad(118, 566, 46, '#6f9463')}<g transform="translate(110 560) scale(.55)">${openLotus()}</g>
  ${pad(626, 548, 40, '#7a9c6a')}
  ${pad(70, 706, 58)}${pad(660, 700, 52, '#7a9c6a')}<g transform="translate(652 694) scale(.6)">${openLotus()}</g>
  ${pad(250, 726, 40, '#7a9c6a')}${pad(500, 740, 46)}
  <g class="lotus-glow" opacity="0"><circle cx="${LOTUS.x}" cy="${LOTUS.y - 40}" r="110" fill="url(#${p}-glow)"/></g>
  <g transform="translate(${LOTUS.x} ${LOTUS.y + 6})">${pad(0, 0, 62, '#6f9463', 'big-pad')}</g>
  <g transform="translate(${LOTUS.x} ${LOTUS.y})"><g class="bud">${bud()}</g><g class="bloom" opacity="0"><g transform="scale(1.35)">${openLotus('bp')}</g></g></g>
  ${dragonfly()}
  ${LETTERS.map((_, k) => tile(k, HANG[k])).join('')}
  ${burst(12, 16, 46)}
  <g class="prog" opacity="0">${PROG.map(({ x, y }, k) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-15" width="80" height="30" rx="15" fill="${C.paper}" opacity=".92"/><rect class="seg-fill" x="-40" y="-15" width="80" height="30" rx="15" fill="${C.sage}" opacity="0"/>${k < 3 ? deva(0, 8, 21, LETTERS[k].glyph, C.cream, ' class="seg-glyph" opacity="0"') : `<g class="seg-lotus" opacity="0" transform="translate(0 9) scale(.28)">${openLotus()}</g>`}</g>`).join('')}</g>
  ${hintBar('Klik op de waslijn en leer drie Devanagari-letters', { y: 662 })}
  </svg>`;
}

// Chapter 2: an oil lamp and palm-leaf manuscripts at a temple, with Sanskrit words floating by.
function temples() {
  const p = `${slug}-temple`;
  const word = (x, y, w, text, d) => `<g class="m-float" style="--d:${d}s"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="34" rx="17" fill="${C.paper}" opacity=".95"/>${sans(x, y + 3, 17, text, C.green)}</g>`;
  const leaf = (y, w) => `<rect x="${360 - w / 2}" y="${y}" width="${w}" height="16" rx="8" fill="#e6cf98"/><path d="M${370 - w / 2} ${y + 8}h${w - 60}" stroke="#a88a5a" stroke-width="2" stroke-dasharray="10 4 3 4" opacity=".7"/>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een stenen tempelpoort met een slinger van goudgele bloemen en een belletje. Op een houten standaard ligt een stapel palmbladeren met oude teksten, met een touwtje erom. Rechts brandt een olielampje en kringelt rook omhoog van een wierookstokje. In de lucht zweven de woorden karma, yoga, goeroe en nirvana">
  <defs><linearGradient id="${p}-wall" x2="0" y2="1"><stop stop-color="#f1e5cb"/><stop offset="1" stop-color="#e6d3ad"/></linearGradient></defs>
  <rect width="720" height="650" fill="url(#${p}-wall)"/>
  <g fill="#cdb48a"><path d="M180 520V200Q180 110 360 90Q540 110 540 200V520H490V210Q490 150 360 138Q230 150 230 210V520Z"/><path d="M160 520h60v-330h-60ZM500 520h60v-330h-60Z" opacity=".7"/></g>
  <path d="M230 520V210Q230 150 360 138Q490 150 490 210V520Z" fill="#7f8f74" opacity=".35"/>
  <path d="M190 190Q360 270 530 190" fill="none" stroke="${C.olive}" stroke-width="3"/>
  <g>${Array.from({ length: 15 }, (_, i) => { const t = i / 14, x = 190 + 340 * t, y = 190 + 4 * 40 * t * (1 - t); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${i % 2 ? C.gold : '#e0a24d'}"/>`; }).join('')}</g>
  <g class="m-sway" style="--d:-1s"><path d="M360 138v54" stroke="${C.woodDark}" stroke-width="2"/><path d="M346 214q0-24 14-24t14 24Z" fill="${C.gold}"/><circle cx="360" cy="218" r="4" fill="${C.woodDark}"/></g>
  <path d="M0 520H720V650H0Z" fill="#d6bf96"/><path d="M0 520H720" stroke="#c4a97c" stroke-width="4"/>
  <g><path d="M250 560h220l-14 26H264Z" fill="${C.woodDark}"/><path d="M282 586v40M438 586v40" stroke="${C.woodDark}" stroke-width="8"/>
  <rect x="236" y="534" width="248" height="14" rx="5" fill="#9a7552"/>${leaf(504, 236)}${leaf(488, 228)}${leaf(472, 232)}${leaf(456, 224)}<rect x="240" y="440" width="240" height="14" rx="5" fill="#9a7552"/>
  <path d="M300 438v112M420 438v112" stroke="${C.rust}" stroke-width="3"/></g>
  <g transform="translate(590 560)"><path d="M-46 0q46 40 92 0Z" fill="${C.gold}"/><path d="M-46 0h92" stroke="#b08a3c" stroke-width="4"/><path d="M30 -8q26-6 34 4" stroke="${C.gold}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g class="m-sway" style="--d:-.5s"><path d="M0 -4C-14 -16 -6 -40 0 -54C6 -40 14 -16 0 -4Z" fill="#f2b552"/><path d="M0 -8C-6 -16 -3 -28 0 -34C3 -28 6 -16 0 -8Z" fill="#fff1c2"/></g></g>
  <g transform="translate(110 560)"><path d="M-20 0h40l-6 18h-28Z" fill="${C.rust}"/><path d="M2 0L14 -120" stroke="${C.woodDark}" stroke-width="3"/><circle cx="14" cy="-121" r="3" fill="#e0a24d"/>
  <path class="m-steam" d="M14 -128q-12-20 0-40t0-40" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".7"/><path class="m-steam" style="--d:-1.6s" d="M16 -130q12-18 0-36t2-34" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".5"/></g>
  ${word(150, 290, 96, 'karma', 0)}${word(600, 270, 86, 'yoga', -1.4)}${word(140, 410, 104, 'goeroe', -2.6)}${word(590, 400, 108, 'nirvana', -3.4)}
  </svg>`;
}

// A seated figure facing right, sitting on (0, 0). Flip with scale(-1 1).
const sitter = ({ robe, skin = '#b98a6a', hair = '#3b342e', beard = false, knot = false }) => `<ellipse rx="56" ry="9" fill="${C.green}" opacity=".16"/>
  <path d="M-52 0Q-50 -22 -18 -28H34Q54 -24 54 0Z" fill="${robe}"/><path d="M-26 -26Q-30 -78 0 -88Q28 -82 24 -26Z" fill="${robe}"/><path d="M-8 -86q10 22 30 34" stroke="#00000018" stroke-width="10" fill="none"/>
  <path d="M10 -52q22 4 26 18" stroke="${skin}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <circle cx="0" cy="-106" r="21" fill="${skin}"/><path d="M-21 -110q4-22 22-22t18 16q-14-6-40 6Z" fill="${hair}"/>${knot ? `<circle cx="-8" cy="-130" r="8" fill="${hair}"/>` : ''}
  ${beard ? `<path d="M-6 -96q8 26 22 6q2-8-2-12q-10 6-20 6Z" fill="#efe9dc"/><path d="M-21 -112q4-22 22-22t18 16q-14-6-40 6Z" fill="#efe9dc"/>` : ''}<circle cx="12" cy="-108" r="2.4" fill="${C.ink}"/>`;

// Chapter 3: a teacher and a pupil under a banyan tree, passing on a text by word of mouth.
function teacher() {
  const arcs = (x, y, n, d) => Array.from({ length: n }, (_, i) => `<path class="m-twinkle" style="--d:${d - i * .4}s" d="M${x + i * 22} ${y - 18 - i * 6}q${12 + i * 4} ${18 + i * 6} 0 ${36 + i * 12}" fill="none" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>`).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een oude leraar met een witte baard in een oranje gewaad, die onder een grote banyanboom tegenover een jonge leerling zit. Gouden boogjes laten zien dat de leraar een tekst voorzegt en dat de leerling hem nazegt. Er ligt nog geen enkel boek">
  <rect width="720" height="650" fill="#ebe6cc"/>
  <circle cx="590" cy="140" r="48" fill="#f3dc9e"/>
  ${cloud(470, 110, .8, 'm-drift')}
  <path d="M0 470Q200 440 380 458T720 446V650H0Z" fill="#a9b98a"/><path d="M0 540Q240 512 440 530T720 520V650H0Z" fill="#94a879"/>
  <g><path d="M120 480V250" stroke="${C.woodDark}" stroke-width="44" stroke-linecap="round"/><path d="M60 480q30-30 60-30t60 30Z" fill="${C.woodDark}"/>
  ${[30, 70, 180, 214, 250].map(x => `<path d="M${x} 230V${470 - (x % 3) * 8}" stroke="#a38463" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>
  <g class="m-sway" style="--d:-2s"><ellipse cx="130" cy="180" rx="170" ry="86" fill="${C.sage}"/><ellipse cx="40" cy="220" rx="90" ry="50" fill="${C.green}" opacity=".85"/><ellipse cx="230" cy="214" rx="100" ry="54" fill="#6f9463"/><ellipse cx="150" cy="130" rx="110" ry="54" fill="#6f9463" opacity=".9"/></g>
  <ellipse cx="420" cy="500" rx="190" ry="20" fill="#c9b07f" opacity=".6"/>
  <g transform="translate(330 500)">${sitter({ robe: '#d9905a', beard: true, hair: '#efe9dc' })}</g>
  <g transform="translate(530 500) scale(-.86 .86)">${sitter({ robe: '#f1e6cc', skin: '#c49a78', knot: true })}</g>
  ${arcs(370, 400, 3, 0)}
  <g transform="translate(486 410) scale(-.7 .7)">${arcs(0, 0, 3, -1.2)}</g>
  </svg>`;
}

// Chapter 4: how the letters work. Western k + a next to one Devanagari letter, then the little signs.
function letters() {
  const card = (x, y, w, h, glyph, sound, size, latin = false, extra = '') => `<g${extra}><rect x="${x - w / 2 + 4}" y="${y - h / 2 + 6}" width="${w}" height="${h}" rx="14" fill="${C.green}" opacity=".12"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="${C.paper}" stroke="#eadcc7" stroke-width="2"/>
    ${latin ? sans(x, y + size * .3, size, glyph, C.green) : deva(x, y + size * .2, size, glyph)}${sound ? sans(x, y + h / 2 - 14, 16, sound, C.woodDark) : ''}</g>`;
  const signs = [['कि', 'ki', 'naast'], ['के', 'ke', 'boven'], ['कु', 'ku', 'onder'], ['को', 'ko', 'naast + boven']];
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie die laat zien hoe het Devanagari werkt. Links staan twee losse kaartjes, de k en de a, die samen ka maken. Rechts staat één groot kaartje met de Devanagari-letter ka. Daaronder staan vier kaartjes met de letter ka en een klein tekentje erbij: naast de letter wordt het ki, erboven ke, eronder ku, en naast en erboven ko">
  <rect width="720" height="650" fill="#f4ecd8"/>
  <path d="M0 610H720V650H0Z" fill="#eadcc7"/>
  ${sans(190, 70, 15, 'BIJ ONS', '#8e9182')}${sans(510, 70, 15, 'DEVANAGARI', '#8e9182')}
  ${card(130, 190, 84, 104, 'k', '', 64, true)}${sans(190, 204, 34, '+', C.sage)}${card(250, 190, 84, 104, 'a', '', 64, true)}
  ${sans(190, 290, 20, 'k + a = ka', C.sage)}
  <path d="M352 96V300" stroke="#bcb18d" stroke-width="2" stroke-dasharray="3 9"/>
  ${card(510, 196, 150, 170, 'क', 'ka', 92, false, ' class="m-bob"')}
  ${sparkle(604, 120, 1, -1, C.gold)}
  <path d="M510 296V350M135 350H585M135 350v34M285 350v34M435 350v34M585 350v34" fill="none" stroke="#bcb18d" stroke-width="2.5" stroke-dasharray="4 7"/>
  ${signs.map(([g, s, where], i) => `${card(135 + i * 150, 460, 112, 132, g, s, 60, false, ` class="m-float" style="--d:${-i * 1.1}s"`)}${sans(135 + i * 150, 556, 14, where, '#8e9182')}`).join('')}
  </svg>`;
}

// Chapter 5: an Indian street full of Devanagari: a tea stall (chai), a bookshop and a flower shop.
function street() {
  const p = `${slug}-street`;
  const shop = (x, w, h, wall, awning, sign, glyphs, label) => `<g><path d="M${x} 470V${470 - h}H${x + w}V470Z" fill="${wall}"/>
    <rect x="${x + 14}" y="${486 - h}" width="${w - 28}" height="50" rx="8" fill="${sign}"/>${deva(x + w / 2, 522 - h, 30, glyphs, C.cream)}
    ${h > 250 ? `<path d="M${x + 16} ${552 - h}h${w - 32}v38h-${w - 32}Z" fill="#f3ead2" opacity=".55"/>` : ''}<path d="M${x + 30} ${h > 250 ? 562 - h : 314}h22v26h-22ZM${x + w - 52} ${h > 250 ? 562 - h : 314}h22v26h-22Z" fill="#7f8f74" opacity=".5"/>
    <path d="M${x - 6} ${360}h${w + 12}l-12 30h-${w - 12}Z" fill="${awning}"/>${Array.from({ length: Math.floor(w / 28) }, (_, i) => `<path d="M${x + 6 + i * 28} 360h14l-3 30h-11Z" fill="#f7f1df" opacity=".6"/>`).join('')}
    <path d="M${x + 20} 392h${w - 40}v78h-${w - 40}Z" fill="#5e6e5c" opacity=".45"/>${label}</g>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een vrolijke straat in India. Er staan drie winkels met borden in het Devanagari: een theekraampje met het woord chai, een boekwinkel met het woord kitaab, dat boek betekent, en een bloemenwinkel met het woord phool, dat bloem betekent. Voor de winkels rijdt een groen-gele riksja en in de lucht vliegt een vlieger">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#efd9ac"/><stop offset="1" stop-color="#f6ecd4"/></linearGradient></defs>
  <rect width="720" height="650" fill="url(#${p}-sky)"/>
  <g class="m-float" style="--d:-2s"><path d="M150 26l26 32-26 32-26-32Z" fill="${C.rust}"/><path d="M150 26v64M124 58h52" stroke="#f7f1df" stroke-width="2"/><path d="M150 90q-10 30 6 60t-20 80" fill="none" stroke="${C.woodDark}" stroke-width="1.5"/></g>
  <path d="M0 120Q180 170 360 120T720 120" fill="none" stroke="${C.woodDark}" stroke-width="2"/>
  <g>${Array.from({ length: 12 }, (_, i) => { const x = 30 + i * 60, y = 120 + 25 * Math.sin(x * Math.PI / 360); return `<path d="M${x - 10} ${y.toFixed(1)}h20l-10 18Z" fill="${[C.gold, C.rust, C.sage][i % 3]}"/>`; }).join('')}</g>
  ${shop(30, 200, 240, '#d9b47a', C.rust, '#b76e55', 'चाय', `<g transform="translate(130 470)"><path d="M-70 0V-60H70V0Z" fill="${C.woodDark}"/><path d="M-30 -60q0-26 22-26h16q22 0 22 26Z" fill="#a9ab9a"/><path d="M30 -76q18 0 16 14" stroke="#a9ab9a" stroke-width="5" fill="none"/><path d="M-60 -60h18l-3 -16h-12ZM44 -60h18l-3 -16h-12Z" fill="${C.cream}"/><path class="m-steam" d="M-51 -82q-6-12 0-24" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path class="m-steam" style="--d:-1.2s" d="M53 -82q6-12 0-24" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`)}
  ${shop(260, 200, 290, '#9cb48f', C.green, '#517c67', 'किताब', `<g>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${296 + i * 22}" y="${428 - (i % 3) * 6}" width="16" height="${42 + (i % 3) * 6}" rx="2" fill="${[C.rust, C.gold, '#5f7f9b'][i % 3]}"/>`).join('')}</g>`)}
  ${shop(490, 200, 250, '#d7a59a', '#a8706a', '#a8706a', 'फूल', `<g>${[0, 1, 2, 3, 4].map(i => `<path d="M${520 + i * 34} 392q-6 30 0 60" stroke="${C.moss}" stroke-width="2" fill="none"/>${[0, 1, 2, 3].map(j => `<circle cx="${(520 + i * 34 + Math.sin(j) * 2).toFixed(1)}" cy="${400 + j * 14}" r="6" fill="${(i + j) % 2 ? C.gold : '#e0a24d'}"/>`).join('')}`).join('')}</g>`)}
  <path d="M0 470H720V650H0Z" fill="#c9b591"/><path d="M0 470H720V486H0Z" fill="#b6a07a"/><path d="M60 560h80M280 560h80M500 560h80" stroke="#e8dcc0" stroke-width="5" stroke-linecap="round"/>
  <g transform="translate(360 590)"><g class="m-bob"><ellipse cy="10" rx="110" ry="10" fill="${C.green}" opacity=".18"/>
  <path d="M-96 -10V-60Q-96 -96 -50 -100H50Q86 -98 94 -60L100 -10Z" fill="${C.sage}"/><path d="M-102 -96Q-60 -118 40 -112Q80 -110 96 -86L90 -78Q60 -98 -100 -86Z" fill="${C.yellow}"/>
  <path d="M-70 -86h50v34h-50ZM-6 -86h46l14 34h-60Z" fill="#e7efe2" opacity=".75"/><path d="M-96 -24h196" stroke="${C.green}" stroke-width="6"/>
  <circle cx="-62" r="16" fill="${C.ink}"/><circle cx="-62" r="6" fill="#a9ab9a"/><circle cx="70" r="16" fill="${C.ink}"/><circle cx="70" r="6" fill="#a9ab9a"/><circle cx="104" cy="-44" r="7" fill="${C.yellow}"/></g></g>
  </svg>`;
}

const scenes = [null, temples, teacher, letters, street];

export function hero(id) { return pond(id); }

export function chapter(i) {
  return (scenes[i] ?? scenes[1])();
}

// The closing picture: an open lotus on the pond, under the three letters of kamala on a washing line.
export function completion() {
  const p = `${slug}-done`;
  const rope = 'M90 120Q360 160 630 120';
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een grote, open roze lotusbloem op een groot blad in een vijver. Boven de bloem hangen drie kaartjes aan een waslijn met de Devanagari-letters ka, ma en la: samen kamala, het woord voor lotus. Er twinkelen sterretjes en er zweeft een hartje">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#efdcb8"/><stop offset="1" stop-color="#f6eedb"/></linearGradient>
  <linearGradient id="${p}-water" x2="0" y2="1"><stop stop-color="#b3cbb9"/><stop offset="1" stop-color="#76a08b"/></linearGradient>
  <radialGradient id="${p}-glow"><stop stop-color="#fff3c9" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></radialGradient></defs>
  <rect width="720" height="650" fill="url(#${p}-sky)"/>
  <path d="M0 400Q180 386 360 394T720 392V650H0Z" fill="url(#${p}-water)"/>
  <path d="M90 420V100M630 420V100" stroke="${C.woodDark}" stroke-width="10" stroke-linecap="round"/>
  <path d="${rope}" fill="none" stroke="#f3d97a" stroke-width="10" opacity=".7"/><path d="${rope}" fill="none" stroke="#6b5a48" stroke-width="3"/>
  ${LETTERS.map(({ glyph, sound }, k) => { const x = 250 + k * 110, y = 136 + (k === 1 ? 6 : 3); return `<g class="m-sway" style="--d:${-k * .8}s"><rect x="${x - 40}" y="${y}" width="80" height="96" rx="12" fill="${C.paper}" stroke="#eadcc7" stroke-width="2"/>${deva(x, y + 56, 52, glyph)}${sans(x, y + 84, 14, sound, C.woodDark)}<rect x="${x - 4}" y="${y - 10}" width="8" height="18" rx="2" fill="${C.wood}"/></g>`; }).join('')}
  ${sans(360, 286, 17, 'kamala = lotus', C.sage)}
  <circle cx="360" cy="440" r="150" fill="url(#${p}-glow)"/>
  ${pad(360, 530, 120, '#6f9463', 'm-bob')}
  <g transform="translate(360 512) scale(2)"><g class="m-bob">${openLotus()}</g></g>
  ${pad(110, 590, 50, '#7a9c6a')}${pad(620, 600, 56)}
  ${sparkle(210, 360, 1.2, 0, C.gold)}${sparkle(520, 340, 1, -1.2, C.gold)}${sparkle(560, 460, .8, -2, C.gold)}${sparkle(170, 470, .8, -.6, C.gold)}
  <g class="m-float" style="--d:-1s">${heart(560, 230, .7, C.rose)}</g>
  </svg>`;
}

export function card() { return pond('card'); }
