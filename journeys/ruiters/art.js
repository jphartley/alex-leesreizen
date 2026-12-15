// De eerste ruiters artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page (this file needs none).
//
// The hero is a side-scrolling steppe where a horse archer gallops to the right past straw targets on
// posts. The steppe layers repeat every 720 units so motion.js can scroll them; the horse's legs are
// separate groups (.rt-leg) that motion.js swings around their hips. The rider has two poses: riding
// (.rt-ride, reins in hand) and the Parthian shot (.rt-shoot, turned in the saddle with the bow drawn
// backwards). The positions motion.js needs are exported.
import { C, SKINS, frame, label, sparkle, heart, tuft, cloud, burst } from '../../art-kit.js';
import { hintBar } from '../../game.js';

export const startHint = 'Klik op de steppe en rijd mee als boogschutter';
export const RX = 470, GROUND = 612;          // the horse's centre and the ground under its hooves
export const TARGET_Y = -84;                  // centre of a target's straw disc, above its foot
export const NOCK = [-60, -138];              // tip of the nocked arrow in the shooting pose, from the horse
export const HIPS = [[40, -62], [32, -62], [-38, -64], [-46, -64]]; // front near, front far, back near, back far
export const TARGETS = 3;

const BAY = { coat: '#9a6f4e', dark: '#7c5840', mane: '#4a3a2e', hoof: '#4a3d33' };
const RIDER = { tunic: C.rust, trousers: C.tunicDark, cap: C.gold, skin: SKINS[1], bow: '#7a5a3c', ink: '#3b342e', quiver: C.woodDark };

// ---- Figures -------------------------------------------------------------------------------------------

// One leg, hanging from its hip; a = swing in degrees (positive = forward for a horse facing right).
function leg(i, a, p, cls) {
  const [x, y] = HIPS[i];
  const fill = i % 2 ? p.dark : p.coat;
  return `<g${cls ? ` class="${cls}" data-i="${i}"` : ''} transform="translate(${x} ${y}) rotate(${-a})"><path d="M-6 -4h12l-2 34 1 22h-8l-1-22Z" fill="${fill}"/><rect x="-5" y="51" width="10" height="9" rx="2" fill="${p.hoof}"/></g>`;
}

// A horse facing right, origin on the ground under its belly. graze lowers the head to the grass.
export function horse({ p = BAY, legs = [24, 10, -22, -8], legCls = '', graze = false, rider = '' } = {}) {
  return `${leg(1, legs[1], p, legCls)}${leg(3, legs[3], p, legCls)}
  <path d="M-56 -90Q-84 -88 -90 -50Q-78 -62 -70 -64Q-64 -76 -56 -80Z" fill="${p.mane}"/>
  <path d="M-60 -74Q-62 -98 -34 -100L28 -100Q62 -100 62 -76Q60 -56 36 -56L-36 -56Q-60 -56 -60 -74Z" fill="${p.coat}"/>
  <g transform="rotate(${graze ? 62 : 0} 40 -84)">
    <path d="M30 -96Q48 -126 66 -142L82 -132Q70 -112 62 -80Q50 -70 34 -70Z" fill="${p.coat}"/>
    <path d="M64 -146L70 -160L76 -148Q92 -140 104 -122Q106 -113 97 -112L80 -116Q68 -122 62 -134Z" fill="${p.coat}"/>
    <path d="M30 -98Q46 -128 64 -146L68 -138Q54 -122 42 -94Z" fill="${p.mane}"/>
    <circle cx="80" cy="-136" r="2.2" fill="${p.hoof}"/>
  </g>
  ${leg(0, legs[0], p, legCls)}${leg(2, legs[2], p, legCls)}${rider}`;
}

