// De Grondwet artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
import { C, backdrop, label, sparkle, cloud, treeline, tuft, heart } from '../../art-kit.js';

const slug = 'grondwet';
const BRICK = '#b98067', BRICK_DARK = '#9c6a55', SLATE = '#5d6b62', WINDOW = '#f1e2b6';
const SKINS = ['#e3b9a0', '#c99572', '#8f6247', '#f0cdb4', '#a8775a', '#d7a988'];

// A muted Dutch tricolour, w wide, hanging from (x, y). The hero animates its .flag group.
const flag = (x, y, w, cls = 'flag') => `<g transform="translate(${x} ${y})"><g class="${cls}"><path d="M0 0H${w}V${w / 5.4}H0Z" fill="${C.rust}"/><path d="M0 ${w / 5.4}H${w}V${w / 2.7}H0Z" fill="#f5ecd4"/><path d="M0 ${w / 2.7}H${w}V${w / 1.8}H0Z" fill="${C.tunic}"/></g></g>`;
// A row of tall windows on a facade.
const windows = (x0, y, n, step, w = 12, h = 22, fill = WINDOW) => Array.from({ length: n }, (_, i) => `<path d="M${x0 + i * step} ${y + h}V${y + 5}Q${x0 + i * step + w / 2} ${y - 2} ${x0 + i * step + w} ${y + 5}V${y + h}Z" fill="${fill}"/>`).join('');
// A crown about 80 wide, standing on its origin.
const crown = (fill = C.gold) => `<path d="M-40 0V-14L-44 -46L-22 -26L0 -54L22 -26L44 -46L40 -14V0Z" fill="${fill}"/><path d="M-40 -8H40V0H-40Z" fill="#a8843a"/><circle cx="-44" cy="-48" r="5" fill="${fill}"/><circle cy="-56" r="5" fill="${fill}"/><circle cx="44" cy="-48" r="5" fill="${fill}"/><circle cy="-16" r="5" fill="${C.rust}"/><circle cx="-22" cy="-16" r="4" fill="${C.tunic}"/><circle cx="22" cy="-16" r="4" fill="${C.tunic}"/>`;
// A seated or standing person seen from the waist up, standing on (x, y).
const bust = (x, y, s, coat, skin, hair, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0V-36Q-22 -56 0 -56Q22 -56 22 -36V0Z" fill="${coat}"/><path d="M-6 -56L0 -46L6 -56Z" fill="#f5ecd4"/><circle cy="-70" r="14" fill="${skin}"/><path d="M-14 -72Q-15 -88 0 -88Q15 -88 14 -72Q8 -80 0 -80Q-8 -80 -14 -72Z" fill="${hair}"/>${extra}</g>`;
// A whole standing figure with its feet on (x, y).
function figure(x, y, s, { coat, skin, hair, legs = '#4a4038', dress = false, long = false, cane = false }) {
  const body = dress
    ? `<path d="M-8 -14v14M8 -14v14" stroke="${skin}" stroke-width="6" stroke-linecap="round"/><path d="M-26 -12L-14 -76Q0 -84 14 -76L26 -12Z" fill="${coat}"/>`
    : `<path d="M-11 -44h9v44h-9ZM2 -44h9v44h-9Z" fill="${legs}"/><path d="M-18 -40V-74Q-18 -86 0 -86Q18 -86 18 -74V-40Z" fill="${coat}"/>`;
  const hairBack = long ? `<path d="M-15 -100Q-17 -82 -12 -74H12Q17 -82 15 -100Z" fill="${hair}"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">${hairBack}${body}<path d="M-18 -76Q-28 -60 -24 -44M18 -76Q28 -60 24 -44" stroke="${coat}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-24" cy="-42" r="4.5" fill="${skin}"/><circle cx="24" cy="-42" r="4.5" fill="${skin}"/>${cane ? `<path d="M26 -42V0" stroke="${C.woodDark}" stroke-width="3"/>` : ''}<circle cy="-100" r="14" fill="${skin}"/><path d="M-14 -102Q-15 -118 0 -118Q15 -118 14 -102Q8 -110 0 -110Q-8 -110 -14 -102Z" fill="${hair}"/></g>`;
}

function binnenhof(id) {
  const p = `${slug}-${id}`;
  // The Ridderzaal: a gabled hall between two slim round towers, with a flag on the ridge.
  const tower = x => `<path d="M${x - 15} 440V262H${x + 15}V440Z" fill="${BRICK_DARK}"/><path d="M${x - 19} 264L${x} 204L${x + 19} 264Z" fill="${SLATE}"/>${windows(x - 4, 300, 1, 0, 8, 18)}${windows(x - 4, 360, 1, 0, 8, 18)}`;
  const hall = `${tower(282)}${tower(438)}
    <path d="M297 440V300L360 226L423 300V440Z" fill="${BRICK}"/><path d="M297 300L360 226L423 300" stroke="#e7d7b6" stroke-width="4" fill="none" stroke-dasharray="6 6"/>
    <circle cx="360" cy="300" r="20" fill="${WINDOW}"/><circle cx="360" cy="300" r="20" fill="none" stroke="${BRICK_DARK}" stroke-width="3"/><path d="M360 280V320M340 300H380" stroke="${BRICK_DARK}" stroke-width="2"/>
    ${windows(318, 340, 4, 22, 12, 44)}<path d="M346 440V408Q360 394 374 408V440Z" fill="#6e503b"/>
    <path d="M360 226V188" stroke="#5a4332" stroke-width="3"/>${flag(361, 188, 34)}`;
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van het Binnenhof in Den Haag aan de Hofvijver: bakstenen gebouwen, de Ridderzaal tussen twee torens met een Nederlandse vlag, het kleine Torentje aan het water, een fontein, zwanen en tulpen aan de oever">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#d4dcc6"/><stop offset="1" stop-color="#f3ebd4"/></linearGradient><linearGradient id="${p}-water" x2="0" y2="1"><stop stop-color="#8fae9e"/><stop offset="1" stop-color="#5f8a78"/></linearGradient><clipPath id="${p}-pond"><path d="M0 440H720V640H0Z"/></clipPath></defs>
  <path fill="url(#${p}-sky)" d="M0 0H720V760H0Z"/>
  <circle class="sun-glow" cx="580" cy="140" r="54" fill="#f7e3a8" opacity=".4"/><circle cx="580" cy="140" r="54" fill="#f7e3a8"/>
  ${cloud(170, 130, 1.4)}${cloud(430, 90, 1)}${cloud(650, 250, .8)}
  <g class="birds" stroke="#56705f" fill="none" stroke-width="2"><path class="bird" d="m200 210 9-5 9 5"/><path class="bird" d="m232 224 7-4 7 4"/></g>
  <g class="layer">${treeline(445, 360, 48, '#91ab86')}</g>
  <g class="layer">
    <path d="M-10 440V340L30 312H250L272 340V440Z" fill="${BRICK_DARK}"/><path d="M-10 342H272" stroke="${SLATE}" stroke-width="10"/>
    ${windows(6, 362, 10, 26, 12, 24)}${windows(6, 402, 10, 26, 12, 24)}
    <path d="M448 440V350L470 330H612L626 350V440Z" fill="${BRICK_DARK}"/><path d="M448 352H626" stroke="${SLATE}" stroke-width="10"/>
    ${windows(464, 370, 6, 26, 12, 24)}${windows(464, 406, 6, 26, 12, 22)}
    ${hall}
    <g transform="translate(662 0)"><path d="M-26 446V376L-18 368H18L26 376V446Z" fill="#c99a7c"/><path d="M-30 378L0 318L30 378Z" fill="${SLATE}"/><path d="M0 318V304" stroke="#5a4332" stroke-width="2"/><circle cy="302" r="3" fill="${C.gold}"/>${windows(-14, 388, 3, 11, 6, 16)}${windows(-14, 416, 3, 11, 6, 14)}</g>
  </g>
  <path fill="url(#${p}-water)" d="M0 440H720V640H0Z"/>
  <g opacity=".22"><path d="M-10 440H272V520H-10ZM448 440H626V512H448Z" fill="${BRICK_DARK}"/><path d="M297 440H423V560H297Z" fill="${BRICK}"/><path d="M267 440H297V600H267ZM423 440H453V600H423Z" fill="${BRICK_DARK}"/><path d="M636 446H688V520H636Z" fill="#c99a7c"/></g>
  <g class="ripples-back" stroke="#d7e4d2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"><path d="M40 470q20-8 40 0t40 0M380 462q20-8 40 0t40 0M560 492q20-8 40 0t40 0M240 548q20-8 40 0t40 0"/></g>
  <g class="ripples" stroke="#e4ecdc" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"><path d="M80 600q20-8 40 0t40 0t40 0M420 610q20-8 40 0t40 0M260 586q20-8 40 0t40 0M600 560q20-8 40 0t40 0"/></g>
  <g clip-path="url(#${p}-pond)"><ellipse class="glint" cx="-160" cy="500" rx="110" ry="5" fill="#fffbe0" opacity="0"/><ellipse class="glint" cx="-260" cy="574" rx="80" ry="4" fill="#fffbe0" opacity="0"/></g>
  <g class="layer"><ellipse cx="120" cy="520" rx="78" ry="16" fill="#6f9463"/><ellipse cx="120" cy="530" rx="84" ry="10" fill="#4f7766" opacity=".4"/>
    <g class="island-tree"><path d="M96 520V478M140 520V470" stroke="${C.woodDark}" stroke-width="6"/><circle cx="96" cy="466" r="24" fill="#5f8a5c"/><circle cx="140" cy="452" r="30" fill="#6f9463"/><circle cx="120" cy="474" r="18" fill="#7fa070"/></g></g>
  <g transform="translate(470 540)"><ellipse rx="40" ry="7" fill="#e4ecdc" opacity=".55"/><g class="spray" fill="#f4f7ee"><path d="M-4 0Q-6 -40 0 -78Q6 -40 4 0Z" opacity=".85"/><path d="M-2 -60Q-30 -66 -42 -24" stroke="#f4f7ee" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M2 -60Q30 -66 42 -24" stroke="#f4f7ee" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><circle cx="-44" cy="-14" r="3" opacity=".7"/><circle cx="44" cy="-14" r="3" opacity=".7"/><circle cy="-82" r="4" opacity=".8"/></g></g>
  ${[[300, 590, 1], [580, 612, -1]].map(([x, y, d]) => `<g transform="translate(${x} ${y})"><g class="swan"><g transform="scale(${d} 1)"><ellipse cx="0" cy="6" rx="34" ry="5" fill="#4f7766" opacity=".35"/><path d="M-26 0Q-30 -18 -8 -20H14Q30 -18 24 0Z" fill="#fbf8ee"/><path d="M-20 -8Q-6 -16 10 -10" stroke="#e8e2d0" stroke-width="3" fill="none"/><path d="M16 -14Q22 -34 18 -44Q16 -54 26 -54Q32 -52 34 -46L38 -44L32 -42Q24 -46 24 -40Q28 -26 22 -12Z" fill="#fbf8ee"/><circle cx="28" cy="-49" r="1.6" fill="${C.ink}"/></g></g></g>`).join('')}
  <path class="layer" d="M0 632Q180 610 360 628T720 618V760H0Z" fill="${C.sage}"/>
  <path d="M0 668Q220 648 400 666T720 660V760H0Z" fill="#6b8f63"/>
  <path d="M430 760Q470 700 560 676L720 664V760Z" fill="#e0d2a4"/>
  <g transform="translate(600 688)"><path d="M-4 0V-150H4V0Z" fill="#3e4a3e"/><path d="M-10 0H10V-10H-10Z" fill="#3e4a3e"/><path d="M-12 -150H12L8 -178H-8Z" fill="#3e4a3e"/><circle class="lamp-glow" cy="-162" r="20" fill="${C.glow}" opacity="0"/><path d="M-6 -152H6L4 -172H-4Z" fill="#f3d48a"/></g>
  ${[[60, 702, C.rust, -1], [86, 712, '#e0b060', -2.5], [112, 700, C.rust, -.6], [140, 714, '#e0b060', -3.4], [168, 704, '#c98f9d', -1.8], [196, 716, C.rust, -4]].map(([x, y, c, d]) => `<g class="tulip" style="--d:${d}s"><path d="M${x} ${y + 40}V${y}" stroke="${C.moss}" stroke-width="4"/><path d="M${x} ${y + 26}q-14-4-16-18q12 2 16 14Z" fill="${C.moss}"/><path d="M${x - 9} ${y - 2}Q${x - 10} ${y - 22} ${x - 4} ${y - 18}L${x} ${y - 26}L${x + 4} ${y - 18}Q${x + 10} ${y - 22} ${x + 9} ${y - 2}Q${x} ${y + 6} ${x - 9} ${y - 2}Z" fill="${c}"/></g>`).join('')}
  ${tuft(250, 724)}${tuft(330, 712)}${tuft(400, 736)}
  </svg>`;
}

function enlightenment() {
  const shields = [C.rust, C.tunic, C.olive, C.gold, '#c98f9d', C.sage, '#a28056'];
  const ring = shields.map((c, i) => {
    const a = Math.PI * (0.15 + i * 0.7 / 6), x = 360 - Math.cos(a) * 230, y = 400 + Math.sin(a) * 120;
    return `<path d="M${x.toFixed(0)} ${(y - 14).toFixed(0)}L360 ${380}" stroke="#bcb18d" stroke-width="2" stroke-dasharray="3 7"/><g class="m-bob" style="--d:${-i * 1.2}s"><path transform="translate(${x.toFixed(0)} ${y.toFixed(0)})" d="M-20 -26H20V0Q20 18 0 28Q-20 18 -20 0Z" fill="${c}"/><path transform="translate(${x.toFixed(0)} ${y.toFixed(0)})" d="M-20 -26H20V-18H-20Z" fill="#000" opacity=".12"/></g>`;
  }).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een opgerolde oorkonde met het jaartal 1798 onder een stralende zon, met daarboven een Nederlandse vlag. Zeven gekleurde wapenschildjes in een boog wijzen allemaal naar de oorkonde">
  ${backdrop('#e6e1c9', '#f3eedb')}
  <g transform="translate(360 150)"><g class="m-twinkle" style="--d:-1s">${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5})" d="M-5 -64L0 -104L5 -64Z" fill="#f2d98f"/>`).join('')}</g><circle r="52" fill="#f7e3a8"/><circle r="38" fill="#f9ecc4"/></g>
  <g transform="translate(360 210)"><path d="M0 0V-110" stroke="#5a4332" stroke-width="4"/><g class="m-sway" style="--d:-2s">${flag(2, -110, 70, 'tricolour')}</g></g>
  ${ring}
  <g transform="translate(360 330)">
    <ellipse cx="0" cy="104" rx="140" ry="12" fill="#775e48" opacity=".12"/>
    <path d="M-110 -70H110V80H-110Z" fill="#f4e9cc"/><path d="M-110 -70H110V-62H-110Z" fill="#e3d3ad"/>
    <rect x="-126" y="-84" width="22" height="178" rx="11" fill="#e3d3ad"/><rect x="104" y="-84" width="22" height="178" rx="11" fill="#e3d3ad"/>
    ${label(0, -26, 'GRONDWET', 20, '#6e5a3e')}${label(0, 6, '1798', 30, C.rust)}
    <path d="M-70 34H70M-70 50H50M-70 66H62" stroke="#c9b68c" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g transform="translate(520 470) rotate(28)"><path d="M0 0Q-8 -50 6 -110Q26 -60 4 0Z" fill="#f8f4e6"/><path d="M2 0L4 -100" stroke="#bcb18d" stroke-width="2"/></g>
  ${sparkle(180, 190, 1, -1)}${sparkle(560, 230, .8, -2.4)}
  </svg>`;
}

function kingdom() {
  const friends = [[170, C.gold, SKINS[0], C.hair], [230, '#a8843a', SKINS[3], '#d9d0bf'], [290, C.gold, SKINS[5], '#3b342e']];
  const commons = [[430, C.sage, SKINS[1], C.hair], [490, '#6f9463', SKINS[2], '#3b342e'], [550, C.sage, SKINS[4], '#8a6a4a']];
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een gouden troon met een kroon op een rood kussen. Voor de troon zitten links de Eerste Kamer, in goudkleurige jassen net als de koning, en rechts de Tweede Kamer. Een wetsvoorstel van de Tweede Kamer krijgt een stempel NEE">
  ${backdrop('#e8dccb', '#f4eadb')}
  <path d="M240 290H480L500 316H220Z" fill="#c9b08a"/><path d="M220 316H500V330H220Z" fill="#b39d73"/>
  <path d="M290 290V110Q290 70 360 70Q430 70 430 110V290Z" fill="${C.gold}"/><path d="M306 286V118Q306 88 360 88Q414 88 414 118V286Z" fill="#9e4f43"/>
  <path d="M276 290V196H306V290ZM414 290V196H444V290Z" fill="#a8843a"/><path d="M296 252H424V280H296Z" fill="${C.gold}"/>
  <g class="m-float"><ellipse cx="360" cy="236" rx="46" ry="12" fill="#b76e55"/><g transform="translate(360 226) scale(.8)">${crown()}</g></g>
  ${sparkle(318, 150, .8, -.5, '#f2d98f')}${sparkle(404, 128, .6, -2, '#f2d98f')}
  <path d="M130 478Q130 420 230 420Q330 420 330 478Z" fill="#c9a77d"/><path d="M390 478Q390 420 490 420Q590 420 590 478Z" fill="#a8b593"/>
  ${friends.map(([x, coat, skin, hair]) => bust(x, 452, .9, coat, skin, hair, `<g transform="translate(0 -96) scale(.24)">${crown('#e8c65a')}</g>`)).join('')}
  ${commons.map(([x, coat, skin, hair]) => bust(x, 452, .9, coat, skin, hair)).join('')}
  <path d="M130 476H330V500H130ZM390 476H590V500H390Z" fill="${C.woodDark}"/>
  ${label(230, 530, 'EERSTE KAMER', 15, '#7a5f3e')}${label(490, 530, 'TWEEDE KAMER', 15, '#4f6a4c')}
  <path d="M470 372Q410 330 370 360" stroke="#bcb18d" stroke-width="2" stroke-dasharray="3 7" fill="none"/>
  <g class="m-bob" style="--d:-1s"><g transform="translate(330 352) rotate(-8)"><path d="M-30 -36H30V36H-30Z" fill="#fbf6e6"/><path d="M-18 -18H18M-18 -6H18M-18 6H10" stroke="#c9b68c" stroke-width="3" stroke-linecap="round"/>${label(0, -24, 'WET', 9, '#8c7a5c')}
    <g transform="rotate(-14)"><rect x="-30" y="8" width="60" height="24" rx="3" fill="none" stroke="${C.rust}" stroke-width="3"/>${label(0, 27, 'NEE', 16, C.rust)}</g></g></g>
  <g transform="translate(232 380)"><path d="M-6 0H6V24H-6Z" fill="${C.woodDark}"/><path d="M-16 24H16V36H-16Z" fill="${C.rust}"/></g>
  </svg>`;
}

