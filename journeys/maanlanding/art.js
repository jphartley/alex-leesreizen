// Original lunar field illustrations. Coordinates for the lander are measured at its feet.
import { C, frame, label } from '../../art-kit.js';
import { hintBar } from '../../game.js';

const sky = '#203b41', shade = '#526363', dust = '#c9c6ae', silver = '#d7dfd5';
export const START = { x: 360, y: 313 };
export const GATES = [
  { x: 271, y: 380, radius: 52 },
  { x: 450, y: 449, radius: 46 },
  { x: 358, y: 543, radius: 42 },
];
export const INVITE = 'Klik op de maanlander en kies je landingskoers';
const at = (x, y, scale, shape) => `<g transform="translate(${x} ${y}) scale(${scale})">${shape}</g>`;

function earth(x, y, r) {
  return at(x, y, r / 50, `<circle r="50" fill="#9bbeb5"/><path d="M-46-18q7-23 27-28l8 9-11 13 10 7-5 12-17-1-8 9-8-10zM3-40l20 1 11 15-7 12-14-2-9 12-10-10 5-11zM-4 8l17 1 8 9-3 10-10 14-7-10 2-11-9-5z" fill="#708e78"/><path d="M-37-22q16-10 36-8l9 3q-25 1-41 10zM7 1q17-7 33-4l-3 5-24 4zM-37 23q16 4 25 3l8 4q-18 4-29-1z" fill="#e1e8d9"/><path d="M18-46A50 50 0 0 1-23 44Q43 48 36-14Q31-34 18-46Z" fill="#466567" opacity=".8"/>`);
}

function crater(x, y, rx, ry) {
  return at(x, y, 1, `<ellipse rx="${rx}" ry="${ry}" fill="#ded9bf"/><ellipse cy="-2" rx="${rx * .94}" ry="${ry * .83}" fill="#888d80"/><path d="M${-rx * .90} 0 Q0 ${-ry * .55} ${rx * .9} 1 Q0 ${ry * 1.15} ${-rx * .9} 0" fill="#abae9c"/>`);
}

const lunarGround = `<path d="M0 451l105-40 67 19 89-39 62 32 91-25 67 21 113-44 126 36v349H0Z" fill="#8e9b91"/>
  <path d="M0 464l134-28 91 15 126-23 102 23 123-34 144 13v330H0Z" fill="#afb6a3"/>
  <path d="M0 478q144-33 292-11t428-15v308H0Z" fill="${dust}"/>
  ${[[95,490,40,5],[533,487,25,4],[682,520,62,7],[155,546,36,6],[496,578,64,10],[45,624,81,12],[255,704,104,17],[675,694,89,16]].map(args => crater(...args)).join('')}
  <path d="M55 551l16-10 13 10zM555 538l10-6 8 6zM116 666l20-13 12 3 12 10zM581 630l19-16 20 14z" fill="#888d81"/>`;

function lander() {
  const foil = Array.from({length: 6}, (_, i) => `<path d="M${-47+i*16} -59l8 17 7-18-1 22z" fill="${i%2 ? '#dfb568' : '#aa804b'}"/>`).join('');
  return `<g stroke="#c7ccc0" stroke-linecap="round" fill="none">
    <path d="M-40-56L-88-4m53-38-48 38m125-53L88-4M35-39L83-5" stroke-width="5"/>
    <path d="M-50-47l-21 6 8 11m113-18 21 7-8 11" stroke-width="3"/></g>
    <path d="M-96-4h23l3 5h-29zm171 0h22l3 5H72z" fill="#d7bb83"/>
    <path d="M-18-41h36l7 16h-50z" fill="#555d59"/>
    <path d="M-53-66l12-8h77l17 9v25l-13 6h-81l-12-9z" fill="#c59a54"/>${foil}
    <path d="M-47-67v-33l21-24 39-2 30 23 8 29-19 9z" fill="${silver}"/>
    <path d="M-47-100l21-24 15 14-9 39-27 4z" fill="#95a7a4"/>
    <path d="M13-126l17 26-10 26 31 1-8-30z" fill="#abb9b3"/>
    <path d="M-23-104l16-13-5 20zm32-12 17 11-2 9z" fill="#28484e"/>
    <rect x="-7" y="-89" width="21" height="22" rx="3" fill="#acb8ae"/>
    <path d="M-31-119l-9-16m2 3q-16 3-20-10l26 2zM18-121v-22m-6 2h13" stroke="#bccbc2" stroke-width="3" fill="#c9d1c5"/>
    <g stroke="#b09b71" stroke-width="2.8" fill="none"><path d="M-7-62L-27-6m33-56L-14-6"/>${Array.from({length:6},(_,i)=>`<path d="M${-9-i*3} ${-55+i*8}h12"/>`).join('')}</g>`;
}

