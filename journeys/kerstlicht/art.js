// Het terugkerende licht artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
import { C, backdrop, label, sparkle, heart } from '../../art-kit.js';

const slug = 'kerstlicht';
const SNOW = '#f6f3ea', BARK = '#6e5844', WARM = '#f3d48a', STONE = '#85836f', STONE_DARK = '#6d6b5c';

// A sun disc with a ring of rays; the rays twinkle when cls is set.
const rays = (n, inner, outer, fill, cls = 'm-twinkle', d = 0) => `<g class="${cls}" style="--d:${d}s">${Array.from({ length: n }, (_, i) => `<path transform="rotate(${(i * 360 / n).toFixed(1)})" d="M-4 -${inner}L0 -${outer}L4 -${inner}Z" fill="${fill}"/>`).join('')}</g>`;
const sun = (x, y, r, { fill = '#f6d68a', core = '#fae6b0', ray = '#f2d98f', n = 12, d = 0 } = {}) => `<g transform="translate(${x} ${y})">${rays(n, r + 4, r * 1.75, ray, 'm-twinkle', d)}<circle r="${r}" fill="${fill}"/><circle r="${r * .7}" fill="${core}"/></g>`;
// A five-pointed star of radius r on (x, y).
const star = (x, y, r, fill = C.yellow, cls = 'm-twinkle', d = 0) => {
  const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .45 : r; return `${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`; });
  return `<path class="${cls}" style="--d:${d}s" d="M${pts.join('L')}Z" fill="${fill}"/>`;
};
// A full circle as path data, so two circles can make a ring with fill-rule evenodd.
const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

// A child in a winter coat on a swing seat, seen from the side and facing right; the seat is the origin.
const swingChild = () => `
  <path d="M-12 0Q-14 -22 -8 -38Q0 -44 8 -38Q12 -20 10 0Z" fill="${C.tunic}"/>
  <path d="M-4 -8H22V2H-4Z" fill="#4a4038"/><path d="M16 -8L26 -8L34 16L24 16Z" fill="#4a4038"/><path d="M23 14H39Q41 20 36 20H23Z" fill="#3b342e"/>
  <path class="scarf-tail" d="M-6 -40L-24 -34L-22 -28L-4 -34Z" fill="${C.yellow}"/><path d="M-8 -42H8V-36H-8Z" fill="${C.yellow}"/>
  <circle cy="-50" r="10" fill="${C.skin}"/><circle cx="7" cy="-48" r="1.4" fill="${C.ink}"/>
  <path d="M-10 -51Q-11 -64 0 -64Q11 -64 10 -51Z" fill="${C.rust}"/><path d="M-11 -53H11V-49H-11Z" fill="#9c5a46"/><circle cx="-2" cy="-66" r="4" fill="${C.cream}"/>`;

