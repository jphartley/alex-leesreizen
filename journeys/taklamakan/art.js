// De Taklamakan artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
import { C, SKINS, backdrop, label, sparkle, heart, cloud, tuft } from '../../art-kit.js';

const slug = 'taklamakan';
const SAND = '#e7cd96', SAND_LIGHT = '#f0dcae', SAND_MID = '#d9b574', SAND_DARK = '#c99a5a', SAND_DEEP = '#b98a4c';
const FUR = '#c9a572', FUR_DARK = '#a9845a';
const ROOF = '#b76e55', WALL = '#d9b98c', WOOD = '#7a5f3e';

// A camel seen from the side, standing on its origin (its feet), about 95 tall, facing right.
// pack adds a rust blanket and a bundle on the humps; cls adds a class to the walking legs for GSAP.
function camel({ pack = true, blanket = ROOF } = {}) {
  return `<ellipse cx="2" cy="1" rx="38" ry="5" fill="#775e48" opacity=".14"/>
  <g class="camel-legs"><path d="M-22 -36V-2M-10 -36V-2M12 -36V-2M24 -36V-2" stroke="${FUR_DARK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M-26 -2h9M-14 -2h9M8 -2h9M20 -2h9" stroke="#8a6a46" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M-34 -52Q-44 -48 -44 -34" stroke="${FUR_DARK}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-44 -34l-3 8l7-1Z" fill="${C.hair}"/>
  <ellipse cy="-48" rx="36" ry="17" fill="${FUR}"/>
  <path d="M-8 -60Q-14 -86 -4 -86Q4 -86 2 -62Z" fill="${FUR}"/><path d="M6 -60Q4 -88 14 -86Q22 -84 20 -60Z" fill="${FUR}"/>
  ${pack ? `<path d="M-26 -64Q0 -72 26 -62L22 -42Q0 -36 -22 -42Z" fill="${blanket}"/><path d="M-22 -46Q0 -40 22 -46" stroke="${C.gold}" stroke-width="3" fill="none"/><rect x="-6" y="-92" width="22" height="14" rx="5" fill="${C.woodDark}"/>` : ''}
  <path d="M26 -52Q40 -62 36 -84Q36 -96 46 -98" stroke="${FUR}" stroke-width="11" fill="none" stroke-linecap="round"/>
  <ellipse cx="52" cy="-97" rx="13" ry="7.5" fill="${FUR}" transform="rotate(12 52 -97)"/><ellipse cx="60" cy="-94" rx="6" ry="4.5" fill="${FUR_DARK}"/>
  <circle cx="49" cy="-100" r="2" fill="${C.ink}"/><path d="M42 -104l-4-7l8 3Z" fill="${FUR_DARK}"/>`;
}

// An explorer in a khaki coat and a pith helmet, standing on his origin, facing right, pointing ahead.
function explorer() {
  return `<ellipse rx="22" ry="5" fill="#775e48" opacity=".14"/>
  <path d="M-8 -40V-6M8 -40V-6" stroke="#6b5a48" stroke-width="9" stroke-linecap="round"/><path d="M-14 -7h13v7h-13ZM1 -7h15v7H1Z" fill="#4a392c"/>
  <path d="M-15 -80Q0 -88 15 -80L19 -36H-19Z" fill="#b9a77a"/><path d="M-19 -50h38" stroke="${C.woodDark}" stroke-width="5"/>
  <path d="M-14 -76L-24 -54" stroke="#b9a77a" stroke-width="8" stroke-linecap="round"/><circle cx="-25" cy="-52" r="4.5" fill="${SKINS[0]}"/>
  <path d="M14 -76L34 -84" stroke="#b9a77a" stroke-width="8" stroke-linecap="round"/><circle cx="37" cy="-85" r="4.5" fill="${SKINS[0]}"/>
  <circle cy="-96" r="13" fill="${SKINS[0]}"/><circle cx="6" cy="-96" r="1.8" fill="${C.ink}"/><path d="M4 -90q3 2 6 0" stroke="${C.ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <path d="M-14 -102Q0 -130 14 -102Q22 -102 24 -98Q0 -94 -24 -98Q-22 -102 -14 -102Z" fill="#f4e9cc"/><path d="M-14 -102H14" stroke="${C.woodDark}" stroke-width="2.5"/>`;
}

