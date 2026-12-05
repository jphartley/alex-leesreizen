// De reis van de apenkoning artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
import { C, SKINS, backdrop, label, sparkle, heart, cloud, treeline, tuft, armPath } from '../../art-kit.js';

const slug = 'apenkoning';
const GOLD_FUR = '#d8a35c', GOLD_FACE = '#f1d6a8', BROWN_FUR = '#8a6244', BROWN_FACE = '#e7c39a';
const ROCK = '#a9ab9a', ROOF = '#b76e55', WALL = '#f1e2c4';

// A monkey seen from the side, standing (or sitting) on its origin, about 110 tall, facing right.
// arms: the two hand positions; legs: 'stand' | 'tuck' | 'sit'; extra is drawn over the body and head,
// front is drawn last (held things).
function monkey({ fur = GOLD_FUR, light = GOLD_FACE, arms = [[-22, -44], [24, -46]], legs = 'stand', extra = '', front = '' } = {}) {
  const leg = legs === 'tuck'
    ? `<path d="M-8 -36L-26 -20L-12 -8M8 -36L26 -22L14 -10" stroke="${fur}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    : legs === 'sit'
      ? `<ellipse cx="-14" cy="-14" rx="16" ry="11" fill="${fur}"/><ellipse cx="14" cy="-14" rx="16" ry="11" fill="${fur}"/><ellipse cx="-24" cy="-6" rx="11" ry="6" fill="${light}"/><ellipse cx="24" cy="-6" rx="11" ry="6" fill="${light}"/>`
      : `<path d="M-9 -36V-8M9 -36V-8" stroke="${fur}" stroke-width="11" stroke-linecap="round"/><ellipse cx="-6" cy="-4" rx="11" ry="5" fill="${fur}"/><ellipse cx="12" cy="-4" rx="11" ry="5" fill="${fur}"/>`;
  const arm = ([hx, hy], [sx, sy]) => `<path d="${armPath([sx, sy], [hx, hy])}" stroke="${fur}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="5.5" fill="${fur}"/>`;
  return `<g class="tail"><path d="M-14 -32Q-54 -30 -50 -68Q-48 -84 -34 -80" stroke="${fur}" stroke-width="8" stroke-linecap="round" fill="none"/></g>
  ${arm(arms[0], [-14, -72])}${leg}
  <ellipse cy="-52" rx="22" ry="27" fill="${fur}"/><ellipse cx="3" cy="-50" rx="13" ry="19" fill="${light}"/>
  ${arm(arms[1], [16, -72])}
  <circle cx="-13" cy="-92" r="9" fill="${fur}"/><circle cx="-13" cy="-92" r="5" fill="${light}"/><circle cx="27" cy="-92" r="9" fill="${fur}"/><circle cx="27" cy="-92" r="5" fill="${light}"/>
  <circle cx="7" cy="-90" r="21" fill="${fur}"/>
  <path d="M-4 -94Q-4 -104 7 -98Q18 -104 18 -94Q22 -82 7 -74Q-8 -82 -4 -94Z" fill="${light}"/>
  <circle cx="1" cy="-90" r="2.4" fill="${C.ink}"/><circle cx="13" cy="-90" r="2.4" fill="${C.ink}"/><ellipse cx="7" cy="-84" rx="2.2" ry="1.5" fill="#7a5a44"/><path d="M2 -79Q7 -76 12 -79" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  ${extra}${front}`;
}