function astronaut() {
  return `<rect x="-32" y="-89" width="26" height="55" rx="6" fill="#a2aaa0"/><path d="M-20-68q19-12 38 0l6 34-7 18 2 17H2L-2-25-8 1h-17l5-25-4-16z" fill="${C.cream}"/>
    <path d="M14-65l13 22 17-8 4 8-24 15-17-23" fill="#dedfd3"/><circle cy="-85" r="24" fill="#ebeadd"/><path d="M-15-94q11-12 30-4 9 14-1 26-21 5-30-10z" fill="#ad8853"/><path d="M-10-93q8-6 16-5" stroke="#efdb9e" stroke-width="4" fill="none"/><rect x="-15" y="-61" width="23" height="16" rx="3" fill="#b9c9c1"/><path d="M-21-2h15v6h-20zm23 0h17l5 6H2z" fill="${shade}"/>`;
}

export function hero() {
  return `<svg data-scene="maanlanding" viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Een zilveren maanlander met gouden onderstel daalt af boven een vlakte met kraters. In de verte hangt de aarde.">
    <path fill="${sky}" d="M0 0h720v760H0z"/>${earth(179,172,42)}
    ${lunarGround}<ellipse class="craft-shadow" cx="358" cy="544" rx="62" ry="7" fill="${shade}" opacity=".28"/>
    <g class="flight-guide" opacity="0">
      <path class="flight-path" fill="none" stroke="#fff4cc" stroke-width="3.5" stroke-dasharray="4 7"/>
      <g class="gate-mark"><rect class="gate-fill" y="-10" height="20" rx="8" fill="#31685b"/><path class="gate-ends" stroke="#f8dfa1" stroke-width="4" fill="none"/></g>
      <circle class="flight-dot" r="7" fill="#fff0b8" stroke="#384c44" stroke-width="2"/>
    </g>
    <g transform="translate(${START.x} ${START.y})"><g class="lander-trip">
      <path class="motor-glow" d="M-16-26q4 21 16 28 13-16 16-28z" fill="#e6c47b" opacity=".7"/>
      <g fill="none" stroke="#a2c2b9" stroke-width="2.5" stroke-linecap="round">
      <path class="radio-wave" opacity=".4" d="M-65-146q8-11 20-12"/><path class="radio-wave" opacity=".25" d="M-73-153q10-14 26-15"/></g>
      ${lander()}</g></g>
    <g class="first-step" opacity="0">${at(443,551,.63,astronaut())}</g>${hintBar(INVITE)}</svg>`;
}

function television() {
  return frame('Een televisie uit de jaren zestig met een astronaut bij de maanlander op het scherm.', `
    <rect width="720" height="650" fill="#dad3bc"/><path d="M0 460h720v190H0z" fill="#b09a78"/>
    <path d="M264 524l-22 60h14l40-60m164 0 35 60h14l-17-60" fill="#675747"/>
    <path d="M332 194L225 88m107 106 88-127" stroke="#677269" stroke-width="6"/>
    <rect x="95" y="188" width="530" height="343" rx="28" fill="#856a50"/><rect x="107" y="198" width="506" height="318" rx="23" fill="#ab8968"/>
    <rect x="130" y="219" width="365" height="266" rx="36" fill="#5a6156"/><rect x="142" y="231" width="341" height="241" rx="36" fill="#304b4a"/>
    <path d="M143 410q156-65 339-22v47q0 37-36 37H179q-36 0-36-37z" fill="#a0aa98"/>
    ${at(260,412,.78,lander())}${at(372,422,.53,astronaut())}${[274,339].map(y=>`<circle cx="548" cy="${y}" r="22" fill="#675e50"/><path d="M538 ${y+10}l19-20" stroke="#ccb999" stroke-width="4"/>`).join('')}
    ${Array.from({length:6},(_,i)=>`<rect x="521" y="${400+i*9}" width="55" height="3" rx="2" fill="#766653"/>`).join('')}`);
}