// The rider's legs and saddle cloth (shared by both poses).
function riderSeat(r) {
  return `<path d="M-26 -101Q0 -106 24 -101L22 -88Q0 -84 -24 -88Z" fill="${r.cloth || C.olive}"/>
  <path d="M-10 -104Q8 -106 16 -94L18 -72L10 -70L8 -88Q-4 -92 -12 -96Z" fill="${r.trousers}"/><path d="M8 -73h12l3 8H8Z" fill="${r.ink}"/>`;
}
// The upper body: 'ride' holds the reins, 'shoot' turns backwards with the bow drawn. nock adds the arrow.
function riderTop(pose, r, { nock = true } = {}) {
  const head = `<circle cx="2" cy="-151" r="10" fill="${r.skin}"/>`;
  const torso = `<path d="M-12 -102L12 -102L10 -140Q0 -146 -8 -140Z" fill="${r.tunic}"/><path d="M-12 -110h24v5h-24Z" fill="${r.ink}" opacity=".55"/>
  <g transform="translate(-14 -112) rotate(-28)"><rect x="-6" y="-14" width="12" height="30" rx="4" fill="${r.quiver}"/><path d="M-3 -14v-9M2 -14v-11" stroke="${C.cream}" stroke-width="2.4"/></g>`;
  if (pose === 'ride') return `${torso}${head}
    <path d="M-10 -152Q-6 -170 6 -164Q12 -158 12 -150Z" fill="${r.cap}"/><path d="M-6 -164Q-18 -174 -26 -166Q-14 -162 -7 -156Z" fill="${r.cap}"/>
    <circle cx="8" cy="-152" r="1.6" fill="${r.ink}"/>
    <path d="M4 -136L16 -120L32 -114" stroke="${r.tunic}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="33" cy="-114" r="4" fill="${r.skin}"/><path d="M33 -114L98 -116" stroke="${r.ink}" stroke-width="1.6" opacity=".7"/>`;
  return `${torso}${head}
    <path d="M-12 -150Q-12 -158 -6 -164Q6 -170 10 -152Z" fill="${r.cap}"/><path d="M6 -164Q18 -174 26 -166Q14 -162 7 -156Z" fill="${r.cap}"/>
    <circle cx="-4" cy="-152" r="1.6" fill="${r.ink}"/>
    <path d="M-2 -136L-40 -138" stroke="${r.tunic}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M-40 -174Q-52 -170 -47 -158Q-41 -140 -47 -120Q-52 -107 -40 -103" stroke="${r.bow}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <path d="M-40 -174L-6 -138L-40 -103" stroke="${C.cream}" stroke-width="1.2" fill="none"/>
    ${nock ? `<g class="rt-nock"><path d="M-6 -138H-56" stroke="${r.bow}" stroke-width="2.2"/><path d="M-62 -138l8 -4v8Z" fill="${C.stoneDark}"/><path d="M-6 -138l-6 -5h-6l4 5-4 5h6Z" fill="${C.cream}"/></g>` : ''}
    <path d="M8 -134Q4 -130 -4 -138" stroke="${r.tunic}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="-41" cy="-138" r="4" fill="${r.skin}"/><circle cx="-5" cy="-138" r="4" fill="${r.skin}"/>`;
}
const rider = (pose, r = RIDER) => riderSeat(r) + riderTop(pose, r);

// A straw target on a post, origin at its foot; .rt-stuck is the arrow that lands in it.
function target(stuck = false) {
  return `<rect x="-4" y="-62" width="8" height="62" fill="${C.woodDark}"/><path d="M-14 0h28l-6 -8h-16Z" fill="${C.woodDark}"/>
  <circle cy="${TARGET_Y}" r="30" fill="#ddc27a"/><circle cy="${TARGET_Y}" r="21" fill="#f4ecd2"/><circle cy="${TARGET_Y}" r="11" fill="${C.rust}"/>
  <path d="M-30 ${TARGET_Y}h-4M30 ${TARGET_Y}h4M0 ${TARGET_Y - 30}v-4" stroke="#c9ab5f" stroke-width="3"/>
  <g class="rt-stuck" opacity="${stuck ? 1 : 0}"><path d="M2 ${TARGET_Y - 2}L38 ${TARGET_Y - 10}" stroke="${RIDER.bow}" stroke-width="2.4"/><path d="M38 ${TARGET_Y - 10}l8 -7 3 2-4 8Zm0 0l9 1 0 4-9 -1Z" fill="${C.cream}"/></g>`;
}
// The flying arrow, tip at the origin, pointing left.
const flyingArrow = () => `<path d="M2 0H40" stroke="${RIDER.bow}" stroke-width="2.4"/><path d="M0 0l9 -4.5v9Z" fill="${C.stoneDark}"/><path d="M34 0l6 -6h6l-4 6 4 6h-6Z" fill="${C.cream}"/>`;

// A two-copy strip so a layer can scroll by up to 720 units without a gap.
const strip = (cls, inner) => `<g class="rt-layer"><g class="${cls}">${inner}<g transform="translate(720 0)">${inner}</g></g></g>`;
const tufts = (xs, y, fill) => xs.map(x => tuft(x, y, fill, '')).join('');

