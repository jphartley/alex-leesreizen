// Sinterklaas artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
//
// The hero is a Dutch town at night with stepped gables and chimneys. The town is a side-scrolling layer
// (.sk-town, drawn twice with strip() so scrollLayer() can shift it), with a slower skyline behind it
// (.sk-far). A gift-bringer floats over the roofs at FLY: Sinterklaas on his white horse, Santa Claus with
// his sleigh and the Befana on her broom (.sk-flyer, one per round, data-k 0–2). motion.js drops a present
// (.sk-gift) from FLY and checks it against the chimneys in HOUSES. Three pips (.sk-pip) show the
// presents delivered this round, and a parade of all three (.sk-parade) crosses the sky at the end.
import { C, frame, label, sparkle, heart, cloud, burst, strip } from '../../art-kit.js';
import { hintBar } from '../../game.js';

const slug = 'sinterklaas';
export const startHint = 'Klik op de daken en gooi de cadeaus door de schoorsteen';

// The gift-bringer's drop point on screen, and the houses of one 720-wide strip of town.
// Each house: left edge x, width w, shoulder height top, gable rise, colour, and the chimney's centre ch
// (relative to x). The gable is stepped: STEPS steps up each side, then a flat top.
export const FLY = { x: 232, y: 262 };
export const STEPS = 3;
export const CHIMNEY = { w: 28, above: 44 };
export const HOUSES = [
  { x: 0, w: 150, top: 488, rise: 78, fill: '#6d5446', ch: 30 },
  { x: 150, w: 128, top: 520, rise: 64, fill: '#7c5f4c', ch: 24 },
  { x: 278, w: 160, top: 470, rise: 86, fill: '#5f4f45', ch: 40 },
  { x: 438, w: 132, top: 508, rise: 70, fill: '#866650', ch: 24 },
  { x: 570, w: 150, top: 482, rise: 76, fill: '#715849', ch: 36 },
];
// The roof height above local x (0–w) of a house: the stepped gable.
export function roofY(h, lx) {
  const sw = h.w / 2 / (STEPS + .5), d = Math.min(lx, h.w - lx);
  return h.top - h.rise * (Math.min(Math.floor(d / sw), STEPS) + 1) / (STEPS + 1);
}
// A chimney's top on screen space (before scrolling).
export const chimneyTop = h => roofY(h, h.ch) - CHIMNEY.above;

const NIGHT = { sky: '#2f4846', sky2: '#4b6660', far: '#3a524e', far2: '#34494a', glow: '#f2d98a', dark: '#3c4846' };

// ---- Figures (each faces right, origin at the drop point) --------------------------------------------

// Sinterklaas in his red cape and mitre, with his staff, on a white horse.
export const sint = () => `<g transform="scale(.92)">
  <path d="M-44 -6Q-68 0 -64 28Q-54 8 -42 4Z" fill="#d9d4c6"/>
  <path class="sk-legs" d="M-30 10L-42 40M-18 12L-12 42M22 12L36 38M32 8L50 28" stroke="#e6e1d4" stroke-width="8" stroke-linecap="round"/>
  <ellipse rx="46" ry="21" fill="#f1ede2"/>
  <path d="M24 -10Q40 -40 56 -46L70 -36Q54 -24 44 6Z" fill="#f1ede2"/>
  <path d="M52 -50Q66 -60 86 -40Q88 -32 79 -30L60 -32Z" fill="#f1ede2"/><path d="M56 -52l2 -12 7 10Z" fill="#e6e1d4"/>
  <circle cx="68" cy="-44" r="2" fill="${C.ink}"/>
  <path d="M50 -52Q36 -40 26 -14Q36 -30 46 -36Q40 -24 34 -8Q48 -28 54 -44Z" fill="#cfc8b8"/>
  <path d="M74 -34Q44 -20 16 -48" stroke="${C.woodDark}" stroke-width="2" fill="none"/>
  <path d="M-24 -18H18L14 10Q0 16 -20 10Z" fill="#b5523b"/><path d="M-22 4Q0 14 16 4" stroke="${C.gold}" stroke-width="3" fill="none"/>
  <g transform="translate(-2 -16)">
    <path d="M-16 -66Q-36 -40 -32 -8H20Q18 -40 8 -66Z" fill="#b5523b"/><path d="M-8 -60H6L10 -12H-10Z" fill="#f4efe2"/>
    <path d="M-2 -14L6 12" stroke="#f4efe2" stroke-width="9" stroke-linecap="round"/><ellipse cx="8" cy="14" rx="6" ry="4" fill="#5a4636"/>
    <path d="M20 10L28 -116" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/><path d="M28 -116q2 -14 -10 -14q-10 0 -8 10q2 6 8 4" stroke="${C.gold}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M4 -58Q22 -48 20 -32" stroke="#b5523b" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="21" cy="-30" r="4.5" fill="#f4efe2"/>
    <circle cx="-2" cy="-76" r="11" fill="${C.skin}"/>
    <path d="M-12 -76Q-14 -50 -2 -44Q10 -50 9 -76Q4 -70 -2 -70Q-8 -70 -12 -76Z" fill="#fbf8f0"/><path d="M-8 -72q6 -3 12 0" stroke="#fbf8f0" stroke-width="3" fill="none"/>
    <circle cx="3" cy="-79" r="1.6" fill="${C.ink}"/>
    <path d="M-12 -84L-10 -110Q-1 -124 8 -110L10 -84Z" fill="#b5523b"/><path d="M-12 -87h22v5h-22Z" fill="${C.gold}"/><path d="M-1 -112v18M-6 -103h10" stroke="${C.gold}" stroke-width="3"/>
  </g></g>`;

