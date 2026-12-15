// De Beatles in Rishikesh artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
//
// The hero is the terrace of the ashram above the Ganges, with the Himalaya behind it. The four Beatles sit
// cross-legged on mats in front of a low stone wall, each recognisable by one thing a beginner can learn:
// John's round glasses (and a guitar), Paul's violin-shaped bass held left-handed, George's sitar and
// Ringo's drum (with a suitcase: he went home early). A monkey sits on the wall and a peacock at its end.
// The figures are simple and friendly, not portraits. motion.js moves the Beatles between the four seats,
// so each one is drawn on its own origin; the positions are exported for it.
import { C, SKINS, frame, cloud, sparkle, heart, tuft, flower } from '../../art-kit.js';
import { hintBar } from '../../game.js';

const slug = 'rishikesh';
const f = n => n.toFixed(1);

export const KEYS = ['john', 'paul', 'george', 'ringo'];
export const NAMES = { john: 'John', paul: 'Paul', george: 'George', ringo: 'Ringo' };
// Seat x positions, the floor line the Beatles sit on, their scale, the top of the wall where the monkey
// sits, and the neck height in figure units (where a garland lands).
export const SEATS = [132, 284, 436, 588], BASE = 636, S = 1.2, WALL_Y = 424, NECK = 72;

const MARIGOLD = ['#e39a3a', '#efc04c'];
const STONE = '#cfc3a6', STONE_DARK = '#b9ac8e', WOOD = '#9a7350';

// A marigold garland; its origin is the neck, and it hangs down over the chest.
function garland(r = 3.4) {
  const beads = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, x = -17 * (1 - t) * (1 - t) + 17 * t * t, y = 2 * (1 - t) * t * 34;
    beads.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${MARIGOLD[i % 2]}"/>`);
  }
  return `${beads.join('')}<circle cy="${f(17 + r)}" r="${r * 1.1}" fill="${C.rust}"/>`;
}

// ---- The Beatles -----------------------------------------------------------------------------------

const LOOK = {
  john: { kurta: '#f4efe2', fold: '#e2d9c4', pants: '#cdbf9f', hair: '#7a5236', skin: SKINS[0], hairEnd: -76 },
  paul: { kurta: '#8ea3bb', fold: '#7a8fa8', pants: '#e8dcc0', hair: '#3b2a20', skin: SKINS[2], hairEnd: -78 },
  george: { kurta: '#e0a15a', fold: '#c98a46', pants: '#f1e6cc', hair: '#2f241c', skin: SKINS[4], hairEnd: -66 },
  ringo: { kurta: '#c98f9d', fold: '#b27b89', pants: '#d8cdb3', hair: '#4a3526', skin: SKINS[0], hairEnd: -80 },
};