function midwinter(id) {
  const p = `${slug}-${id}`;
  const stars = [[60, 40, 1.6], [130, 92, 1.2], [210, 30, 1.4], [300, 70, 1], [420, 36, 1.5], [520, 82, 1.1], [610, 30, 1.3], [684, 96, 1], [90, 168, 1], [650, 176, 1.2], [250, 150, .9], [470, 150, .9]];
  const flakes = Array.from({ length: 22 }, (_, i) => `<circle class="flake" cx="${(i * 97 + 40) % 720}" cy="${(i * 151 + 30) % 700}" r="${(1.4 + (i % 3) * .6).toFixed(1)}" fill="#fbf9f2" opacity=".85"/>`).join('');
  const steps = [[580, 566], [546, 570], [510, 573], [474, 575], [438, 576], [402, 576], [366, 575], [330, 573]].map(([x, y], i) => `<ellipse cx="${x + (i % 2 ? 7 : -7)}" cy="${y}" rx="6" ry="3" fill="#dfe0d6"/>`).join('');
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een winteravond: de zon staat laag boven besneeuwde velden, met twee stippellijnen voor de baan van de zon in juni en in december. Links schommelt een kind aan een kale boom, rechts staat een boerderij met verlichte ramen en een rokende schoorsteen">
  <defs><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#58707f"/><stop offset=".35" stop-color="#8e9c96"/><stop offset=".56" stop-color="#dcbd98"/><stop offset=".63" stop-color="#f1d3a6"/><stop offset="1" stop-color="#f3dcb8"/></linearGradient></defs>
  <path fill="url(#${p}-sky)" d="M0 0H720V760H0Z"/>
  ${stars.map(([x, y, r]) => `<circle class="star-dot" cx="${x}" cy="${y}" r="${r}" fill="#fbf3dc" opacity=".6"/>`).join('')}
  <path d="M30 478Q360 -250 690 478" stroke="#f7ecd0" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" fill="none" opacity=".55"/>
  <path d="M180 478Q360 300 540 478" stroke="#fff1cf" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round" fill="none" opacity=".9"/>
  ${label(360, 102, 'JUNI', 12, '#f3ead2')}${label(360, 380, 'DECEMBER', 12, '#fff6df')}
  <g transform="translate(486 434)"><circle class="sun-glow" r="64" fill="#f9e2a6" opacity=".35"/><g class="sun-rays" opacity="0">${Array.from({ length: 14 }, (_, i) => `<path transform="rotate(${(i * 360 / 14).toFixed(1)})" d="M-5 -38L0 -92L5 -38Z" fill="#fbe7b4"/>`).join('')}</g><circle r="28" fill="#f6d68a"/><circle r="20" fill="#fae6b0"/></g>
  <path class="layer" d="M-10 486Q90 452 200 470T420 462T620 458T730 470V520H-10Z" fill="#a3ab9c"/>
  <g class="layer"><path d="M-20 500V484${Array.from({ length: 14 }, (_, k) => `q13 ${-(16 + (k * 37) % 22)} 26 0`).join('')}V500Z" fill="#7f9386"/><path d="M590 500V486${Array.from({ length: 6 }, (_, k) => `q13 ${-(14 + (k * 29) % 20)} 26 0`).join('')}V500Z" fill="#7f9386"/></g>
  <path class="layer" d="M-10 500Q160 486 340 498T730 492V760H-10Z" fill="#e9e6da"/>
  <g class="layer" transform="translate(604 540)">
    <path d="M24 -78V-106H38V-66Z" fill="#8c5e4c"/><g fill="#eef0e8">${[0, 1, 2].map(i => `<circle class="puff" cx="31" cy="${-114 - i * 4}" r="${7 + i * 2}" opacity=".6"/>`).join('')}</g>
    <path d="M-50 0V-46H50V0Z" fill="#a8705a"/><path d="M-62 -44L0 -96L62 -44Z" fill="#5d6b62"/>
    <path d="M-36 -74L0 -96L36 -74Q18 -68 0 -76Q-18 -68 -36 -74Z" fill="${SNOW}"/><path d="M-62 -44L-56 -50H56L62 -44Z" fill="${SNOW}"/>
    <path class="lit" d="M-38 -34h18v18h-18ZM20 -34h18v18h-18Z" fill="${WARM}"/><path d="M-29 -34v18M-38 -25h18M29 -34v18M20 -25h18" stroke="#8c5e4c" stroke-width="2"/>
    <path d="M-8 0V-26h16V0Z" fill="#6e503b"/><path d="M-60 2Q0 -8 60 2V8H-60Z" fill="${SNOW}"/>
  </g>
  <path d="M-10 560Q200 540 420 556T730 548V760H-10Z" fill="#f3f0e6"/>
  <g opacity=".7"><ellipse class="glint" cx="420" cy="590" rx="70" ry="4" fill="#fffbe8" opacity="0"/><ellipse class="glint" cx="560" cy="620" rx="50" ry="3" fill="#fffbe8" opacity="0"/><ellipse class="glint" cx="300" cy="640" rx="60" ry="3" fill="#fffbe8" opacity="0"/></g>
  ${steps}
  <path d="M116 690L124 520Q126 430 118 360L134 358Q142 440 142 520L150 690Z" fill="${BARK}"/>
  <path d="M134 400Q220 370 330 352L332 360Q226 382 140 414Z" fill="${BARK}"/><path d="M124 384Q100 322 70 290L77 285Q110 316 134 374Z" fill="${BARK}"/>
  <path d="M300 357L322 334M200 386L210 362M96 316L84 300M128 360L150 320" stroke="${BARK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M146 398Q224 370 330 351M74 287Q104 312 126 356" stroke="${SNOW}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="258" cy="560" rx="48" ry="6" fill="#dfe0d6"/>
  <g class="swing">
    <g transform="translate(258 515)"><path d="M-16 -3H16V4H-16Z" fill="${C.woodDark}"/>${swingChild()}<path d="M-2 -150V-3M2 -150V-3" stroke="#7a5f3e" stroke-width="2"/><path d="M2 -34Q10 -28 2 -24" stroke="${C.tunicDark}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="2" cy="-24" r="3" fill="${C.skin}"/></g>
  </g>
  <path d="M-10 616Q240 594 480 612T730 606V760H-10Z" fill="#b9c4bd"/>
  <path d="M-10 652Q260 630 500 648T730 642V760H-10Z" fill="#8fa198"/>
  <path d="M-10 704Q300 688 560 702T730 698V760H-10Z" fill="#76897f"/>
  ${[[60, 656], [200, 676], [520, 662], [660, 680]].map(([x, y]) => `<path d="M${x - 10} ${y}l4-20 5 14 4-22 5 20 5-12 2 20Z" fill="#8c845c"/>`).join('')}
  ${flakes}
  </svg>`;
}

function stones() {
  const p = `${slug}-stones`;
  const stone = (x, y, w, h, fill = STONE) => `<path d="M${x} ${y}V${y - h + 5}Q${x} ${y - h} ${x + 5} ${y - h}H${x + w - 5}Q${x + w} ${y - h} ${x + w} ${y - h + 5}V${y}Z" fill="${fill}"/>`;
  const lintel = (x, y, w, h) => `<path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="${STONE_DARK}"/>`;
  const person = (x, y, s, fill = '#5f5a50', arm = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0L-8 -40Q0 -48 8 -40L12 0Z" fill="${fill}"/><circle cy="-50" r="8" fill="${fill}"/>${arm ? `<path d="M6 -36L22 -54" stroke="${fill}" stroke-width="5" stroke-linecap="round"/>` : ''}</g>`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stonehenge bij zonsondergang op de kortste dag: de zon gaat precies onder tussen de twee hoogste stenen, en een streep licht valt over het gras. Links brandt een vuur met twee mensen ernaast, rechts wijst iemand naar de zon">
  <defs><clipPath id="${p}-clip"><circle cx="360" cy="315" r="223"/></clipPath><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#b9bfae"/><stop offset=".7" stop-color="#e9cfa6"/><stop offset="1" stop-color="#f4dcb0"/></linearGradient></defs>
  ${backdrop('#e3dccb', '#efe6d2')}
  <g clip-path="url(#${p}-clip)">
    <path d="M100 80H620V440H100Z" fill="url(#${p}-sky)"/>
    <g class="m-drift" stroke="#7b8577" fill="none" stroke-width="2"><path d="m250 200 8-5 8 5M276 212l6-4 6 4"/></g>
    ${sun(360, 410, 34, { n: 14, ray: '#f4dc98' })}
    <path d="M100 420Q360 410 620 420V560H100Z" fill="#8f9c7c"/>
    ${stone(160, 446, 22, 66, STONE_DARK)}${stone(540, 446, 24, 60, STONE_DARK)}
    ${stone(220, 446, 20, 92)}${stone(262, 446, 20, 92)}${lintel(214, 344, 74, 13)}
    ${stone(438, 446, 20, 92)}${stone(480, 446, 20, 92)}${lintel(432, 344, 74, 13)}
    ${stone(310, 444, 30, 134)}${stone(380, 444, 30, 134)}${lintel(302, 298, 116, 16)}
    <path d="M340 444L380 444L470 560H250Z" fill="#f7e3a8" opacity=".3"/>
    <path d="M100 470Q360 456 620 470V560H100Z" fill="#7a8a68"/>
    <path d="M488 474L536 468L538 480L490 486Z" fill="${STONE_DARK}"/>
    <g transform="translate(250 488)">
      <circle class="m-twinkle" cy="-16" r="32" fill="#f7d08a" opacity=".28"/>
      <path d="M-24 4L20 -6M-20 -6L24 4" stroke="${C.woodDark}" stroke-width="7" stroke-linecap="round"/>
      <path class="m-sway" d="M-14 -2Q-18 -26 -4 -44Q-2 -24 6 -18Q12 -30 8 -40Q22 -22 14 -2Z" fill="#e8a24f"/>
      <path class="m-sway" style="--d:-2s" d="M-8 -2Q-10 -18 0 -30Q4 -16 8 -2Z" fill="#fbe3a0"/>
      <circle class="m-float" cx="-6" cy="-56" r="2" fill="#f3c96a"/><circle class="m-float" style="--d:-3s" cx="10" cy="-66" r="1.6" fill="#f3c96a"/><circle class="m-float" style="--d:-5s" cx="2" cy="-78" r="1.4" fill="#f3c96a"/>
    </g>
    ${person(206, 498, 1)}${person(296, 494, .9, '#57534a')}${person(446, 506, .9, '#5f5a50', true)}
    <path d="M100 506Q360 494 620 506V560H100Z" fill="#6f8060" opacity=".6"/>
  </g>
  ${label(360, 600, 'STONEHENGE · DE KORTSTE DAG', 13)}
  </svg>`;
}

function sol() {
  const p = `${slug}-sol`;
  const xs = [232, 296, 360, 424, 488], ys = [470, 473, 473, 471, 455];
  const crown = Array.from({ length: 9 }, (_, i) => { const a = -160 + i * 17.5; return `<path transform="rotate(${a + 90})" d="M-6 -38L0 -74L6 -38Z" fill="#e2c172"/>`; }).join('');
  const curls = Array.from({ length: 9 }, (_, i) => { const a = (200 + i * 17.5) * Math.PI / 180; return `<circle cx="${(Math.cos(a) * 31).toFixed(1)}" cy="${(4 + Math.sin(a) * 33).toFixed(1)}" r="9" fill="#b48b3a"/>`; }).join('');
  const leaves = side => Array.from({ length: 5 }, (_, i) => { const a = (side < 0 ? 110 + i * 26 : 70 - i * 26) * Math.PI / 180; return `<ellipse cx="${(Math.cos(a) * 30).toFixed(1)}" cy="${(Math.sin(a) * 30).toFixed(1)}" rx="7" ry="3.5" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${(Math.cos(a) * 30).toFixed(1)} ${(Math.sin(a) * 30).toFixed(1)})" fill="${C.moss}"/>`; }).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een gouden Romeinse munt met de zonnegod Sol Invictus en zijn stralenkrans, met de woorden SOLI INVICTO. Daaronder vijf zonnetjes voor 21 tot en met 25 december: ze blijven even laag, en de zon van 25 december klimt weer, met een krans eromheen">
  <defs><path id="${p}-arc" d="M-84 0A84 84 0 0 1 84 0"/></defs>
  ${backdrop('#e6dfca', '#f3ecd8')}
  <circle class="m-twinkle" cx="360" cy="232" r="146" fill="#f7e3a8" opacity=".45"/>
  <ellipse cx="360" cy="372" rx="110" ry="10" fill="#775e48" opacity=".12"/>
  <g class="m-float"><g transform="translate(360 232)">
    <circle r="118" fill="#b8913f"/><circle r="108" fill="#d6b25a"/><circle r="99" fill="none" stroke="#b8913f" stroke-width="2" stroke-dasharray="2 6"/>
    <text font-family="sans-serif" font-size="15" font-weight="700" letter-spacing="3" fill="#8f6f2c"><textPath href="#${p}-arc" startOffset="50%" text-anchor="middle">SOLI INVICTO</textPath></text>
    <g transform="translate(0 18)">${crown}<path d="M-50 84Q-44 54 0 52Q44 54 50 84Z" fill="#c49d48"/><path d="M-30 64Q-10 74 14 60" stroke="#a8843a" stroke-width="2.5" fill="none"/><path d="M-9 30H9V56H-9Z" fill="#c49d48"/>${curls}<ellipse cy="10" rx="28" ry="34" fill="#c9a34e"/>
      <path d="M-15 4q5-4 10 0M5 4q5-4 10 0" stroke="#9c7a32" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M0 8V20L-4 22" stroke="#9c7a32" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-7 30q7 4 14 0" stroke="#9c7a32" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
  </g></g>
  <path d="M168 494H552" stroke="#bcb18d" stroke-width="2" stroke-dasharray="3 7"/>
  <path d="M${xs[0]} ${ys[0]}C280 478 400 480 ${xs[4]} ${ys[4]}" stroke="#c9a24a" stroke-width="2" stroke-dasharray="2 6" fill="none"/>
  ${xs.slice(0, 4).map((x, i) => `<circle cx="${x}" cy="${ys[i]}" r="12" fill="#efd796"/><circle cx="${x}" cy="${ys[i]}" r="8" fill="#f6e6b6"/>`).join('')}
  <g transform="translate(${xs[4]} ${ys[4]})">${leaves(-1)}${leaves(1)}</g>
  ${sun(xs[4], ys[4], 17, { fill: '#f2c95e', core: '#f8e09a', ray: '#e8c65a', n: 10 })}
  ${xs.map(x => label(x, 524, String(21 + xs.indexOf(x)), 14)).join('')}${label(360, 548, 'DECEMBER', 12, '#8c7a5c')}
  ${sparkle(170, 150, .7, -1)}${sparkle(560, 300, .6, -2.5)}
  </svg>`;
}

function calendar() {
  const sheet = (x, y, month, accent, under) => `<g transform="translate(${x} ${y})"><path d="M-50 -46H58V62H-50Z" fill="#775e48" opacity=".1"/><rect x="-54" y="-50" width="108" height="104" rx="8" fill="#fbf6e6"/><path d="M-54 -42Q-54 -50 -46 -50H46Q54 -50 54 -42V-24H-54Z" fill="${accent}"/><rect x="-26" y="-58" width="6" height="16" rx="3" fill="#8c7a5c"/><rect x="20" y="-58" width="6" height="16" rx="3" fill="#8c7a5c"/>${label(0, -32, month, 12, C.cream)}${label(0, 30, '25', 42, C.ink)}${label(0, 80, under, 12, '#8c7a5c')}</g>`;
  const arc = t => [(1 - t) ** 2 * 270 + 2 * (1 - t) * t * 360 + t * t * 450, (1 - t) ** 2 * 132 + 2 * (1 - t) * t * 70 + t * t * 132];
  const dots = Array.from({ length: 9 }, (_, i) => { const [x, y] = arc((i + 1) / 10); return `<circle class="m-twinkle" style="--d:${-i * .4}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${C.gold}"/>`; }).join('');
  const lines = (x0, y, w) => [0, 1, 2].map(i => `<path d="M${x0} ${y + i * 9}H${x0 + w - i * 14}" stroke="#d6c59e" stroke-width="3" stroke-linecap="round"/>`).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Twee kalenderblaadjes: 25 maart met het woord verwekt, en 25 december met het woord geboren. Een boog met negen stippen verbindt ze: negen maanden. Daaronder een opengeslagen oude kalender uit 354, met op 25 december aan de ene kant een zon voor Sol Invictus en aan de andere kant een ster boven een stal">
  ${backdrop('#e8dcc8', '#f5ead6')}
  <path d="M270 132Q360 70 450 132" stroke="#a28056" stroke-width="2.5" stroke-dasharray="4 7" fill="none"/>${dots}<path d="M452 134L438.7 132.1L445.5 122.3Z" fill="#a28056"/>
  ${sheet(216, 190, 'MAART', C.olive, 'VERWEKT')}${sheet(504, 190, 'DEC', C.rust, 'GEBOREN')}
  ${label(360, 194, '+ 9 MAANDEN', 14, '#8c6a4c')}
  ${label(360, 322, 'KALENDER VAN 354', 13, '#8c6a4c')}
  <ellipse cx="360" cy="532" rx="190" ry="12" fill="#775e48" opacity=".12"/>
  <rect x="188" y="338" width="344" height="190" rx="10" fill="#8c6a4c"/>
  <path d="M200 348Q280 336 358 352V520Q280 506 200 516Z" fill="#f6edd2"/><path d="M362 352Q440 336 520 348V516Q440 506 362 520Z" fill="#f9f1da"/>
  <path d="M352 352Q356 436 352 520M368 352Q364 436 368 520" stroke="#e2d3ae" stroke-width="4"/>
  ${label(279, 378, '25 DEC', 13, '#8c6a4c')}${sun(279, 424, 18, { n: 12 })}${label(279, 476, 'SOL INVICTUS', 11, C.green)}${lines(232, 492, 94)}
  ${label(441, 378, '25 DEC', 13, '#8c6a4c')}${star(441, 404, 14)}
  <g transform="translate(441 460)"><path d="M-28 -16L0 -36L28 -16Z" fill="${C.woodDark}"/><path d="M-22 -16H22V8H-22Z" fill="${C.wood}"/><path d="M-8 8V-6H8V8Z" fill="#6e503b"/></g>
  ${label(441, 488, 'CHRISTUS', 11, C.green)}${lines(394, 500, 94)}
  ${sparkle(150, 300, .7, -1.5)}${sparkle(590, 330, .6, -3)}
  </svg>`;
}