const reindeer = x => `<g transform="translate(${x} -24)">
  <path d="M-14 6L-18 26M-6 8L-2 28M10 8L6 28M16 6L22 24" stroke="#7a5f3e" stroke-width="5" stroke-linecap="round"/>
  <ellipse rx="22" ry="10" fill="${C.woodDark}"/><path d="M-22 -4l-6 -4 2 6Z" fill="#f1ede2"/>
  <path d="M14 -4Q22 -18 26 -22L32 -16Q26 -6 20 4Z" fill="${C.woodDark}"/><ellipse cx="32" cy="-22" rx="9" ry="6" fill="${C.woodDark}"/>
  <circle cx="40" cy="-21" r="2.4" fill="#5a4636"/><circle cx="31" cy="-24" r="1.5" fill="${C.ink}"/>
  <path d="M26 -28l-4 -14M24 -36l-8 -4M30 -28l6 -14M33 -36l7 -3" stroke="#c9a77a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;

// Santa Claus in his sleigh, pulled by two reindeer.
export const santa = () => `<g transform="scale(.82) translate(-6 0)">
  ${reindeer(92)}${reindeer(144)}
  <path d="M30 -46Q70 -50 100 -40M100 -40Q130 -36 150 -40" stroke="${C.gold}" stroke-width="1.6" fill="none"/>
  <path d="M-48 -34Q-64 -58 -46 -70Q-30 -76 -24 -60L-26 -34Z" fill="#a07d5a"/><path d="M-44 -66q8 4 16 0" stroke="#8c6a4c" stroke-width="2.4" fill="none"/>
  <path d="M-22 -34Q-24 -66 -6 -70Q12 -68 12 -34Z" fill="#c45a44"/><path d="M-6 -70V-34" stroke="#fbf8f0" stroke-width="5"/>
  <path d="M6 -58Q22 -52 30 -46" stroke="#c45a44" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="31" cy="-46" r="4" fill="${C.ink}"/>
  <circle cx="-4" cy="-80" r="10" fill="${C.skin}"/><path d="M-13 -80Q-14 -58 -3 -54Q8 -58 7 -80Q2 -75 -3 -75Q-8 -75 -13 -80Z" fill="#fbf8f0"/>
  <circle cx="1" cy="-83" r="1.5" fill="${C.ink}"/>
  <path d="M-14 -86Q-6 -106 10 -100Q16 -94 18 -86Z" fill="#c45a44"/><circle cx="20" cy="-86" r="4.5" fill="#fbf8f0"/><path d="M-15 -87h22" stroke="#fbf8f0" stroke-width="5" stroke-linecap="round"/>
  <path d="M-50 -34H30Q44 -34 40 -14L34 0H-42Q-54 -12 -50 -34Z" fill="#b5523b"/><path d="M30 -34Q52 -40 48 -58" stroke="#b5523b" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M-46 -28H34" stroke="${C.gold}" stroke-width="3"/><path d="M-30 0v10M20 0v10" stroke="${C.gold}" stroke-width="3"/>
  <path d="M-48 10H40Q56 10 54 -4" stroke="${C.gold}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;