// ---- Hero: the steppe and the horse archer --------------------------------------------------------------

export function hero() {
  const both = `${riderSeat(RIDER)}<g class="rt-ride">${riderTop('ride', RIDER)}</g><g class="rt-shoot" opacity="0">${riderTop('shoot', RIDER)}</g>`;
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een boogschutter te paard galoppeert over de steppe, langs strobalen met een roos erop">
  <rect width="720" height="760" fill="#ece4c8"/>
  <circle class="rt-sun" cx="566" cy="170" r="58" fill="#f3d9a1"/>
  ${cloud(170, 150, .9, 'rt-cloud')}${cloud(420, 230, .6, 'rt-cloud')}
  <g class="rt-layer"><path d="M0 430L90 362 160 394 250 330 330 384 430 322 520 374 610 338 720 384V760H0Z" fill="#bcc2a8"/>
  <path d="M250 330l-22 17 12 -2 10 8 9 -9 13 3ZM430 322l-24 19 13 -3 11 8 10 -9 13 2Z" fill="#eef0e2" opacity=".8"/></g>
  ${strip('rt-far', `<path d="M0 456Q100 422 200 444Q300 466 400 440Q520 414 620 448Q680 464 720 456V760H0Z" fill="#a6b590"/>`)}
  ${strip('rt-mid', `<path d="M0 506Q120 482 240 498Q380 516 500 492Q620 474 720 506V760H0Z" fill="#93aa80"/>
    <g transform="translate(150 504) scale(.24)">${horse({ graze: true, legs: [6, 2, -4, -2] })}</g>
    <g transform="translate(205 510) scale(.2)">${horse({ legs: [4, 2, -4, -2] })}</g>
    <g transform="translate(560 496) scale(.22)">${horse({ graze: true, legs: [6, 2, -4, -2] })}</g>`)}
  <rect y="548" width="720" height="212" fill="#a9b56f"/>
  ${strip('rt-near', `${tufts([40, 190, 330, 470, 610], 602, '#8fa45f')}${tufts([110, 260, 420, 560, 690], 650, '#879d58')}
    <ellipse cx="300" cy="628" rx="14" ry="4" fill="#c2b98a"/><ellipse cx="640" cy="590" rx="10" ry="3" fill="#c2b98a"/>`)}
  <g class="rt-targets">${Array.from({ length: TARGETS }, () => `<g class="rt-target" transform="translate(-200 ${GROUND})" opacity="0">${target()}</g>`).join('')}</g>
  <g class="rt-horse" transform="translate(${RX} ${GROUND})">
    <ellipse cy="2" rx="70" ry="7" fill="${C.green}" opacity=".16"/>
    ${[0, 1, 2].map(i => `<ellipse class="rt-dust" cx="-70" cy="-6" rx="${9 + i * 2}" ry="${5 + i}" fill="#d8cfa6" opacity="0"/>`).join('')}
    <g class="rt-body">${horse({ legs: [26, 12, -24, -10], legCls: 'rt-leg', rider: both })}</g>
  </g>
  <g class="rt-arrow" opacity="0">${flyingArrow()}</g>
  ${strip('rt-fore', `<path d="M0 716Q90 702 180 712Q300 726 420 708Q560 694 720 716V760H0Z" fill="#7f9b5f"/>${tufts([60, 300, 520], 722, '#6f8c55')}`)}
  ${burst(10, 12, 36)}
  <rect class="rt-veil" width="720" height="760" fill="#f7f5ed" opacity="0"/>
  ${hintBar(startHint, { y: 624 })}</svg>`;
}
export const card = hero;

// ---- Chapters 2 to 5 and the completion ---------------------------------------------------------------

// A double helix for the DNA chapter.
function helix(x, y, w, h) {
  const pts = k => Array.from({ length: 25 }, (_, i) => { const t = i / 24; return `${(x + t * w).toFixed(1)} ${(y + Math.sin(t * Math.PI * 4 + k) * h).toFixed(1)}`; }).join(' L');
  const rungs = Array.from({ length: 12 }, (_, i) => { const t = (i + .5) / 12, a = t * Math.PI * 4; return `<path d="M${(x + t * w).toFixed(1)} ${(y + Math.sin(a) * h).toFixed(1)}V${(y + Math.sin(a + Math.PI) * h).toFixed(1)}" stroke="${i % 2 ? C.rust : C.gold}" stroke-width="4" opacity=".75"/>`; }).join('');
  return `${rungs}<path d="M${pts(0)}" stroke="${C.green}" stroke-width="5" fill="none"/><path d="M${pts(Math.PI)}" stroke="${C.sage}" stroke-width="5" fill="none"/>`;
}
function dna() {
  return frame('Paarden grazen op de steppe bij twee rivieren, met een DNA-streng in de lucht', `<rect width="720" height="650" fill="#ebe4c9"/>
    <g class="m-float">${helix(210, 130, 300, 26)}</g>
    <path d="M0 330Q180 300 360 318T720 320V650H0Z" fill="#b8c290"/>
    <path d="M160 650Q210 520 330 470Q430 430 470 330" stroke="#97b9b0" stroke-width="30" fill="none" stroke-linecap="round"/>
    <path d="M720 420Q600 440 520 400Q470 372 470 330" stroke="#97b9b0" stroke-width="22" fill="none" stroke-linecap="round"/>
    ${label(250, 600, 'WOLGA', 14, '#5e7d77')}${label(640, 398, 'DON', 14, '#5e7d77')}
    ${tufts([90, 420, 610, 300], 380, '#97a96c')}
    <g transform="translate(170 450) scale(.62)">${horse({ graze: true, legs: [8, 2, -6, -2] })}</g>
    <g transform="translate(560 540) scale(.72)">${horse({ p: { coat: '#c7a477', dark: '#a8875f', mane: '#6b5038', hoof: '#4a3d33' }, legs: [6, 2, -4, -2] })}</g>
    <g transform="translate(640 470) scale(.4) scale(-1 1)">${horse({ p: { coat: '#6e5040', dark: '#56402f', mane: '#2f2620', hoof: '#2f2620' }, graze: true, legs: [6, 2, -4, -2] })}</g>`);
}
function relief() {
  const S = { coat: '#c9b896', dark: '#b3a17e', mane: '#9c8a68', hoof: '#8f7e5f' };
  const R = { cloth: '#bba887', tunic: '#b8a582', trousers: '#a69371', cap: '#a08d6b', skin: '#d3c3a2', bow: '#8a7858', ink: '#7f6f52', quiver: '#9c8a68' };
  const pair = (x, y) => `<g transform="translate(${x} ${y}) scale(1.45)">
    <g transform="translate(-58 -34)">${horse({ p: S, legs: [22, 10, -20, -8], rider: riderSeat(R) + `<g transform="scale(-1 1)">${riderTop('shoot', R)}</g>` })}</g>
    <g transform="translate(24 0)">${horse({ p: { ...S, coat: '#d4c4a3' }, legs: [26, 12, -24, -10], rider: rider('ride', { ...R, tunic: '#c2af8c' }) })}</g></g>`;
  return frame('Een oude stenen afbeelding van twee ruiters: de een houdt de teugels vast, de ander schiet met pijl en boog', `<rect width="720" height="650" fill="#e7dcc4"/>
    <rect x="70" y="120" width="580" height="400" rx="6" fill="#b9a988"/><rect x="88" y="138" width="544" height="364" rx="4" fill="#ddd0b2"/>
    <path d="M88 170H632M88 470H632" stroke="#c8b994" stroke-width="3"/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${112 + i * 38} 150l6 10-6 0Z" fill="#b9a988"/>`).join('')}
    <g class="m-bob">${pair(360, 466)}</g>
    ${tufts([150, 560], 470, '#c3b28c')}`);
}
function camel(x, y, k = 1) {
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-30 -56l-4 56M-14 -56l2 56M18 -56l-2 56M32 -56l4 56" stroke="#b08f68" stroke-width="7" stroke-linecap="round"/>
    <path d="M-42 -60Q-34 -98 -8 -82Q6 -104 28 -80Q42 -72 40 -56Q0 -46 -42 -56Z" fill="#c9a77c"/>
    <path d="M34 -66Q56 -80 56 -102L68 -104Q74 -96 64 -94Q62 -72 44 -56Z" fill="#c9a77c"/><circle cx="64" cy="-100" r="1.8" fill="${C.ink}"/>
    <g transform="translate(-6 -96)"><rect x="-12" y="0" width="24" height="16" rx="3" fill="${C.rust}"/>${[-8, -3, 2, 7].map(a => `<path d="M${a} 2v-16" stroke="${RIDER.bow}" stroke-width="1.6"/><path d="M${a} -14l-3 -5h6Z" fill="${C.cream}"/>`).join('')}</g></g>`;
}
function parthian() {
  return frame('Een ruiter draait zich om op zijn galopperende paard en schiet naar achteren, terwijl kamelen nieuwe pijlen brengen', `<rect width="720" height="650" fill="#f0e2c3"/>
    <circle cx="150" cy="140" r="50" fill="#f3d39a"/>
    <path d="M0 360Q160 320 320 350T720 330V650H0Z" fill="#dcc296"/>
    <g class="m-drift">${camel(470, 380, .55)}${camel(560, 372, .55)}${camel(650, 366, .55)}</g>
    <path d="M0 450Q200 410 420 440T720 430V650H0Z" fill="#cfb282"/>
    <g class="m-drift" style="--d:-3s"><g transform="translate(150 260) rotate(-8)">${flyingArrow()}</g><g transform="translate(90 300) rotate(-4)">${flyingArrow()}</g></g>
    <g class="m-bob"><g transform="translate(420 560)"><ellipse cy="2" rx="70" ry="7" fill="${C.ink}" opacity=".12"/>${horse({ p: { coat: '#f0ead8', dark: '#d6ccb4', mane: '#8b7a64', hoof: '#6b5a48' }, legs: [32, 16, -30, -12], rider: rider('shoot') })}</g></g>
    <path d="M0 610Q220 590 400 606T720 600V650H0Z" fill="#c3a473"/>`);
}
function ger(x, y, k = 1) {
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-46 0V-34Q0 -64 46 -34V0Z" fill="#f4eedc"/><path d="M-46 -34Q0 -64 46 -34" stroke="${C.rust}" stroke-width="4" fill="none"/><path d="M-10 0V-24H10V0Z" fill="${C.rust}"/><path d="M-46 -18H46" stroke="#d7cfb6" stroke-width="2"/></g>`;
}
function mongols() {
  const spare = (x, y, k, p) => `<g transform="translate(${x} ${y}) scale(${k})">${horse({ p, legs: [28, 14, -26, -10] })}</g>`;
  return frame('Een Mongoolse ruiter galoppeert met twee reservepaarden langs witte tenten over de steppe', `<rect width="720" height="650" fill="#e6e5cf"/>
    ${cloud(520, 120, .8, 'm-drift')}
    <path d="M0 330L120 270 230 300 360 240 470 296 600 250 720 290V650H0Z" fill="#b9c3a6"/>
    <path d="M0 370Q180 340 360 360T720 352V650H0Z" fill="#a5b77f"/>
    ${ger(120, 372, .7)}${ger(200, 368, .55)}${ger(620, 360, .6)}
    <path d="M40 560Q260 500 520 520T720 470" stroke="#d9cf9f" stroke-width="5" stroke-dasharray="4 14" fill="none" stroke-linecap="round"/>
    <g class="m-bob">${spare(250, 520, .62, { coat: '#c7a477', dark: '#a8875f', mane: '#6b5038', hoof: '#4a3d33' })}${spare(330, 548, .66, { coat: '#6e5040', dark: '#56402f', mane: '#2f2620', hoof: '#2f2620' })}
    <g transform="translate(470 580) scale(.8)">${horse({ legs: [30, 14, -28, -10], rider: rider('ride', { ...RIDER, tunic: C.tunic, cap: C.rust }) })}</g></g>
    ${tufts([70, 610, 680], 620, '#8fa45f')}`);
}
export const chapter = i => [null, dna, relief, parthian, mongols][i]();
export const completion = () => frame('Een paard en een veulen op de steppe bij zonsondergang, met een hartje', `<rect width="720" height="650" fill="#f0dfc0"/>
  <circle cx="360" cy="330" r="120" fill="#f1c98e"/>
  <path d="M0 360Q180 330 360 350T720 340V650H0Z" fill="#b5ae78"/><path d="M0 450Q200 420 380 440T720 430V650H0Z" fill="#9fa56a"/>
  <g transform="translate(330 520)">${horse({ graze: true, legs: [6, 2, -4, -2] })}</g>
  <g transform="translate(470 528) scale(.55)">${horse({ p: { coat: '#c7a477', dark: '#a8875f', mane: '#6b5038', hoof: '#4a3d33' }, legs: [6, 2, -6, -2] })}</g>
  ${heart(440, 370, .7, C.rust)}${sparkle(250, 250, 1.1, 0)}${sparkle(520, 220, .8, -1.2)}
  ${tufts([120, 600, 220], 600, '#879d58')}`);