// One Beatle, sitting cross-legged and facing the viewer, standing on (0, 0): about 110 units tall.
function beatle(k) {
  const L = LOOK[k];
  const arm = ([x1, y1], [x2, y2], bend = 0) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2 + 8} ${x2} ${y2}" stroke="${L.kurta}" stroke-width="8.5" fill="none" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="4.4" fill="${L.skin}"/>`;
  const legs = `<path d="M-40 0Q-42 -19 -14 -21H14Q42 -19 40 0Z" fill="${L.pants}"/><path d="M-30 -4Q0 -14 30 -4" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>`;
  const body = `<path d="M-22 -16V-62Q-22 -75 0 -75Q22 -75 22 -62V-16Z" fill="${L.kurta}"/><path d="M0 -75V-56" stroke="${L.fold}" stroke-width="2"/><path d="M-22 -24H22" stroke="${L.fold}" stroke-width="2" opacity=".6"/><rect x="-4.5" y="-80" width="9" height="7" fill="${L.skin}"/>`;
  const back = `<path d="M-15 -90Q-17 -108 0 -108Q17 -108 15 -90V${L.hairEnd}Q0 ${L.hairEnd + 5} -15 ${L.hairEnd}Z" fill="${L.hair}"/>`;
  const beard = k === 'paul' ? `<path d="M-11 -88Q-10 -76 0 -75Q10 -76 11 -88Q7 -83 0 -83Q-7 -83 -11 -88Z" fill="${L.hair}"/>`
    : `<path d="M-12.5 -90Q-13 -71 0 -70Q13 -71 12.5 -90Q9 -83 0 -82Q-9 -83 -12.5 -90Z" fill="${L.hair}"/>`;
  const fringe = k === 'paul' ? `<path d="M-13.5 -90Q-15 -106 0 -106Q15 -106 13.5 -90Q11 -98 1 -100Q0 -97 -1 -100Q-11 -98 -13.5 -90Z" fill="${L.hair}"/>`
    : `<path d="M-13.5 -91Q-14 -106 0 -106Q14 -106 13.5 -91Q8 -99 -3 -97Q-9 -96 -13.5 -91Z" fill="${L.hair}"/>`;
  const glasses = k === 'john' ? `<g fill="none" stroke="#3b342e" stroke-width="1.5"><circle cx="-5" cy="-92" r="4.6"/><circle cx="5" cy="-92" r="4.6"/><path d="M-0.4 -92.5h0.8M-9.6 -93l-3.6 -1M9.6 -93l3.6 -1"/></g>` : '';
  const head = `${back}<circle cy="-90" r="13" fill="${L.skin}"/><circle cx="-4.8" cy="-92" r="1.5" fill="${C.ink}"/><circle cx="4.8" cy="-92" r="1.5" fill="${C.ink}"/>${beard}<path d="M-3.5 -80.5Q0 -78.5 3.5 -80.5" stroke="#f0d6c2" stroke-width="1.4" fill="none" stroke-linecap="round"/>${fringe}${glasses}`;

  let kit = '';
  if (k === 'john') {
    // An acoustic guitar, neck to the viewer's right.
    kit = `<g transform="rotate(-18 -4 -32)"><ellipse cx="-12" cy="-30" rx="14" ry="12" fill="#c99a62"/><ellipse cx="6" cy="-30" rx="11" ry="9.5" fill="#c99a62"/><circle cx="-2" cy="-30" r="4.2" fill="#5a4332"/><path d="M14 -30H46" stroke="${WOOD}" stroke-width="5"/><rect x="44" y="-34" width="9" height="8" rx="2" fill="#6e503b"/><path d="M-22 -30H48" stroke="#efe3c4" stroke-width=".7"/></g>`
      + arm([-19, -64], [-6, -28], -10) + arm([19, -64], [34, -45], 8);
  } else if (k === 'paul') {
    // A violin-shaped bass, played left-handed: neck to the viewer's left.
    kit = `<g transform="rotate(18 4 -32)"><path d="M-6 -42Q-20 -44 -18 -36Q-16 -31 -19 -26Q-21 -18 -8 -18H12Q24 -18 22 -26Q19 -31 21 -36Q23 -44 9 -42Q2 -40 -6 -42Z" fill="#a5623a"/><path d="M-9 -38Q-12 -32 -10 -24H10Q12 -32 9 -38Z" fill="#c98a52"/><path d="M-18 -31H-48" stroke="${WOOD}" stroke-width="5"/><rect x="-56" y="-35" width="9" height="8" rx="2" fill="#6e503b"/><path d="M-2 -40V-20" stroke="#efe3c4" stroke-width=".7"/></g>`
      + arm([19, -64], [6, -28], 10) + arm([-19, -64], [-34, -45], -8);
  } else if (k === 'george') {
    // A sitar: a big gourd low on the lap and a long neck rising past the shoulder.
    kit = `<path d="M-16 -22L40 -106" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/>${[0.3, 0.42, 0.54, 0.66, 0.78].map(t => `<path d="M${f(-16 + 56 * t - 4)} ${f(-22 - 84 * t)}h8" stroke="#e6d2a8" stroke-width="1.5"/>`).join('')}<circle cx="42" cy="-109" r="7" fill="#b8865a"/><circle cx="-22" cy="-16" r="17" fill="#b8865a"/><path d="M-36 -18Q-22 -26 -8 -18" stroke="#e6d2a8" stroke-width="2" fill="none"/><circle cx="-22" cy="-12" r="3" fill="#8c6a4c"/>`
      + arm([-19, -64], [-4, -38], -8) + arm([19, -64], [28, -86], 10);
  } else {
    // A drum in front of the legs, sticks in both hands, rings on his fingers.
    kit = `<path d="M-20 -14V-34H20V-14Q0 -8 -20 -14Z" fill="${C.rust}"/><path d="M-20 -30L-12 -14M-6 -32L2 -12M8 -32L16 -13" stroke="#e7c9a0" stroke-width="1.6"/><ellipse cy="-34" rx="20" ry="5.5" fill="#f3ead2"/><ellipse cy="-34" rx="20" ry="5.5" fill="none" stroke="#b9ac8e" stroke-width="1.5"/>`
      + arm([-19, -64], [-26, -48], -6) + arm([19, -64], [26, -48], 6)
      + `<path d="M-26 -48L-6 -36M26 -48L6 -36" stroke="${WOOD}" stroke-width="2.6" stroke-linecap="round"/><circle cx="-24" cy="-51" r="1.6" fill="${C.gold}"/><circle cx="24" cy="-51" r="1.6" fill="${C.gold}"/><circle cx="-28" cy="-46" r="1.4" fill="${C.gold}"/>`
      + `<g transform="translate(44 0)"><rect x="-13" y="-24" width="26" height="24" rx="3" fill="#8c6a4c"/><path d="M-6 -24V-29H6V-24" stroke="#5a4332" stroke-width="2.4" fill="none"/><path d="M-13 -12H13" stroke="#6e503b" stroke-width="1.5"/><rect x="2" y="-20" width="8" height="5" rx="1" fill="#efe3c4"/></g>`;
  }
  const tag = `<g class="nametag" opacity="0"><rect x="-30" y="-140" width="60" height="19" rx="9.5" fill="${C.green}"/><text y="-126.4" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" letter-spacing="1" fill="#f7f1df">${NAMES[k].toUpperCase()}</text></g>`;
  return `<ellipse class="b-halo" cy="-58" rx="56" ry="72" fill="#fff4cf" opacity="0"/>${legs}${body}${kit}${head}<g class="garland" transform="translate(0 -${NECK})" opacity="0">${garland()}</g>${tag}`;
}

// ---- Animals ---------------------------------------------------------------------------------------

// A small rhesus monkey sitting on (0, 0), facing right.
const monkey = () => `<ellipse cy="1" rx="16" ry="3" fill="${C.green}" opacity=".15"/>
  <path d="M-12 -6Q-34 -4 -32 -24Q-30 -38 -20 -32" stroke="#8c7558" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="-2" cy="-17" rx="13" ry="15" fill="#a68d6c"/><ellipse cx="2" cy="-14" rx="7" ry="9" fill="#c9b08e"/>
  <ellipse cx="-6" cy="-3" rx="8" ry="4.5" fill="#977f60"/><ellipse cx="8" cy="-3" rx="7" ry="4" fill="#977f60"/>
  <path d="M6 -24Q16 -18 14 -8" stroke="#977f60" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="7" cy="-37" r="11" fill="#a68d6c"/><circle cx="-2" cy="-40" r="4" fill="#d9b49a"/>
  <ellipse cx="11" cy="-35" rx="7" ry="6.5" fill="#e3c0a2"/><circle cx="9" cy="-37" r="1.4" fill="${C.ink}"/><circle cx="14" cy="-37" r="1.4" fill="${C.ink}"/><path d="M10 -31.5Q12 -30 14.5 -31.5" stroke="#9c6a55" stroke-width="1.2" fill="none"/>`;