// The Befana, an old woman in a patched shawl, on her broom with a sack.
export const befana = () => `<g transform="scale(.95)">
  <path d="M-46 6L-92 -8L-88 8L-94 22Z" fill="${C.gold}"/><path d="M-50 6L-86 0M-50 6L-88 14" stroke="#a88a3c" stroke-width="1.6"/>
  <path d="M-50 6L72 -12" stroke="${C.woodDark}" stroke-width="5" stroke-linecap="round"/><path d="M-50 2h8v8h-8Z" fill="#7a5f3e"/>
  <path d="M-28 4Q-40 22 -28 32Q-14 34 -16 18Z" fill="#a07d5a"/>
  <path d="M-8 -2Q-18 18 -6 26H20Q24 10 16 -6Z" fill="${C.purpleDark}"/><path d="M0 8h8v8h-8Z" fill="${C.rust}" opacity=".8"/>
  <path d="M12 22l16 4" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M-12 -48Q-24 -24 -14 -2H20Q24 -28 12 -48Z" fill="${C.ink}"/><path d="M-8 -30h9v9h-9Z" fill="${C.olive}" opacity=".8"/><path d="M6 -40h7v7h-7Z" fill="${C.rose}" opacity=".8"/>
  <path d="M8 -40Q26 -30 34 -12" stroke="${C.ink}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="35" cy="-10" r="4.5" fill="#d7a988"/>
  <circle cx="2" cy="-58" r="10" fill="#d7a988"/><path d="M10 -60l9 4-9 3Z" fill="#c99572"/><circle cx="6" cy="-61" r="1.5" fill="${C.ink}"/>
  <path d="M-10 -58Q-8 -76 4 -74Q16 -72 13 -60Q16 -52 10 -46Q8 -58 2 -64Q-6 -60 -10 -48Z" fill="#7a5f3e"/><path d="M-10 -50l-8 6 6 2Z" fill="#7a5f3e"/></g>`;

// A small wrapped present centred on its origin.
export const gift = (fill = C.rust, ribbon = C.gold) => `<rect x="-10" y="-9" width="20" height="18" rx="2" fill="${fill}"/><path d="M0 -9V9M-10 0H10" stroke="${ribbon}" stroke-width="3"/><path d="M0 -9q-8 -8 -8 -2q0 4 8 2q8 2 8 -2q0 -6 -8 2Z" fill="${ribbon}"/>`;

// Ded Moroz in a long blue coat with a staff, and his granddaughter Snegurochka.
const dedMoroz = () => `<path d="M-26 0Q-24 -60 -14 -92H14Q24 -60 26 0Z" fill="#5f7f9b"/><path d="M-26 0H26M0 -92V0" stroke="#f4f1ea" stroke-width="6"/>
  <path d="M-30 4V0H30V4Z" fill="#f4f1ea"/>
  <path d="M-14 -88Q-30 -70 -26 -46" stroke="#5f7f9b" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="-26" cy="-44" r="5.5" fill="#f4f1ea"/>
  <path d="M-26 6L-30 -150" stroke="#c9cbb9" stroke-width="4" stroke-linecap="round"/><path d="m-30 -160 4 6 7 1-5 5 1 7-7-3-6 3 1-7-5-5 7-1Z" fill="#e8eef2"/>
  <circle cy="-108" r="14" fill="${C.skin}"/><path d="M-14 -108Q-18 -70 0 -60Q18 -70 14 -108Q8 -100 0 -100Q-8 -100 -14 -108Z" fill="#fbf8f0"/>
  <circle cx="5" cy="-112" r="1.8" fill="${C.ink}"/>
  <path d="M-15 -116Q-14 -140 0 -142Q14 -140 15 -116Z" fill="#5f7f9b"/><path d="M-16 -116h32" stroke="#f4f1ea" stroke-width="6" stroke-linecap="round"/>`;
const snegurochka = () => `<path d="M-16 0Q-14 -40 -8 -60H8Q14 -40 16 0Z" fill="#a9c2cf"/><path d="M-16 0H16" stroke="#f4f1ea" stroke-width="5"/><path d="M0 -60V0" stroke="#f4f1ea" stroke-width="3"/>
  <path d="M-8 -62Q-22 -46 -14 -28" stroke="${C.blond}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cy="-70" r="10" fill="${SKIN2}"/><circle cx="4" cy="-72" r="1.5" fill="${C.ink}"/><circle cx="6" cy="-67" r="2.2" fill="#e9a28c" opacity=".55"/>
  <path d="M-11 -74Q-10 -90 0 -90Q10 -90 11 -74Q4 -80 0 -80Q-5 -80 -11 -74Z" fill="${C.blond}"/>
  <path d="M-10 -84L-6 -96 0 -88 6 -96 10 -84Z" fill="#e8eef2"/>`;
const SKIN2 = '#f0cdb4';

// ---- The hero --------------------------------------------------------------------------------------

