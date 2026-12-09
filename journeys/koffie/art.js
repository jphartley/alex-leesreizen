import { C, frame, cloud, tuft, backdrop, heart } from '../../art-kit.js';
import { hintBar } from '../../game.js';

export const ledges = [[126, 495], [268, 464], [407, 429], [545, 394]];
export const startHint = 'Klik op de geit en spring naar de koffiebessen';

function branch(x, y, scale = 1) {
  const leaves = [0, 1, 2, 3].map(i => `<g transform="translate(${i * 32} ${-i * 17})">
    <path d="M0 0Q-30 -8 -34 -44Q0 -38 0 0" fill="#426951"/>
    <path d="M0 0Q24 12 45 3Q27 -17 0 0" fill="#70936a"/>
    <circle cx="2" cy="8" r="8" fill="#aa5143"/><circle cx="13" cy="12" r="7" fill="#c46d53"/>
    <circle cx="0" cy="5" r="2" fill="#efd0a0"/></g>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-20 62Q-4 -1 105 -54" fill="none" stroke="#705a3f" stroke-width="6"/>${leaves}</g>`;
}

function goat() {
  return `<g fill="#e1cfb1"><path d="M-29 -41l5 39h6l6-40M11 -39l6 38h6l3-41"/></g>
  <g fill="#fff3d4"><path d="M-31 -50q2-9 13-9l38 3 12-25 16 6-9 38q-3 10-17 11l-2 26h-7l-4-26-26-2-9 29h-7l5-38q-10-3-15-16l-3-9q10 3 15 12Z"/>
  <path d="M24 -76q5-13 22-10l13 9q13 2 12 10l-13 6-6 14-4-16-18-1Z"/></g>
  <path d="M31-85q-14-10-7-26 1 11 15 24m3 1q-7-11-3-20 3 10 11 19" fill="#71634f"/>
  <path d="M35-80q-12-5-21 4 12 7 22 2" fill="#c9aa8b"/><circle cx="50" cy="-77" r="2.6" fill="#322f2c"/><circle cx="68" cy="-70" r="2" fill="#88634b"/>`;
}

export function hero() {
  const steps = ledges.map(([x, y], i) => `<g transform="translate(${x} ${y})">
    <path d="M-56 4Q-24 -6 48 0l14 25-16 95 14 114H-68l7-136Z" fill="${i % 2 ? '#ab8d71' : '#b79b7d'}"/>
    <path d="M28 11l20 1-12 73-16 21 9-52Z" fill="#967b65"/>
    <path d="M-60 12q-3-15 18-21 35-8 76-1 16 3 23 19-25-5-41 2-23 5-43-1Z" fill="#739169"/>
    ${tuft(-31,-7,'#688765','')}${i < 3 ? '<ellipse class="koffie-sprong" cx="22" cy="-6" rx="18" ry="5" fill="#edcf72"/>' : ''}
  </g>`).join('');
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een jonge geit op met gras begroeide rotsen, vlak bij rode koffiebessen in de bergen van Ethiopië">
    <rect width="720" height="760" fill="#e8e4ca"/><circle cx="485" cy="173" r="62" fill="#f3d9a1"/>
    ${cloud(232,170,.85,'koffie-wolk')}${cloud(576,225,.62,'koffie-wolk')}
    <path d="M0 380 107 264 155 271 226 198 308 289 347 267 421 333 552 205 637 262 720 229V760H0" fill="#acbaa2"/>
    <path d="M0 396q95-116 202-56t214-11 304-43v474H0" fill="#8da68d"/>
    <path d="M0 451q116-97 254-29t265-20 201-63v421H0" fill="#698c79"/>
    <path d="M0 513q211-90 395-31t325-48v326H0" fill="#507760"/>
    ${steps}<g class="koffie-tak">${branch(574,339,.91)}</g>
    <g class="koffie-geit" transform="translate(${ledges[0][0]} ${ledges[0][1]-8})">${goat()}</g>
    <g class="koffie-feest" opacity="0">${heart(584,266,.6,C.rust)}${heart(561,243,.33,C.rust)}</g>
    <path d="M0 608q70-37 156-9t162 26 188-31 214-15v181H0" fill="#3f6551"/>
    <path d="M0 669q90-68 217-20t275 4 228-14v121H0" fill="#355845"/>
    ${hintBar(startHint,{y:617})}</svg>`;
}
export const card = hero;

function cup(x, y, size, colour, coffee = '#5c4034') {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <ellipse cy="41" rx="75" ry="12" fill="#9c8b73"/><ellipse cy="37" rx="71" ry="10" fill="#dfceaa"/>
    <path d="M43-18q48-12 34 19-9 18-38 15" fill="none" stroke="${colour}" stroke-width="10"/>
    <path d="M-52-23Q-50 30-22 35h46q27-8 28-58Z" fill="${colour}"/>
    <ellipse cy="-23" rx="52" ry="12" fill="#e6d9bb"/><ellipse cy="-22" rx="46" ry="8" fill="${coffee}"/>
    <path class="m-steam" d="M-8-44q-12-14 0-27t0-24" stroke="#f8efd9" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
}
const table = '<path d="M0 395q360-45 720 0v255H0" fill="#c4a684"/><path d="M0 461q369-45 720-3v20Q380 439 0 480" fill="#b89879"/>';
function night() {
  return frame('Een koperen koffiepot en een kopje in het maanlicht', `<rect width="720" height="650" fill="#536f71"/>
    <circle cx="475" cy="153" r="43" fill="#f1dfab"/><circle cx="492" cy="138" r="40" fill="#536f71"/>
    <path d="M0 375 160 235 244 294 328 215 480 347 612 239 720 300v350H0" fill="#405e5a"/>${table}
    <path d="M347 321q84-44 66 16-8 33-63 39" stroke="#bd865b" stroke-width="16" fill="none"/>
    <path d="M240 327l-62-44 36 83 36 19q-27 56 19 63h72q44-9 14-74l-22-81h-66Z" fill="#b87853"/>
    <path d="M252 304q48-55 94 0Z" fill="#d69d68"/><circle cx="299" cy="277" r="9" fill="#b67b50"/>
    ${cup(439,429,.75,C.cream)}`);
}
function house() {
  return frame('Twee koffiekopjes bij een boograam in een koffiehuis', `<rect width="720" height="650" fill="#e5cbaa"/>
    <path d="M171 388V239a186 186 0 0 1 372 0v149Z" fill="#b69171"/><path d="M186 388V242a171 171 0 0 1 342 0v146Z" fill="#c1d5ca"/>
    <path d="M185 350q50-34 90-18 17-64 70-68 59 8 68 66h23v-83l9-38 9 38v85l73-11v66H185Z" fill="#809c90"/>
    ${table}${cup(270,410,1.05,C.sage)}${cup(449,436,.85,C.cream)}`);
}
function ship() {
  return frame('Een zeilschip met balen koffie op zee', `<rect width="720" height="650" fill="#e2dec7"/>${cloud(480,160,.8,'m-drift')}
    <path d="M0 391q140-31 332-1t388-9v269H0" fill="#8bada1"/>
    <g class="m-bob"><path d="M179 381q143 29 362-15l-51 63H243Z" fill="#775644"/>
    <path d="M351 381V154" stroke="#795d47" stroke-width="9"/><path d="M341 183q-18 108-122 153 50-7 121 11Z" fill="#f5ebce"/>
    <path d="M365 195q112 78 116 147-77-30-116 1 23-68 0-148Z" fill="#ceb997"/>
    ${[278,325,383,427].map(x=>`<path transform="translate(${x} 381)" d="M-16 0q-10-11 3-32l-3-9h22l-5 9q15 24 6 32Z" fill="#ae8d60"/>`).join('')}</g>
    <path d="M0 476q110-41 251-9t262-4 207-3v190H0" fill="#71998e"/>`);
}
function tastes() {
  return frame('Koffie met een melkkannetje en suikerklontjes', `${backdrop('#e7dec9','#d6dbc0')}${table}
    <path d="M428 350q52-29 40 14-6 17-31 17" fill="none" stroke="#e9ddc1" stroke-width="10"/>
    <path d="M371 317l22 4h41l13 76q-30 20-66-1l8-51Z" fill="#f8efd9"/>
    ${cup(298,408,1.18,C.sage,'#977552')}
    <g fill="#fcf1d8" transform="translate(446 433) rotate(-8)"><rect width="19" height="17" rx="3"/><rect x="22" y="6" width="19" height="17" rx="3"/></g>`);
}
export const chapter = i => [null, night, house, ship, tastes][i]();
export const completion = () => frame('Een koffietak met rode bessen naast een warm kopje koffie', backdrop('#eae4ce','#d7dcc3') + branch(316,289,1.28) + cup(330,402,1.2,C.sage) + heart(446,340,.45,C.rust));
