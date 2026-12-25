// Het terugkerende licht artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
// The hero moves with GSAP (motion.js); the chapter scenes use only the shared m-* CSS classes.
import { C, backdrop, label, sparkle, heart } from '../../art-kit.js';

const slug = 'kerstlicht';
const SNOW = '#f6f3ea', BARK = '#6e5844', BARK_DARK = '#5a4636', WARM = '#f3d48a', STONE = '#8a8772', STONE_DARK = '#6d6b5c';
const LIGHTS = [C.rust, C.yellow, '#8fc0ae', '#f0a8a8', '#f6e3a6'];

const f1 = n => +n.toFixed(1);
const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
// m-pulse and m-twinkle animate opacity, so a dimmed glow gets its opacity from a wrapping group.
const dim = (op, inner) => `<g opacity="${op}">${inner}</g>`;
const dl = v => v ? ` style="--d:${v}s"` : '';

// A ring of n pointed rays around (0, 0).
const rays = (n, inner, outer, fill, w = 4) => Array.from({ length: n }, (_, i) => `<path transform="rotate(${f1(i * 360 / n)})" d="M${-w} ${-inner}L0 ${-outer}L${w} ${-inner}Z" fill="${fill}"/>`).join('');
// A chapter sun: slowly turning rays, an optional breathing halo, and a two-tone disc.
const sun = (x, y, r, { fill = '#f6d68a', core = '#fae6b0', ray = '#f2d98f', n = 12, halo = 0, delay = 0 } = {}) => at(x, y,
  `${halo ? dim(halo, `<circle class="m-pulse"${dl(delay)} r="${f1(r * 2)}" fill="${ray}"/>`) : ''}<g class="m-spin"${dl(delay)}>${rays(n, r + 4, f1(r * 1.8), ray)}</g><circle r="${r}" fill="${fill}"/><circle r="${f1(r * .7)}" fill="${core}"/>`);
const starPath = (r, k = .45) => `M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; return `${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}`; }).join('L')}Z`;
const star = (x, y, r, fill = C.yellow, cls = '', delay = 0) => at(x, y, `<path${cls ? ` class="${cls}"${dl(delay)}` : ''} d="${starPath(r)}" fill="${fill}"/>`);
// A four-pointed glint.
const glint = (x, y, s, fill = '#fffbe8', cls = 'm-twinkle', delay = 0) => at(x, y, `<path${cls ? ` class="${cls}"${dl(delay)}` : ''} d="M0 ${-s}Q0 0 ${s} 0Q0 0 0 ${s}Q0 0 ${-s} 0Q0 0 0 ${-s}Z" fill="${fill}"/>`);
// A six-armed snowflake.
const flake6 = (x, y, s, cls = 'm-twinkle', delay = 0, stroke = '#a9bcc4') => at(x, y, `<path${cls ? ` class="${cls}"${dl(delay)}` : ''} d="M0 ${-s}V${s}M${f1(-s * .87)} ${-s / 2}L${f1(s * .87)} ${s / 2}M${f1(-s * .87)} ${s / 2}L${f1(s * .87)} ${-s / 2}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>`);
// A three-layer flame standing on (x, y) that flickers from its base.
const flame = (x, y, s = 1, delay = 0, cls = 'm-flicker') => at(x, y, `<g transform="scale(${s})"><g class="${cls}"${dl(delay)}><path d="M0 0Q-9 -6 -6 -16Q-4 -24 0 -32Q4 -24 6 -16Q9 -6 0 0Z" fill="#eea24c"/><path d="M0 0Q-5 -4 -3.5 -11Q-2 -16 0 -21Q2 -16 3.5 -11Q5 -4 0 0Z" fill="#f6cc6a"/><path d="M0 -1Q-2.5 -3 -1.8 -7Q0 -11 1.8 -7Q2.5 -3 0 -1Z" fill="#fdf0c8"/></g></g>`);
// A full circle as path data, so two circles can make a ring with fill-rule evenodd.
const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
// A Roman oil lamp on its base, nozzle to the right, with a flame at the nozzle.
const oilLamp = (x, y, s = 1) => at(x, y, `<g transform="scale(${s})">${dim(.45, `<circle class="m-pulse" cx="32" cy="-26" r="22" fill="#f7d08a"/>`)}<path d="M-24 0Q-28 -14 -14 -18H14L32 -22Q38 -18 34 -10L20 0Z" fill="#c07a55"/><ellipse cx="-2" cy="-18" rx="14" ry="4" fill="#a8664a"/><circle cx="-2" cy="-18" r="2.5" fill="#6e4636"/><path d="M-24 -8Q-36 -10 -34 -22Q-30 -24 -26 -18" stroke="#c07a55" stroke-width="4" fill="none"/><path d="M-18 -2H18" stroke="#a8664a" stroke-width="2"/>${flame(33, -20, .8, -.4)}</g>`);

// ---- Hero: a winter evening at the solstice --------------------------------------------------------

// The child on the swing, seen from the side and facing right; the seat is the origin.
const swingChild = () => `
  <path d="M-17 -3H17V5H-17Z" fill="${C.woodDark}"/><path d="M-15 1H15" stroke="#a5835f" stroke-width="1"/>
  <path d="M-4 -9H17V0H-4Z" fill="#3a332d"/><path d="M11 -9L19 -9L26 13L18 13Z" fill="#3a332d"/><path d="M17 11H31Q33 17 28 17H17Z" fill="#2c2621"/>
  <path class="scarf-tail" d="M-6 -40L-25 -35L-24 -29L-5 -34Z" fill="${C.yellow}"/><path d="M-25 -35L-27 -31L-24 -29Z" fill="${C.rust}"/>
  <path d="M-12 0Q-14 -22 -8 -38Q0 -44 8 -38Q12 -20 10 0Z" fill="${C.tunic}"/><path d="M-12 -2H10" stroke="${C.tunicDark}" stroke-width="3"/>
  <circle cx="7" cy="-29" r="1.3" fill="${C.tunicDark}"/><circle cx="8" cy="-20" r="1.3" fill="${C.tunicDark}"/>
  <path d="M-3 -8H22V2H-3Z" fill="#4a4038"/><path d="M16 -8L26 -8L34 16L24 16Z" fill="#4a4038"/><path d="M23 14H39Q41 21 35 21H23Z" fill="#3b342e"/><path d="M24 20.5H36" stroke="${SNOW}" stroke-width="1.5"/>
  <path d="M-8 -42H8V-35H-8Z" fill="${C.yellow}"/><path d="M-5 -42V-35M0 -42V-35M5 -42V-35" stroke="${C.rust}" stroke-width="1.3"/>
  <circle cy="-50" r="10" fill="${C.skin}"/><path d="M-10 -52Q-12 -44 -6 -41L-4 -50Z" fill="${C.hair}"/>
  <circle cx="5.5" cy="-46" r="2.6" fill="#e8a08c" opacity=".75"/><circle cx="6.5" cy="-50.5" r="1.3" fill="${C.ink}"/><path d="M6.5 -44.6q2 1.2 3.6-.4" stroke="${C.ink}" stroke-width="1" fill="none" stroke-linecap="round"/>
  <path d="M-10.5 -51Q-11 -64 0 -64Q11 -64 10.5 -51Z" fill="${C.rust}"/><path d="M-11 -54H11V-49H-11Z" fill="#9c5a46"/><path d="M-6 -62L-4 -55M0 -64V-55M6 -62L4 -55" stroke="#9c5a46" stroke-width="1.2"/>
  <g class="pompom"><circle cx="-3" cy="-66" r="4.3" fill="${C.cream}"/></g>
  <g class="breath" opacity="0"><circle cx="18" cy="-46" r="2.6" fill="#fbf9f2"/><circle cx="23" cy="-48" r="3.6" fill="#fbf9f2"/><circle cx="29" cy="-46.5" r="2.8" fill="#fbf9f2"/></g>
  <path d="M-2 -150V-3M2 -150V-3" stroke="#7a5f3e" stroke-width="2"/><path d="M-2 -150V-3M2 -150V-3" stroke="#a5835f" stroke-width="1" stroke-dasharray="2 4"/>
  <path d="M2 -34Q11 -28 3 -24" stroke="${C.tunicDark}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="3" cy="-24" r="3.5" fill="${C.rust}"/>`;

const robin = () => `<g class="robin"><path d="M-2 0V3M2 0V3" stroke="${BARK_DARK}" stroke-width="1.2"/><path d="M-7 -8L-17 -13L-15 -5Z" fill="#7d6a56"/>
  <ellipse cy="-7" rx="9" ry="7.5" fill="#8a7560"/><ellipse cx="2.5" cy="-3.5" rx="5.5" ry="3.5" fill="#f1e8d8"/><ellipse cx="3.6" cy="-8.5" rx="5.6" ry="5" fill="#d9743f"/><path d="M-6 -10Q-2 -6 2 -9" stroke="#76634f" stroke-width="1.2" fill="none"/>
  <g class="robin-head"><circle cx="5" cy="-14" r="5" fill="#8a7560"/><circle cx="7" cy="-13" r="3.4" fill="#d9743f"/><circle cx="7.4" cy="-15" r="1" fill="${C.ink}"/><path d="M10 -14.6L14 -13.6L10 -12.6Z" fill="#3b342e"/></g></g>`;