// A poplar tree, bare and dead, standing on (x, y), h tall: a trunk with two broken branches.
const deadPoplar = (x, y, h, k = 1) => `<g transform="translate(${x} ${y})"><path d="M0 0L-2 ${-h}" stroke="#7a6249" stroke-width="${5 * k}" stroke-linecap="round"/><path d="M-1 ${-h * .55}L${14 * k} ${-h * .8}M-2 ${-h * .75}L${-12 * k} ${-h * .95}" stroke="#7a6249" stroke-width="${3 * k}" stroke-linecap="round"/></g>`;

// A small green tree or shrub standing on (x, y), r wide.
const shrub = (x, y, r, fill = C.sage) => `<g transform="translate(${x} ${y})"><path d="M0 0V${-r * .9}" stroke="${C.woodDark}" stroke-width="${Math.max(1.5, r * .22)}"/><circle cy="${-r * 1.2}" r="${r}" fill="${fill}"/><circle cx="${r * .45}" cy="${-r * 1.5}" r="${r * .6}" fill="${C.moss}"/></g>`;

// A palm tree standing on (x, y), h tall.
const palm = (x, y, h, lean = 0) => `<g transform="translate(${x} ${y})"><path d="M0 0Q${lean} ${-h / 2} ${lean * 1.5} ${-h}" stroke="${WOOD}" stroke-width="6" fill="none" stroke-linecap="round"/><g transform="translate(${lean * 1.5} ${-h})">${[-50, -15, 18, 50].map(a => `<path transform="rotate(${a})" d="M0 0Q18 -28 48 -14Q24 -10 0 0Z" fill="#4f7766"/><path transform="scale(-1 1) rotate(${a})" d="M0 0Q18 -28 48 -14Q24 -10 0 0Z" fill="#5c8a72"/>`).join('')}</g></g>`;

// Ripple lines on a dune: a few thin curved strokes.
const ripples = (x, y, w, n = 3, op = .35) => `<g fill="none" stroke="#a97f45" stroke-width="2" stroke-linecap="round" opacity="${op}">${Array.from({ length: n }, (_, i) => `<path d="M${x + i * 14} ${y + i * 9}q${w / 4} -7 ${w / 2} 0t${w / 2} 0"/>`).join('')}</g>`;