function photograph() {
  return frame('Een afdruk van de maanvlag met plooien in het doek, een astronaut en een zwarte hemel.', `
    <rect width="720" height="650" fill="#c5cec1"/><g transform="rotate(-4 360 325)"><rect x="68" y="77" width="584" height="495" rx="4" fill="${C.paper}"/>
    <rect x="88" y="96" width="544" height="399" fill="#223339"/><path d="M88 389q83-29 209-19t335-12v137H88z" fill="${dust}"/>
    ${crater(532,433,51,7)}${at(236,444,1.32,astronaut())}
    <path d="M361 442V203h139" fill="none" stroke="#d4d7c6" stroke-width="5"/><path d="M364 205h134v70q-27-5-51 2t-83-2z" fill="#eee9d9"/>
    ${Array.from({length:7},(_,i)=>`<path d="M364 ${205+i*10.8}q35 4 66 0t68 0v5.4q-36-4-69 1t-65-1z" fill="#b67260"/>`).join('')}
    <rect x="364" y="205" width="55" height="37" fill="#627c86"/>${Array.from({length:15},(_,i)=>`<circle cx="${370+i%5*10}" cy="${211+Math.floor(i/5)*11}" r="1.7" fill="#f3eedc"/>`).join('')}
    <path d="M439 206l13 1-6 69-9 2zM479 205h6l6 69-8-1z" fill="#4d534a" opacity=".2"/>${label(359,539,'APOLLO 11  ·  MAANOPPERVLAK',16)}</g>`);
}

function chamber() {
  return frame('Een astronaut op een trede achter het kijkvenster van een vacuümkamer, naast twee meters.', `
    <rect width="720" height="650" fill="#cfd8cb"/><rect y="468" width="720" height="182" fill="#a5b4aa"/>
    <path d="M172 489h41v61h-57zm314 0h35l16 61h-45z" fill="#5f7471"/>
    <rect x="71" y="148" width="581" height="359" rx="87" fill="#708987"/><rect x="89" y="158" width="541" height="329" rx="75" fill="#94a7a0"/>
    <circle cx="288" cy="323" r="145" fill="#627975"/><circle cx="288" cy="323" r="123" fill="#334e51"/>
    <path d="M196 403h55v-17h69v30h46q-82 66-170-13z" fill="#87958a"/>${at(278,382,1.38,astronaut())}
    ${Array.from({length:12},(_,i)=>`<circle cx="${288+134*Math.cos(i*Math.PI/6)}" cy="${323+134*Math.sin(i*Math.PI/6)}" r="4" fill="#c4ccbd"/>`).join('')}
    ${[271,365].map((y,i)=>`<circle cx="523" cy="${y}" r="36" fill="#667973"/><circle cx="523" cy="${y}" r="29" fill="#ece7cf"/><path d="M502 ${y}q19-32 42 0" fill="none" stroke="#9e9d88" stroke-width="3"/><path d="M523 ${y+6}l${i?13:-12}-21" stroke="#ab715c" stroke-width="4"/>`).join('')}
    ${label(523,434,'DRUK',15,'#354e4a')}`);
}

function observatory() {
  return frame('De radiotelescoop van Jodrell Bank staat boven een rij bomen, met de maan in de avondlucht.', `
    <rect width="720" height="650" fill="#9fb4a9"/><circle cx="516" cy="154" r="42" fill="#eae6cf"/><circle cx="502" cy="145" r="7" fill="#d2d3bd"/>
    <path d="M0 452q91-41 198-16t246-5 276 10v209H0z" fill="#667f6f"/><path d="M0 493q184-19 334 2t386-7v162H0z" fill="#8e9e7f"/>
    <path d="M173 520h303l-26 16H158z" fill="#748a73"/><g fill="none" stroke="#5b6d65" stroke-width="12">
    <path d="M214 510l76-179 86 178zm100 0 56-125 68 123z"/><path d="M250 442l78 42-50-95" stroke-width="5"/></g>
    <g transform="translate(321 318) rotate(-26)"><path d="M-177-67Q-110 133 74 75q64-26 100-142Q0-8-177-67z" fill="#d4d9c9"/>
    <path d="M-176-67Q0-105 174-67Q0-17-176-67z" fill="#eff0de"/><g stroke="#899a90" fill="none" stroke-width="3"><path d="M-161-63Q-62 56 24 82M-100-48Q-43 50 24 82M109-49Q84 47 24 82M-138-65l115-81L132-65M-24-146l9 81"/></g>
    <rect x="-36" y="-156" width="30" height="16" rx="4" fill="#586b64"/></g>`);
}

export function chapter(i) {
  return [null, television, photograph, chamber, observatory][i]();
}

export function completion() {
  return frame('Een spoor van laarzen loopt door het maanstof naar de maanlander.', `
    <rect width="720" height="650" fill="${sky}"/>${earth(185,142,36)}
    <g transform="translate(0 -105)">${lunarGround}</g>${at(460,405,.67,lander())}
    ${Array.from({length:10},(_,i)=>at(440-15*i+(i%2?12:-12),419+12*i+i*i, .27+i*.09,
      `<g transform="rotate(19)"><rect x="-9" y="-17" width="18" height="32" rx="8" fill="#909382"/>${[-8,-2,4,10].map(y=>`<path d="M-6 ${y}h12" stroke="#bcc0a9" stroke-width="2"/>`).join('')}</g>`)).join('')}`);
}
export const card = () => hero();