// Hanuman: golden fur, a small crown, a red cloth and a necklace.
const hanumanExtra = `<path d="M-12 -74Q7 -62 26 -74" stroke="${C.gold}" stroke-width="3.5" fill="none"/><path d="M-20 -34H20L16 -20H-16Z" fill="${C.rust}"/><path d="M-6 -108L-4 -119L1 -112L7 -123L13 -112L18 -119L20 -108Z" fill="${C.gold}"/>`;
const hanuman = (o = {}) => monkey({ extra: hanumanExtra, ...o });
// Sun Wukong: dark brown fur, a red tabard, a gold circlet and two long feathers.
const wukongExtra = `<path d="M-22 -74H22L26 -36H-26Z" fill="${C.rust}"/><path d="M-24 -44H24" stroke="${C.gold}" stroke-width="5"/><path d="M-8 -104Q7 -112 22 -104" stroke="${C.gold}" stroke-width="5" fill="none"/><path d="M2 -108Q-6 -140 -26 -148Q-12 -128 -4 -108Z" fill="${C.rust}"/><path d="M12 -108Q20 -140 40 -148Q26 -128 18 -108Z" fill="${C.rust}"/>`;
const wukong = (o = {}) => monkey({ fur: BROWN_FUR, light: BROWN_FACE, extra: wukongExtra, ...o });
// A golden staff of length len, centred on its origin, with red ends.
const staff = len => `<rect x="-3.5" y="${-len / 2}" width="7" height="${len}" rx="3.5" fill="${C.gold}"/><rect x="-4.5" y="${-len / 2}" width="9" height="16" rx="4" fill="${C.rust}"/><rect x="-4.5" y="${len / 2 - 16}" width="9" height="16" rx="4" fill="${C.rust}"/>`;

// A pilgrim monk with a straw hat, a staff and a backpack of scrolls, standing on his origin.
const monk = () => `<g class="m-bob" style="--d:-1s"><rect x="-36" y="-106" width="18" height="40" rx="5" fill="${C.woodDark}"/><rect x="-38" y="-110" width="22" height="9" rx="4.5" fill="#f4e9cc"/>
  <path d="M-8 -40V-4M8 -40V-4" stroke="#7a5f3e" stroke-width="8" stroke-linecap="round"/><ellipse cx="-6" cy="-2" rx="9" ry="4" fill="#6e503b"/><ellipse cx="12" cy="-2" rx="9" ry="4" fill="#6e503b"/>
  <path d="M-18 -86Q-20 -60 -26 -12H26Q20 -60 18 -86Q0 -94 -18 -86Z" fill="#d9a35c"/><path d="M-16 -82L18 -46" stroke="${C.rust}" stroke-width="7"/>
  <path d="M18 -80L26 -62" stroke="#d9a35c" stroke-width="8" stroke-linecap="round"/><circle cx="26" cy="-60" r="4.5" fill="${SKINS[2]}"/>
  <path d="M26 -108V0" stroke="${C.woodDark}" stroke-width="4"/><circle cx="26" cy="-111" r="6" fill="none" stroke="${C.gold}" stroke-width="3"/>
  <circle cy="-102" r="14" fill="${SKINS[2]}"/><ellipse cy="-112" rx="27" ry="7" fill="#d8c08a"/><path d="M-13 -112Q0 -134 13 -112Z" fill="#c9ad72"/></g>`;

// Five-pointed-ish small stars are overkill; a dragon ball shows n round red dots.
function dragonBall(x, y, n, d) {
  const pips = n === 1 ? [[0, 0]] : Array.from({ length: n === 7 ? 6 : n }, (_, i) => [Math.cos(i * 2 * Math.PI / (n === 7 ? 6 : n)) * 9, Math.sin(i * 2 * Math.PI / (n === 7 ? 6 : n)) * 9]).concat(n === 7 ? [[0, 0]] : []);
  return `<g class="m-float" style="--d:${d}s"><g transform="translate(${x} ${y})"><circle r="22" fill="#e9a050"/><path d="M-14 -12Q-8 -20 2 -20" stroke="#f6d49a" stroke-width="3" fill="none" stroke-linecap="round"/>${pips.map(([px, py]) => `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.8" fill="${C.rust}"/>`).join('')}</g></g>`;
}

// A palm tree standing on (x, y), h tall, leaning lean pixels.
const palm = (x, y, h, lean = 0, k = 1) => `<g transform="translate(${x} ${y})"><g class="palm"><path d="M0 0Q${lean} ${-h / 2} ${lean * 1.6} ${-h}" stroke="#7a5f3e" stroke-width="${5 * k}" fill="none" stroke-linecap="round"/><g transform="translate(${lean * 1.6} ${-h}) scale(${k})">${[-40, -10, 20].map(a => `<path transform="rotate(${a})" d="M0 0Q18 -26 46 -14Q22 -10 0 0Z" fill="#4f7766"/><path transform="scale(-1 1) rotate(${a})" d="M0 0Q18 -26 46 -14Q22 -10 0 0Z" fill="#5f8a5c"/>`).join('')}</g></g></g>`;