const note = (x, y) => `<g class="note" opacity="0"><ellipse cx="${x}" cy="${y}" rx="2.8" ry="2.1" transform="rotate(-20 ${x} ${y})" fill="#fbf3dc"/><path d="M${x + 2.4} ${y - .5}V${y - 11}l5 3" stroke="#fbf3dc" stroke-width="1.3" fill="none"/></g>`;

function farmhouse() {
  const left = Array.from({ length: 7 }, (_, i) => [-58 + 58 * i / 7, -42 - 48 * i / 7]);
  const right = Array.from({ length: 8 }, (_, i) => [58 * i / 7, -90 + 48 * i / 7]);
  const lights = [...left, ...right];
  return `
    <path d="M24 -78V-106H38V-66Z" fill="#8c5e4c"/><path d="M22 -109H40V-104H22Z" fill="${SNOW}"/>
    <g fill="#eef0e8">${[0, 1, 2, 3, 4].map(i => `<circle class="puff" cx="31" cy="-114" r="${6 + i}" opacity="0"/>`).join('')}</g>
    <path d="M-50 0V-46H50V0Z" fill="#a8705a"/>
    <path d="M-50 -8H50M-50 -16H50M-50 -24H50M-50 -32H50M-50 -40H50" stroke="#94604c" stroke-width="1" opacity=".55"/>
    <path d="M-44 -8V-16M-30 -16V-24M-16 -8V-16M14 -24V-32M30 -8V-16M42 -32V-40M-40 -32V-40M0 -40V-46" stroke="#94604c" stroke-width="1" opacity=".55"/>
    <path d="M-62 -44L0 -96L62 -44Z" fill="#5d6b62"/>
    <path d="M-62 -44L0 -96L62 -44Q50 -50 38 -47Q24 -54 10 -49Q-6 -56 -22 -49Q-38 -54 -50 -47Q-56 -48 -62 -44Z" fill="${SNOW}"/>
    <path d="M-60 -44l2 0-1 7ZM-55 -44l2 0-1 5ZM-49 -44l2 0-1 8ZM53 -44l2 0-1 6ZM58 -44l2 0-1 8Z" fill="#e3ecee"/>
    <path d="M${lights.slice(0, 7).map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}M${lights.slice(7).map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}" stroke="#3b3a33" stroke-width=".8" fill="none"/>
    ${lights.map(([x, y], i) => `<circle class="fairy" cx="${f1(x)}" cy="${f1(y)}" r="2.2" fill="${LIGHTS[i % 5]}"/>`).join('')}
    ${dim(.4, `<circle class="lit" cx="-29" cy="-25" r="13" fill="#f8d98a"/><circle class="lit" cx="29" cy="-25" r="13" fill="#f8d98a"/>`)}
    <path d="M-38 -34h18v18h-18ZM20 -34h18v18h-18Z" fill="${WARM}"/>
    <path d="M-29 -32L-35 -19H-23Z" fill="#4f6b52"/><circle cx="-31" cy="-24" r="1" fill="${C.rust}"/><circle cx="-27" cy="-27" r="1" fill="#fbf6e6"/><circle cx="-28" cy="-21" r="1" fill="${C.rust}"/>
    <path d="M27.5 -22h3v6h-3Z" fill="#fbf6e6"/><path d="M29 -22Q27.5 -24 29 -27Q30.5 -24 29 -22Z" fill="#e9963f"/>
    <path d="M-29 -34v18M-38 -25h18M29 -34v18M20 -25h18" stroke="#8c5e4c" stroke-width="2"/>
    <path d="M-40 -16.5h22v2.5h-22ZM18 -16.5h22v2.5h-22Z" fill="${SNOW}"/>
    <path d="M-8 0V-26Q0 -30 8 -26V0Z" fill="#6e503b"/><circle cx="0" cy="-17" r="5" fill="none" stroke="#4f7a55" stroke-width="3"/><path d="M-2 -12.5L0 -11L2 -12.5L0 -13.5Z" fill="${C.rust}"/>
    <path d="M12 -30h3v2h-3Z" fill="#3b3a33"/>${dim(.5, `<circle class="lantern-glow" cx="13.5" cy="-24" r="8" fill="#f8d98a"/>`)}<path d="M11.5 -27h4v6h-4Z" fill="${WARM}"/>
    <path d="M-60 2Q0 -8 60 2V8H-60Z" fill="${SNOW}"/>`;
}

function fir() {
  const tiers = [[-64, -22, 32], [-82, -46, 25], [-98, -68, 17]];
  const lights = [[-7, -76], [7, -73], [-13, -57], [1, -54], [15, -51], [-21, -36], [-7, -32], [9, -29], [23, -27], [-26, -17]];
  return `<path d="M-5 -24H5V0H-5Z" fill="${BARK}"/>
    ${tiers.map(([t, b, w]) => `<path d="M0 ${t}L${-w} ${b}Q0 ${b + 6} ${w} ${b}Z" fill="#456f55"/><path d="M0 ${t}L${w} ${b}Q${w / 2} ${b + 4} 0 ${b + 5}Z" fill="#3a5f49"/><path d="M${-w} ${b}Q${-w / 2} ${b - 5} 0 ${b}Q${w / 2} ${b - 5} ${w} ${b}Q0 ${b + 7} ${-w} ${b}Z" fill="${SNOW}"/>`).join('')}
    <path d="M-12 -70Q0 -64 12 -76M-20 -50Q0 -42 22 -56M-28 -28Q0 -18 30 -34" stroke="#3b3a33" stroke-width=".8" fill="none"/>
    ${lights.map(([x, y], i) => `<circle class="fairy" cx="${x}" cy="${y}" r="2" fill="${LIGHTS[(i + 2) % 5]}"/>`).join('')}
    <circle cx="-14" cy="-44" r="3" fill="${C.rust}"/><circle cx="12" cy="-64" r="2.6" fill="${C.gold}"/><circle cx="18" cy="-40" r="2.8" fill="${C.gold}"/>
    ${dim(.55, `<circle class="tree-star-glow" cy="-102" r="13" fill="#fbe7a4"/>`)}${star(0, -102, 7.5, C.yellow, 'tree-star')}`;
}

const lantern = (x, y, s) => at(x, y, `<g transform="scale(${s})">${dim(.4, `<circle class="lantern-glow" cy="-8" r="11" fill="#f8d98a"/>`)}<path d="M-6 0V-14Q-6 -16 -4 -16H4Q6 -16 6 -14V0Z" fill="#f4e7c4" opacity=".9"/><path d="M-5.5 -16H5.5V-18.5H-5.5Z" fill="#8c7a5c"/><path d="M-1.5 0V-6H1.5V0Z" fill="#fbf6e6"/><g class="flicker"><path d="M0 -6Q-2.2 -8 0 -12.5Q2.2 -8 0 -6Z" fill="#f0ac48"/></g><path d="M-7 1H7" stroke="${SNOW}" stroke-width="2.5" stroke-linecap="round"/></g>`);
const cloudlet = (x, y, w) => `<g class="cloudlet"><path d="M${x - w} ${y}Q${f1(x - w * .7)} ${y - 12} ${f1(x - w * .35)} ${y - 9}Q${f1(x - w * .1)} ${y - 22} ${f1(x + w * .25)} ${y - 12}Q${f1(x + w * .6)} ${y - 18} ${x + w} ${y}Z" fill="#cdb0a6" opacity=".72"/><path d="M${f1(x - w * .85)} ${y - 1}Q${x} ${y + 3} ${f1(x + w * .9)} ${y - 1}" stroke="#f8d9a8" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/></g>`;
const grass = (x, y) => `<g class="grass"><path d="M${x} ${y}Q${x - 3} ${y - 14} ${x - 8} ${y - 24}M${x} ${y}Q${x + 1} ${y - 16} ${x + 2} ${y - 30}M${x} ${y}Q${x + 4} ${y - 12} ${x + 11} ${y - 20}M${x} ${y}Q${x - 6} ${y - 8} ${x - 14} ${y - 12}" stroke="#a69b6a" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="${x + 2}" cy="${y - 32}" rx="1.8" ry="3.8" fill="#b9ad78"/><ellipse cx="${x - 8}" cy="${y - 26}" rx="1.5" ry="3" fill="#b9ad78" transform="rotate(-25 ${x - 8} ${y - 26})"/></g>`;

// A small snowman on the snow to the left of the tree.
const snowman = () => at(58, 600, `<ellipse cx="6" cy="2" rx="26" ry="5" fill="#dcded4"/><circle cy="-16" r="18" fill="#fbf9f2"/><circle cy="-44" r="13" fill="#fbf9f2"/><circle cy="-64" r="9.5" fill="#fbf9f2"/>
  <path d="M8 -18A18 18 0 0 1 -8 0" stroke="#dfe2da" stroke-width="5" fill="none" opacity=".7"/><circle cx="3" cy="-46" r="1.6" fill="${C.ink}"/><circle cx="3" cy="-38" r="1.6" fill="${C.ink}"/>
  <path d="M-9 -55Q0 -50 10 -55L11 -51Q0 -46 -9 -51Z" fill="${C.rust}"/><path d="M7 -53L12 -38L7 -40Z" fill="${C.rust}"/><path d="M8 -53L14 -40" stroke="#9c5a46" stroke-width="1"/>
  <circle cx="-3" cy="-66" r="1.3" fill="${C.ink}"/><circle cx="4" cy="-66" r="1.3" fill="${C.ink}"/><path d="M0 -63L10 -61L0 -60Z" fill="#e9963f"/>
  <path d="M-9 -70H9V-73H-9ZM-6 -73V-84H6V-73Z" fill="#3b3a33"/><path d="M-6 -76H6" stroke="${C.rust}" stroke-width="2"/>
  <path d="M-12 -46L-30 -58M-24 -54L-30 -50M13 -46L28 -60M24 -56L30 -54" stroke="${BARK}" stroke-width="2" stroke-linecap="round"/>`);