function torches() {
  const crowd = [[90, 590, .95], [150, 600, 1.05], [215, 585, .9], [280, 602, 1], [350, 590, 1.1], [420, 600, .95], [485, 588, 1.05], [550, 602, .9], [620, 592, 1]];
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avond in Den Haag: een paleis met zuilen en donkere ramen, behalve één verlicht raam waar de koning bezorgd naar buiten kijkt. Op het plein ervoor staan burgers met brandende fakkels">
  <rect width="720" height="650" fill="#34504a"/><circle cx="360" cy="315" r="223" fill="#3f5c54"/><g fill="none" stroke="#7d9488" opacity=".45"><circle cx="360" cy="315" r="247" stroke-dasharray="3 9"/></g>
  <circle cx="580" cy="110" r="34" fill="#f1e6c4"/><circle cx="594" cy="102" r="30" fill="#3f5c54" opacity=".9"/>
  ${[[120, 90, 0], [210, 140, -1.3], [470, 80, -2.2], [660, 190, -.7], [80, 220, -3]].map(([x, y, d]) => `<circle class="m-twinkle" style="--d:${d}s" cx="${x}" cy="${y}" r="2.5" fill="#f7efd4"/>`).join('')}
  <path d="M110 470V250H610V470Z" fill="#d9ccb0"/><path d="M100 252H620V236H100Z" fill="#c4b594"/>
  <path d="M260 236L360 176L460 236Z" fill="#cfc1a3"/><path d="M280 232L360 186L440 232Z" fill="#bfae8c"/>
  ${[270, 316, 404, 450].map(x => `<path d="M${x - 10} 470V252H${x + 10}V470Z" fill="#ece2cb"/>`).join('')}
  ${[140, 190, 520, 570].flatMap(x => [`<path d="M${x} 330V290H${x + 26}V330Z" fill="#2c403a"/>`, `<path d="M${x} 420V380H${x + 26}V420Z" fill="#2c403a"/>`]).join('')}
  <path d="M340 330V284H380V330Z" fill="#2c403a"/>
  <g><rect class="m-twinkle" style="--d:-1.5s" x="334" y="372" width="52" height="58" fill="#f3d48a" opacity=".5"/><path d="M342 430V380H378V430Z" fill="#f3d48a"/><g transform="translate(360 430) scale(.5)"><path d="M-22 0V-36Q-22 -56 0 -56Q22 -56 22 -36V0Z" fill="#6a5640"/><circle cy="-70" r="14" fill="#8a6e52"/><g transform="translate(0 -88) scale(.22)">${crown('#8a6a3a')}</g></g><path d="M360 380V430M342 404H378" stroke="#c4b594" stroke-width="3"/></g>
  <path d="M100 470H620V486H100Z" fill="#b8a986"/>
  <path d="M0 520Q360 490 720 520V650H0Z" fill="#2a3f39"/>
  ${crowd.map(([x, y, s], i) => {
    const up = i % 2 === 0;
    return `<g transform="translate(${x} ${y}) scale(${s})">${up ? `<path d="M14 -60L22 -128" stroke="#6e503b" stroke-width="5" stroke-linecap="round"/><g class="m-sway" style="--d:${-i * .7}s"><circle class="m-twinkle" style="--d:${-i * .5}s" cx="22" cy="-140" r="26" fill="#f3b45a" opacity=".35"/><path d="M22 -128Q8 -138 16 -152Q20 -146 22 -160Q30 -146 30 -138Q32 -130 22 -128Z" fill="#e8964f"/><path d="M22 -130Q16 -136 20 -144Q24 -138 26 -136Q26 -132 22 -130Z" fill="#f7d48a"/></g><path d="M12 -58Q18 -66 16 -74" stroke="#1f302b" stroke-width="10" stroke-linecap="round" fill="none"/>` : ''}<path d="M-22 0V-36Q-22 -58 0 -58Q22 -58 22 -36V0Z" fill="#1f302b"/><circle cy="-72" r="15" fill="#1f302b"/>${i % 3 === 1 ? '<path d="M-20 -80H20V-84H-20ZM-13 -84V-100H13V-84Z" fill="#1f302b"/>' : ''}</g>`;
  }).join('')}
  </svg>`;
}

function balance() {
  // The beam tips 12° clockwise around the pivot: the crown's pan rises, the parliament's pan sinks.
  const px = 360, py = 190, half = 190, a = 12 * Math.PI / 180;
  const L = [px - half * Math.cos(a), py - half * Math.sin(a)], R = [px + half * Math.cos(a), py + half * Math.sin(a)];
  const pan = ([x, y], drop, inner) => `<path d="M${x} ${y}L${x - 70} ${y + drop}M${x} ${y}L${x + 70} ${y + drop}" stroke="#8c7a5c" stroke-width="2.5"/><path d="M${x - 82} ${y + drop}H${x + 82}Q${x + 70} ${y + drop + 26} ${x} ${y + drop + 28}Q${x - 70} ${y + drop + 26} ${x - 82} ${y + drop}Z" fill="${C.gold}"/><g transform="translate(${x} ${y + drop})">${inner}</g>`;
  const parliament = `<path d="M-60 0V-46H60V0Z" fill="#c99a7c"/><path d="M-66 -46L0 -80L66 -46Z" fill="${SLATE}"/>${windows(-50, -36, 5, 22, 10, 20)}${bust(-40, 0, .55, C.sage, SKINS[1], C.hair)}${bust(0, 0, .55, '#6f9463', SKINS[3], '#3b342e')}${bust(40, 0, .55, C.sage, SKINS[2], '#3b342e')}`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een grote weegschaal. In de hoge schaal ligt een kleine kroon, in de lage, zware schaal staat het gebouw van de Tweede Kamer met drie ministers. Onderaan staat 1848 en ligt een rol met de nieuwe grondwet">
  ${backdrop('#e3e4cd', '#eff0de')}
  <ellipse cx="360" cy="512" rx="150" ry="14" fill="#775e48" opacity=".13"/>
  <path d="M352 490V${py}H368V490Z" fill="#8c6a4c"/><path d="M290 490Q360 452 430 490V510H290Z" fill="#8c6a4c"/>
  ${label(360, 502, '1848', 16, '#f7f1df')}
  <path d="M${L[0].toFixed(1)} ${L[1].toFixed(1)}L${R[0].toFixed(1)} ${R[1].toFixed(1)}" stroke="#6e503b" stroke-width="10" stroke-linecap="round"/>
  <circle cx="${px}" cy="${py}" r="12" fill="${C.gold}"/><path d="M${px} ${py - 12}L${px - 8} ${py - 34}H${px + 8}Z" fill="${C.gold}"/>
  ${pan(L.map(n => +n.toFixed(1)), 110, `<g transform="translate(0 -2) scale(.5)">${crown()}</g>`)}
  ${pan(R.map(n => +n.toFixed(1)), 110, parliament)}
  ${label(R[0], R[1] + 168, 'TWEEDE KAMER', 13, '#4f6a4c')}
  <g transform="translate(180 470) rotate(-6)"><rect x="-8" y="-20" width="140" height="40" rx="20" fill="#f4e9cc"/><circle cx="132" cy="0" r="20" fill="#e3d3ad"/><circle cx="-8" cy="0" r="20" fill="#e3d3ad"/>${label(62, 5, 'GRONDWET', 13, '#6e5a3e')}</g>
  <g class="m-float">${sparkle(250, 170, .9, -.4, C.gold)}${sparkle(600, 360, .7, -2.2)}</g>
  </svg>`;
}