// A peacock standing on (0, 0) and facing left, with its long tail hanging down. The fan behind it is
// hidden (class "fan") until it shows off; it opens around its base.
function peacock(withFan = false) {
  const feathers = Array.from({ length: 15 }, (_, i) => {
    const a = (-80 + i * (160 / 14)) * Math.PI / 180, x = Math.sin(a) * 70, y = -Math.cos(a) * 70 - 20;
    return `<path d="M0 -20L${f(x * .9)} ${f(y * .9 - 2)}" stroke="#6f9463" stroke-width="2"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="8" ry="11" transform="rotate(${f(a * 180 / Math.PI)} ${f(x)} ${f(y)})" fill="#7fa070"/><circle cx="${f(x)}" cy="${f(y)}" r="4.6" fill="#3f7a7c"/><circle cx="${f(x)}" cy="${f(y)}" r="2.2" fill="#284f6a"/>`;
  }).join('');
  return `<g transform="translate(6 -14)"><g class="fan" opacity="${withFan ? 1 : 0}"><path d="M0 -20L-72 -50Q0 -112 72 -50Z" fill="#9cb886" opacity=".7"/>${feathers}</g></g>
  <path d="M6 -12Q30 10 44 70Q46 86 40 98Q30 70 14 30Q4 6 -2 -6Z" fill="#6f9463"/><path d="M10 0Q28 24 36 74" stroke="#9cb886" stroke-width="2" fill="none"/><g fill="#3f7a7c"><circle cx="30" cy="40" r="3"/><circle cx="38" cy="66" r="3"/><circle cx="24" cy="20" r="2.6"/></g>
  <path d="M-4 0V10M4 0V10" stroke="#a88d6c" stroke-width="2.4"/>
  <ellipse cx="0" cy="-12" rx="15" ry="12" fill="#3d6f8a"/><path d="M-4 -14Q8 -24 14 -10Q8 -6 -2 -8Z" fill="#6f9463"/>
  <g class="p-head"><path d="M-8 -18Q-12 -34 -10 -44" stroke="#3d6f8a" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-11" cy="-46" r="6" fill="#3d6f8a"/><path d="M-17 -46l-6 2 6 2Z" fill="#c9a24a"/><circle cx="-12.5" cy="-47" r="1.3" fill="#f7f1df"/><path d="M-11 -52l-3 -8M-9 -52l1 -9M-7 -51l4 -7" stroke="#3d6f8a" stroke-width="1.2"/><g fill="#3d6f8a"><circle cx="-14" cy="-60" r="1.8"/><circle cx="-8" cy="-61" r="1.8"/><circle cx="-3" cy="-58" r="1.8"/></g></g>`;
}

// ---- Scenery ---------------------------------------------------------------------------------------

// A filled river from centre points [x, y, width].
const riverPath = pts => {
  const side = s => pts.map(([x, y, w], i) => {
    const [nx, ny] = pts[Math.min(i + 1, pts.length - 1)], [px, py] = pts[Math.max(i - 1, 0)];
    const dx = nx - px, dy = ny - py, len = Math.hypot(dx, dy) || 1;
    return [x - dy / len * w / 2 * s, y + dx / len * w / 2 * s];
  });
  const a = side(1), b = side(-1).reverse();
  return `M${[...a, ...b].map(p => p.map(f).join(' ')).join('L')}Z`;
};
// A temple tower (shikhara) standing on (0, 0).
const shikhara = (s = 1, fill = '#e2c9a2', dark = '#c9a982') => `<g transform="scale(${s})"><path d="M-26 0V-30H26V0Z" fill="${dark}"/><path d="M-18 -30Q-20 -70 0 -96Q20 -70 18 -30Z" fill="${fill}"/><path d="M-12 -40Q0 -46 12 -40M-14 -54Q0 -60 14 -54M-12 -68Q0 -74 12 -68" stroke="${dark}" stroke-width="2" fill="none"/><circle cy="-98" r="4" fill="${C.gold}"/><path d="M0 -102V-114" stroke="${C.woodDark}" stroke-width="1.5"/><path d="M0 -114L10 -110L0 -106Z" fill="${C.rust}"/><path d="M-8 0V-16Q0 -24 8 -16V0Z" fill="#7d5c42"/></g>`;
// A suspension bridge between two towers, deck at y.
const bridge = (x1, x2, y) => `<g><path d="M${x1} ${y}V${y - 34}M${x2} ${y}V${y - 34}" stroke="#d9cdb0" stroke-width="6"/><path d="M${x1 - 4} ${y - 34}h8M${x2 - 4} ${y - 34}h8" stroke="#bfb193" stroke-width="4"/><path d="M${x1} ${y - 32}Q${(x1 + x2) / 2} ${y - 2} ${x2} ${y - 32}" stroke="#8e9182" stroke-width="1.6" fill="none"/><path d="M${x1 - 6} ${y}H${x2 + 6}" stroke="#a9a08a" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => { const x = x1 + (x2 - x1) * (i + 1) / 10, t = (i + 1) / 10, cy = y - 32 + 30 * 4 * t * (1 - t) * .5 * 2; return `<path d="M${f(x)} ${f(cy)}V${y}" stroke="#a9a08a" stroke-width=".9"/>`; }).join('')}</g>`;
// A cluster of round jungle treetops on (x, y).
const jungle = (x, y, s, cls = 'canopy') => `<g class="${cls}"><circle cx="${x - 16 * s}" cy="${y - 10 * s}" r="${18 * s}" fill="#6f9463"/><circle cx="${x + 14 * s}" cy="${y - 14 * s}" r="${20 * s}" fill="#5f8a5c"/><circle cx="${x}" cy="${y - 26 * s}" r="${16 * s}" fill="#7fa070"/></g>`;