function midwinter(id) {
  const p = `${slug}-${id}`;
  const V = '#7d8983', VL = '#f6d68a';
  const stars = Array.from({ length: 34 }, (_, i) => { const x = (i * 137 + 23) % 720, y = 10 + (i * 71) % 250; return `<circle class="star-dot" cx="${x}" cy="${y}" r="${f1(.7 + (i % 4) * .35)}" fill="#fbf3dc" opacity="${f1(.95 - y / 320)}"/>`; }).join('');
  const geese = [[0, 0], [-14, -7], [-28, -14], [-42, -21], [-14, 7], [-28, 14], [-42, 21]].map(([x, y]) => `<path class="goose" d="M${x - 6} ${y}q3-4 6 0q3-4 6 0" stroke="#55697a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join('');
  const sails = [20, 110, 200, 290].map(a => `<g transform="rotate(${a} 424 434)"><path d="M422.6 434V397H425.4V434Z" fill="${V}"/><path d="M425.4 399H433V428H425.4Z" fill="none" stroke="${V}" stroke-width="1.3"/><path d="M425.4 406H433M425.4 413H433M425.4 420H433" stroke="${V}" stroke-width=".9"/></g>`).join('');
  const treeline = (x0, n, base, top) => `<path d="M${x0} ${base}V${top}${Array.from({ length: n }, (_, k) => `q13 ${-(16 + (k * 37) % 22)} 26 0`).join('')}V${base}Z" fill="#7f9386"/>`;
  const glints = [[120, 522], [205, 540], [330, 522], [402, 514], [452, 536], [700, 522], [668, 566], [380, 584], [300, 592], [470, 598], [205, 604], [92, 584], [640, 604], [250, 512], [560, 522], [520, 592]].map(([x, y], i) => glint(x, y, 3 + i % 3, '#fffdf2', 'snow-glint')).join('');
  const shines = `<ellipse class="shine" cx="420" cy="590" rx="70" ry="4" fill="#fffbe8" opacity="0"/><ellipse class="shine" cx="560" cy="620" rx="50" ry="3" fill="#fffbe8" opacity="0"/><ellipse class="shine" cx="300" cy="640" rx="60" ry="3" fill="#fffbe8" opacity="0"/>`;
  const steps = [[580, 566], [546, 570], [510, 573], [474, 575], [438, 576], [402, 576], [366, 575], [330, 573]].map(([x, y], i) => `<ellipse cx="${x + (i % 2 ? 6 : -6)}" cy="${y}" rx="5.5" ry="2.8" fill="#dcded4"/>`).join('');
  const flakes = (n, cls, r0, rStep, seed) => Array.from({ length: n }, (_, i) => `<circle class="${cls}" cx="${(i * 97 + seed) % 720}" cy="${(i * 151 + seed * 3) % 640}" r="${f1(r0 + (i % 3) * rStep)}" fill="#fbf9f2" opacity="0"/>`).join('');
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een winteravond op de kortste dag: de zon staat laag naast een dorpje met een kerktoren en een draaiende molen, met stippellijnen voor de baan van de zon in juni en in december. Links schommelt een kind aan een kale boom waarop een roodborstje zit. Rechts staat een besneeuwde boerderij met lichtjes langs het dak, een versierde kerstboom en lantaarntjes in de sneeuw">
  <defs>
    <linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#53697a"/><stop offset=".33" stop-color="#8b9a96"/><stop offset=".55" stop-color="#dcbd98"/><stop offset=".62" stop-color="#f1d3a6"/><stop offset="1" stop-color="#f3dcb8"/></linearGradient>
    <radialGradient id="${p}-halo"><stop stop-color="#fff2c8" stop-opacity=".95"/><stop offset=".3" stop-color="#fbe2a4" stop-opacity=".6"/><stop offset="1" stop-color="#f6d08a" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}-warm" cx="486" cy="440" r="470" gradientUnits="userSpaceOnUse"><stop stop-color="#ffd596" stop-opacity=".6"/><stop offset=".55" stop-color="#ffd596" stop-opacity=".18"/><stop offset="1" stop-color="#ffd596" stop-opacity="0"/></radialGradient>
  </defs>
  <path fill="url(#${p}-sky)" d="M0 0H720V760H0Z"/>
  ${stars}
  <g transform="translate(196 230)"><g class="venus"><circle r="2.6" fill="#fffbe8"/><path d="M0 -9Q0 0 9 0Q0 0 0 9Q0 0 -9 0Q0 0 0 -9Z" fill="#fffbe8" opacity=".8"/></g></g>
  <path d="M30 478Q360 -250 690 478" stroke="#f7ecd0" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" fill="none" opacity=".55"/>
  <path d="M180 478Q360 300 540 478" stroke="#fff1cf" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round" fill="none" opacity=".9"/>
  ${label(360, 102, 'JUNI', 12, '#f3ead2')}${label(360, 377, 'DECEMBER', 12, '#fff6df')}
  ${cloudlet(96, 372, 66)}${cloudlet(652, 314, 54)}${cloudlet(600, 404, 34)}
  <g transform="translate(-80 186)"><g class="geese">${geese}</g></g>
  <g transform="translate(486 434)"><circle class="sun-glow" r="150" fill="url(#${p}-halo)"/><g class="ray-ring" opacity=".45">${rays(24, 36, 68, '#fbe7b4', 2.5)}</g><g class="sun-rays" opacity="0">${rays(14, 38, 112, '#fff0c8', 5)}</g><circle r="28" fill="#f6d68a"/><circle r="20" fill="#fae6b0"/></g>
  <path class="layer" d="M-10 474Q120 446 260 462T520 452T730 460V520H-10Z" fill="#b4b8aa"/>
  <g class="layer">
    <path d="M286 476V455L297 445L308 455V476ZM310 476V459L319 451L328 459V476ZM380 476V457L390 449L400 457V476Z" fill="${V}"/>
    <path d="M330 476V452L346 440L362 452V476Z" fill="${V}"/><path d="M360 476V424H376V476Z" fill="${V}"/><path d="M358 425L368 396L378 425Z" fill="${V}"/><path d="M368 396V389M365 392H371" stroke="${V}" stroke-width="1.5"/>
    <g fill="${VL}"><path class="village-light" d="M366 442V435Q368 432 370 435V442Z"/><path class="village-light" d="M294 460h4v5h-4ZM315 463h4v5h-4ZM336 458h3v6h-3ZM350 458h3v6h-3ZM387 461h4v5h-4Z"/></g>
    <path d="M414 476L418 436H430L434 476Z" fill="${V}"/><path d="M416 437Q424 425 432 437Z" fill="${V}"/><path class="village-light" d="M422 476V466Q424 463 426 466V476Z" fill="${VL}"/>
    <g class="sails">${sails}<circle cx="424" cy="434" r="2.6" fill="${V}"/></g>
  </g>
  <path class="layer" d="M-10 486Q90 452 200 470T420 468T620 458T730 470V520H-10Z" fill="#a3ab9c"/>
  <g class="layer">${treeline(-20, 11, 500, 484)}${treeline(590, 6, 500, 486)}</g>
  <path class="layer" d="M-10 500Q160 486 340 498T730 492V760H-10Z" fill="#e9e6da"/>
  <path d="M556 542H662L614 598H500Z" fill="#cfd4d0" opacity=".5"/>
  <g class="layer" transform="translate(604 540) scale(1.12)">${farmhouse()}</g>
  <path d="M-10 560Q200 540 420 556T730 548V760H-10Z" fill="#f3f0e6"/>
  <path d="M530 566H552L494 644H456Z" fill="#cfd4d0" opacity=".45"/>
  ${steps}${glints}<g opacity=".7">${shines}</g>
  <g transform="translate(540 566)">${fir()}</g>
  ${lantern(594, 568, .7)}${lantern(578, 590, .8)}${lantern(556, 616, .95)}${lantern(528, 646, 1.1)}
  <path d="M116 690L124 520Q126 430 118 360L134 358Q142 440 142 520L150 690Z" fill="${BARK}"/>
  <path d="M126 680Q130 600 128 520M138 640Q140 580 136 520M124 470Q126 420 122 380" stroke="${BARK_DARK}" stroke-width="1.6" fill="none" opacity=".6"/><ellipse cx="132" cy="500" rx="3.5" ry="6" fill="${BARK_DARK}"/>
  <path d="M134 400Q220 370 330 352L332 360Q226 382 140 414Z" fill="${BARK}"/><path d="M124 384Q100 322 70 290L77 285Q110 316 134 374Z" fill="${BARK}"/>
  <path d="M300 357L322 334M318 352L336 340M200 386L210 362M230 378L224 356M96 316L84 300M128 360L150 320M150 320L160 312M150 320L146 306" stroke="${BARK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M146 398Q224 370 330 351M74 287Q104 312 126 356M302 355L320 335M200 384L208 364M130 358L149 322" stroke="${SNOW}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="258" cy="364" rx="4" ry="3" fill="none" stroke="#7a5f3e" stroke-width="2"/>
  <g transform="translate(306 355)">${robin()}</g>${note(322, 334)}${note(334, 322)}
  <g class="clump" opacity="0"><ellipse cx="222" cy="378" rx="5" ry="3.5" fill="${SNOW}"/><circle cx="226" cy="376" r="2.5" fill="${SNOW}"/></g>
  <ellipse cx="258" cy="562" rx="48" ry="6" fill="#dfe0d6"/>
  ${snowman()}
  <g class="swing"><g transform="translate(258 515)">${swingChild()}</g></g>
  <rect class="warmth" width="720" height="760" fill="url(#${p}-warm)" opacity="0"/>
  <path d="M-10 616Q240 594 480 612T730 606V760H-10Z" fill="#b9c4bd"/>
  <path d="M-10 652Q260 630 500 648T730 642V760H-10Z" fill="#8fa198"/>
  <path d="M624 690V650L628 646L632 650V690ZM664 690V648L668 644L672 648V690ZM704 690V650L708 646L712 650V690Z" fill="#7a624c"/><path d="M612 660H720M612 676H720" stroke="#7a624c" stroke-width="4"/><path d="M612 657H720M622 646q6-6 12 0M662 644q6-6 12 0M702 646q6-6 12 0" stroke="${SNOW}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M-10 704Q300 688 560 702T730 698V760H-10Z" fill="#76897f"/>
  ${grass(56, 664)}${grass(188, 684)}${grass(462, 668)}${grass(36, 714)}${grass(590, 712)}
  ${flakes(26, 'flake', .9, .3, 40)}${flakes(14, 'flake-big', 2, .6, 77)}
  </svg>`;
}

// ---- Chapter 2: midwinter feasts --------------------------------------------------------------------

function stones() {
  const p = `${slug}-stones`;
  const stone = (x, y, w, h, side = STONE_DARK) => `<path d="M${x} ${y}V${y - h + 6}Q${x + 1} ${y - h} ${x + 6} ${y - h + 1}H${x + w - 5}Q${x + w} ${y - h} ${x + w} ${y - h + 6}V${y}Z" fill="${STONE}"/><path d="M${f1(x + w * .68)} ${y}V${y - h + 4}Q${x + w} ${y - h + 2} ${x + w} ${y - h + 8}V${y}Z" fill="${side}"/><path d="M${x + 4} ${y - h + 1.5}H${x + w - 5}" stroke="#e2c592" stroke-width="2" stroke-linecap="round" opacity=".85"/><circle cx="${f1(x + w * .3)}" cy="${f1(y - h * .55)}" r="2.4" fill="#a7ad86"/><circle cx="${f1(x + w * .45)}" cy="${f1(y - h * .3)}" r="1.6" fill="#a7ad86"/><path d="M${f1(x + w * .25)} ${f1(y - h * .82)}l3 9-2 7" stroke="${side}" stroke-width="1.2" fill="none"/>`;
  const lintel = (x, y, w, h) => `<path d="M${x} ${y + 2}Q${x} ${y} ${x + 3} ${y}H${x + w - 3}Q${x + w} ${y} ${x + w} ${y + 2}V${y + h}H${x}Z" fill="${STONE_DARK}"/><path d="M${x + 3} ${y + 1}H${x + w - 3}" stroke="#e2c592" stroke-width="2" stroke-linecap="round"/><path d="M${x} ${y + h - 2}H${x + w}" stroke="#5b5a4d" stroke-width="2"/>`;
  const shadow = (x, w, y = 446) => { const dx = f1((x + w / 2 - 360) * .3); return `<path d="M${x} ${y}H${x + w}L${f1(x + w + dx)} ${y + 30}H${f1(x + dx - 6)}Z" fill="#4f5a44" opacity=".22"/>`; };
  const backPos = [1.08, 1.18, 1.28, 1.38, 1.62, 1.72, 1.82, 1.92].map(a => [f1(360 + Math.cos(a * Math.PI) * 172), f1(430 + Math.sin(a * Math.PI) * 16)]);
  const backRing = backPos.map(([x, y]) => `<path d="M${f1(x - 6)} ${y}V${f1(y - 46)}H${f1(x + 6)}V${y}Z" fill="#a29e89"/>`).join('')
    + [backPos.slice(0, 4), backPos.slice(4)].map(row => `<path d="M${row.map(([x, y]) => `${f1(x - 8)} ${f1(y - 49)}L${f1(x + 8)} ${f1(y - 49)}`).join('L')}" stroke="#98947f" stroke-width="7" fill="none" stroke-linejoin="round"/>`).join('');
  const cloak = (x, y, s, { fill = '#5f5a50', torch = false, point = false } = {}) => at(x, y, `<g transform="scale(${s})"><path d="M-13 0L-9 -38Q0 -47 9 -38L13 0Z" fill="${fill}"/><path d="M-13 0L-12 -6H12L13 0Z" fill="#8a7a64"/><path d="M-9 -38Q-11 -60 0 -60Q11 -60 9 -38Z" fill="${fill}"/><path d="M0 -60Q10 -59 9 -40L13 0" stroke="#e7c48c" stroke-width="1.6" fill="none" opacity=".6"/>${point ? `<path d="M6 -34L24 -54" stroke="${fill}" stroke-width="5" stroke-linecap="round"/>` : ''}${torch ? `<path d="M8 -30L16 -62" stroke="${C.woodDark}" stroke-width="3" stroke-linecap="round"/>${dim(.5, `<circle class="m-pulse" style="--d:-2s" cx="17" cy="-70" r="15" fill="#f7d08a"/>`)}${flame(17, -62, .7, -1)}` : ''}</g>`);
  const medallion = (cx, cy, title, inner) => `${at(cx, cy, `<circle r="58" fill="#f3ecd8"/><circle r="58" fill="none" stroke="#bcb18d" stroke-width="2"/><circle r="50" fill="none" stroke="#d8cfb4" stroke-width="1.5" stroke-dasharray="2 5"/>${inner}`)}${label(cx, cy + 82, title, 12)}`;
  const saturnalia = `<ellipse cx="2" cy="36" rx="36" ry="5" fill="#775e48" opacity=".12"/>${oilLamp(0, 12, 1)}
    <ellipse cx="-30" cy="27" rx="5" ry="8" fill="#efe3c6"/><circle cx="-30" cy="16" r="4" fill="#efe3c6"/><ellipse cx="-18" cy="30" rx="4" ry="6" fill="#e6d6b0"/><circle cx="-18" cy="21.5" r="3.2" fill="#e6d6b0"/>
    <path d="M10 34V22H26V34Z" fill="${C.rust}"/><path d="M18 22V34M10 27H26" stroke="${C.yellow}" stroke-width="2"/><path d="M18 22Q12 16 14 14Q17 15 18 22Q19 15 22 14Q24 16 18 22Z" fill="${C.yellow}"/>
    ${glint(-30, -30, 4, C.gold, 'm-twinkle', -1)}${glint(28, -36, 3, C.gold, 'm-twinkle', -2.6)}`;
  const yule = `<path d="M-36 -18L32 -36" stroke="#4f7a5c" stroke-width="3" stroke-linecap="round"/>${Array.from({ length: 9 }, (_, i) => { const x = -32 + i * 7.5, y = -19 - i * 1.95; return `<path d="M${f1(x)} ${f1(y)}l-4 -8M${f1(x)} ${f1(y)}l5 6" stroke="${i % 2 ? '#4f7a5c' : '#3f6b52'}" stroke-width="2.2" stroke-linecap="round"/>`; }).join('')}
    ${dim(.45, `<circle class="m-pulse" style="--d:-1.5s" cx="6" cy="-20" r="18" fill="#f7d08a"/>`)}
    <path d="M-32 20Q-32 6 -20 6H22Q32 6 32 20Q32 32 22 32H-20Q-32 32 -32 20Z" fill="#8c6a4c"/><ellipse cx="24" cy="19" rx="8" ry="12" fill="#c49a70"/><ellipse cx="24" cy="19" rx="4.5" ry="7" fill="none" stroke="#a07a54" stroke-width="1.5"/><path d="M-24 13H6M-26 25H2" stroke="#6e503b" stroke-width="1.5"/>
    <path d="M2 6V-12H10V6Z" fill="#f7f1df"/>${flame(6, -12, .75, -.8)}
    <path d="M-20 6Q-26 -2 -18 -6Q-16 0 -20 6ZM-12 6Q-6 -2 -14 -6Q-16 0 -12 6Z" fill="#4f7a55"/><circle cx="-16" cy="5" r="2.6" fill="${C.rust}"/><circle cx="-12" cy="7" r="2.4" fill="${C.rust}"/><circle cx="-19" cy="8" r="2.2" fill="${C.rust}"/>
    ${flake6(-30, -36, 5, 'm-twinkle', -1.2)}${flake6(34, -14, 4, 'm-twinkle', -3)}`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stonehenge bij zonsondergang op de kortste dag: de zon gaat precies onder tussen de twee hoogste stenen, en een baan licht valt over het berijpte gras. Mensen in mantels kijken ernaar, een kind wijst naar de zon, en bij een knetterend vuur zit een hond. Onderaan twee medaillons: een Romeins olielampje met cadeautjes voor Saturnalia, en een houtblok met een kaarsje, hulst en dennengroen voor Yule">
  <defs><clipPath id="${p}-clip"><circle cx="360" cy="315" r="223"/></clipPath>
    <linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#9fb0ad"/><stop offset=".45" stop-color="#d8c3a6"/><stop offset=".78" stop-color="#f0cf9f"/><stop offset="1" stop-color="#f6dcae"/></linearGradient>
    <radialGradient id="${p}-halo"><stop stop-color="#fff2c8"/><stop offset=".35" stop-color="#fbe2a4" stop-opacity=".7"/><stop offset="1" stop-color="#f6d08a" stop-opacity="0"/></radialGradient>
    <linearGradient id="${p}-beam" x2="0" y2="1"><stop stop-color="#fbe6ae" stop-opacity=".8"/><stop offset="1" stop-color="#fbe6ae" stop-opacity="0"/></linearGradient></defs>
  ${backdrop('#e3dccb', '#efe6d2')}
  <g clip-path="url(#${p}-clip)">
    <path d="M100 80H620V440H100Z" fill="url(#${p}-sky)"/>
    ${[[300, 112], [420, 120], [252, 150], [470, 160], [362, 132], [205, 192], [522, 198], [330, 172]].map(([x, y], i) => `<circle class="m-twinkle" style="--d:${f1(-i * .7)}s" cx="${x}" cy="${y}" r="${f1(1 + (i % 3) * .4)}" fill="#fbf3dc"/>`).join('')}
    <g class="m-drift" style="--d:-6s"><ellipse cx="230" cy="250" rx="64" ry="7" fill="#e3c1a8" opacity=".8"/><path d="M172 254Q230 258 290 253" stroke="#f8d9a8" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
    <g class="m-drift" style="--d:-14s"><ellipse cx="496" cy="232" rx="52" ry="6" fill="#e3c1a8" opacity=".75"/><ellipse cx="530" cy="300" rx="40" ry="5" fill="#ebc6a4" opacity=".8"/><path d="M496 304Q530 307 566 303" stroke="#f8d9a8" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
    <g class="m-drift" stroke="#6f7a6c" fill="none" stroke-width="2" stroke-linecap="round"><path d="M250 196q4-5 8 0q4-5 8 0M276 208q3-4 6 0q3-4 6 0M238 214q3-4 6 0q3-4 6 0"/></g>
    ${dim(.9, `<circle class="m-pulse" cx="360" cy="410" r="96" fill="url(#${p}-halo)"/>`)}
    ${sun(360, 410, 32, { n: 20, ray: '#f4dc98' })}
    <path d="M100 422Q200 410 260 416T420 412T620 420V560H100Z" fill="#a9b294"/>
    <path d="M182 418q12-12 24 0M222 416q9-9 18 0M512 414q12-12 24 0M552 418q8-8 16 0" fill="#9aa486"/>
    <path d="M100 424Q360 412 620 424V560H100Z" fill="#8f9c7c"/>
    ${backRing}
    ${[[160, 22], [540, 24], [220, 20], [262, 20], [438, 20], [480, 20], [310, 30], [380, 30]].map(([x, w]) => shadow(x, w)).join('')}
    ${stone(160, 446, 22, 66)}${stone(540, 446, 24, 60)}
    ${stone(220, 446, 20, 92)}${stone(262, 446, 20, 92)}${lintel(214, 344, 74, 13)}
    ${stone(438, 446, 20, 92)}${stone(480, 446, 20, 92)}${lintel(432, 344, 74, 13)}
    ${stone(310, 444, 30, 134)}${stone(380, 444, 30, 134)}${lintel(302, 298, 116, 16)}
    <path d="M292 446V428Q292 424 296 424H302Q306 424 306 428V446ZM414 446V432Q414 428 418 428H424Q428 428 428 432V446Z" fill="#848d8c"/>
    ${dim(.85, `<path class="m-twinkle" d="M340 446L380 446L482 560H238Z" fill="url(#${p}-beam)"/>`)}
    <path d="M100 472Q360 458 620 472V560H100Z" fill="#7a8a68"/>
    <path d="M490 478L538 472L540 484L492 490Z" fill="${STONE_DARK}"/><path d="M492 478L536 473" stroke="#e2c592" stroke-width="1.5"/>
    ${[[180, 500], [332, 520], [418, 512], [500, 532], [262, 532], [560, 492], [384, 540], [214, 476]].map(([x, y], i) => glint(x, y, 3 + i % 2, '#fbf7e6', 'm-twinkle', f1(-i * .55))).join('')}
    ${dim(.35, `<circle class="m-pulse" cx="256" cy="482" r="30" fill="#f7c879"/>`)}
    ${dim(.35, `<path class="m-steam" d="M258 446q-8-14 2-26t-2-26" stroke="#e1dace" stroke-width="5" fill="none" stroke-linecap="round"/>`)}
    <g fill="#7b7466">${[-22, -11, 11, 22].map((dx, i) => `<ellipse cx="${256 + dx}" cy="${497 - (i % 2)}" rx="6" ry="3.5"/>`).join('')}</g>
    <path d="M236 496L276 488M240 488L278 496" stroke="${C.woodDark}" stroke-width="6" stroke-linecap="round"/>
    ${flame(249, 494, 1.05, 0)}${flame(264, 494, .9, -.7)}${flame(256, 496, 1.45, -1.2)}
    ${[0, 1, 2, 3, 4].map(i => `<circle class="m-rise" style="--d:${f1(-i * .64)}s" cx="${248 + i * 4}" cy="${454 - (i % 2) * 6}" r="1.6" fill="#f6c96a"/>`).join('')}
    <ellipse cx="256" cy="500" rx="9" ry="3" fill="#7b7466"/>
    ${cloak(206, 504, 1)}${cloak(298, 500, .92, { fill: '#57534a', torch: true })}
    ${at(226, 514, `<ellipse cy="-8" rx="11" ry="7" fill="#5a544a"/><circle cx="10" cy="-16" r="5.5" fill="#5a544a"/><path d="M8 -20L10 -27L13 -20Z" fill="#5a544a"/><path d="M15 -16l4 1.5-4 1.5Z" fill="#5a544a"/><g class="m-sway"><path d="M-10 -8Q-18 -14 -16 -22" stroke="#5a544a" stroke-width="3" fill="none" stroke-linecap="round"/></g><path d="M-6 0V-4M6 0V-4" stroke="#5a544a" stroke-width="3"/><path d="M10 -21Q13 -18 13 -14" stroke="#e7c48c" stroke-width="1.2" fill="none" opacity=".6"/>`)}
    ${cloak(444, 514, .68, { fill: '#625c51', point: true })}${cloak(470, 516, .98, { fill: '#585348' })}
    <path d="M100 508Q360 496 620 508V560H100Z" fill="#6f8060" opacity=".6"/>
  </g>
  ${medallion(96, 536, 'SATURNALIA', saturnalia)}${medallion(624, 536, 'YULE · JUL', yule)}
  ${label(360, 618, 'STONEHENGE · DE KORTSTE DAG', 13)}
  </svg>`;
}

// ---- Chapter 3: Sol Invictus ----------------------------------------------------------------------------

function sol() {
  const p = `${slug}-sol`;
  const xs = [232, 296, 360, 424, 488], ys = [470, 473, 473, 471, 455];
  const wedges = Array.from({ length: 16 }, (_, i) => { const a1 = i * Math.PI / 8, a2 = a1 + Math.PI / 16, r = 260; return `<path d="M0 0L${f1(Math.cos(a1) * r)} ${f1(Math.sin(a1) * r)}A${r} ${r} 0 0 1 ${f1(Math.cos(a2) * r)} ${f1(Math.sin(a2) * r)}Z"/>`; }).join('');
  const beads = Array.from({ length: 64 }, (_, i) => { const a = i * Math.PI / 32; return `<circle cx="${f1(Math.cos(a) * 112)}" cy="${f1(Math.sin(a) * 112)}" r="2.2"/>`; }).join('');
  const crown = Array.from({ length: 7 }, (_, i) => `<path transform="translate(0 -33) rotate(${-60 + i * 20})" d="M-2.6 -9L0 -23L2.6 -9Z" fill="#efd894"/>`).join('');
  const M = '#cfa955', R = '#a8843a', H = '#efd894';
  const leaves = side => Array.from({ length: 5 }, (_, i) => { const a = (side < 0 ? 110 + i * 26 : 70 - i * 26) * Math.PI / 180, x = f1(Math.cos(a) * 30), y = f1(Math.sin(a) * 30); return `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" transform="rotate(${f1(a * 180 / Math.PI + 90)} ${x} ${y})" fill="${C.moss}"/>`; }).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een glanzende gouden Romeinse munt met de woorden SOLI INVICTO. Daarop staat de zonnegod Sol Invictus met een stralenkrans, een opgeheven hand en een wereldbol, en achter de munt draait een zonnekrans. Daaronder vijf zonnetjes voor 21 tot en met 25 december: bij 21 tot 24 staat stilstand, en de zon van 25 december klimt weer, met een lauwerkrans en het woord feest">
  <defs><clipPath id="${p}-clip"><circle cx="360" cy="315" r="223"/></clipPath><clipPath id="${p}-face"><circle r="104"/></clipPath><path id="${p}-arc" d="M-88 0A88 88 0 0 1 88 0"/>
    <radialGradient id="${p}-gold" cx=".36" cy=".3" r=".8"><stop stop-color="#f2da94"/><stop offset=".55" stop-color="#d9b55e"/><stop offset="1" stop-color="#bf9844"/></radialGradient>
    <radialGradient id="${p}-halo"><stop stop-color="#fff2c8"/><stop offset=".5" stop-color="#f9e3a8" stop-opacity=".6"/><stop offset="1" stop-color="#f6d08a" stop-opacity="0"/></radialGradient></defs>
  ${backdrop('#e6dfca', '#f3ecd8')}
  <g clip-path="url(#${p}-clip)"><g transform="translate(360 236)"><g class="m-spin" fill="#f6e4b0" opacity=".5">${wedges}</g></g></g>
  ${dim(.8, `<circle class="m-pulse" cx="360" cy="236" r="160" fill="url(#${p}-halo)"/>`)}
  <ellipse cx="360" cy="380" rx="104" ry="10" fill="#775e48" opacity=".14"/>
  <g class="m-float"><g transform="translate(360 236)">
    <circle cy="6" r="120" fill="#9c7a32"/><circle r="120" fill="#c49d48"/><g fill="#e6c779">${beads}</g>
    <circle r="104" fill="url(#${p}-gold)"/><circle r="104" fill="none" stroke="${R}" stroke-width="2"/>
    <text font-family="sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="#8f6f2c"><textPath href="#${p}-arc" startOffset="50%" text-anchor="middle">SOLI INVICTO</textPath></text>
    <path d="M-64 66H64" stroke="${R}" stroke-width="2"/><path d="M-20 80H20" stroke="${R}" stroke-width="1.5" stroke-dasharray="2 4"/>
    <path d="M-42 28Q-36 -6 -8 -20L-4 -12Q-24 0 -28 26Z" fill="${M}"/><path d="M-40 26Q-34 -4 -10 -16" stroke="${H}" stroke-width="1.4" fill="none"/>
    <path d="M-11 66L-7 22H1L-3 66Z" fill="${M}"/><path d="M3 66L4 22H12L15 66Z" fill="${M}"/><path d="M-14 66H-1M2 66H17" stroke="${R}" stroke-width="3" stroke-linecap="round"/>
    <path d="M-15 26L-10 -18Q0 -24 10 -18L15 26Q0 30 -15 26Z" fill="#d7b25e"/><path d="M-12 4H12" stroke="${R}" stroke-width="2"/><path d="M-6 8L-8 24M4 8L6 24M0 -16V2" stroke="${R}" stroke-width="1.2"/><path d="M-10 -18L-15 26" stroke="${H}" stroke-width="1.5"/>
    <path d="M8 -14Q18 -24 24 -44" stroke="${M}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="25" cy="-48" r="4.5" fill="${M}"/>
    <path d="M-8 -12Q-18 -2 -22 8" stroke="${M}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-25" cy="12" r="8.5" fill="${H}"/><path d="M-33.5 12H-16.5M-25 3.5Q-20 12 -25 20.5" stroke="${R}" stroke-width="1.2" fill="none"/>
    <path d="M-3 -25H3V-18H-3Z" fill="${M}"/>${crown}<circle cy="-33" r="10" fill="#d8b35f"/><path d="M2 -41Q8 -33 3 -25" stroke="${R}" stroke-width="1.2" fill="none"/><path d="M-6 -40Q-8 -35 -6 -30" stroke="${H}" stroke-width="1.4" fill="none"/>
    <g clip-path="url(#${p}-face)"><g class="m-glint"><path d="M-30 -150L8 -150L-22 150L-60 150Z" fill="#fff8de" opacity=".6"/><path d="M14 -150L22 -150L-8 150L-16 150Z" fill="#fff8de" opacity=".5"/></g></g>
  </g></g>
  <path d="M168 494H552" stroke="#bcb18d" stroke-width="2" stroke-dasharray="3 7"/>
  <path d="M218 448V440H438V448" stroke="#a28056" stroke-width="2" fill="none"/>${label(328, 432, 'STILSTAND', 11, '#8c6a4c')}
  <path d="M${xs[0]} ${ys[0]}C280 478 400 480 ${xs[4]} ${ys[4]}" stroke="#c9a24a" stroke-width="2" stroke-dasharray="2 6" fill="none"/>
  ${xs.slice(0, 4).map((x, i) => `${dim(.5, `<circle cx="${x}" cy="${ys[i]}" r="18" fill="#f6e2a4"/>`)}<circle cx="${x}" cy="${ys[i]}" r="12" fill="#efd796"/><circle cx="${x}" cy="${ys[i]}" r="8" fill="#f6e6b6"/>`).join('')}
  <g transform="translate(${xs[4]} ${ys[4]})">${leaves(-1)}${leaves(1)}<path d="M-4 30L0 36L4 30Z" fill="${C.rust}"/></g>
  ${sun(xs[4], ys[4], 17, { fill: '#f2c95e', core: '#f8e09a', ray: '#e8c65a', n: 10, halo: .3 })}${label(xs[4], 412, 'FEEST', 11, C.rust)}
  ${glint(458, 436, 4, C.gold, 'm-twinkle', -.5)}${glint(522, 444, 3.5, C.gold, 'm-twinkle', -1.8)}${glint(514, 470, 3, C.rust, 'm-twinkle', -2.9)}
  ${xs.map((x, i) => label(x, 524, String(21 + i), 14)).join('')}${label(360, 548, 'DECEMBER', 12, '#8c7a5c')}
  ${sparkle(150, 160, .7, -1)}${sparkle(568, 300, .6, -2.5)}${sparkle(590, 140, .5, -3.2)}
  </svg>`;
}

// ---- Chapter 4: a feast or a calculation? -----------------------------------------------------------

function calendar() {
  const sheet = (x, y, month, accent, under, icon) => at(x, y, `<path d="M-50 -46H58V62H-50Z" fill="#775e48" opacity=".1"/><path d="M-54 -42Q-54 -50 -46 -50H46Q54 -50 54 -42V30L30 54H-46Q-54 54 -54 46Z" fill="#fbf6e6"/><path d="M54 30L30 54V36Q30 30 36 30Z" fill="#e7dcc0"/><path d="M-54 -42Q-54 -50 -46 -50H46Q54 -50 54 -42V-24H-54Z" fill="${accent}"/><rect x="-26" y="-58" width="6" height="16" rx="3" fill="#8c7a5c"/><rect x="20" y="-58" width="6" height="16" rx="3" fill="#8c7a5c"/>${label(0, -32, month, 12, C.cream)}${label(0, 28, '25', 42, C.ink)}${icon}${label(0, 80, under, 12, '#8c6a4c')}`);
  const sprout = `<path d="M-36 44V34" stroke="${C.moss}" stroke-width="2"/><path d="M-36 37Q-44 33 -44 27Q-37 28 -36 35Z" fill="${C.moss}"/><path d="M-36 35Q-29 29 -28 23Q-35 24 -36 33Z" fill="#7fa070"/>`;
  const arc = t => [(1 - t) ** 2 * 270 + 2 * (1 - t) * t * 360 + t * t * 450, (1 - t) ** 2 * 132 + 2 * (1 - t) * t * 70 + t * t * 132];
  const dots = Array.from({ length: 9 }, (_, i) => { const [x, y] = arc((i + 1) / 10); return `<circle class="m-twinkle" style="--d:${f1(-4 + i * .44)}s" cx="${f1(x)}" cy="${f1(y)}" r="4.5" fill="${C.gold}"/>`; }).join('');
  const lines = (x0, y, w, n = 3) => Array.from({ length: n }, (_, i) => `<path d="M${x0} ${y + i * 9}H${x0 + w - (i % 2) * 18}" stroke="#d6c59e" stroke-width="3" stroke-linecap="round"/>`).join('') + `<path d="M${x0} ${y}h7" stroke="${C.rust}" stroke-width="3" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Twee kalenderblaadjes: 25 maart met een plantje en het woord verwekt, en 25 december met een sneeuwvlok en het woord geboren. Een boog met negen twinkelende stippen verbindt ze: negen maanden. Daaronder een opengeslagen oude kalender uit 354 op een tafel, met op 25 december links een zon voor Sol Invictus en rechts een ster boven een stal met een kribbe. Ernaast staan een inktpotje met een rietpen en een brandend olielampje">
  ${backdrop('#e8dcc8', '#f5ead6')}
  <path d="M270 132Q360 70 450 132" stroke="#a28056" stroke-width="2.5" stroke-dasharray="4 7" fill="none"/>${dots}<path d="M452 134L438.7 132.1L445.5 122.3Z" fill="#a28056"/>
  ${sheet(216, 190, 'MAART', C.olive, 'VERWEKT', sprout)}${sheet(504, 190, 'DEC', C.rust, 'GEBOREN', flake6(-36, 38, 7, '', 0, '#7fa0b0'))}
  ${label(360, 194, '+ 9 MAANDEN', 14, '#8c6a4c')}
  ${label(360, 322, 'KALENDER VAN 354', 13, '#8c6a4c')}
  <path d="M136 524H584L606 562H114Z" fill="#c9a37a"/><path d="M114 562H606V574H114Z" fill="#8c6a4c"/><path d="M160 540H560" stroke="#b8916b" stroke-width="2" opacity=".6"/>
  <ellipse cx="360" cy="530" rx="188" ry="9" fill="#775e48" opacity=".18"/>
  <rect x="188" y="338" width="344" height="190" rx="10" fill="#8c6a4c"/><path d="M188 348V338H198ZM532 348V338H522ZM188 518V528H198ZM532 518V528H522Z" fill="${C.gold}"/>
  <path d="M200 348Q280 336 358 352V520Q280 506 200 516Z" fill="#f6edd2"/><path d="M362 352Q440 336 520 348V516Q440 506 362 520Z" fill="#f9f1da"/>
  <path d="M210 358Q280 348 350 362V510Q280 498 210 506Z M370 362Q440 348 510 358V506Q440 498 370 510Z" fill="none" stroke="${C.rust}" stroke-width="1.2" opacity=".55"/>
  <path d="M215 363Q280 354 345 366V505Q280 494 215 501Z M375 366Q440 354 505 363V501Q440 494 375 505Z" fill="none" stroke="${C.sage}" stroke-width="1" opacity=".5"/>
  <path d="M352 352Q356 436 352 520M368 352Q364 436 368 520" stroke="#e2d3ae" stroke-width="4"/>
  ${label(279, 384, '25 DEC', 13, C.rust)}${sun(279, 426, 17, { n: 12, halo: .45 })}${label(279, 474, 'SOL INVICTUS', 11, C.green)}${lines(234, 488, 92)}
  ${label(441, 384, '25 DEC', 13, C.rust)}
  ${dim(.5, `<circle class="m-pulse" cx="441" cy="404" r="16" fill="#fbe7a4"/>`)}${star(441, 404, 11, C.yellow, 'm-twinkle')}<path d="M441 414L430 444H452Z" fill="#f7e3a8" opacity=".5"/>
  ${at(441, 462, `<path d="M-28 -16L0 -34L28 -16Z" fill="${C.woodDark}"/><path d="M-22 -16H22V6H-22Z" fill="${C.wood}"/><path d="M-10 6V-8H10V6Z" fill="#6e503b"/>${dim(.7, `<circle class="m-pulse" cy="0" r="9" fill="#f7d08a"/>`)}<path d="M-7 5H7L5 0H-5Z" fill="#c9a46a"/><path d="M-22 -10H22" stroke="#a5835f" stroke-width="1"/>`)}
  ${label(441, 486, 'CHRISTUS', 11, C.green)}${lines(396, 498, 90, 2)}
  <path d="M356 520V566L361 559L366 566V520Z" fill="${C.rust}"/>
  ${at(172, 524, `<path d="M-14 0V-16Q-14 -22 -8 -22H8Q14 -22 14 -16V0Z" fill="#4f5a5e"/><path d="M-6 -22V-28H6V-22Z" fill="#3e474a"/><path d="M-9 -14Q-6 -18 -3 -14" stroke="#7d8a8e" stroke-width="1.5" fill="none"/><path d="M2 -26L28 -72" stroke="#c9a46a" stroke-width="3" stroke-linecap="round"/><path d="M27 -70L30 -76" stroke="#8c6a4c" stroke-width="2" stroke-linecap="round"/>`)}
  ${oilLamp(548, 524, 1.15)}
  ${[[572, 470, -1], [590, 446, -3.5], [556, 432, -6]].map(([x, y, d]) => `<circle class="m-float" style="--d:${d}s" cx="${x}" cy="${y}" r="1.6" fill="#f3d48a"/>`).join('')}
  ${sparkle(150, 300, .7, -1.5)}${sparkle(592, 330, .6, -3)}
  </svg>`;
}

// ---- Chapter 5: the feasts follow the sun ----------------------------------------------------------

function wheel() {
  const p = `${slug}-wheel`;
  const ticks = Array.from({ length: 12 }, (_, k) => { const a = (90 + k * 30) * Math.PI / 180; return `<path d="M${f1(360 + Math.cos(a) * 192)} ${f1(318 + Math.sin(a) * 192)}L${f1(360 + Math.cos(a) * 202)} ${f1(318 + Math.sin(a) * 202)}" stroke="#bcb18d" stroke-width="2"/>`; }).join('');
  const lily = at(190, 318, `<circle r="10" fill="#fbf6e6" stroke="${C.gold}" stroke-width="1.5"/>${[0, 120, 240].map(a => `<path transform="rotate(${a})" d="M0 0Q-4 -5 0 -9Q4 -5 0 0Z" fill="#ffffff" stroke="#e1d6b8" stroke-width=".8"/>`).join('')}<circle r="1.8" fill="${C.yellow}"/>`);
  const bloom = at(360, 220, `<path d="M0 12V0" stroke="${C.moss}" stroke-width="2"/>${[0, 72, 144, 216, 288].map(a => `<ellipse transform="rotate(${a})" cy="-5" rx="3" ry="5" fill="#f0a8a8"/>`).join('')}<circle r="2.4" fill="${C.yellow}"/>`);
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Het jaar als een wiel, met een klein zonnetje dat er langzaam omheen draait. Een gouden band voor het daglicht is dik bovenaan bij 24 juni, het feest van Johannes, en dun onderaan bij 25 december, Kerstmis, waar een ster straalt. Links staat 25 maart, Maria-Boodschap, met een lelie, en daarboven een volle maan voor Pasen. Pijlen laten zien dat de dagen links langer en rechts korter worden">
  <defs><linearGradient id="${p}-band" x2="0" y2="1"><stop stop-color="#ecc451"/><stop offset="1" stop-color="#f5e3a6"/></linearGradient></defs>
  ${backdrop('#e4e2cf', '#f2efdd')}
  <path fill-rule="evenodd" d="${ring(360, 318, 190)}${ring(360, 340, 150)}" fill="url(#${p}-band)"/>
  <circle cx="360" cy="318" r="190" fill="none" stroke="${C.gold}" stroke-width="2"/>${ticks}
  <circle cx="360" cy="340" r="150" fill="#f8f3e3"/><circle cx="360" cy="340" r="150" fill="none" stroke="#e8d7a0" stroke-width="1.5"/>
  ${bloom}${flake6(360, 458, 9, 'm-spin', 0, '#9db6c0')}
  ${label(360, 346, 'DAGLICHT', 14, '#8c6a4c')}
  <path d="M236 400Q214 340 236 280" stroke="#a28056" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M236 278L237.4 292.2L227.1 288.4Z" fill="#a28056"/>${label(250, 345, 'LANGER', 12, '#8c6a4c', 'start')}
  <path d="M484 280Q506 340 484 400" stroke="#a28056" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M484 402L482.6 387.8L492.9 391.6Z" fill="#a28056"/>${label(470, 345, 'KORTER', 12, '#8c6a4c', 'end')}
  <g class="m-spin" style="--d:-30s;animation-duration:60s"><circle cx="360" cy="318" r="199" fill="none"/>${at(360, 119, `${rays(8, 8, 13, '#e8b84a', 2.2)}<circle r="6.5" fill="#f2c95e"/><circle r="4" fill="#f8e09a"/>`)}</g>
  ${sun(360, 92, 16, { n: 12, halo: .45 })}${label(360, 50, '24 JUNI · JOHANNES', 13, C.green)}
  ${dim(.55, `<circle class="m-pulse" cx="360" cy="540" r="24" fill="#fbe7a4"/>`)}${glint(360, 540, 26, '#f6e3a6', 'm-twinkle', -1)}${star(360, 540, 14)}${label(360, 584, '25 DEC · KERSTMIS', 13, C.green)}
  ${lily}${label(156, 314, '25 MAART', 13, C.green, 'end')}${label(156, 332, 'MARIA-BOODSCHAP', 11, '#687366', 'end')}
  ${dim(.5, `<circle class="m-pulse" cx="134" cy="232" r="22" fill="#f6ecc6"/>`)}<g class="m-float"><circle cx="134" cy="232" r="14" fill="#efe0a8" stroke="#c9b68c" stroke-width="1.5"/><circle cx="129" cy="228" r="3.2" fill="#dccb94"/><circle cx="139" cy="237" r="2.4" fill="#dccb94"/><circle cx="137" cy="225" r="1.6" fill="#dccb94"/></g>${label(112, 237, 'PASEN', 13, C.green, 'end')}
  ${sparkle(600, 160, .6, -2)}${sparkle(612, 470, .5, -.5)}${sparkle(560, 560, .45, -3)}
  </svg>`;
}

// ---- Completion: the light returns at home ----------------------------------------------------------

function candle() {
  const p = `${slug}-window`;
  const xmasTree = at(112, 474, `<path d="M-22 0L-18 -26H18L22 0Z" fill="${C.rust}"/><path d="M-24 -26H24V-33H-24Z" fill="#9c5a46"/><path d="M-6 -33H6V-46H-6Z" fill="${BARK}"/>
    ${[[-104, -42, 72], [-136, -76, 60], [-170, -112, 48], [-200, -150, 34]].map(([t, b, w]) => `<path d="M0 ${t}L${-w} ${b}Q0 ${b + 8} ${w} ${b}Z" fill="#3f6b52"/><path d="M0 ${t}L${w} ${b}Q${w / 2} ${b + 5} 0 ${b + 7}Z" fill="#355c46"/>`).join('')}
    <path d="M-28 -152Q0 -140 30 -160M-42 -114Q0 -98 44 -122M-54 -78Q0 -60 56 -86M-64 -46Q0 -28 66 -54" stroke="${C.gold}" stroke-width="2" fill="none" opacity=".85"/>
    ${[[-14, -162, C.rust], [18, -128, C.gold], [-28, -100, '#8fc0ae'], [30, -92, C.rust], [-6, -72, C.gold], [-40, -58, C.rust], [44, -56, '#c98f9d'], [10, -118, '#c98f9d'], [-18, -40, '#8fc0ae'], [24, -36, C.gold]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${f1(x - 1.6)}" cy="${f1(y - 1.6)}" r="1.4" fill="#fffbe8" opacity=".8"/>`).join('')}
    ${[[-8, -180], [10, -168], [-22, -142], [4, -146], [24, -150], [-34, -110], [-10, -104], [14, -108], [34, -116], [-46, -74], [-20, -68], [8, -64], [32, -76], [50, -82], [-56, -44], [-30, -36], [0, -32], [40, -46], [60, -50]].map(([x, y], i) => `<circle class="m-twinkle" style="--d:${f1(-i * .37)}s" cx="${x}" cy="${y}" r="2.3" fill="${LIGHTS[i % 5]}"/>`).join('')}
    ${dim(.6, `<circle class="m-pulse" cy="-206" r="18" fill="#fbe7a4"/>`)}${star(0, -206, 12)}`);
  const cat = at(404, 432, `<ellipse cx="2" cy="0" rx="40" ry="4" fill="#775e48" opacity=".16"/><g class="m-bob" style="--d:-3s">
    <path d="M-30 0Q-36 -30 0 -32Q34 -30 34 0Z" fill="#d69a5e"/><path d="M-6 -31Q-4 -22 -8 -14M6 -31Q8 -22 4 -14M18 -27Q18 -18 14 -12" stroke="#b97a42" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-34 -21L-34 -34L-26 -26ZM-20 -27L-14 -36L-12 -24Z" fill="#dca468"/><path d="M-32.5 -24L-32.5 -30L-28.5 -26ZM-18 -27L-14.5 -32L-13.5 -25Z" fill="#e8b4b0"/><circle cx="-24" cy="-14" r="13" fill="#dca468"/>
    <path d="M-31 -15q3 2 6 0M-22 -15q3 2 6 0" stroke="${C.ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M-25 -10l2 2 2-2Z" fill="#c98f9d"/><path d="M-36 -10H-28M-36 -7L-28 -8M-18 -8L-10 -7M-18 -10H-10" stroke="#f3e2c8" stroke-width=".8"/>
    <path d="M32 -4Q42 6 20 6Q0 8 -16 3" stroke="#d69a5e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-10 4Q-16 3 -18 2" stroke="#b97a42" stroke-width="7" stroke-linecap="round"/></g>
    <g class="m-rise" style="--d:-1s">${label(-40, -42, 'z', 12, '#8c7a5c')}</g><g class="m-rise" style="--d:-2.6s">${label(-48, -50, 'z', 9, '#8c7a5c')}</g>`);
  const mug = at(306, 432, `<path d="M-16 0Q-17 -2 -17 -6V-32H17V-6Q17 -2 16 0Z" fill="#c98f9d"/><path d="M17 -26Q28 -26 28 -16Q28 -8 17 -9" stroke="#c98f9d" stroke-width="4.5" fill="none"/><ellipse cy="-32" rx="17" ry="4" fill="#b07884"/><ellipse cy="-32" rx="14" ry="3" fill="#7a4e3a"/>${heart(0, -15, .3, '#f5e1e4')}${dim(.6, `<path class="m-steam" d="M-5 -38q-6-10 0-18t0-18" stroke="#fbf6e6" stroke-width="3" fill="none" stroke-linecap="round"/>`)}${dim(.5, `<path class="m-steam" style="--d:-2.5s" d="M6 -38q6-9 0-16t0-16" stroke="#fbf6e6" stroke-width="3" fill="none" stroke-linecap="round"/>`)}`);
  const garland = Array.from({ length: 14 }, (_, i) => `<circle cx="${188 + i * 26}" cy="${100 + (i % 2) * 4}" r="14" fill="${i % 2 ? '#3f6b52' : '#4f7a5c'}"/>`).join('')
    + Array.from({ length: 13 }, (_, i) => `<circle class="m-twinkle" style="--d:${f1(-i * .45)}s" cx="${201 + i * 26}" cy="${110 - (i % 2) * 3}" r="2.6" fill="${LIGHTS[i % 5]}"/>`).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een gezellig raam op een winterochtend: buiten komt de zon op boven een besneeuwd dorpje met een kerktoren, en het sneeuwt zachtjes. Boven het raam hangt een dennenslinger met lichtjes en in het raam een gouden ster. Op de vensterbank brandt een kaars, dampt een beker chocolademelk, slaapt een rode kat en staat een cadeautje met een kaartje voor Alex. Links staat een versierde kerstboom met twinkelende lichtjes">
  <defs><clipPath id="${p}-panes"><path d="M212 112H508V416H212Z"/></clipPath><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#c9d4c6"/><stop offset=".7" stop-color="#f1dcb4"/><stop offset="1" stop-color="#f6d9a8"/></linearGradient></defs>
  ${backdrop('#e8dcc8', '#f5ead6')}
  <rect x="196" y="96" width="328" height="336" rx="10" fill="${C.woodDark}"/>
  <g clip-path="url(#${p}-panes)">
    <path d="M212 112H508V416H212Z" fill="url(#${p}-sky)"/>
    ${dim(.6, `<circle class="m-pulse" cx="414" cy="346" r="64" fill="#f9e2a6"/>`)}${sun(414, 346, 24, { n: 14 })}
    <path d="M206 356Q300 332 380 350T514 344V420H206Z" fill="#c9cfbf"/>
    <path d="M246 352V336L254 329L262 336V352ZM266 352V320H276V352ZM264 321L271 300L278 321ZM280 352V338L288 332L296 338V352Z" fill="#a9b2a6"/><path d="M269 328h4v5h-4ZM250 340h3v4h-3ZM286 341h3v4h-3Z" fill="${WARM}"/>
    <path d="M224 372l10-30 10 30ZM312 366l8-24 8 24ZM480 368l9-28 9 28Z" fill="#7f9386"/><path d="M226 362l8-4 8 4M314 358l6-3 6 3M482 358l7-4 7 4" stroke="${SNOW}" stroke-width="2" fill="none"/>
    <path d="M206 382Q330 366 420 378T514 374V420H206Z" fill="${SNOW}"/>
    ${[[236, 150, 0], [300, 132, -3], [470, 170, -6], [424, 128, -1.5], [340, 200, -8], [262, 236, -4.5], [490, 236, -9.5], [380, 160, -7], [230, 296, -2], [452, 286, -5.5], [320, 300, -10]].map(([x, y, d], i) => `<circle class="m-fall"${dl(d)} cx="${x}" cy="${y}" r="${f1(2 + (i % 3) * .5)}" fill="#fbf9f2"/>`).join('')}
    <path d="M212 112H254Q228 120 212 150ZM508 112H466Q492 120 508 150ZM212 416V384Q222 404 246 416ZM508 416V384Q498 404 474 416Z" fill="#ffffff" opacity=".35"/>
    <path d="M212 416Q250 400 300 408T356 404V416ZM364 416Q400 402 440 408T508 402V416Z" fill="#fbf9f2"/>
  </g>
  <path d="M356 112H364V416H356ZM212 260H508V268H212Z" fill="${C.woodDark}"/>
  ${garland}<path d="M352 96Q338 84 336 94Q340 104 352 100ZM368 96Q382 84 384 94Q380 104 368 100Z" fill="${C.rust}"/><circle cx="360" cy="99" r="5" fill="#9c5a46"/><path d="M356 103L350 124M364 103L370 124" stroke="${C.rust}" stroke-width="4" stroke-linecap="round"/>
  <path d="M452 112V160" stroke="#8c7a5c" stroke-width="1.5"/><g class="m-float" style="--d:-2s">${star(452, 182, 22, C.yellow)}${star(452, 182, 9, '#f8e09a')}</g>
  <path d="M168 432H552V454H168Z" fill="#a8825f"/><path d="M174 454H546V464H174Z" fill="${C.woodDark}"/><path d="M168 432H552" stroke="#c49f78" stroke-width="2"/>
  <ellipse cx="360" cy="476" rx="186" ry="8" fill="#775e48" opacity=".12"/>
  ${xmasTree}
  ${dim(.45, `<circle class="m-pulse" cx="244" cy="342" r="44" fill="#f7e3a8"/>`)}
  <ellipse cx="244" cy="430" rx="27" ry="6" fill="${C.gold}"/><rect x="232" y="362" width="24" height="68" rx="3" fill="#f7f1df"/><path d="M248 364V428" stroke="#e6dcc0" stroke-width="5"/><path d="M234 364Q233 374 236 378Q239 372 238 364Z" fill="#f2ead2"/>
  <path d="M244 362V354" stroke="${C.ink}" stroke-width="2"/>${flame(244, 356, 1.05)}
  ${mug}${cat}
  ${at(492, 432, `<path d="M-46 0V-54H46V0Z" fill="${C.rust}"/><path d="M-50 -54V-66H50V-54Z" fill="#9c5a46"/><path d="M-6 0V-66H6V0Z" fill="${C.yellow}"/><path d="M0 -66Q-22 -88 -26 -72Q-24 -62 0 -66ZM0 -66Q22 -88 26 -72Q24 -62 0 -66Z" fill="${C.yellow}"/><circle cy="-66" r="4" fill="#d9b24a"/><rect x="-36" y="-40" width="72" height="24" rx="4" fill="#fbf6e6"/>${label(0, -23, 'voor Alex', 12, C.green)}`)}
  <g class="m-float">${heart(150, 150, .5, '#c98f9d')}</g><g class="m-float" style="--d:-4s">${heart(600, 180, .38, C.rust)}</g>
  ${sparkle(600, 360, .7, -1)}${sparkle(170, 560, .5, -2.5)}${sparkle(560, 560, .6, -3.6)}
  </svg>`;
}

export const hero = id => midwinter(id);
export const chapter = i => [null, stones, sol, calendar, wheel][i]();
export const completion = () => candle();
export const card = () => midwinter('card');