function desert(id) {
  const p = `${slug}-${id}`;
  const rays = Array.from({ length: 14 }, (_, i) => `<path transform="rotate(${i * 360 / 14})" d="M-5 -98L0 -140L5 -98Z" fill="#f4dba0"/>`).join('');
  const caravan = [[250, 574, .62], [330, 582, .62], [410, 580, .62]].map(([x, y, k], i) => `<g class="camel-bob" style="--d:${i}"><g transform="translate(${x} ${y}) scale(${k})">${camel({ pack: i !== 2, blanket: i === 1 ? C.tunic : ROOF })}</g></g>`).join('');
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van de Taklamakan: golvende zandduinen onder een grote zachtgele zon, met in de verte witte bergtoppen. Een karavaan van drie kamelen met dekens trekt langs de rand van een duin, en de wind blaast zand van de duinkammen">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#f3d9a4"/><stop offset=".5" stop-color="#f8e8c4"/><stop offset="1" stop-color="#f8f0da"/></linearGradient></defs>
  <path fill="url(#${p}-sky)" d="M0 0H720V760H0Z"/>
  <g transform="translate(500 240)"><circle class="sun-glow" r="140" fill="#f7d98f" opacity=".35"/><g class="sun-rays">${rays}</g><circle r="86" fill="#f0c06a"/><circle r="70" fill="#f7d88a"/></g>
  ${cloud(120, 150, 1.4)}${cloud(620, 90, .9)}${cloud(300, 80, .7)}
  <g class="layer"><path d="M-20 470L70 400L120 430L200 360L270 440L350 410L420 450L520 390L600 440L680 400L760 450V520H-20Z" fill="#b9c6c4"/><path d="M200 360L228 396L204 392L190 400Z" fill="#f7f5ed"/><path d="M70 400L92 418L74 418L60 410Z" fill="#f7f5ed"/><path d="M520 390L546 420L526 416L508 424Z" fill="#f7f5ed"/><path d="M-20 470Q200 450 380 475T760 470V520H-20Z" fill="#d6cdb4" opacity=".7"/></g>
  <g class="layer"><path class="dune-back" d="M-20 520Q120 450 260 500T520 480T760 500V760H-20Z" fill="${SAND_LIGHT}"/><path d="M260 500Q330 520 400 560L520 560Q560 500 520 480Q400 490 330 506Z" fill="${SAND}" opacity=".7"/>${ripples(40, 520, 80, 3)}${ripples(440, 505, 80, 2)}</g>
  <g class="layer"><path d="M-20 590Q160 520 320 580T620 560T760 590V760H-20Z" fill="${SAND}"/><path d="M320 580Q400 600 470 650L620 650Q660 580 620 560Q500 570 400 590Z" fill="${SAND_MID}" opacity=".6"/>${ripples(60, 596, 90, 3)}${ripples(500, 580, 90, 3)}</g>
  <g class="caravan">${caravan}</g>
  <g class="sand-wisps" fill="none" stroke="#f7ecc9" stroke-width="3" stroke-linecap="round" opacity=".7"><path class="sand-wisp" d="M60 548q30-8 60 0t60 0"/><path class="sand-wisp" d="M470 536q34-8 68 0t68 0"/><path class="sand-wisp" d="M180 520q24-6 48 0t48 0"/><path class="sand-wisp" d="M600 600q30-8 60 0t60 0"/></g>
  <g class="layer"><path d="M-20 680Q200 610 400 668T760 650V760H-20Z" fill="${SAND_MID}"/><path d="M-20 680Q100 640 200 650Q120 700 -20 720Z" fill="${SAND_DARK}" opacity=".5"/>${ripples(280, 700, 110, 3)}</g>
  <g class="layer"><path d="M-20 736Q240 690 470 736T760 722V760H-20Z" fill="${SAND_DARK}"/></g>
  ${tuft(90, 716, '#9a8f58')}${tuft(610, 732, '#9a8f58')}
  ${sparkle(330, 190, .9, -1, '#d8a35c')}${sparkle(190, 300, .6, -2.2, '#d8a35c')}${sparkle(620, 340, .7, -.5, '#d8a35c')}
  </svg>`;
}

function silkRoad() {
  const peak = (x, y, w, h) => `<path d="M${x - w} ${y}L${x} ${y - h}L${x + w} ${y}Z" fill="#b9c6c4"/><path d="M${x} ${y - h}L${x + w * .3} ${y - h * .62}L${x - w * .1} ${y - h * .66}Z" fill="#f7f5ed"/>`;
  const oasis = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#8fb27d"/><circle cx="${x}" cy="${y}" r="17" fill="none" stroke="#6f9463" stroke-width="2"/><g transform="translate(${x} ${y + 6}) scale(.45)">${palm(0, 0, 40, 6)}</g>`;
  const route = 'stroke="#a28056" stroke-width="3.5" stroke-dasharray="3 11" stroke-linecap="round" fill="none"';
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een kaart van de Taklamakan als zandkleurige ovaal in het midden. Twee stippellijnen lopen eromheen: de noordtak en de zuidtak van de Zijderoute. Langs beide routes liggen groene oases met palmen, namelijk Kashgar, Kuqa, Khotan en Dunhuang, en op elke route loopt een kameel. Boven en onder staan bergtoppen">
  ${backdrop('#e6e4cf', '#f3efdc')}
  ${peak(270, 166, 40, 50)}${peak(350, 156, 46, 62)}${peak(440, 164, 40, 52)}${peak(280, 512, 44, 56)}${peak(360, 520, 48, 66)}${peak(450, 514, 42, 54)}
  <ellipse cx="360" cy="315" rx="152" ry="78" fill="${SAND}"/><ellipse cx="360" cy="315" rx="152" ry="78" fill="none" stroke="#c9a76a" stroke-width="3" stroke-dasharray="4 7"/>
  ${ripples(250, 290, 70, 3)}${ripples(380, 330, 70, 3)}
  ${label(360, 322, 'TAKLAMAKAN', 20, '#7a5f3e')}
  <path d="M150 300Q210 200 360 200Q510 200 570 300" ${route}/><path d="M150 330Q210 430 360 430Q510 430 570 330" ${route}/>
  ${oasis(150, 315)}${oasis(232, 225)}${oasis(232, 405)}${oasis(570, 315)}
  ${label(150, 356, 'KASHGAR', 15, '#7a5f3e')}${label(208, 230, 'KUQA', 15, '#7a5f3e', 'end')}${label(232, 444, 'KHOTAN', 15, '#7a5f3e')}${label(570, 352, 'DUNHUANG', 15, '#7a5f3e')}
  ${label(360, 224, 'NOORD', 14, '#8a7a58')}${label(360, 412, 'ZUID', 14, '#8a7a58')}
  <g class="m-bob" style="--d:-1s"><g transform="translate(304 206) scale(.4)">${camel()}</g></g>
  <g class="m-bob" style="--d:-3s"><g transform="translate(418 428) scale(.4)">${camel({ blanket: C.tunic })}</g></g>
  ${sparkle(130, 160, .7, -1)}${sparkle(600, 170, .6, -2.4)}${sparkle(160, 500, .6, -1.7)}
  </svg>`;
}

function buriedCity() {
  const ruin = `<path d="M470 470V400H500V420H530V396H560V470Z" fill="${WALL}"/><path d="M500 470V440Q515 424 530 440V470Z" fill="#8a6a46"/><path d="M470 400H500V408H470Z" fill="#c4a374"/><path d="M530 396H560V404H530Z" fill="#c4a374"/>`;
  const stupa = `<path d="M590 470Q590 420 620 410Q650 420 650 470Z" fill="#d6c298"/><path d="M594 450Q620 456 646 450" stroke="#b99a6c" stroke-width="3" fill="none"/><path d="M618 410V388" stroke="${C.gold}" stroke-width="3"/><circle cx="618" cy="384" r="5" fill="${C.gold}"/>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een stad onder het zand: tussen hoge duinen steken de bovenkant van lemen muren en een bolvormige stoepa uit het zand, naast rijen dode populieren. Links staat een ontdekkingsreiziger met een tropenhelm bij zijn kameel, en rechts wijst hij naar de ruïnes. Onderaan staan de woorden Dandan Oilik en 1896">
  ${backdrop('#eadfc6', '#f6edd6')}
  <path d="M0 440Q160 400 330 430T720 420V650H0Z" fill="${SAND_LIGHT}"/>
  ${deadPoplar(330, 486, 84)}${deadPoplar(352, 490, 62, .9)}${deadPoplar(696, 492, 70)}
  <g transform="translate(-372 -262) scale(1.6)">${ruin}${stupa}</g>
  <g class="m-drift" style="--d:-2s" opacity=".5"><path d="M60 360q60-12 120 0t120 0" stroke="#f7ecc9" stroke-width="5" fill="none" stroke-linecap="round"/></g>
  <path d="M-20 520Q120 470 260 510Q360 480 470 470Q540 500 620 480Q700 470 740 500V650H-20Z" fill="${SAND}"/>
  <path d="M450 650Q500 560 600 540Q680 530 740 560V650Z" fill="${SAND_MID}"/>${ripples(60, 560, 90, 3)}${ripples(480, 590, 90, 3)}
  <path d="M-20 600Q200 560 420 610T740 600V650H-20Z" fill="${SAND_DARK}"/>
  <g class="m-bob" style="--d:-1.5s"><g transform="translate(130 556) scale(1.5)">${camel()}</g></g>
  <g transform="translate(310 570) scale(1.35)">${explorer()}</g>
  ${label(360, 620, 'DANDAN OILIK', 20, '#5a4332')}${label(360, 640, '1896', 15, C.rust)}
  ${sparkle(520, 330, .8, -1, C.gold)}${sparkle(160, 330, .6, -2.2, C.gold)}${sparkle(640, 300, .6, -.4, C.gold)}
  </svg>`;
}

function sandAndRoad() {
  const roadL = t => 352 + 48 * t, roadR = t => 368 + 192 * t;
  const strips = Array.from({ length: 6 }, (_, i) => {
    const t = (i + .5) / 6, y = 430 + 220 * t, r = 4 + 12 * t;
    return `${shrub(roadL(t) - 10 - 14 * t, y, r)}${shrub(roadR(t) + 10 + 14 * t, y, r)}`;
  }).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Links staat een lemen huis waarvan de deur half onder het zand verdwijnt, met een veld dat half bedekt is door een duin. Rechts loopt een grijze weg door de duinen naar de horizon, met aan beide kanten een rij groene struiken en een klein pompstation. Boven de horizon hangt een gele zandstorm">
  ${backdrop('#e8dcc8', '#f4e9d4')}
  <g class="m-drift" style="--d:-1s"><path d="M-40 250Q80 190 200 240T440 230T760 240V430H-40Z" fill="#d9bb86" opacity=".7"/><path d="M-40 300Q120 260 260 300T520 290T760 300V430H-40Z" fill="#cfae75" opacity=".6"/></g>
  <path d="M-20 430Q180 400 360 430T760 420V650H-20Z" fill="${SAND_LIGHT}"/>
  <path d="M-20 470Q160 450 330 480T760 460V650H-20Z" fill="${SAND}"/>
  <path d="M352 430L368 430L560 650L400 650Z" fill="#8c8a82"/><path d="M360 430L384 650" stroke="#f1ead2" stroke-width="3" stroke-dasharray="8 12"/>
  ${strips}
  <g transform="translate(486 520)"><path d="M0 0V-20H26V0Z" fill="#f1e8cf"/><path d="M-4 -20L13 -34L30 -20Z" fill="${ROOF}"/><rect x="9" y="-12" width="8" height="12" fill="#7a5f3e"/></g>
  ${label(636, 604, '552 KM', 18, '#5a4332')}
  <g><rect x="50" y="392" width="170" height="142" fill="${WALL}"/><path d="M42 392H228L218 378H52Z" fill="#b99a6c"/><rect x="72" y="418" width="34" height="30" fill="#8a6a46"/><path d="M72 418h34M89 418v30" stroke="#5a4332" stroke-width="2.5"/>
    <path d="M128 534V448Q154 428 180 448V534Z" fill="#6e503b"/></g>
  <path d="M-20 650V560Q60 520 120 532Q170 482 250 520Q330 540 420 580V650Z" fill="${SAND_MID}"/><path d="M-20 650V600Q100 570 220 590T440 620V650Z" fill="${SAND_DARK}"/>
  ${ripples(40, 600, 80, 3)}
  <g stroke="${WOOD}" stroke-width="5" stroke-linecap="round"><path d="M14 580V560M48 570V550M82 566V546"/></g>
  <g class="m-drift" style="--d:-3s" opacity=".6"><path d="M160 560q30-8 60 0t60 0" stroke="#f7ecc9" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  ${sparkle(120, 300, .7, -1, C.gold)}${sparkle(610, 340, .6, -2.1, C.gold)}
  </svg>`;
}