function leap(id) {
  const p = `${slug}-${id}`;
  const rays = Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5})" d="M-6 -104L0 -150L6 -104Z" fill="#f2cf85"/>`).join('');
  const fort = `<path d="M556 486V428H572V452H588V418H604V452H620V432H636V486Z" fill="${ROCK}"/><path d="M582 418L596 390L610 418Z" fill="${ROOF}"/><path d="M550 430L564 410L578 430Z" fill="${ROOF}"/><path d="M628 434L642 414L656 434Z" fill="${ROOF}"/><path d="M590 486V462Q596 452 602 462V486Z" fill="#6e503b"/>`;
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van de jonge apengod Hanuman die vanaf een berg omhoog springt naar een grote oranje zon boven de zee. In de verte ligt het eiland Lanka met een burcht en palmen, en een stippellijn laat zijn sprong zien">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#f1cf9c"/><stop offset=".55" stop-color="#f7e6c1"/><stop offset="1" stop-color="#f8f0da"/></linearGradient><linearGradient id="${p}-sea" x2="0" y2="1"><stop stop-color="#93b6a6"/><stop offset="1" stop-color="#4f7e72"/></linearGradient></defs>
  <path fill="url(#${p}-sky)" d="M0 0H720V760H0Z"/>
  <g transform="translate(520 250)"><circle class="sun-glow" r="150" fill="#f7d68a" opacity=".35"/><g class="sun-rays">${rays}</g><circle r="94" fill="#f0b45a"/><circle r="76" fill="#f6cc7a"/></g>
  ${cloud(130, 150, 1.5)}${cloud(620, 96, 1)}${cloud(80, 340, 1.1)}${cloud(330, 70, .8)}
  <g class="birds" stroke="#7a6a52" fill="none" stroke-width="2"><path class="bird" d="m400 420 9-5 9 5"/><path class="bird" d="m430 436 7-4 7 4"/></g>
  <g class="layer">${fort}<path d="M430 510Q500 462 556 486Q604 456 676 480Q720 486 760 510V520H430Z" fill="#6f8f66"/>${palm(470, 500, 44, 6, .8)}${palm(668, 484, 56, -8, .9)}${palm(704, 488, 40, 4, .75)}</g>
  <path fill="url(#${p}-sea)" d="M0 500H720V760H0Z"/>
  <g opacity=".75" fill="#f6dc9a"><ellipse class="glitter" cx="520" cy="522" rx="74" ry="5"/><ellipse class="glitter" cx="520" cy="548" rx="54" ry="5"/><ellipse class="glitter" cx="520" cy="578" rx="40" ry="4"/><ellipse class="glitter" cx="520" cy="612" rx="26" ry="4"/></g>
  <g class="waves" stroke="#d7e4d2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"><path d="M330 540q20-8 40 0t40 0M600 560q20-8 40 0t40 0M360 640q20-8 40 0t40 0t40 0M590 690q20-8 40 0t40 0"/></g>
  <g class="waves-back" stroke="#e4ecdc" stroke-width="3" fill="none" stroke-linecap="round" opacity=".4"><path d="M440 524q20-8 40 0t40 0M640 600q20-8 40 0t40 0M420 700q20-8 40 0t40 0"/></g>
  <path class="arc" d="M150 372Q380 40 600 450" stroke="#a28056" stroke-width="3.5" stroke-dasharray="3 12" stroke-linecap="round" fill="none" opacity=".7"/>
  <g class="leap"><g class="bob"><g transform="translate(236 290) rotate(48) scale(1.3)">${hanuman({ legs: 'tuck', arms: [[24, -128], [38, -118]] })}</g></g></g>
  ${sparkle(300, 150, 1, -1, '#d8a35c')}${sparkle(190, 230, .7, -2.3, '#d8a35c')}${sparkle(420, 330, .8, -.6, '#d8a35c')}
  <g class="layer">
    <path d="M-30 760V540L40 470L100 420L150 380L200 430L260 500L330 600L380 700V760Z" fill="#6e8a63"/><path d="M150 380L200 430L240 470L190 480L150 440Z" fill="#8aa476"/><path d="M-30 760V620Q80 600 160 660L260 760Z" fill="#5f7f59"/>
    <ellipse cx="150" cy="384" rx="28" ry="8" fill="${ROCK}"/>
    <circle cx="60" cy="520" r="20" fill="${C.sage}"/><circle cx="92" cy="500" r="16" fill="${C.moss}"/><circle cx="34" cy="570" r="22" fill="${C.sage}"/><circle cx="120" cy="560" r="14" fill="${C.moss}"/>
    <path d="M520 760Q560 706 640 714Q700 704 740 744V760Z" fill="#4f7766"/>
  </g>
  ${tuft(60, 640)}${tuft(190, 700)}${tuft(300, 740)}
  </svg>`;
}

function wukongScene() {
  const peak = (x, y, w, h, fill) => `<path d="M${x - w} ${y}L${x - w * .15} ${y - h}L${x + w * .1} ${y - h * .8}L${x + w} ${y}Z" fill="${fill}"/>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sun Wukong, de apenkoning met twee lange veren en een gouden stok, staat op een gouden wolk boven bergtoppen en mist. Een stippellijn laat zijn grote salto zien. Beneden loopt een monnik met strohoed, en rechts staat een gespleten steen">
  ${backdrop('#e6e4cf', '#f3efdc')}
  ${peak(130, 470, 120, 200, '#b9c6a8')}${peak(330, 480, 140, 250, '#aebf9f')}${peak(560, 470, 130, 220, '#b9c6a8')}
  <path d="M600 316V290H624V316Z" fill="${WALL}"/><path d="M590 292L612 270L634 292Z" fill="${ROOF}"/><path d="M596 316H628V322H596Z" fill="${ROOF}"/>
  <g class="m-drift" style="--d:-3s" opacity=".7"><path d="M60 400Q160 380 260 400T460 400T660 400V430H60Z" fill="#f4efdc"/></g>
  <path d="M0 520Q120 470 240 510T480 500T720 500V650H0Z" fill="#9cb28a"/><path d="M0 590Q200 556 380 580T720 570V650H0Z" fill="#7fa070"/>
  <path d="M300 266Q150 210 112 138" stroke="#a28056" stroke-width="3.5" stroke-dasharray="3 11" stroke-linecap="round" fill="none"/>
  ${label(112, 120, '108.000 LI', 14, '#7a5f3e')}
  <g class="m-float"><g transform="translate(380 270)"><ellipse cx="0" cy="8" rx="100" ry="24" fill="#f6e2a8"/><ellipse cx="-50" cy="-4" rx="42" ry="24" fill="#f9ecc4"/><ellipse cx="14" cy="-12" rx="52" ry="30" fill="#f9ecc4"/><ellipse cx="62" cy="0" rx="40" ry="22" fill="#f6e2a8"/></g>
    <g transform="translate(380 262) scale(1.4)">${wukong({ arms: [[-22, -42], [32, -54]], front: `<g transform="translate(32 -54) rotate(24)">${staff(150)}</g>` })}</g></g>
  <g transform="translate(220 590)">${monk()}</g>
  <g transform="translate(570 590)"><path d="M-50 0Q-62 -90 0 -114Q64 -90 54 0Z" fill="${ROCK}"/><path d="M-6 -112L-14 -76L2 -56L-8 -20" stroke="${C.ink}" stroke-width="3" opacity=".4" fill="none"/>${tuft(-30, 0)}${tuft(40, 0)}</g>
  ${sparkle(570, 440, .9, -1, C.gold)}${sparkle(498, 190, .7, -2.2, C.gold)}${sparkle(250, 170, .6, -.4, C.gold)}
  </svg>`;
}

function mystery() {
  const mace = `<g transform="translate(26 -50) rotate(-14)"><rect x="-3" y="-60" width="6" height="74" rx="3" fill="${C.woodDark}"/><circle cy="-66" r="13" fill="${C.gold}"/><circle cy="-66" r="6" fill="#a8843a"/></g>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Links staat Hanuman, rechts Sun Wukong, tegenover elkaar. Tussen hen zweeft een groot vraagteken. Onderaan loopt een kleine monnik met een boekrol over een stippellijn tussen India en China">
  ${backdrop('#e5e2cc', '#f2eedb')}
  <ellipse cx="190" cy="436" rx="80" ry="10" fill="#775e48" opacity=".14"/><ellipse cx="530" cy="436" rx="80" ry="10" fill="#775e48" opacity=".14"/>
  <g transform="translate(190 430) scale(1.5)">${hanuman({ front: mace })}</g>
  <g transform="translate(530 430) scale(-1.5 1.5)">${wukong({ front: `<g transform="translate(26 -46)">${staff(150)}</g>` })}</g>
  ${label(190, 472, 'HANUMAN', 16, '#7a5f3e')}${label(530, 472, 'SUN WUKONG', 16, '#6a4a34')}
  <g class="m-float"><g class="m-bob" style="--d:-1s">${label(360, 280, '?', 150, C.rust)}</g></g>
  ${sparkle(300, 150, .8, -1)}${sparkle(430, 130, .7, -2.4)}
  <path d="M120 570Q360 520 600 570" stroke="#a28056" stroke-width="3.5" stroke-dasharray="3 11" stroke-linecap="round" fill="none"/>
  <g transform="translate(360 548) scale(.5)">${monk()}</g>
  ${label(120, 604, 'INDIA', 15, '#7a5f3e')}${label(600, 604, 'CHINA', 15, '#7a5f3e')}
  </svg>`;
}

// The boy with a tail from Dragon Ball: spiky hair, an orange suit and a kung fu stance. Origin on his feet.
function boy() {
  return `<g class="tail"><path d="M-12 -44Q-46 -46 -44 -76Q-42 -90 -30 -86" stroke="#7a5a3c" stroke-width="6" stroke-linecap="round" fill="none"/></g>
  <path d="M-10 -42L-22 0M10 -42L22 0" stroke="${C.tunicDark}" stroke-width="12" stroke-linecap="round"/><ellipse cx="-24" cy="-2" rx="11" ry="5" fill="#4f4157"/><ellipse cx="24" cy="-2" rx="11" ry="5" fill="#4f4157"/>
  <path d="M-16 -80L-32 -60" stroke="#e08f4e" stroke-width="9" stroke-linecap="round"/><circle cx="-33" cy="-58" r="6" fill="${SKINS[2]}"/>
  <path d="M-18 -40V-76Q-18 -88 0 -88Q18 -88 18 -76V-40Z" fill="#e08f4e"/><rect x="-18" y="-52" width="36" height="8" fill="${C.tunic}"/>
  <path d="M16 -80L42 -72" stroke="#e08f4e" stroke-width="9" stroke-linecap="round"/><circle cx="44" cy="-72" r="6" fill="${SKINS[2]}"/>
  <circle cy="-100" r="15" fill="${SKINS[2]}"/><path d="M-16 -102L-20 -122L-8 -112L-4 -130L4 -114L12 -128L14 -110L24 -118L16 -98Q0 -112 -16 -102Z" fill="${C.ink}"/>
  <circle cx="3" cy="-98" r="1.9" fill="${C.ink}"/><circle cx="11" cy="-98" r="1.9" fill="${C.ink}"/><path d="M3 -92Q7 -89 11 -92" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
}
// His friend: a dress, a teal bob and a round radar for finding the balls.
function girl() {
  return `<path d="M-8 -14V0M8 -14V0" stroke="${SKINS[0]}" stroke-width="6" stroke-linecap="round"/><ellipse cx="-8" cy="-1" rx="8" ry="4" fill="#6e503b"/><ellipse cx="9" cy="-1" rx="8" ry="4" fill="#6e503b"/>
  <path d="M-24 -12L-14 -76Q0 -84 14 -76L24 -12Z" fill="${C.rose}"/><path d="M-18 -50H18" stroke="#fbf6e6" stroke-width="4"/>
  <path d="M-14 -72L-24 -50" stroke="${C.rose}" stroke-width="8" stroke-linecap="round"/><circle cx="-24" cy="-48" r="4.5" fill="${SKINS[0]}"/>
  <path d="M14 -72L28 -62" stroke="${C.rose}" stroke-width="8" stroke-linecap="round"/>
  <circle cx="34" cy="-68" r="13" fill="#e8efe6"/><circle cx="34" cy="-68" r="13" fill="none" stroke="${C.tunicDark}" stroke-width="3"/><circle class="m-twinkle" style="--d:-.5s" cx="38" cy="-72" r="3.2" fill="${C.rust}"/><circle cx="29" cy="-64" r="2" fill="${C.sage}"/>
  <circle cx="28" cy="-62" r="4.5" fill="${SKINS[0]}"/>
  <circle cy="-100" r="15" fill="${SKINS[0]}"/><path d="M-17 -98Q-19 -122 0 -119Q19 -122 17 -98Q16 -90 12 -86L12 -100Q0 -108 -12 -100L-12 -86Q-16 -90 -17 -98Z" fill="#6fa8a0"/>
  <circle cx="3" cy="-98" r="1.9" fill="${C.ink}"/><circle cx="11" cy="-98" r="1.9" fill="${C.ink}"/><path d="M3 -92Q7 -89 11 -92" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
}

function dragonball() {
  const balls = [[110, 190], [200, 130], [290, 96], [380, 88], [470, 100], [560, 136], [630, 196]];
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een jongen met een apenstaart en spiksplinterhaar staat in een kungfuhouding naast zijn vriendin met een ronde zoeker. Boven hen zweven zeven oranje ballen met rode stippen, en onderaan staat het jaartal 1984">
  ${backdrop('#e8dcc8', '#f4e9d4')}
  <path d="M60 470L170 330L230 400L330 290L420 410L500 340L610 470Z" fill="#c9b08a"/><path d="M330 290L420 410L370 410Z" fill="#b39d73"/><path d="M0 470Q200 450 360 470T720 460V650H0Z" fill="#a9b88a"/>
  ${balls.map(([x, y], i) => dragonBall(x, y, i + 1, -i * .8)).join('')}
  <ellipse cx="260" cy="552" rx="90" ry="12" fill="#775e48" opacity=".14"/><ellipse cx="470" cy="552" rx="60" ry="10" fill="#775e48" opacity=".14"/>
  <g transform="translate(250 546) scale(1.45)">${boy()}</g>
  <g transform="translate(470 546) scale(1.3)">${girl()}</g>
  <path d="M568 600H690" stroke="#bcb18d" stroke-width="3"/>${label(630, 590, '1984', 22, C.rust)}
  ${tuft(110, 560)}${tuft(580, 540)}${sparkle(80, 300, .7, -1)}${sparkle(650, 330, .6, -2.5)}
  </svg>`;
}