function equality() {
  const people = [
    [140, .95, { coat: C.rust, skin: SKINS[2], hair: '#3b342e', dress: true, long: true }],
    [225, 1.05, { coat: C.tunic, skin: SKINS[0], hair: '#d9d0bf', cane: true }],
    [305, .78, { coat: C.olive, skin: SKINS[4], hair: C.hair }],
    [380, 1, { coat: '#c98f9d', skin: SKINS[3], hair: C.blond, dress: true, long: true }],
    [460, 1.08, { coat: C.sage, skin: SKINS[1], hair: '#3b342e' }],
    [545, .9, { coat: C.gold, skin: SKINS[5], hair: '#6b4a32', dress: true }],
  ];
  const years = [[150, '1848'], [290, '1917'], [430, '1919'], [570, '1983']];
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een open boek met Artikel 1 en een isgelijkteken zweeft boven zes heel verschillende mensen die naast elkaar op dezelfde lijn staan. Onderaan een tijdlijn met de jaartallen 1848, 1917, 1919 en 1983">
  ${backdrop('#e6dfcb', '#f3ecdb')}
  <g class="m-float"><g transform="translate(360 150)">
    <ellipse cy="76" rx="140" ry="10" fill="#775e48" opacity=".1"/>
    <path d="M0 -50Q-60 -70 -130 -56V58Q-60 44 0 64Z" fill="#fbf6e6"/><path d="M0 -50Q60 -70 130 -56V58Q60 44 0 64Z" fill="#f4ecd7"/><path d="M0 -50V64" stroke="#d8c9a6" stroke-width="3"/>
    ${label(-64, -20, 'ARTIKEL 1', 15, C.green)}<path d="M-108 0H-22M-108 16H-30M-108 32H-40" stroke="#cfc1a0" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M42 -6H90M42 14H90" stroke="${C.rust}" stroke-width="8" stroke-linecap="round"/>
  </g></g>
  ${people.map(([x, s, o]) => figure(x, 470, s, o)).join('')}
  <path d="M90 472H610" stroke="${C.sage}" stroke-width="4" stroke-linecap="round"/>
  <path d="M110 548H610" stroke="#bcb18d" stroke-width="3"/><path d="M600 538L620 548L600 558Z" fill="#bcb18d"/>
  ${years.map(([x, y], i) => `<circle cx="${x}" cy="548" r="9" fill="${i === 3 ? C.rust : C.sage}"/>${label(x, 584, y, 15)}`).join('')}
  ${sparkle(600, 120, .8, -1.6)}${sparkle(110, 210, .6, -3)}
  </svg>`;
}

function certificate() {
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een opengerolde oorkonde met de woorden voor Alex, een rood lakzegel met een hartje en een groen lint, naast een vaasje met tulpen">
  ${backdrop('#e8dcc8', '#f5ead6')}
  <ellipse cx="350" cy="512" rx="190" ry="16" fill="#775e48" opacity=".13"/>
  <g transform="translate(330 300) rotate(-4)">
    <path d="M-150 -150H150V170H-150Z" fill="#f6edd2"/><path d="M-150 -150H150V-140H-150Z" fill="#e6d6b0"/>
    <rect x="-168" y="-166" width="336" height="28" rx="14" fill="#e6d6b0"/><rect x="-168" y="160" width="336" height="28" rx="14" fill="#e6d6b0"/>
    <path d="M-120 -110H120V130H-120Z" fill="none" stroke="#c9b68c" stroke-width="2" stroke-dasharray="4 6"/>
    ${label(0, -66, 'OORKONDE', 18, '#8c7a5c')}${label(0, -20, 'voor Alex', 34, C.green)}
    <path d="M-80 16H80M-80 36H60M-80 56H70" stroke="#d6c59e" stroke-width="4" stroke-linecap="round"/>
    <path d="M38 88L28 150L48 136L60 156L66 92Z" fill="${C.sage}"/><path d="M62 88L80 146L60 136L52 156L42 92Z" fill="#6f9463"/>
    <circle cx="52" cy="96" r="30" fill="#a8473c"/><circle cx="52" cy="96" r="22" fill="${C.rust}"/>${heart(52, 94, .45, '#f5d9c8')}
  </g>
  <g transform="translate(560 500)">
    <path d="M-30 0Q-38 -40 -24 -70H24Q38 -40 30 0Z" fill="#a9bec4"/><path d="M-26 -70H26V-62H-26Z" fill="#8fa6ad"/>
    ${[[-18, -150, C.rust, -1], [0, -170, '#e0b060', -2.6], [18, -146, '#c98f9d', -.4]].map(([x, y, c, d]) => `<g class="m-sway" style="--d:${d}s"><path d="M${x * .3} -66Q${x * .6} ${(y - 66) / 2} ${x} ${y}" stroke="${C.moss}" stroke-width="4" fill="none"/><path d="M${x - 10} ${y + 2}Q${x - 11} ${y - 20} ${x - 4} ${y - 16}L${x} ${y - 26}L${x + 4} ${y - 16}Q${x + 11} ${y - 20} ${x + 10} ${y + 2}Q${x} ${y + 10} ${x - 10} ${y + 2}Z" fill="${c}"/></g>`).join('')}
  </g>
  <g class="m-float">${heart(150, 150, .5, '#c98f9d')}${heart(590, 170, .35, C.rust)}</g>
  ${sparkle(130, 420, .8, -1)}${sparkle(620, 300, .6, -2.5)}
  </svg>`;
}

export const hero = id => binnenhof(id);
export const chapter = i => [null, enlightenment, kingdom, torches, balance, equality][i]();
export const completion = () => certificate();
export const card = () => binnenhof('card');