function wheel() {
  const ticks = Array.from({ length: 12 }, (_, k) => { const a = (90 + k * 30) * Math.PI / 180; return `<path d="M${(360 + Math.cos(a) * 192).toFixed(1)} ${(318 + Math.sin(a) * 192).toFixed(1)}L${(360 + Math.cos(a) * 202).toFixed(1)} ${(318 + Math.sin(a) * 202).toFixed(1)}" stroke="#bcb18d" stroke-width="2"/>`; }).join('');
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Het jaar als een wiel. Een gouden band voor het daglicht is dik bovenaan bij 24 juni, het feest van Johannes, en dun onderaan bij 25 december, Kerstmis. Links staat 25 maart, Maria-Boodschap, met daarboven een volle maan voor Pasen. Pijlen laten zien dat de dagen links langer en rechts korter worden">
  ${backdrop('#e4e2cf', '#f2efdd')}
  <path fill-rule="evenodd" d="${ring(360, 318, 190)}${ring(360, 340, 150)}" fill="#e8c65a" opacity=".85"/>
  <circle cx="360" cy="318" r="190" fill="none" stroke="${C.gold}" stroke-width="2"/>${ticks}
  <circle cx="360" cy="340" r="150" fill="#f8f3e3"/>
  ${label(360, 346, 'DAGLICHT', 14, '#8c6a4c')}
  <path d="M236 400Q214 340 236 280" stroke="#a28056" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M236 278L237.4 292.2L227.1 288.4Z" fill="#a28056"/>${label(250, 345, 'LANGER', 12, '#8c6a4c', 'start')}
  <path d="M484 280Q506 340 484 400" stroke="#a28056" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M484 402L482.6 387.8L492.9 391.6Z" fill="#a28056"/>${label(470, 345, 'KORTER', 12, '#8c6a4c', 'end')}
  ${sun(360, 94, 16, { n: 12 })}${label(360, 50, '24 JUNI · JOHANNES', 13, C.green)}
  ${star(360, 538, 15)}${label(360, 582, '25 DEC · KERSTMIS', 13, C.green)}
  <circle cx="190" cy="318" r="7" fill="#fbf6e6" stroke="${C.gold}" stroke-width="2"/>${label(156, 314, '25 MAART', 13, C.green, 'end')}${label(156, 332, 'MARIA-BOODSCHAP', 11, '#687366', 'end')}
  <g class="m-float"><circle cx="159" cy="224" r="14" fill="#efe0a8" stroke="#c9b68c" stroke-width="1.5"/><circle cx="154" cy="220" r="3.2" fill="#dccb94"/><circle cx="164" cy="229" r="2.4" fill="#dccb94"/><circle cx="162" cy="217" r="1.6" fill="#dccb94"/></g>${label(138, 229, 'PASEN', 13, C.green, 'end')}
  ${sparkle(600, 160, .6, -2)}${sparkle(610, 470, .5, -.5)}
  </svg>`;
}

function candle() {
  const p = `${slug}-window`;
  return `<svg viewBox="0 0 720 650" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een raam op een winterochtend: buiten komt de zon op boven besneeuwde heuvels. Op de vensterbank brandt een kaars en staat een cadeautje met een kaartje voor Alex, en in het raam hangt een gouden ster">
  <defs><clipPath id="${p}-panes"><path d="M226 126H494V414H226Z"/></clipPath><linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#cfd8c8"/><stop offset="1" stop-color="#f4dcb0"/></linearGradient></defs>
  ${backdrop('#e8dcc8', '#f5ead6')}
  <rect x="210" y="110" width="300" height="320" rx="8" fill="${C.woodDark}"/>
  <g clip-path="url(#${p}-panes)">
    <path d="M226 126H494V414H226Z" fill="url(#${p}-sky)"/>
    <circle class="m-twinkle" cx="404" cy="340" r="52" fill="#f9e2a6" opacity=".5"/>${sun(404, 340, 24, { n: 12 })}
    <path d="M220 360Q300 336 380 352T500 346V420H220Z" fill="#c9cfbf"/>
    <path d="M232 366l10-30 10 30ZM258 362l8-24 8 24Z" fill="#7f9386"/>
    <path d="M220 380Q330 366 420 378T500 374V420H220Z" fill="${SNOW}"/>
    <g class="m-drift">${[[250, 170], [300, 230], [470, 200], [420, 150], [330, 300], [270, 290]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#fbf9f2"/>`).join('')}</g>
    <path d="M226 414Q260 400 300 408T356 404V414ZM364 414Q400 402 440 408T494 402V414Z" fill="#fbf9f2"/>
  </g>
  <path d="M356 126H364V414H356ZM226 266H494V274H226Z" fill="${C.woodDark}"/>
  <path d="M440 110V168" stroke="#8c7a5c" stroke-width="1.5"/><g class="m-float" style="--d:-2s">${star(440, 186, 20, C.yellow, '')}</g>
  <path d="M190 430H530V452H190Z" fill="#a8825f"/><path d="M196 452H524V462H196Z" fill="${C.woodDark}"/>
  <ellipse cx="360" cy="474" rx="170" ry="8" fill="#775e48" opacity=".12"/>
  <circle class="m-twinkle" cx="290" cy="344" r="42" fill="#f7e3a8" opacity=".4"/>
  <ellipse cx="290" cy="428" rx="28" ry="6" fill="${C.gold}"/><rect x="278" y="360" width="24" height="68" rx="3" fill="#f7f1df"/><path d="M294 362V426" stroke="#e6dcc0" stroke-width="5"/>
  <path d="M290 360V352" stroke="${C.ink}" stroke-width="2"/>
  <g class="m-sway"><path d="M290 326Q302 344 290 354Q278 344 290 326Z" fill="#f3c96a"/><path d="M290 336Q296 346 290 352Q284 346 290 336Z" fill="#fbe9b8"/></g>
  <g transform="translate(476 430)"><path d="M-46 0V-54H46V0Z" fill="${C.rust}"/><path d="M-50 -54V-66H50V-54Z" fill="#9c5a46"/><path d="M-6 0V-66H6V0Z" fill="${C.yellow}"/>
    <path d="M0 -66Q-22 -88 -26 -72Q-24 -62 0 -66ZM0 -66Q22 -88 26 -72Q24 -62 0 -66Z" fill="${C.yellow}"/>
    <rect x="-36" y="-40" width="72" height="24" rx="4" fill="#fbf6e6"/>${label(0, -23, 'voor Alex', 12, C.green)}</g>
  <g class="m-float">${heart(150, 170, .5, '#c98f9d')}${heart(590, 190, .35, C.rust)}</g>
  ${sparkle(140, 420, .8, -1)}${sparkle(610, 330, .6, -2.5)}
  </svg>`;
}

export const hero = id => midwinter(id);
export const chapter = i => [null, stones, sol, calendar, wheel][i]();
export const completion = () => candle();
export const card = () => midwinter('card');