function greenBelt() {
  const cx = 360, cy = 300, rx = 176, ry = 118;
  const items = Array.from({ length: 30 }, (_, k) => {
    const a = k / 30 * Math.PI * 2, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    if (k % 6 === 3) return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI + 90).toFixed(0)})"><rect x="-10" y="-5" width="20" height="10" rx="1.5" fill="#6f8aa3"/><path d="M-10 0h20M0 -5v10" stroke="#e8efe6" stroke-width="1"/></g>`;
    const r = 8 + (k % 3);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${k % 2 ? C.sage : C.green}"/><circle cx="${(x + 2).toFixed(1)}" cy="${(y - 2).toFixed(1)}" r="${(r * .45).toFixed(1)}" fill="${C.olive}"/>`;
  }).join('');
  const wind = (x, y, rot) => `<g class="m-drift" style="--d:${-x / 100}s"><g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-30 0q15-8 30 0t30 0" stroke="#a28056" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="3 8"/><path d="M26 -6l8 6l-8 6" stroke="#a28056" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>`;
  const legend = [
    [170, 'POPULIER', `<circle cy="-26" r="14" fill="${C.sage}"/><path d="M0 -12V6" stroke="${C.woodDark}" stroke-width="4"/>`],
    [300, 'WILG', `<path d="M0 6V-14M0 -8L-12 -26M0 -10L12 -28M0 -14L2 -34" stroke="${C.rust}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`],
    [430, 'SAXAUL', `<path d="M-4 6Q-14 -10 -6 -18M4 6Q16 -8 8 -22M0 6Q-2 -14 2 -26" stroke="${C.moss}" stroke-width="5" fill="none" stroke-linecap="round"/>`],
    [560, 'ZONNEPANEEL', `<path d="M-18 -4l6 -16h30l-6 16Z" fill="#6f8aa3"/><path d="M-4 -4v8" stroke="#8a7a58" stroke-width="3"/>`],
  ].map(([x, name, icon]) => `<g transform="translate(${x} 556)">${icon}</g>${label(x, 590, name, 12, '#7a5f3e')}`).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een kaart van bovenaf: de Taklamakan als zandkleurige ovaal in het midden, omringd door een ring van groene bomen en blauwe zonnepanelen. Gestippelde windpijlen vanaf de buitenkant worden bij de groene ring tegengehouden. Bovenaan staat 3000 kilometer, en onderaan staan een populier, een wilg, een saxaul en een zonnepaneel">
  ${backdrop('#e6e4cf', '#f1ecd8')}
  <ellipse cx="${cx}" cy="${cy}" rx="${rx - 22}" ry="${ry - 20}" fill="${SAND}"/>${ripples(250, 270, 80, 3)}${ripples(370, 320, 80, 3)}
  ${label(cx, cy + 8, 'TAKLAMAKAN', 20, '#7a5f3e')}
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#bcd0a2" stroke-width="30" opacity=".6"/>
  ${items}
  ${wind(120, 150, 28)}${wind(600, 150, -28)}${wind(110, 450, -28)}${wind(610, 450, 28)}
  ${label(cx, 140, '3000 KM', 24, C.green)}
  ${legend}
  ${sparkle(90, 300, .7, -1)}${sparkle(640, 290, .6, -2.3)}
  </svg>`;
}

function gift() {
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een kameel met een rood kleed staat bij een kleine oase met een palm en een vijver, tussen zandduinen. Boven hem hangt een lint met de woorden voor Alex, omringd door hartjes en sterretjes">
  ${backdrop('#e8dcc8', '#f5ead6')}
  <g transform="translate(360 150)"><path d="M-150 -26H150L128 0L150 26H-150L-128 0Z" fill="${C.rust}"/><path d="M-150 -26H-170L-150 0L-170 26H-150Z" fill="#a8473c" opacity=".6"/>${label(0, 9, 'VOOR ALEX', 26, '#fbf6e6')}</g>
  <path d="M-20 520Q140 440 300 500T720 480V650H-20Z" fill="${SAND_LIGHT}"/><path d="M-20 580Q200 520 400 580T740 560V650H-20Z" fill="${SAND}"/>
  <ellipse cx="520" cy="560" rx="80" ry="16" fill="#9cc4b8"/><ellipse cx="520" cy="558" rx="64" ry="11" fill="#b9d8cc"/>
  ${palm(580, 552, 120, 14)}${palm(470, 548, 90, -10)}${tuft(440, 560, '#6f9463')}${tuft(610, 562, '#6f9463')}
  <g class="m-float"><g transform="translate(260 540) scale(2)">${camel()}</g></g>
  <g class="m-float">${heart(130, 300, .6, '#c98f9d')}${heart(610, 310, .45, C.rust)}${heart(180, 400, .35, C.rust)}${heart(560, 250, .4, '#c98f9d')}</g>
  ${sparkle(120, 220, .9, -1)}${sparkle(610, 200, .8, -2.4)}${sparkle(330, 250, .6, -.5)}
  </svg>`;
}

export const hero = id => desert(id);
export const chapter = i => [null, silkRoad, buriedCity, sandAndRoad, greenBelt][i]();
export const completion = () => gift();
export const card = () => desert('card');
