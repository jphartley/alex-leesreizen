// A river pilot's chart. The stops are schematic, arranged from departure to arrival.
import { frame, cloud, label, heart } from '../../art-kit.js';
import { hintBar } from '../../game.js';

export const lanes = [245, 360, 475];
export const stops = [564, 452, 332, 208];
export const passages = [0, 2, 1];
export const welcome = 'Klik op de boot en vaar naar Miklagard';

const wood = '#86543d', hull = '#b8724c', pine = '#466a56', water = '#85b3ab';
const at = (x, y, k, drawing) => `<g transform="translate(${x} ${y}) scale(${k})">${drawing}</g>`;

function fir(x, y, k) {
  return at(x, y, k, `<path d="M-2 0v-17h4V0" fill="#806349"/><path d="m0-45-11 20h5l-11 15h34L6-25h5Z" fill="${pine}"/><path d="m0-45 0 35h17L6-25h5Z" fill="#709071"/>`);
}
function stone(x, y, k) {
  return at(x, y, k, `<ellipse cy="7" rx="33" ry="9" fill="#d3e2cf"/><path d="m-28 3 12-18 17-5 24 11 5 12-26 5Z" fill="#65766a"/><path d="m-28 3 12-18 17-5 8 10-17 11Z" fill="#9ca597"/>`);
}
function city() {
  const towers = [-115,-72,70,113].map((x,i) => at(x,0,1,`<path d="M-9 0v-${38+i%2*9}h18V0" fill="#c69d75"/><path d="m-12 -${38+i%2*9} 12-12 12 12Z" fill="#9a5945"/><path d="M-2-29h4v8h-4Z" fill="#725540"/>`)).join('');
  return `<path d="M-70 0v-35h140V0" fill="#cc9d77"/><path d="M-44-31v-29h88v29" fill="#dbc2a0"/><path d="M-50-58q3-29 46-37v-6h5v6q44 10 49 37Z" fill="#a16b53"/><path d="M-29-33v-14q4-9 8 0v14m14 0v-14q4-9 8 0v14m14 0v-14q4-9 8 0v14" fill="#84694f"/><path d="M-121-15h242V5h-242Z" fill="#dbba90"/>${towers}<path d="M-10 5V-5q10-21 20 0V5Z" fill="#755841"/>`;
}
function skiff() {
  const oars = [-9,4,17].map(y=>`<path d="M-7 ${y}l-20 11m34-11 20 11" fill="none" stroke="#68583a" stroke-width="3" stroke-linecap="round"/>`).join('');
  return `<ellipse cy="5" rx="17" ry="44" fill="#598b84" opacity=".55"/>${oars}<path d="M0-48Q31-10 0 45Q-31-10 0-48Z" fill="#654438"/><path d="M0-39Q23-7 0 35Q-23-7 0-39Z" fill="#d3a16a"/><path d="M-11-8h22M-10 9h20" stroke="#936747" stroke-width="3"/><path d="M-13 0q1-11 6-16h16L14 0Z" fill="#f3deaa"/><path d="M-6 0q0-9 4-16h5L3 0Z" fill="#ad5945"/><circle cy="17" r="4" fill="#526854"/><g class="mk-bale"><rect x="-7" y="-25" width="14" height="9" rx="2" fill="#9b6749"/><path d="M-3-25v9m6-9v9" stroke="#dac099" stroke-width="2"/></g>`;
}
function longboat(sail = false) {
  return `${sail ? '<path d="M-5-7V-124" stroke="#775440" stroke-width="5"/><path d="M-53-116h96q18 33 0 68h-98q18-35 2-68Z" fill="#eedab0"/><path d="M-34-116h15q14 32-1 68h-15q15-33 1-68Zm40 0h15q15 34 0 68H6q14-34 0-68Z" fill="#b7664d"/><path d="m-6-121 26 6-26 4Z" fill="#b65d48"/>' : ''}
  <path d="M-87-33q10 33 78 30 63 0 91-25l9-21 7 3q-2 48-57 67h-76q-43-14-52-54Z" fill="${wood}"/><path d="M-76-17q64 33 155-1-16 21-48 28h-61q-31-6-46-27Z" fill="${hull}"/><path d="M-56-1q50 21 112-2" stroke="#db9d67" stroke-width="3" fill="none"/>`;
}
function worker(x,y,k,coat) {
  return at(x,y,k,`<path d="M-6-22-12 0m18-22 8 22" stroke="#564c41" stroke-width="7" stroke-linecap="round"/><path d="M-7-47q10-8 16 1l4 27h-25Z" fill="${coat}"/><circle cy="-56" r="8" fill="#d2a27c"/><path d="M-9-56q0-18 14-10l4 8Z" fill="#755442"/><path d="m5-42 9 10 12-5" fill="none" stroke="#d2a27c" stroke-width="5" stroke-linecap="round"/>`);
}