// One stepped gable outline for a house, as a path from the left shoulder to the right one.
function gable(h) {
  const sw = h.w / 2 / (STEPS + .5), y = i => h.top - h.rise * (i + 1) / (STEPS + 1);
  let d = `M${h.x} 760V${h.top}`;
  for (let i = 0; i <= STEPS; i++) d += `V${y(i).toFixed(1)}H${(h.x + (i + 1) * sw).toFixed(1)}`;
  d = d.replace(/H[\d.]+$/, `H${(h.x + h.w - STEPS * sw).toFixed(1)}`);
  for (let i = STEPS - 1; i >= 0; i--) d += `V${y(i).toFixed(1)}H${(h.x + h.w - i * sw).toFixed(1)}`;
  return `${d}V${h.top}V760Z`;
}
// One house: chimney (behind), gable front, windows with some lights on, and a door.
function house(h, i) {
  const cx = h.x + h.ch, ct = chimneyTop(h), lit = (r, c) => (r * 3 + c + i) % 4 !== 0;
  const rows = [h.top + 34, h.top + 104, h.top + 174];
  const cols = [h.x + h.w * .22, h.x + h.w * .5, h.x + h.w * .78];
  return `<rect x="${cx - CHIMNEY.w / 2}" y="${ct}" width="${CHIMNEY.w}" height="${h.top - ct + 4}" fill="#5a4038"/>
    <rect x="${cx - CHIMNEY.w / 2 - 3}" y="${ct - 4}" width="${CHIMNEY.w + 6}" height="9" rx="2" fill="#4a3530"/>
    <g class="sk-smoke"><circle cx="${cx}" cy="${ct - 16}" r="7" fill="#c9cbb9" opacity=".35"/><circle cx="${cx + 6}" cy="${ct - 30}" r="9" fill="#c9cbb9" opacity=".25"/></g>
    <path d="${gable(h)}" fill="${h.fill}"/>
    <path d="M${h.x} ${h.top + 6}H${h.x + h.w}" stroke="#00000018" stroke-width="4"/>
    <rect x="${h.x + h.w / 2 - 9}" y="${h.top - h.rise * .62}" width="18" height="22" rx="9" fill="${(i % 2) ? NIGHT.glow : NIGHT.dark}" opacity=".9"/>
    ${rows.map((y, r) => cols.map((x, c) => `<rect x="${(x - 10).toFixed(1)}" y="${y}" width="20" height="32" rx="2" fill="${lit(r, c) ? NIGHT.glow : NIGHT.dark}" opacity="${lit(r, c) ? .85 : .9}"/><path d="M${x.toFixed(1)} ${y}v32M${(x - 10).toFixed(1)} ${y + 15}h20" stroke="${h.fill}" stroke-width="2"/>`).join('')).join('')}
    <path d="M${h.x + h.w / 2 - 13} 760V${h.top + 226}q13 -14 26 0V760Z" fill="#3f322c"/>`;
}
// The skyline far behind: low roofs and a church tower, starting and ending at the same height.
const far = () => `<path d="M0 430H60V400L84 380L108 400V430H170V410H230V350L246 320L262 350V410H300L320 250L340 410H380V420H440V396L470 372L500 396V420H560V404H620V380H660V430H720V760H0Z" fill="${NIGHT.far}"/>
  <path d="M316 300h8v10h-8Z" fill="${NIGHT.glow}" opacity=".7"/>`;