function terrace(id) {
  const p = `${slug}-${id}`;
  const river = riverPath([[404, 250, 8], [420, 284, 16], [380, 326, 30], [300, 366, 48], [190, 400, 70], [40, 424, 96]]);
  const blocks = Array.from({ length: 4 }, (_, r) => Array.from({ length: 13 }, (_, c) => `<rect x="${-30 + c * 60 + (r % 2) * 30}" y="${440 + r * 31}" width="56" height="27" rx="3" fill="${r % 2 ? '#d4c8ac' : '#cabd9f'}"/>`).join('')).join('');
  const mats = SEATS.map((x, i) => `<ellipse cx="${x}" cy="${BASE + 3}" rx="64" ry="13" fill="${[C.rust, '#c9a24a', C.sage, '#b07884'][i]}"/><ellipse cx="${x}" cy="${BASE + 3}" rx="54" ry="8" fill="none" stroke="#f3e6c8" stroke-width="2" stroke-dasharray="6 5" opacity=".7"/>`).join('');
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van het terras van een ashram boven de rivier de Ganges, met de besneeuwde Himalaya op de achtergrond. Vier muzikanten zitten met gekruiste benen op matjes voor een stenen muurtje: één met een rond brilletje en een gitaar, één met een vioolvormige basgitaar, één met een sitar en één met een trommel en een koffertje. Op het muurtje zit een aapje en aan het eind staat een pauw.">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#dfe6d8"/><stop offset="1" stop-color="#f5ecd5"/></linearGradient><linearGradient id="${p}-water" x2="0" y2="1"><stop stop-color="#b9d2c8"/><stop offset="1" stop-color="#9cbdb1"/></linearGradient></defs>
  <rect width="720" height="760" fill="url(#${p}-sky)"/>
  <circle class="sun-glow" cx="566" cy="130" r="58" fill="#f6e2a6" opacity=".35"/><circle cx="566" cy="130" r="40" fill="#f6e2a6"/>
  ${cloud(160, 110, 1.2)}${cloud(400, 76, .8)}${cloud(650, 210, .7)}
  <g class="birds" stroke="#5f7466" fill="none" stroke-width="2"><path d="m240 160 8-5 8 5"/><path d="m268 176 6-4 6 4"/></g>
  <g class="layer"><path d="M0 250L80 192L150 222L250 124L330 202L420 146L520 214L610 132L720 204V330H0Z" fill="#cdd3cc"/>
    <path d="M250 124L272 146L254 142L236 150L226 142ZM610 132L632 154L614 150L596 158L588 150ZM420 146L438 166L422 162L406 168Z" fill="#f7f5ec"/></g>
  <g class="layer"><path d="M0 300Q120 248 240 276T480 258T720 278V440H0Z" fill="#a5b98e"/>
    <path fill="url(#${p}-water)" d="${river}"/>
    <g class="glint" opacity="0"><path d="M300 360q12-4 24 0M220 394q12-4 24 0M110 414q14-4 28 0" stroke="#f4f7ee" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
    ${bridge(330, 436, 336)}
    <g transform="translate(480 320)">${shikhara(.62)}</g><path d="M452 322H512L506 332H458Z" fill="#d9cdb0"/>
    <path d="M0 368Q90 340 180 360Q120 400 0 420Z" fill="#8fac7c"/><path d="M720 318Q620 312 540 344Q470 372 452 424H720Z" fill="#8fac7c"/>
    <g transform="translate(600 340)"><path d="M-30 0V-22H30V0Z" fill="#efe3c4"/><path d="M-36 -22L0 -42L36 -22Z" fill="${C.rust}"/><path d="M-8 0V-12H8V0Z" fill="#8c6a4c"/></g>
    ${jungle(80, 372, 1.1)}${jungle(170, 384, .8)}${jungle(540, 352, .9)}${jungle(660, 330, 1.1)}${jungle(700, 392, 1)}${jungle(500, 404, 1)}</g>
  <g class="layer">
    <path d="M-10 432H730V568H-10Z" fill="${STONE}"/>${blocks}
    <rect x="-10" y="${WALL_Y}" width="740" height="14" rx="4" fill="${STONE_DARK}"/>
    <g fill="#7fa070">${[[60, 438], [250, 440], [512, 438], [700, 440]].map(([x, y]) => `<path d="M${x} ${y}q-6 18 2 34q-8 10 -2 26" stroke="#6f9463" stroke-width="2" fill="none"/><ellipse cx="${x - 4}" cy="${y + 14}" rx="5" ry="3"/><ellipse cx="${x + 4}" cy="${y + 30}" rx="5" ry="3"/><ellipse cx="${x - 3}" cy="${y + 46}" rx="5" ry="3"/>`).join('')}</g>
    <path d="M-10 566H730V760H-10Z" fill="#dccba6"/><path d="M-10 566H730" stroke="#c4b08a" stroke-width="3"/>
    <g stroke="#cdb994" stroke-width="2">${[0, 120, 240, 360, 480, 600].map(x => `<path d="M${x} 568L${x - 40} 760"/>`).join('')}<path d="M-10 690H730"/></g>
    ${mats}
    <g transform="translate(36 620)"><path d="M-14 0H14L10 -14H-10Z" fill="#c9a24a"/><path d="M0 -14V-56" stroke="#8c6a4c" stroke-width="1.6"/><circle cy="-56" r="2" fill="#e36a3a"/>
      <g class="wisp" fill="none" stroke="#fbf8ee" stroke-width="2.4" stroke-linecap="round" opacity=".7"><path d="M0 -60q-8 -12 0 -24t0 -24"/></g></g>
  </g>
  <g transform="translate(664 ${WALL_Y})"><g class="peacock">${peacock()}</g></g>
  ${KEYS.map((k, i) => `<g class="beatle" data-k="${k}" transform="translate(${SEATS[i]} ${BASE}) scale(${S})">${beatle(k)}</g>`).join('')}
  <g class="drop" opacity="0" transform="translate(${SEATS[0]} ${WALL_Y})">${garland(3.6)}</g>
  <g class="monkey" transform="translate(${SEATS[0]} ${WALL_Y}) scale(1.1 1.1)">${monkey()}</g>
  <g class="petals">${Array.from({ length: 12 }, (_, i) => `<g transform="translate(${60 + i * 54} ${380 + (i % 3) * 30})"><circle class="petal" r="${4 + (i % 2)}" fill="${MARIGOLD[i % 2]}" opacity="0"/></g>`).join('')}</g>
  <rect class="veil" width="720" height="760" fill="#f5ecd5" opacity="0"/>
  ${hintBar('Klik op het terras en leer The Beatles kennen', { y: 662 })}
</svg>`;
}

// ---- People for the chapter scenes ------------------------------------------------------------------

const HAIRS = ['#6b4a32', '#d9b46a', '#3b342e', '#a2643c', '#8c6a4c', '#2f241c'];
// Someone sitting cross-legged on (x, y), facing the viewer, hands on the knees.
function sitter(x, y, s, { skin = SKINS[0], hair = HAIRS[0], shirt = C.sage, pants = C.tunic, long = false, beard = false, band = '' }) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${long ? `<path d="M-14 -62Q-16 -40 -11 -36H11Q16 -40 14 -62Z" fill="${hair}"/>` : ''}
    <path d="M-30 0Q-28 -16 0 -16Q28 -16 30 0Z" fill="${pants}"/>
    <path d="M-14 -12V-42Q-14 -52 0 -52Q14 -52 14 -42V-12Z" fill="${shirt}"/>
    <path d="M-12 -42Q-22 -24 -22 -8M12 -42Q22 -24 22 -8" stroke="${shirt}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-22" cy="-7" r="4" fill="${skin}"/><circle cx="22" cy="-7" r="4" fill="${skin}"/>
    <circle cy="-64" r="11" fill="${skin}"/><path d="M-6 -66q2.5 2 5 0M1 -66q2.5 2 5 0" stroke="${C.ink}" stroke-width="1.3" fill="none"/>
    ${beard ? `<path d="M-10 -64Q-10 -51 0 -50Q10 -51 10 -64Q6 -58 0 -58Q-6 -58 -10 -64Z" fill="${hair}"/>` : ''}
    <path d="M-11.5 -66Q-11 -78 0 -78Q11 -78 11.5 -66Q5 -72 -11.5 -66Z" fill="${hair}"/>${band ? `<path d="M-11 -69H11" stroke="${band}" stroke-width="2.4"/>` : ''}
  </g>`;
}
// Someone sitting seen from behind, on (x, y).
const fromBehind = (x, y, s, shirt, hair, long = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 0Q-24 -12 -14 -14V-40Q-14 -50 0 -50Q14 -50 14 -40V-14Q24 -12 26 0Z" fill="${shirt}"/><circle cy="-60" r="11" fill="${hair}"/>${long ? `<path d="M-11 -60V-40H11V-60Z" fill="${hair}"/>` : ''}</g>`;
// Yoga poses on (x, y): the tree, downward dog and a raised-arm stretch.
const treePose = (x, y, s, shirt, pants, skin, hair) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0V-46" stroke="${pants}" stroke-width="8" stroke-linecap="round"/><path d="M2 -46L18 -30L2 -24" stroke="${pants}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-11 -44V-78Q-11 -86 0 -86Q11 -86 11 -78V-44Z" fill="${shirt}"/><path d="M-8 -82L-4 -118M8 -82L4 -118" stroke="${skin}" stroke-width="5" stroke-linecap="round"/><circle cy="-96" r="9" fill="${skin}"/><path d="M-9 -97Q-9 -107 0 -107Q9 -107 9 -97Q4 -102 -9 -97Z" fill="${hair}"/></g>`;
const dogPose = (x, y, s, shirt, pants, skin, hair) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 0L-6 -46L28 0" stroke="${pants}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -44L-30 -12" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/><path d="M-30 -12L-38 0" stroke="${skin}" stroke-width="5" stroke-linecap="round"/><circle cx="-30" cy="-6" r="8" fill="${skin}"/><path d="M-37 -9Q-38 -16 -30 -16Q-23 -16 -23 -8" fill="${hair}"/></g>`;
const mat = (x, y, w, fill) => `<rect x="${x - w / 2}" y="${y - 3}" width="${w}" height="7" rx="3.5" fill="${fill}"/>`;

// Chapter 2: Rishikesh, where the Ganges leaves the mountains.
function town() {
  const p = `${slug}-town`;
  const river = riverPath([[380, 230, 10], [400, 280, 24], [360, 340, 46], [300, 420, 80], [280, 520, 130], [300, 660, 190]]);
  return frame('Illustratie van Rishikesh: de rivier de Ganges stroomt uit de besneeuwde Himalaya naar beneden, met een hangbrug, een tempeltoren met een vlaggetje, treden naar het water en kleine huisjes van een ashram in de groene jungle op de heuvel. Op de brug zit een aapje en aan de oever staat een pauw.',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    <circle cx="580" cy="96" r="36" fill="#f6e2a6"/>${cloud(150, 90, 1, 'm-drift')}${cloud(470, 70, .7, 'm-drift')}
    <path d="M0 240L90 160L160 200L260 100L340 190L430 120L520 200L620 110L720 190V320H0Z" fill="#cdd3cc"/>
    <path d="M260 100L284 124L264 120L244 128ZM620 110L642 132L622 128L604 136ZM430 120L450 140L432 136L414 142Z" fill="#f7f5ec"/>
    <path d="M0 290Q120 240 250 262T520 244T720 262V650H0Z" fill="#a5b98e"/>
    <path fill="url(#${p}-water)" d="${river}"/>
    <path class="m-twinkle" d="M310 470q14-5 28 0M270 560q16-5 32 0M330 610q16-5 32 0" stroke="#f4f7ee" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${bridge(300, 470, 360)}
    <g class="m-bob"><g transform="translate(420 360) scale(.55)">${monkey()}</g></g>
    <path d="M0 330Q90 320 170 360Q230 400 220 650H0Z" fill="#8fac7c"/><path d="M720 300Q600 300 500 360Q440 400 430 650H720Z" fill="#8fac7c"/>
    <g transform="translate(150 470)">${shikhara(1.15)}</g>
    <g fill="#e9dcc0">${[0, 1, 2, 3, 4].map(i => `<path d="M${120 + i * 6} ${500 + i * 14}H${250 + i * 2}V${512 + i * 14}H${120 + i * 6}Z"/>`).join('')}</g>
    ${[[560, 330], [620, 360], [520, 390]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-22 0V-18H22V0Z" fill="#efe3c4"/><path d="M-27 -18L0 -34L27 -18Z" fill="${C.rust}"/><path d="M-6 0V-10H6V0Z" fill="#8c6a4c"/></g>`).join('')}
    ${jungle(480, 420, 1.2, 'm-sway')}${jungle(640, 420, 1.3, 'm-sway')}${jungle(700, 330, 1, 'm-sway')}${jungle(60, 380, 1.1, 'm-sway')}${jungle(40, 560, 1.4, 'm-sway')}${jungle(600, 560, 1.5, 'm-sway')}
    <g transform="translate(590 548) scale(-1 1)"><g transform="scale(1.05)">${peacock()}</g></g>`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#dfe6d8"/><stop offset="1" stop-color="#f5ecd5"/></linearGradient><linearGradient id="${p}-water" x2="0" y2="1"><stop stop-color="#b9d2c8"/><stop offset="1" stop-color="#8fb3a6"/></linearGradient>`);
}

// Chapter 3: a lesson under a big banyan tree, famous guests and travellers side by side.
function lesson() {
  const p = `${slug}-lesson`;
  const listeners = [
    [150, 560, C.sage, HAIRS[1], true], [240, 566, '#e0a15a', HAIRS[2], false], [330, 560, C.cream, HAIRS[0], true], [420, 566, C.tunic, HAIRS[3], false], [510, 560, '#c98f9d', HAIRS[4], true], [600, 566, C.olive, HAIRS[5], false],
    [200, 620, '#b07884', HAIRS[2], false], [300, 626, C.gold, HAIRS[1], true], [400, 620, '#8ea3bb', HAIRS[5], true], [500, 626, C.rust, HAIRS[0], false],
  ];
  return frame('Illustratie van een les onder een grote banyanboom: een leraar met een bloemenslinger zit op een verhoging, en daarvoor zitten westerse sterren en jonge reizigers met rugzakken naast elkaar op matjes te luisteren',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    ${cloud(600, 80, .9, 'm-drift')}
    <path d="M0 330Q160 300 360 318T720 310V650H0Z" fill="#b5c493"/>
    <g class="m-sway" style="--d:-2s"><ellipse cx="360" cy="150" rx="330" ry="110" fill="#6f9463"/><ellipse cx="200" cy="130" rx="150" ry="80" fill="#7fa070"/><ellipse cx="520" cy="120" rx="160" ry="80" fill="#5f8a5c"/><ellipse cx="360" cy="90" rx="140" ry="60" fill="#7fa070"/></g>
    <path d="M330 420V190Q300 180 290 220M390 420V190Q420 180 432 216" fill="none" stroke="#8c6a4c" stroke-width="10"/><path d="M322 420Q326 300 340 200H380Q394 300 398 420Z" fill="#8c6a4c"/>
    <g stroke="#9a7a5c" stroke-width="3">${[120, 170, 230, 480, 540, 600].map(x => `<path d="M${x} ${210 - (x % 3) * 10}V${400 + (x % 2) * 30}"/>`).join('')}</g>
    <path d="M250 440H470V470H250Z" fill="#e9dcc0"/><path d="M240 432H480V444H240Z" fill="#d6c4a0"/>
    ${sitter(360, 436, 1.25, { skin: SKINS[4], hair: '#f1ece0', shirt: '#f7f1df', pants: '#f7f1df', long: true, beard: true })}
    <g transform="translate(360 ${436 - 1.25 * 50}) scale(1.25)">${garland(2.8)}</g>
    <g transform="translate(476 432)"><path d="M-8 0L-10 -16H10L8 0Z" fill="${C.gold}"/><path class="m-bob" d="M0 -16Q-6 -26 0 -34Q6 -26 0 -16Z" fill="#e8a25a"/></g>
    <path d="M60 600Q360 540 660 600V650H60Z" fill="#a8b884" opacity=".6"/>
    ${listeners.map(([x, y, shirt, hair, long]) => `${mat(x, y + 2, 76, ['#c9a24a', C.rust, '#b07884', C.sage][x % 4])}${fromBehind(x, y, 1.05, shirt, hair, long)}`).join('')}
    <g transform="translate(660 600)"><rect x="-14" y="-40" width="28" height="40" rx="7" fill="${C.wood}"/><rect x="-16" y="-48" width="32" height="10" rx="5" fill="${C.sage}"/></g>
    <g transform="translate(80 610) rotate(-30)"><ellipse cx="0" cy="0" rx="22" ry="16" fill="#c99a62"/><circle r="5" fill="#5a4332"/><path d="M20 0H66" stroke="${WOOD}" stroke-width="5"/></g>
    ${sparkle(120, 300, .7, -1, '#c9a24a')}${sparkle(610, 290, .6, -2.2, '#c9a24a')}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#e3e8d8"/><stop offset="1" stop-color="#f5ecd5"/></linearGradient>`);
}

// Chapter 4: writing songs in the jungle; a white album; Ringo walks off with his suitcase.
function songs() {
  const p = `${slug}-songs`;
  const note = (x, y, d) => `<g class="m-float" style="--d:${d}s"><g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="7" ry="5" transform="rotate(-20)" fill="${C.green}"/><path d="M6 -2V-30L18 -26" stroke="${C.green}" stroke-width="2.6" fill="none"/></g></g>`;
  return frame('Illustratie van een plek in de jungle: een gitaar leunt tegen een boom, op een laag tafeltje ligt een schrift vol muzieknoten naast een bordje met rode pepers, er zweven noten en een witte grammofoonplaat door de lucht, en op een pad loopt een man met een koffer weg',
    `<rect width="720" height="650" fill="url(#${p}-bg)"/>
    ${jungle(80, 200, 2.4, 'm-sway')}${jungle(300, 150, 2, 'm-sway')}${jungle(560, 190, 2.6, 'm-sway')}${jungle(700, 280, 1.8, 'm-sway')}
    <path d="M0 360Q200 330 360 350T720 340V650H0Z" fill="#9fb58a"/>
    <path d="M720 380Q600 390 560 430Q520 470 540 650H600Q590 480 720 440Z" fill="#d6c4a0"/>
    <g transform="translate(640 410) scale(.75)"><path d="M-6 -46L-10 0M6 -46L10 0" stroke="#4a4038" stroke-width="6" stroke-linecap="round"/><path d="M-14 -50V-86Q-14 -96 0 -96Q14 -96 14 -86V-50Z" fill="#c98f9d"/><path d="M14 -80Q26 -66 28 -50" stroke="#c98f9d" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="18" y="-50" width="24" height="22" rx="3" fill="#8c6a4c"/><circle cy="-106" r="11" fill="${SKINS[0]}"/><path d="M-11.5 -104Q-12 -120 0 -120Q12 -120 11.5 -104Q-1 -112 -11.5 -104Z" fill="#4a3526"/><path d="M-10 -104Q-10 -93 0 -92Q10 -93 10 -104Z" fill="#4a3526"/></g>
    <path d="M130 520V250" stroke="#7d5c42" stroke-width="30"/>
    <g transform="translate(170 500) rotate(-12)"><ellipse cx="0" cy="0" rx="34" ry="28" fill="#c99a62"/><ellipse cx="0" cy="-40" rx="26" ry="22" fill="#c99a62"/><circle cx="0" cy="-14" r="9" fill="#5a4332"/><path d="M0 -60V-160" stroke="${WOOD}" stroke-width="9"/><rect x="-9" y="-182" width="18" height="24" rx="4" fill="#6e503b"/><path d="M-3 20V-170M3 20V-170" stroke="#efe3c4" stroke-width=".8"/></g>
    <path d="M240 520H560L540 540H260Z" fill="#8c6a4c"/><path d="M262 540V600M538 540V600" stroke="#7d5c42" stroke-width="10"/>
    <g transform="translate(360 500) rotate(-4)"><rect x="-80" y="-36" width="160" height="56" rx="4" fill="#fbf6e6"/><path d="M0 -36V20" stroke="#d9cdb0" stroke-width="2"/>${[-24, -12, 0, 12].map(y => `<path d="M-72 ${y}H-8M8 ${y}H72" stroke="#c9d4cc" stroke-width="1.2"/>`).join('')}<g fill="${C.green}"><circle cx="-60" cy="-12" r="3"/><circle cx="-44" cy="-18" r="3"/><circle cx="-28" cy="-6" r="3"/><circle cx="20" cy="-24" r="3"/><circle cx="38" cy="-12" r="3"/><circle cx="56" cy="-18" r="3"/></g><path d="M86 -30L60 14" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/></g>
    <g transform="translate(490 512)"><ellipse rx="34" ry="9" fill="#efe3c4"/><ellipse rx="26" ry="5.5" fill="#e3d4b4"/>${[-14, 0, 14].map((x, i) => `<path d="M${x - 8} ${-2 + i}Q${x} ${-10 + i} ${x + 10} ${-4 + i}" stroke="#b5482f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + 10} ${-4 + i}l3 -3" stroke="${C.moss}" stroke-width="2"/>`).join('')}</g>
    <g class="m-float" style="--d:-1.5s"><g transform="translate(420 200) rotate(8)"><circle cx="40" cy="0" r="46" fill="#3b342e"/><circle cx="40" cy="0" r="14" fill="#c9a24a"/><circle cx="40" cy="0" r="2.5" fill="#3b342e"/><rect x="-50" y="-50" width="100" height="100" rx="2" fill="#fbfaf4"/><rect x="-50" y="-50" width="100" height="100" rx="2" fill="none" stroke="#e6e0d0" stroke-width="2"/></g></g>
    ${note(260, 230, -.5)}${note(320, 300, -2)}${note(560, 120, -3)}${note(220, 140, -1.2)}
    ${tuft(40, 640, '#7f9a5e', 'm-sway')}${tuft(320, 640, '#7f9a5e', 'm-sway')}${tuft(680, 640, '#7f9a5e', 'm-sway')}`,
    `<linearGradient id="${p}-bg" x2="0" y2="1"><stop stop-color="#cfdcc3"/><stop offset="1" stop-color="#eef0dc"/></linearGradient>`);
}

// Chapter 5: yoga at sunrise on the bank of the Ganges, beside the old ashram's overgrown domes.
function yoga() {
  const p = `${slug}-yoga`;
  const dome = (x, y, s, dots) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0V-30Q-40 -74 0 -78Q40 -74 40 -30V0Z" fill="#cfc3a6"/><path d="M-40 -30Q-40 -74 0 -78Q40 -74 40 -30" fill="none" stroke="#b9ac8e" stroke-width="4"/><path d="M-12 0V-24Q0 -34 12 -24V0Z" fill="#6e5a48"/>${dots.map(([dx, dy, c]) => `<circle cx="${dx}" cy="${dy}" r="5" fill="${c}"/>`).join('')}<path d="M-38 -10Q-30 -40 -10 -60M30 -60Q36 -40 34 -6" stroke="#6f9463" stroke-width="3" fill="none"/><g fill="#7fa070"><ellipse cx="-30" cy="-34" rx="6" ry="3.5"/><ellipse cx="-18" cy="-52" rx="6" ry="3.5"/><ellipse cx="34" cy="-36" rx="6" ry="3.5"/></g></g>`;
  return frame('Illustratie van zonsopgang aan de Ganges: op de stenen treden aan de oever doen mensen yoga op matjes, in de boomhouding, als hond met de neus naar beneden en in kleermakerszit, en links staan de oude stenen koepels van de verlaten ashram, begroeid met klimplanten en beschilderd met kleurige stippen',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    <circle cx="470" cy="270" r="60" fill="#f4cf8c"/><circle cx="470" cy="270" r="90" fill="#f4cf8c" opacity=".25"/>
    <path d="M0 250L110 190L200 230L320 160L420 230L540 180L640 230L720 200V320H0Z" fill="#c9b8b0"/>
    <path d="M0 300H720V420H0Z" fill="#a9c2b8"/><path d="M0 300H720" stroke="#c7d6cc" stroke-width="2"/>
    <path class="m-twinkle" d="M430 320q20-6 40 0M460 350q24-6 48 0M420 380q20-6 40 0" stroke="#f7e3b2" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M0 300Q100 280 200 300V420H0Z" fill="#9fb58a"/>
    ${dome(70, 410, 1.1, [[-20, -40, C.rust], [14, -50, C.tunic], [0, -62, C.gold]])}${dome(170, 400, .8, [[-14, -44, '#c98f9d'], [16, -36, C.sage]])}
    ${jungle(30, 300, 1.4, 'm-sway')}${jungle(230, 310, 1.1, 'm-sway')}
    ${[0, 1, 2, 3].map(i => `<path d="M0 ${420 + i * 22}H720V${442 + i * 22}H0Z" fill="${i % 2 ? '#e3d4b4' : '#d9c8a4'}"/>`).join('')}
    <path d="M0 508H720V650H0Z" fill="#cdbb93"/>
    ${mat(330, 452, 110, C.rust)}${treePose(330, 450, 1.1, C.sage, '#8c6a4c', SKINS[1], HAIRS[2])}
    ${mat(500, 474, 120, C.tunic)}${dogPose(500, 472, 1.2, '#e0a15a', C.green, SKINS[0], HAIRS[1])}
    ${mat(630, 452, 100, '#b07884')}${treePose(630, 450, 1, '#f7f1df', C.tunic, SKINS[5], HAIRS[5])}
    ${mat(260, 590, 130, C.sage)}${sitter(260, 586, 1.3, { skin: SKINS[2], hair: HAIRS[3], shirt: '#c98f9d', pants: '#f1e6cc', long: true })}
    ${mat(470, 600, 130, '#c9a24a')}${sitter(470, 596, 1.3, { skin: SKINS[3], hair: HAIRS[5], shirt: C.cream, pants: C.sage, beard: true })}
    ${flower(620, 600, C.pink)}${flower(650, 616, '#efc04c')}${flower(80, 610, '#efc04c')}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#e4c9b8"/><stop offset=".6" stop-color="#f3dcb8"/><stop offset="1" stop-color="#f6ead0"/></linearGradient>`);
}

export function chapter(i) {
  return [null, town, lesson, songs, yoga][i]?.() ?? '';
}

export function completion() {
  const p = `${slug}-done`;
  return frame('Illustratie van een pauw die op een stenen muurtje zijn grote waaier van veren laat zien, met vier bloemenslingers van goudsbloemen aan de muur, de Himalaya in de avondzon en zwevende hartjes',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    <circle cx="200" cy="200" r="46" fill="#f4cf8c"/>
    <path d="M0 300L100 220L180 260L300 170L400 250L500 190L600 250L720 210V400H0Z" fill="#c9c2bd"/>
    <path d="M300 170L324 194L302 190L280 198ZM500 190L520 210L500 206L482 212Z" fill="#f7f5ec"/>
    <path d="M0 360Q200 320 400 346T720 336V500H0Z" fill="#a5b98e"/>
    <path d="M-10 440H730V650H-10Z" fill="${STONE}"/><rect x="-10" y="430" width="740" height="16" rx="4" fill="${STONE_DARK}"/>
    ${[110, 250, 470, 610].map((x, i) => `<g class="m-sway" style="--d:${-i * .8}s"><g transform="translate(${x} 450) scale(1.8)">${garland(3.2)}</g></g>`).join('')}
    <g transform="translate(360 432) scale(2)">${peacock(true)}</g>
    ${[[150, 300, .45, -1], [580, 290, .4, -2.4], [640, 380, .3, -1.6], [90, 380, .3, -3]].map(([x, y, s, d]) => `<g class="m-float" style="--d:${d}s">${heart(x, y, s, C.rose)}</g>`).join('')}
    ${sparkle(250, 120, .8, -1)}${sparkle(520, 110, .6, -2)}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#b9b0c4"/><stop offset=".6" stop-color="#ecc2a4"/><stop offset="1" stop-color="#f5dcb4"/></linearGradient>`);
}

export function hero(id) { return terrace(id); }
export function card() { return terrace('card'); }