const river = 'M315-20C300 61 197 135 201 212S128 308 157 387 104 496 160 574 121 691 92 780H657Q629 658 594 578T573 402Q631 313 559 233T486 100Q468 35 480-20Z';
function chart() {
  const forest = [[66,242,1],[103,248,.7],[114,218,.95],[616,411,.8],[641,428,1.15],[668,404,.85],[80,563,1.1],[107,575,.8],[69,602,.9],[592,151,.9],[624,140,1.15]].map(args=>fir(...args)).join('');
  const ripples = Array.from({length:34},(_,i)=>`<path class="mk-ripple" d="M${210+i*73%313} ${211+i*53%397}q9 5 18 0" />`).join('');
  return `<rect width="720" height="760" fill="#e9dfbc"/><path d="M0 114Q102 51 228 86T491 66 720 28V0H0Z" fill="#ded3ac"/>
    <path d="${river}" fill="${water}" stroke="#c1cc9f" stroke-width="16"/><g fill="none" stroke="#d5e5ce" stroke-width="2" opacity=".65">${ripples}</g>
    <path d="M0 389q92-55 189-27 90 23 173 5 85-22 182-12 79-19 176-6v58q-80-21-159 6-106-21-200 7-77 20-175-5Q90 394 0 439Z" fill="#b8bd88"/>
    <path d="M475 357q-15 18-3 32t5 23" fill="none" stroke="#e4d3a2" stroke-width="28"/>
    ${[365,378,392,404].map(y=>`<path d="m463 ${y} 22 -2" stroke="#9e7954" stroke-linecap="round" stroke-width="4"/>`).join('')}
    ${forest}${at(364,172,.98,city())}
    ${[0,2].map(i=>stone(lanes[i],271,.98)).join('')}${[1,2].map(i=>stone(lanes[i],510,1.05)).join('')}
    ${label(359,80,'MIKLAGARD',17,'#665c48')}${label(82,371,'OVER LAND',12,'#515c47')}
    <g class="mk-celebration" opacity="0" fill="#ae5946"><path d="M284 124v-32l27 7-25 8v17Zm154 0v-32l27 7-25 8v17Z"/></g>`;
}
export function hero(id) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Een houten roeiboot op een getekende route tussen rotsen en over land naar de koepels van Miklagard" data-scene="miklagard-${id}">
    ${chart()}<g class="mk-freight" opacity="0">${at(507,399,.7,'<rect x="-15" y="-13" width="31" height="22" rx="4" fill="#9b6749"/><path d="M-7-13V9m15-22V9" stroke="#dac099" stroke-width="3"/>')}${worker(498,391,.46,pine)}</g><g transform="translate(${lanes[1]} ${stops[0]})"><g class="mk-boat"><g class="mk-rocking">${skiff()}</g></g></g>${hintBar(welcome)}</svg>`;
}
export const card = () => hero('card');

function landscape(winter = false) {
  return `<rect width="720" height="650" fill="${winter?'#e6e9db':'#f1e4c9'}"/><circle cx="498" cy="170" r="42" fill="#e2bb79"/>${cloud(210,160,.8,'m-drift')}
    <path d="M0 310Q120 222 248 275t248-19q110-38 224 6v112H0Z" fill="#afbf9c"/>
    ${[0,58,98,145,521,569,603,674,718].map((x,i)=>fir(x,320+i%3*7,1+i%3*.19)).join('')}
    <path d="M0 306q154 29 320 5t400 8v331H0Z" fill="${winter?'#d8dcc7':water}"/>`;
}
export function chapter(i) {
  if (i===1) return frame('Drie reizigers trekken hun boot over een strook gras tussen twee rivieren', `${landscape()}
    <path d="M0 447q212-110 417-68t303-16v76q-121 52-311 6T0 558Z" fill="#b9bb85"/>
    ${at(282,421,1.12,longboat())}<path d="m378 388 122-8" stroke="#775941" stroke-width="3"/>
    ${worker(442,414,.96,pine)}${worker(485,409,.85,'#a85e47')}${worker(194,451,.9,'#697b86')}
    <path d="M167 456h34l7 22h-47Z" fill="#9e7553"/><path d="M181 457v20" stroke="#d5b987" stroke-width="4"/>`);
  if (i===2) return frame('Een Slavische botenbouwer bij een uitgeholde boomstam in de winter', `${landscape(true)}
    <path d="M0 349q166-42 345 12t375-21v310H0Z" fill="#f5f2e5"/>
    <path d="m119 338 65-48 68 48v39H119Z" fill="#977755"/><path d="m106 339 76-61 83 63-13 7-69-45-63 45Z" fill="#e1dcc9"/>
    ${worker(399,414,1.34,pine)}<path d="m426 368-28 43" stroke="#745941" stroke-width="5"/>
    <path d="M187 430q140-46 335-14-16 45-60 50l-229 7q-39-5-46-43Z" fill="#946845"/>
    <path d="M187 430q118-73 335-14-208 49-335 14Z" fill="#d9b786"/><path d="M220 425q137-42 260-11-126 31-260 11Z" fill="#765844"/>`);
  if (i===3) return frame('Een man staat bij de rotsen in de Dnjepr en duwt de boot met een lange stok verder', `${landscape()}
    ${stone(154,416,1.6)}${stone(521,374,1.3)}${at(361,394,1.25,longboat())}${worker(305,444,1.02,'#a75d49')}
    <path d="m346 380-39 77" stroke="#715638" stroke-width="5"/>${stone(450,480,1.26)}
    <path class="m-drift" d="M105 435q31 13 70 3m113 7q18 6 35 1m102 50q29 8 62-2" fill="none" stroke="#dce8d7" stroke-width="4"/>`);
  return frame('De stadsmuren en koepel van Constantinopel boven de haven', `${landscape()}${at(360,332,2.1,city())}${at(260,442,.91,longboat(true))}`);
}
export function completion() {
  return frame('Het schip ligt aan de kade bij zonsondergang in Miklagard', `${landscape()}${at(429,323,1.28,city())}
    <path d="M0 440h219v14H0Zm161 0h12v53h-12Z" fill="#886b50"/>${at(314,438,1.17,longboat(true))}${heart(527,178,.48,'#ad684e')}`);
}