function town(id, { game = true } = {}) {
  const p = `${slug}-${id}`;
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een Nederlandse stad met trapgevels bij nacht. Sinterklaas rijdt op zijn witte paard over de daken, onder een grote maan en twinkelende sterren">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="${NIGHT.sky}"/><stop offset="1" stop-color="${NIGHT.sky2}"/></linearGradient>
    <radialGradient id="${p}-moon"><stop offset=".55" stop-color="#f7ecc4" stop-opacity=".5"/><stop offset="1" stop-color="#f7ecc4" stop-opacity="0"/></radialGradient></defs>
  <rect width="720" height="760" fill="url(#${p}-sky)"/>
  <circle class="sk-moonglow" cx="560" cy="150" r="110" fill="url(#${p}-moon)"/>
  <circle cx="560" cy="150" r="56" fill="#f7ecc4"/><circle cx="542" cy="138" r="9" fill="#ebdcab"/><circle cx="574" cy="170" r="6" fill="#ebdcab"/>
  ${[[60, 70, 1], [150, 140, .8], [300, 60, 1.1], [410, 120, .7], [660, 300, .9], [470, 40, .8], [90, 260, .7], [380, 220, .6], [650, 60, .7], [220, 40, .6]].map(([x, y, s], i) => `<g class="sk-star" style="--i:${i}">${sparkle(x, y, s, -i * .7, '#f2e3b0')}</g>`).join('')}
  ${cloud(140, 330, .9)}${cloud(620, 380, .7)}
  <g class="sk-parade" opacity="0">${[sint, santa, befana].map((f, k) => `<g transform="translate(${130 + k * 210} ${200 + (k % 2) * 30}) scale(.55)">${f()}</g>`).join('')}</g>
  ${strip('sk-far', far())}
  ${strip('sk-town', HOUSES.map(house).join(''))}
  <g class="sk-drop" opacity="0"><g class="sk-giftbox">${gift()}</g></g>
  ${burst(10, 10, 34)}
  <g transform="translate(${FLY.x} ${FLY.y})"><g class="sk-bob">
    ${[sint, santa, befana].map((f, k) => `<g class="sk-flyer" data-k="${k}" opacity="${k ? 0 : 1}">${f()}</g>`).join('')}
  </g></g>
  ${game ? `<g class="sk-pips" opacity="0">${[0, 1, 2].map(i => `<g transform="translate(${314 + i * 46} 52)"><rect x="-16" y="-15" width="32" height="30" rx="6" fill="#f9f7e5" opacity=".25"/><g class="sk-pip" opacity="0">${gift(C.rust, C.gold)}</g></g>`).join('')}</g>` : ''}
  <rect class="sk-veil" width="720" height="760" fill="${NIGHT.sky}" opacity="0"/>
  ${game ? hintBar(startHint) : ''}
</svg>`;
}

export const hero = () => town('hero');
export const card = () => town('card', { game: false });

// ---- Chapters --------------------------------------------------------------------------------------

// Chapter 2: a ship carries the bones to Bari's church; in front, Schenkman's picture book with a steamboat.
function bari() {
  return frame('Een zeilschip vaart naar de kerk van Bari, en op de voorgrond ligt een open prentenboek met een stoomboot uit 1850', `<rect width="720" height="650" fill="#efe4cb"/>
    <rect y="0" width="720" height="300" fill="#dfe3cf"/>
    ${cloud(160, 80, 1, 'm-drift')}${cloud(520, 60, .8, 'm-drift')}
    <path d="M0 250H720V380H0Z" fill="#8fae9e"/><path d="M40 290q20 -8 40 0t40 0M300 320q20 -8 40 0t40 0M90 350q20 -8 40 0t40 0" stroke="#d7e4d2" stroke-width="3" fill="none" opacity=".6"/>
    <g transform="translate(520 250)"><path d="M-80 0V-90H80V0Z" fill="#e2d2b0"/><path d="M-110 0V-130H-70V0ZM70 0V-120H110V0Z" fill="#d6c39d"/>
      <path d="M-110 -130L-90 -150L-70 -130ZM70 -120L90 -140L110 -120Z" fill="#b8916b"/><path d="M-60 -90L0 -130L60 -90Z" fill="#cdb48c"/>
      <circle cy="-60" r="16" fill="#b8916b"/><path d="M-14 0V-30Q0 -44 14 -30V0Z" fill="#8c6a4c"/>
      <path d="M-98 -100h16v20h-16ZM82 -96h16v18h-16Z" fill="#8c6a4c"/>${label(0, 30, 'BARI', 14, '#5b6b5f')}</g>
    <g class="m-bob"><g transform="translate(190 300)">
      <path d="M-70 -10H80L60 20H-56Z" fill="#7c5a42"/><path d="M0 -10V-120" stroke="#5a4332" stroke-width="5"/>
      <path d="M4 -114Q50 -80 4 -20Z" fill="#f3ead0"/><path d="M-4 -100Q-40 -70 -4 -26Z" fill="#ece0c2"/>
      <rect x="-50" y="-26" width="34" height="18" rx="3" fill="${C.gold}"/><path d="M-50 -20h34" stroke="#a5813a" stroke-width="2"/>
      <path d="M0 -120l18 6-18 6Z" fill="${C.rust}"/></g></g>
    <path d="M0 470L360 430L720 470V650H0Z" fill="#c9a27a"/>
    <g transform="translate(360 520)">
      <path d="M-250 -60Q-130 -96 0 -66Q130 -96 250 -60V70Q130 40 0 70Q-130 40 -250 70Z" fill="#d9cdb4"/>
      <path d="M-240 -66Q-124 -100 0 -72V62Q-124 32 -240 62Z" fill="#fbf6e6"/><path d="M0 -72Q124 -100 240 -66V62Q124 32 0 62Z" fill="#f6efdc"/>
      <path d="M0 -72V62" stroke="#d9cdb4" stroke-width="3"/>
      <g transform="translate(-120 10)"><path d="M-80 10H70L56 30H-66Z" fill="#5f7f9b"/><path d="M-60 10V-14H40V10Z" fill="#f4efe2"/><path d="M-50 -6h10v8h-10ZM-30 -6h10v8h-10ZM-10 -6h10v8h-10Z" fill="#5f7f9b"/>
        <rect x="14" y="-50" width="14" height="38" fill="${C.rust}"/><g class="m-steam"><circle cx="24" cy="-62" r="8" fill="#e5e0d2"/><circle cx="34" cy="-78" r="10" fill="#ebe6d8"/></g>
        <path d="M-90 40q20 -8 40 0t40 0t40 0t40 0" stroke="#8fae9e" stroke-width="3" fill="none"/></g>
      <g transform="translate(120 -6)">${label(0, 0, 'SINT NIKOLAAS', 14, '#7a6248')}${label(0, 22, 'EN ZIJN KNECHT', 12, '#9a8466')}${label(0, 54, '1850', 22, '#b76e55')}</g>
    </g>
    ${sparkle(90, 440, 1, -1)}${sparkle(640, 430, .8, -2)}`);
}

// Chapter 3: Santa's sleigh flies over old New York with its Dutch gables, by moonlight.
function newYork() {
  const houses = [[30, 110, 450], [140, 96, 480], [236, 104, 440], [470, 104, 470], [574, 124, 436]];
  return frame('Santa Claus vliegt in zijn slee met rendieren langs de maan, boven oude huizen met trapgevels in New York', `<rect width="720" height="650" fill="#3f5a56"/>
    <circle cx="470" cy="170" r="90" fill="#f7ecc4" opacity=".25"/><circle cx="470" cy="170" r="62" fill="#f7ecc4"/>
    ${[[80, 80], [200, 150], [330, 60], [640, 110], [600, 260], [120, 240]].map(([x, y], i) => sparkle(x, y, .8, -i, '#f2e3b0')).join('')}
    <g class="m-float"><g transform="translate(330 250) scale(1.15)">${santa()}</g></g>
    ${houses.map(([x, w, top], i) => `<path d="${gable({ x, w, top, rise: 60 })}" fill="${['#6d5446', '#7c5f4c', '#5f4f45', '#866650', '#715849'][i]}"/>
      ${[0, 1].map(r => [0, 1].map(c => `<rect x="${x + 20 + c * (w - 60)}" y="${top + 20 + r * 60}" width="20" height="30" rx="2" fill="${(r + c + i) % 3 ? NIGHT.glow : NIGHT.dark}" opacity=".85"/>`).join('')).join('')}`).join('')}
    <path d="M340 650V380L360 330L380 380V650Z" fill="#4b4038"/><path d="M352 400h16v24h-16Z" fill="${NIGHT.glow}" opacity=".8"/>
    <path d="M0 560H720V650H0Z" fill="#2f4846"/><path d="M0 570q60 -10 120 0t120 0t120 0t120 0t120 0t120 0" stroke="#5d8876" stroke-width="3" fill="none" opacity=".6"/>
    <g transform="translate(110 600)"><rect x="-60" y="-26" width="120" height="44" rx="4" fill="#f4efe2"/>${label(0, 2, '1809 · 1823', 15, '#7a6248')}</g>
    ${label(600, 620, 'NEW YORK', 15, '#c9cbb9')}`);
}

// Chapter 4: left, Father Christmas at a feast; right, the Christkind with a candle by a lit tree.
function england() {
  const tree = `<path d="M0 -190L-60 -100H-30L-80 -20H-40L-96 60H96L40 -20H80L30 -100H60Z" fill="#4f7766"/><rect x="-10" y="60" width="20" height="30" fill="${C.woodDark}"/>
    ${[[-30, -60], [30, -40], [-50, 20], [50, 30], [0, -120], [10, 0]].map(([x, y], i) => `<rect x="${x - 2}" y="${y - 12}" width="4" height="12" fill="#f4efe2"/><ellipse class="m-twinkle" style="--d:${-i * .5}s" cx="${x}" cy="${y - 17}" rx="3" ry="5" fill="${C.yellow}"/>`).join('')}
    <path d="m0 -206 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="${C.gold}"/>`;
  return frame('Links Father Christmas in een groene mantel bij een feestmaal, rechts het Christkind met een kaars naast een kerstboom', `<rect width="720" height="650" fill="#eedfc4"/><rect x="360" width="360" height="650" fill="#e3dccb"/>
    <path d="M360 0V650" stroke="#c9b48e" stroke-width="4" stroke-dasharray="10 10"/>
    <rect x="0" y="470" width="360" height="180" fill="#c9a27a"/><rect x="360" y="470" width="360" height="180" fill="#b9b39b"/>
    <g transform="translate(150 470)">
      <path d="M-50 0Q-56 -100 -30 -150H30Q56 -100 50 0Z" fill="#517c67"/><path d="M-50 0H50M0 -150V0" stroke="#f4f1ea" stroke-width="7"/>
      <path d="M28 -140Q60 -120 70 -92" stroke="#517c67" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="72" cy="-90" r="7" fill="${C.skin}"/>
      <path d="M64 -100h16l-2 -24h-12Z" fill="${C.gold}"/>
      <circle cy="-170" r="22" fill="${C.skin}"/><path d="M-22 -170Q-26 -116 0 -106Q26 -116 22 -170Q12 -160 0 -160Q-12 -160 -22 -170Z" fill="#fbf8f0"/>
      <circle cx="7" cy="-176" r="2.2" fill="${C.ink}"/><path d="M-24 -184Q0 -206 24 -184" stroke="#4f7766" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${[-16, 0, 16].map(x => `<circle cx="${x}" cy="${-196 + Math.abs(x) * .5}" r="4" fill="#b5523b"/>`).join('')}</g>
    <g transform="translate(250 480)"><rect x="-70" y="-14" width="140" height="10" rx="3" fill="${C.woodDark}"/><path d="M-60 -4V40M60 -4V40" stroke="${C.woodDark}" stroke-width="8"/>
      <ellipse cx="-30" cy="-22" rx="26" ry="12" fill="#f4efe2"/><path d="M-50 -24Q-30 -52 -10 -24Z" fill="#8c5a3c"/><path d="M-40 -42q10 -6 20 0" stroke="#f4efe2" stroke-width="4"/><circle cx="-30" cy="-46" r="4" fill="#b5523b"/>
      <ellipse cx="30" cy="-22" rx="22" ry="10" fill="#f4efe2"/><ellipse cx="30" cy="-28" rx="16" ry="9" fill="#b8916b"/></g>
    ${label(180, 600, 'ENGELAND', 15, '#7a6248')}
    <g transform="translate(600 470)">${tree}</g>
    <g class="m-float"><g transform="translate(470 450)">
      <path d="M-14 -70Q-60 -100 -54 -50Q-40 -60 -14 -50Z" fill="#fbf8f0" opacity=".9"/><path d="M14 -70Q60 -100 54 -50Q40 -60 14 -50Z" fill="#fbf8f0" opacity=".9"/>
      <path d="M-24 0Q-20 -50 -10 -74H10Q20 -50 24 0Z" fill="#fbf8f0"/><path d="M-10 -74H10" stroke="${C.gold}" stroke-width="3"/>
      <circle cy="-88" r="14" fill="${SKIN2}"/><path d="M-15 -86Q-16 -106 0 -106Q16 -106 15 -86Q18 -70 12 -66Q10 -84 0 -92Q-10 -84 -12 -66Q-18 -70 -15 -86Z" fill="${C.blond}"/>
      <circle cx="5" cy="-89" r="1.6" fill="${C.ink}"/><circle cx="7" cy="-84" r="2.4" fill="#e9a28c" opacity=".55"/>
      <path d="M8 -60Q20 -50 22 -38" stroke="#fbf8f0" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="18" y="-48" width="8" height="14" fill="#f4efe2"/>
      <ellipse class="m-twinkle" cx="22" cy="-55" rx="4" ry="7" fill="${C.yellow}"/><circle cx="22" cy="-55" r="16" fill="${C.glow}" opacity=".35"/></g></g>
    ${label(540, 600, 'DUITSLAND', 15, '#687366')}
    ${sparkle(400, 120, 1, -1)}${sparkle(680, 80, .8, -2)}${sparkle(60, 90, .8, -3)}`);
}