function threeLands() {
  const stops = [[150, 'INDIA'], [360, 'CHINA'], [570, 'JAPAN']];
  const temple = `<path d="M-40 44V-6H40V44Z" fill="#c99a7c"/><path d="M-34 -6L0 -58L34 -6Z" fill="${ROOF}"/><path d="M0 -58V-78" stroke="#5a4332" stroke-width="3"/><path d="M0 -78H20L12 -70L20 -62H0Z" fill="${C.gold}"/><path d="M-9 44V22Q0 10 9 22V44Z" fill="#6e503b"/>`;
  const pagoda = [0, 1, 2].map(i => `<path d="M${-34 + i * 7} ${30 - i * 32}H${34 - i * 7}V${6 - i * 32}H${-34 + i * 7}Z" fill="${WALL}"/><path d="M${-50 + i * 10} ${6 - i * 32}Q0 ${-12 - i * 32} ${50 - i * 10} ${6 - i * 32}L${38 - i * 10} ${-4 - i * 32}H${-38 + i * 10}Z" fill="${ROOF}"/>`).join('') + `<path d="M0 -76V-92" stroke="#5a4332" stroke-width="3"/>`;
  const manga = `<g transform="rotate(-6)"><rect x="-42" y="-48" width="84" height="88" rx="5" fill="${C.paper}"/><rect x="-34" y="-40" width="32" height="34" fill="#e9dcc0"/><rect x="2" y="-40" width="32" height="34" fill="#e9dcc0"/><rect x="-34" y="-2" width="68" height="34" fill="#e9dcc0"/><path d="M-26 -10L-22 -30L-16 -20L-12 -34L-6 -20L-2 -24L-4 -10Z" fill="${C.ink}"/><circle cx="18" cy="-22" r="9" fill="#e9a050"/>${label(0, 22, '1984', 13, C.rust)}</g>`;
  const icons = [temple, pagoda, manga];
  const bg = '#f3eedb';
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Drie ronde medaillons naast elkaar: een Indiase tempel, een Chinese pagode en een stripboek uit Japan. Twee kleine apen springen langs stippellijnen van het ene land naar het volgende. Onder elk medaillon staat de held van dat land: Hanuman, Sun Wukong en de jongen met de apenstaart">
  ${backdrop('#e6e1c9', bg)}
  <path d="M150 220Q255 70 360 220M360 220Q465 70 570 220" stroke="#a28056" stroke-width="3.5" stroke-dasharray="3 11" stroke-linecap="round" fill="none"/>
  ${stops.map(([x, name], i) => `<circle cx="${x}" cy="320" r="84" fill="#f8f3e2"/><circle cx="${x}" cy="320" r="84" fill="none" stroke="#c9b68c" stroke-width="3" stroke-dasharray="4 7"/><g transform="translate(${x} ${i === 2 ? 320 : 322})">${icons[i]}</g>${label(x, 560, name, 16, '#7a5f3e')}`).join('')}
  <g class="m-bob" style="--d:-.5s"><g transform="translate(255 150) rotate(20) scale(.55)">${hanuman({ legs: 'tuck', arms: [[24, -128], [38, -118]] })}</g></g>
  <g class="m-bob" style="--d:-2s"><g transform="translate(465 150) rotate(20) scale(.55)">${wukong({ legs: 'tuck', arms: [[24, -128], [38, -118]] })}</g></g>
  <g transform="translate(150 520) scale(.7)">${hanuman()}</g>
  <g transform="translate(360 520) scale(.7)">${wukong()}</g>
  <g transform="translate(570 520) scale(.8)">${boy()}</g>
  ${sparkle(90, 150, .8, -1)}${sparkle(640, 140, .7, -2.5)}
  </svg>`;
}

function peachScene() {
  const puff = (x, y, k, fill) => `<ellipse cx="${x}" cy="${y}" rx="${60 * k}" ry="${22 * k}" fill="${fill}"/><ellipse cx="${x - 36 * k}" cy="${y - 12 * k}" rx="${34 * k}" ry="${22 * k}" fill="${fill}"/><ellipse cx="${x + 14 * k}" cy="${y - 20 * k}" rx="${40 * k}" ry="${26 * k}" fill="${fill}"/><ellipse cx="${x + 54 * k}" cy="${y - 4 * k}" rx="${32 * k}" ry="${18 * k}" fill="${fill}"/>`;
  const peach = `<g transform="translate(6 -58)"><path d="M0 -14Q-18 -22 -18 -2Q-18 16 0 20Q18 16 18 -2Q18 -22 0 -14Z" fill="#f1b9a0"/><path d="M0 -14Q-4 -4 0 20" stroke="#e39a84" stroke-width="2" fill="none"/><path d="M0 -14Q8 -28 20 -24Q12 -14 0 -14Z" fill="${C.moss}"/></g>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een kleine gouden aap zit op een zachte wolk en houdt een perzik omhoog. Daarboven hangt een lint met de woorden voor Alex, omringd door hartjes en sterretjes">
  ${backdrop('#e8dcc8', '#f5ead6')}
  <g transform="translate(360 150)"><path d="M-150 -26H150L128 0L150 26H-150L-128 0Z" fill="${C.rust}"/><path d="M-150 -26H-170L-150 0L-170 26H-150Z" fill="#a8473c" opacity=".6"/>${label(0, 9, 'VOOR ALEX', 26, '#fbf6e6')}</g>
  <g class="m-float"><ellipse cx="360" cy="520" rx="200" ry="14" fill="#775e48" opacity=".1"/>${puff(360, 480, 2.2, '#fbf6e6')}${puff(260, 500, 1.2, '#f4ecd7')}${puff(470, 502, 1.1, '#f4ecd7')}
    <g transform="translate(360 440) scale(1.7)">${hanuman({ legs: 'sit', arms: [[-2, -56], [18, -60]], front: peach })}</g></g>
  <g class="m-float">${heart(150, 300, .6, '#c98f9d')}${heart(590, 330, .45, C.rust)}${heart(210, 400, .35, C.rust)}${heart(540, 250, .4, '#c98f9d')}</g>
  ${sparkle(120, 220, .9, -1)}${sparkle(610, 200, .8, -2.4)}${sparkle(300, 250, .6, -.5)}
  </svg>`;
}

export const hero = id => leap(id);
export const chapter = i => [null, wukongScene, mystery, dragonball, threeLands][i]();
export const completion = () => peachScene();
export const card = () => leap('card');