// Chapter 5: Santa Claus and Ded Moroz shake hands at a border barrier in the snow; the Befana flies over.
function border() {
  return frame('Santa Claus en Ded Moroz met het Sneeuwmeisje schudden elkaar de hand bij een slagboom in de sneeuw, terwijl de Befana op haar bezem overvliegt', `<rect width="720" height="650" fill="#dfe5e0"/>
    <g class="m-drift"><g transform="translate(470 120) scale(.9)">${befana()}</g></g>
    ${cloud(150, 90, 1, 'm-drift')}
    <path d="M0 360Q180 330 360 350T720 340V650H0Z" fill="#f4f6f2"/><path d="M0 420Q200 400 360 416T720 410V650H0Z" fill="#fbfcf9"/>
    ${[[60, 360], [120, 380], [640, 350], [690, 372]].map(([x, y]) => `<path d="M${x} ${y}l-22 40h44Z" fill="#6f9463"/><path d="M${x} ${y - 30}l-18 34h36Z" fill="#7fa36e"/><path d="M${x - 14} ${y + 2}h28" stroke="#fbfcf9" stroke-width="4"/>`).join('')}
    <g transform="translate(360 520)">
      <rect x="-8" y="-120" width="16" height="120" fill="#7d8f86"/><rect x="-12" y="-126" width="24" height="10" rx="3" fill="#5f6f68"/>
      <g transform="translate(0 -112) rotate(-70)">${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 24}" y="-6" width="24" height="12" fill="${i % 2 ? '#f4efe2' : C.rust}"/>`).join('')}</g>
      ${label(-170, 110, 'ESTLAND', 15, '#687366')}${label(170, 110, 'RUSLAND', 15, '#687366')}</g>
    <g transform="translate(270 560)"><g transform="scale(1.7)">
      <path d="M-22 0Q-24 -50 -14 -66H14Q24 -50 22 0Z" fill="#c45a44"/><path d="M-22 0H22M0 -66V0" stroke="#fbf8f0" stroke-width="5"/><path d="M-22 -24H22" stroke="${C.ink}" stroke-width="5"/>
      <path d="M10 -60Q34 -54 44 -44" stroke="#c45a44" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="46" cy="-42" r="5" fill="${C.ink}"/>
      <circle cy="-78" r="12" fill="${C.skin}"/><path d="M-12 -78Q-14 -50 0 -44Q14 -50 12 -78Q6 -72 0 -72Q-6 -72 -12 -78Z" fill="#fbf8f0"/><circle cx="5" cy="-82" r="1.6" fill="${C.ink}"/>
      <path d="M-13 -84Q-4 -106 12 -100Q18 -94 20 -84Z" fill="#c45a44"/><circle cx="22" cy="-84" r="4.5" fill="#fbf8f0"/><path d="M-14 -85h24" stroke="#fbf8f0" stroke-width="5" stroke-linecap="round"/></g></g>
    <g transform="translate(450 560) scale(-1.35 1.35)">${dedMoroz()}</g>
    <g transform="translate(560 566) scale(-1.2 1.2)">${snegurochka()}</g>
    ${heart(358, 412, .45, C.rose)}
    ${sparkle(560, 260, 1, -1, '#9fb4c0')}${sparkle(120, 250, .8, -2, '#9fb4c0')}`);
}

export const chapter = i => [null, bari, newYork, england, border][i]();

// The end: a shoe by the hearth with a carrot for the horse, a present and a chocolate letter A.
export const completion = () => frame('Een schoen bij de open haard met een wortel voor het paard, een cadeautje en een chocoladeletter A', `<rect width="720" height="650" fill="#efe1c6"/>
  <rect y="470" width="720" height="180" fill="#b8916b"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 96} 470V650" stroke="#a98262" stroke-width="2"/>`).join('')}
  <g transform="translate(360 470)">
    <path d="M-230 0V-300H230V0H170V-220H-170V0Z" fill="#d6c3a4"/><rect x="-250" y="-322" width="500" height="30" rx="5" fill="${C.woodDark}"/>
    <path d="M-170 0V-220H170V0Z" fill="#4a3a32"/>
    <g class="m-steam"><path d="M-60 0Q-80 -60 -40 -100Q-30 -60 0 -40Q10 -80 40 -110Q70 -60 60 0Z" fill="#d98a4a"/><path d="M-30 0Q-40 -40 -10 -64Q0 -36 20 -30Q30 -54 40 -60Q48 -30 36 0Z" fill="${C.yellow}"/></g>
    <rect x="-120" y="-6" width="240" height="12" rx="3" fill="#2f2823"/>
    ${[-160, -80, 80, 160].map((x, i) => `<g transform="translate(${x} -356)"><rect x="-14" y="0" width="28" height="34" rx="4" fill="${['#b5523b', '#517c67', '#c9a24a', '#5f7f9b'][i]}"/></g>`).join('')}
  </g>
  <g transform="translate(250 560)"><path d="M-70 0Q-74 -40 -50 -46L-10 -48Q0 -80 30 -80Q50 -80 50 -50V0Z" fill="#7a5a44"/><path d="M-74 0H54V10H-74Z" fill="#4a3530"/><path d="M-10 -48Q0 -60 30 -62" stroke="#5a4038" stroke-width="3" fill="none"/>
    <g transform="translate(-36 -48) rotate(-35)"><path d="M-6 0L0 -70L6 0Z" fill="#d98a4a"/><path d="M0 0l-8 14M0 0l2 16M0 0l9 12" stroke="${C.moss}" stroke-width="4" stroke-linecap="round"/></g></g>
  <g class="m-bob"><g transform="translate(470 520) scale(3)">${gift(C.rust, C.gold)}</g></g>
  <g transform="translate(600 584)"><path d="M-34 0L-6 -100H8L36 0H18L12 -24H-10L-16 0ZM-6 -42H8L1 -72Z" fill="#6b4a32"/><path d="M-30 -2L-4 -96" stroke="#8c6a4c" stroke-width="3"/></g>
  <g class="m-float">${heart(360, 120, 1.6, C.rose)}</g>
  ${sparkle(130, 100, 1.2, -1)}${sparkle(590, 90, 1, -2)}${sparkle(660, 400, .8, -3)}`);
