// The voyage is illustrated as a series of carved and woven panels. The pilot's
// chart keeps the same river crossings as the game; its beasts live on the banks.
import { frame, label, heart } from '../../art-kit.js';
import { hintBar } from '../../game.js';

export const lanes = [245, 360, 475];
export const stops = [564, 452, 332, 208];
export const passages = [0, 2, 1];
export const welcome = 'Klik op de boot en vaar naar Miklagard';

const ink = '#293f3c', pine = '#426558', gold = '#dbb46f', ivory = '#f6e5bb';
const red = '#a64b37', bronze = '#976b45';
const at = (x, y, scale, drawing) => `<g transform="translate(${x} ${y}) scale(${scale})">${drawing}</g>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, color, width = 2) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');

function materials(id, night = false) {
  function wash(name, colors) {
    return `<linearGradient id="miklagard-${id}-${name}" x2="0" y2="1" gradientUnits="objectBoundingBox">${colors.map((c,i) => `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  }
  return wash('sky', night ? ['#344f53','#90998a','#ecc48b'] : ['#c5c6a9','#f2d5a0','#f4e3bf'])
    + wash('sea', ['#a2b8a0','#679b92','#416f70'])
    + wash('brass', ['#e9c888','#a97c4b','#f2d89b','#b98953']);
}
const paint = (id, name) => `url(#miklagard-${id}-${name})`;

// Each crossover has a dark cut and a short light strand laid over it.
function braid(count, step = 24) {
  return repeat(count, i => at(i * step, 0, step / 24,
    line('M0 0Q6-10 12 0T24 0M0 0Q6 10 12 0T24 0', gold, 2.8)
    + line('M9-3.5 15 3.5', ink, 5) + line('M9-3.5 15 3.5', gold, 2.8)));
}

function raven() {
  // Hooked beak, stepped primaries, and a curling ribbon within the wing.
  return path('M-51-36Q-25-37-4-20Q4-15 12-24Q17-33 29-31Q36-30 38-25L52-21 38-16 31-17Q28-1 16 6Q3 16-11 13L-33 29-28 15-48 24-37 8-55 14-38-3Q-53-16-61-32L-39-22Z', ink)
    + path('M-46-27Q-20-26 1-10Q8-5 17-17Q13 1-1 2Q-22 0-46-27Z', '#627c69')
    + line('M-42-24Q-22-20-6-7T15-10M-33-14Q-18 2-3 5M-31 13-13 3', gold, 1.8)
    + path('M35-24 48-21 36-20Z', gold) + circle(28,-24,2.4,ivory)
    + line('M4 13 1 21-4 23m5-2 2 3M12 9l2 9-4 4', bronze, 1.8);
}

// Long jaw, swept-back crest and spiral cheek, like a carved stem post.
function beastHead() {
  return path('M-18 22Q-7 11-13-3L-25-14-12-11-18-25-2-17-2-31 8-20Q21-27 27-16L44-15 50-8 43-2 26-5 18 2 35 1 43-3Q42 8 28 10L14 9Q13 21 5 27Z', '#784a36')
    + path('M-10 19Q1 8-6-6L-14-16 0-9 0-20 8-13Q18-20 25-12L43-11 46-8 41-6 25-9 13-2Q4 6 13 12L4 22Z', gold)
    + line('M0 10Q-4-2 5-4T9 4Q5 7 4 2M17-14l8 1', ink, 2)
    + circle(22,-12,1.8,ink) + circle(40,-9,1.5,ink);
}

function serpent() {
  const coil = 'M-44 68C-95 54-57-7-26 7S5 70-35 60-50-14-7-35 44-27 34-4-17 18-13-13 27-57 21-85';
  return line(coil, ink, 15) + line(coil, '#ac8256', 11) + line(coil, gold, 2)
    + line('M-51 49Q-49 57-36 60M-12-19Q-15-9-11-3', ink, 15)
    + line('M-51 49Q-49 57-36 60M-12-19Q-15-9-11-3', '#ac8256', 10)
    + at(19,-86,.77,beastHead());
}

function fir(x, y, scale) {
  return at(x,y,scale,path('M-2 0v-27h4V0Z',bronze)
    + path('M0-57Q-3-43-13-33l9 1q-7 11-15 16l11 1-15 12Q-10-4 0-8q9 5 23 5L8-16l11 1L5-32l9 1Z',pine)
    + line('M0-46v36m0-16-7 6m7-16 5 5m-5 15 9 6','#9daa84',1.5));
}

function waterLines(y, rows, color) {
  return `<g fill="none" stroke="${color}" stroke-linecap="round" opacity=".58">${repeat(rows, r => repeat(9, i => {
    const x = (i * 91 + r * 37) % 754 - 24;
    return `<path d="M${x} ${y+r*22+5*Math.sin(i)}q15-4 27-1t21 1"/>`;
  }))}</g>`;
}

function stone(x,y,k) {
  return at(x,y,k, line('M-40 1Q-34 16 2 17t39-10M-29 17q16 8 43 4','#dae4ca',2.4)
    + path('M-31 5-18-13-4-23 13-18 30 2 19 9-9 10Z','#586b61')
    + path('M-31 5-16-13-4-23 3-13-8-7-15 3Z','#afae93')
    + line('m1-18 6 9 10 4m-31 8 10-7','#8f9b86',1.5));
}

function city() {
  const roof = (x,y,k) => at(x,y,k, path('M-24 0v-20h48V0Z','#cfa982')
    + path('M-29-20Q-24-33-2-37v-5h3v5q23 3 28 17Z','#875743')
    + line('M-21-19h42',gold,2));
  const tower = x => at(x,0,1,path('M-9 3v-33h18V3Z','#c2966c')
    + path('M-12-31v-6h5v3h4v-3h5v3h4v-3h6v6Z','#e7c599')
    + line('M-9-24H9M-9-21H9','#975f4c',1.2) + path('M-2-10v-6q2-4 4 0v6Z',ink));
  return roof(-61,-21,.85) + roof(65,-18,1.1) + roof(-35,-29,1.25)
    + path('M-41-12v-44h82v44Z','#e2c29a') + path('M-48-55Q-46-75-3-86v-5h4v5q42 9 47 31Z','#a8674c')
    + repeat(5,i=>line(`M0-84Q${(i-2)*15}-73 ${(i-2)*20}-56`,'#d7a076',1.4))
    + repeat(7,i=>path(`M${-35+i*10}-39v-7q3-6 6 0v7Z`,'#725b4f'))
    + roof(-30,-18,.83) + roof(32,-18,.83)
    + path('M-118 3v-21h236V3Z','#dab58b')
    + repeat(29,i=>path(`M${-118+i*8}-18v-4h5v4Z`,'#dfbf98'))
    + line('M-117-13h234M-117-9h234','#b78062',1.3)
    + [-106,-68,-29,30,70,108].map(tower).join('')
    + path('M-13 4v-8q13-24 26 0v8Z','#926f52') + path('M-8 4v-8q8-15 16 0v8Z', ink);
}

function shield(x,y,r,i) {
  return at(x,y,r/10,circle(0,0,10,'#624937')+circle(0,0,8.7,i%2 ? red : pine)
    + path('M0 0-8.5 0A8.5 8.5 0 0 1 0-8.5ZM0 0h8.5A8.5 8.5 0 0 1 0 8.5Z',gold)
    + circle(0,0,3.2,ink)+circle(-.6,-.6,1.8,'#cfbca0'));
}

function lozenge(x, y, size) {
  return at(x,y,size,path('M0-5 4 0 0 5-4 0Z',gold)+circle(0,0,1.3,red));
}

function longboat(sail = false) {
  const canvas = path('M-57-122Q-10-117 43-122Q61-89 46-53Q-4-44-57-53q15-33 0-69Z','#efd9ac')
    + path('M-54-120l10 1q13 32 0 66l-10-1q14-32 0-66Zm87 1 9-1q17 32 2 66l-9 1q15-33-2-66Z',red)
    + repeat(6,i=>lozenge(-48+3*Math.sin(i*Math.PI/5),-113+i*11,.72))
    + repeat(6,i=>lozenge(39+5*Math.sin(i*Math.PI/5),-113+i*11,.72))
    + at(-42,-114,.34,braid(10)) + at(-41,-55,.34,braid(10))
    + at(0,-82,.61,raven()) + line('M-55-119q47 7 98-1M-54-57q48 9 100 0','#b68c60',2);
  return (sail ? line('M-5-7V-137M-61-123l108 1','#6b4c39',3.3)
    + path('M-4-137q12-4 28 1l-9 3 7 2q-15-1-26 2Z',red)
    + line('M-5-132-81-22M-4-132 83-23M-55-54-75-20m120-34 32 32',bronze,1.3)+canvas : '')
    + path('M-98-44q-3-10 4-11 8 0 7 8-5-2-5 1 0 13 16 23 27 16 78 14 56-2 76-20 14-11 10-40l11 2q9 48-38 78-49 24-110 6-43-14-49-61Z','#704835')
    + path('M-89-32Q-35 13 41-7q37-6 49-31Q74 12 22 17q-73 7-111-49Z','#b3744c')
    + line('M-81-23Q-32 15 35 1q39-8 50-25M-68-10q62 37 132 5',gold,1.4)
    + repeat(18,i=>{
      const x=-63+i*7.7, y=12-.0035*x*x;
      return circle(x,y,1.05,'#edd197');
    })
    + line('M-93-42q9 31 25 35-8-7-8-13m164-30q2 21-14 35 13-7 16-21m-5-8q0-12 5-13t3 7-5 2',gold,1.6)
    + at(94,-66,.38,beastHead())
    + repeat(7,i=>shield(-54+17*i,-7+6*Math.sin(i*Math.PI/6),7.3,i));
}

function skiff() {
  return line('M-15 21q5 21 15 27 12-7 16-27','#d6e0c3',2)
    + repeat(4,i=>line(`M-8 ${-12+i*10}l-20 13m36-13 20 13`,'#634934',3.2))
    + path('M0-50Q35-12 0 47Q-35-12 0-50Z','#624638')
    + path('M0-41Q26-9 0 37Q-26-9 0-41Z','#cea16e')
    + at(0,-40,.24,beastHead()) + path('M-17 1q4-11 2-19 18 5 30 0 4 11 1 20-16 5-33-1Z',ivory)
    + at(0,-7,.22,raven()) + shield(0,19,6,0)
    + `<g class="mk-bale">${path('M-7-29H7v10H-7Z','#87513a')}${line('M-3-29v10m7-10v10',gold,2)}</g>`;
}

function worker(x,y,k,coat) {
  return at(x,y,k,line('M-6-23-11-6m17-18L13-6','#594f43',7)
    + path('M-14-9h6l1 7-12 1q-2-4 5-8Zm23 0 7 1 5 6-13 1Z','#634a37')
    + path('M-5-50Q6-53 11-45l2 12 5 12q-19 8-32 0l5-15Z',coat)
    + line('M-11-23q13 5 25-1M-8-34l19-2',gold,2)
    + path('M-7-51-12-46-17-24l8-6 8-17Z','#776148')
    + path('M-7-62q4-9 13-4l4 9 3 3-4 1-1 7-10-1Z','#d4a47b')
    + path('M-9-56q-6-16 8-17 9-1 11 10l-11-1-3 10Z','#80553d')
    + path('M-5-55q2 7 11 4l-3 8-7-3Z','#8a6148')
    + circle(5,-57,.95,ink) + line('M2-60l4-1','#795b42',1)
    + line('M-8-44l13 16m-17 4q12 4 26-1','#d4b37a',1)
    + circle(-6,-45,2.4,gold) + circle(5,-34,1.7,'#ecc997')
    + line('m5-43 9 10 12-5',coat,7) + circle(26,-38,3,'#deb389'));
}

const river = 'M315-20C300 61 197 135 201 212S128 308 157 387 104 496 160 574 121 691 92 780H657Q629 658 594 578T573 402Q631 313 559 233T486 100Q468 35 480-20Z';
// Chased metalwork on the dry margins of the chart, clear of the playable water.
function roundel(x,y,size,motif) {
  return at(x,y,size,circle(0,0,66,'#b39060')+circle(0,0,63,'#efe0b7')
    + circle(0,0,59,'#899982')+circle(0,0,56,'#dac89d')
    + repeat(28,i=>`<g transform="rotate(${i*360/28})">${path('m0-60-2-2 2-2 2 2Z',ink)}</g>`)
    + motif);
}
function chart(id) {
  const forest = [[68,326,.78],[95,322,.54],[116,332,.8],[590,321,.7],[620,326,.83],[653,315,.67],[65,498,.7],[94,506,.86],[126,512,.57],[590,589,.81],[623,580,1],[656,596,.74]];
  return path('M0 0H720V760H0Z','#e8d8ae')
    + repeat(12,i=>line(`M-40 ${i*81}q80-42 156-22t124-13m290 19q69-38 127-22t82-10`,'#dac89e',1.5))
    + line(river,'#b3b58a',19) + line(river,ivory,8) + path(river,paint(id,'sea'))
    + `<g fill="none" stroke="#dee6c8" stroke-linecap="round">${repeat(34,i=>`<path class="mk-ripple" d="M${210+i*73%313} ${211+i*53%397}q9 5 18 0"/>`)}</g>`
    + path('M0 389q92-55 189-27 90 23 173 5 85-22 182-12 79-19 176-6v58q-80-21-159 6-106-21-200 7-77 20-175-5Q90 394 0 439Z','#b1af79')
    + line('M0 388q92-55 189-27 90 23 173 5 85-22 182-12 79-19 176-6','#e8dca9',3)
    + line('M475 357q-15 18-3 32t5 23','#e9cea0',30)
    + repeat(6,i=>line(`m461 ${360+i*9} 25 -2`,bronze,4))
    + forest.map(args=>fir(...args)).join('')
    + roundel(632,239,.91,at(6,11,.48,serpent())) + roundel(93,209,.85,at(2,-1,.88,raven()))
    + at(91,565,.63,'<g transform="scale(-1 1)">'+raven()+'</g>')
    + at(360,171,1.03,city()) + [0,2].map(i=>stone(lanes[i],271,.98)).join('') + [1,2].map(i=>stone(lanes[i],510,1.05)).join('')
    + label(360,61,'MIKLAGARD',15,ink) + label(89,387,'OVER LAND',12,ink)
    + `<g class="mk-celebration" opacity="0" fill="${red}"><path d="M287 130V96l28 6-24 10v18Zm147 0V96l28 6-24 10v18Z"/></g>`;
}

function trim(height) {
  const band = y => at(0,y,1,path('M0-12H720V12H0Z',ink)+line('M0-9h720M0 9h720',bronze,1.3)+braid(30));
  return band(13)+band(height-13);
}

export function hero(id) {
  if (id !== 'hero') return departure(id);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rivierkaart met twee raven en een kronkelende draak langs de oevers. De roeiboot vaart tussen rotsen naar de koepels van Miklagard." data-scene="miklagard-${id}">
    <defs>${materials(id)}</defs>${chart(id)}${trim(760)}
    <g class="mk-freight" opacity="0">${at(507,399,.7,path('M-15-13h31V9h-31Z',bronze)+line('M-7-13V9m15-22V9',gold,3))}${worker(498,391,.46,pine)}</g>
    <g transform="translate(${lanes[1]} ${stops[0]})"><g class="mk-boat"><g class="mk-rocking">${skiff()}</g></g></g>${hintBar(welcome)}</svg>`;
}

function sun(x,y,r) {
  return at(x,y,r/55, circle(0,0,55,'#e7bd77')
    + `<circle r="62" fill="none" stroke="#dcac67" stroke-width="1.5"/>`
    + repeat(36,i=>`<g transform="rotate(${i*10})">${line('M0-66v-5','#d6ae77',1.8)}</g>`));
}
function shore(id, horizon, dusk = false) {
  return path('M0 0H720V760H0Z',paint(id,'sky')) + sun(dusk?490:226,horizon-99,57)
    + path(`M0 ${horizon-54}q90-74 198-26t192 5q125-82 238-44l92 21v114H0Z`,dusk?'#879487':'#adba9b')
    + path(`M0 ${horizon-15}q92-64 211-26t207 14q145-66 302-47v96H0Z`,dusk?'#627f74':'#829c83')
    + path(`M0 ${horizon}q156-10 325 0t395-6v460H0Z`,paint(id,'sea'))
    + waterLines(horizon+16,14,'#cedcc1');
}
function swell(x,y,k) {
  return at(x,y,k, path('M-80 17Q-30 20-7-10 8-29 31-20q-16-1-18 9 2 11 17 10Q54-3 72-13 48 10 23 14 2 17-11 9q-24 19-69 8Z','#4d8180')
    + line('M-80 15q43 5 71-26 15-16 31-10Q4-18 9-6t25 6','#dce6cc',2.2)
    + line('M-48 21q18-1 35-10m23 8q18 4 41-9','#b4cdb9',2));
}
function departure(id) {
  const vessel = at(345,485,2.25,longboat(true));
  // A low viewpoint and a full sail give the card and first chapter their own image.
  const scene = shore(id,355,true)
    + at(128,260,.67,raven()) + at(573,214,.52,'<g transform="scale(-1 1)">'+raven()+'</g>')
    + at(532,350,.43,city()) + swell(153,439,1.1)
    + (id === 'chapter' ? `<g class="m-bob">${vessel}</g>` : vessel)
    + swell(176,535,1.15) + swell(478,529,1.22) + swell(372,593,1.7)
    + trim(760);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Een schip met een gesneden drakenkop, beschilderde schilden en een raaf op het zeil. Boven het water vliegen twee raven, een knipoog naar de raven van Odin."><defs>${materials(id,true)}</defs>${scene}</svg>`;
}
export const card = () => departure('card');

function portage(id) {
  const bank = 'M0 409q159-96 347-55t373-45v124q-165 88-362 43T0 552Z';
  return shore(id,313) + [34,64,88,601,629,670].map((x,i)=>fir(x,316,1.2+i%2*.38)).join('')
    + path(bank,'#a4a879') + line('M0 409q159-96 347-55t373-45','#e4d7ab',5)
    + repeat(7,i=>at(169+i*32,426+i%3*3,1,path('m-12 0 23-19 6 6-22 20Z','#946c49')+circle(-10,2,4.2,'#d7bb88')))
    + at(279,400,1.55,longboat())
    + line('M422 334q30 23 122 22','#705338',3) + line('M422 337q33 24 122 22',gold,1.3)
    + worker(445,402,1.1,pine)+worker(489,398,1.17,red)+worker(531,396,1.09,'#54717b')
    + at(162,458,1.1,path('M-24-20q17-13 40-3l11 22q-25 8-54 1Z','#8a603e')+line('M-13-24-8 1m12-25 8 25','#e1bf85',3))
    + swell(501,534,1.2);
}

function workshop() {
  // View from inside the shed: rafters, hanging tool, chips and the hollow trunk.
  return path('M0 0H720V650H0Z','#5d4c3f')
    + path('M61 114H662V415H61Z','#d4e0d8')
    + sun(492,171,37) + path('M60 320q83-65 165-35t141 0q153-78 298-49v180H60Z','#aabcd0')
    + [100,129,178,545,586,630].map((x,i)=>fir(x,329+i%3*12,1+i%3*.24)).join('')
    + path('M53 324q105 36 208 13t159 5q99 22 246-32v128H53Z','#f0eee0')
    + path('M0 412q291-36 720-9v247H0Z','#bba17b')
    + repeat(8,i=>line(`M0 ${436+i*30}q160-18 353-9t367-9`,'#a18765',2))
    + path('M0 0h720v41L104 148l-8 282-36 10 3-288-63 7Z','#76583f')
    + line('M0 142 720 22M76 159l-2 238','#b68b62',4)
    + path('M576 0h37v398l-39 1Z','#85684c')
    + line('M585 103q17 72 3 154t4 122','#b08c64',3)
    + line('M127 125v97q-3 13-9 13M148 121v74',bronze,3)
    + path('M111 230l15-3 5 8-16 7Z',ink)
    + worker(405,403,2.02,pine)
    + line('m455 323-53 96','#6e4c36',6) + path('m399 412 12 4-5 12-24-6Z','#56666a')
    + path('M116 430q151-73 449-21-19 62-93 73l-277 4q-50-3-79-56Z','#8b603f')
    + path('M116 430q148-96 449-21-189 73-449 21Z','#d2aa70')
    + path('M145 426q162-63 380-14-221 50-380 14Z','#72573d')
    + line('M153 444q138 35 360-2M165 457q131 34 305 1M188 416q110-31 214-22','#be935c',2)
    + repeat(13,i=>at(192+i*24,498+12*Math.sin(i*2),1,path('m-7 0 8-4 9 2-9 4Z',i%2?ivory:'#dfbd80')));
}

function rapids(id) {
  return shore(id,264,true)
    + path('M0 116q106 37 152 98t85 88q-153 25-237 82Z','#697e6d')
    + path('M0 144q108 56 119 95l-59-22 29 44-89 29Z','#87967b')
    + path('M720 125q-91 45-124 97t-80 47q85 10 204-5Z','#677a6c')
    + swell(244,310,.82) + stone(498,312,1.24) + swell(554,334,1.05)
    + stone(98,381,1.52) + at(371,387,1.62,longboat()) + worker(283,433,1.43,red)
    + line('M331 357 282 452','#77533b',5) + swell(284,434,.67)
    + stone(481,463,1.72) + swell(483,491,1.22) + swell(142,497,1.37)
    + swell(334,554,1.6);
}

function harbour(id) {
  return shore(id,349) + at(367,347,2.52,city())
    + line('M96 354q254 9 530-4','#dac9a3',6)
    + at(342,344,1.08,worker(0,0,1.02,'#825665')+shield(-10,-29,13,0))
    + at(390,347,.94,worker(0,0,1,pine))
    + at(220,465,1.19,longboat(true)) + swell(316,502,1.07)
    + path('M470 481 720 430v27l-250 51Z','#8d6949')
    + line('m495 501 1 36m139-65 1 31','#73563d',9)
    + repeat(13,i=>line(`m${480+i*20} ${483-i*4} 8 10`,'#be9767',2));
}

// A round keepsake: the World Serpent closes the ring around the world tree.
// The two birds face inward on its branches. The landscape stays inside the story scenes.
function sprig(x, y, angle, scale) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
    ${line('M0 0q1-19 10-39',gold,2)}
    ${path('M2-11Q-12-13-11-25 1-24 2-11Zm4-10q-12-8-7-20 11 7 7 20Zm-2 7q16-2 21-17-16 0-21 17Zm4-18q1-14 15-21-1 16-15 21Z','#b59c64')}
  </g>`;
}

function brooch(id) {
  const ring = 'M53-137C124-110 156-37 135 51S36 163-47 136-164 34-135-51-45-161 31-143';
  const tree = 'M-12 92Q3 64-2 32t-1-53q-24-10-44-35 33 23 44 20 2-26-12-47Q6-67 9-44q18-1 39-26-10 25-37 39-7 19 1 43t-2 51l17 28-23-8Z';
  const branches = 'M0 13Q-32 6-56-20t-46-16M-39-5q-29 2-45-14M-56-20q0-24-17-40M3-3q28-2 47-27t43-25M48-26q19 1 34-10M18-32q0-24 10-34M-3 60q-12 29-46 35m48-30q20 23 50 22';
  return path('M0 0H720V650H0Z','#314c49')
    + repeat(22,i=>line(`M-20 ${i*34}q130-21 282-7t251-2 230 1`,'#3b5752',1.8))
    + at(360,318,1.5, circle(0,0,173,'#283e3c') + circle(0,0,166,paint(id,'brass')) + circle(0,0,155,'#614f3d')
      + circle(0,0,150,'#47635a') + circle(0,0,124,'#364e49')
      + repeat(64,i=>`<g transform="rotate(${i*360/64})">${path('m0-156-2-5 4 0Z','#795b42')}</g>`)
      + line(ring,ink,18)+line(ring,gold,13)+line(ring,bronze,3)
      + `<g transform="translate(40 -144) rotate(12) scale(.51)">${beastHead()}</g>`
      + repeat(32,i=>`<g transform="rotate(${i*11.25})">${line('M-3-130q2-6 7-6','#e6c688',1.8)}</g>`)
      + repeat(4,i=>`<g transform="rotate(${i*90+45})">${circle(0,-161,5.3,'#805e41')}${circle(-.8,-162,3.8,'#e1c490')}${circle(-1.7,-163,1.1,ivory)}</g>`)
      + path(tree,'#cfaa70') + line(branches,'#cdac77',4)
      + [[-99,-36,-23,.64],[-76,-58,-17,.75],[-33,-49,-31,.87],[-13,-74,-22,.76],[27,-65,8,.78],[82,-50,20,.78],[76,-33,54,.68]].map(args=>sprig(...args)).join('')
      + line('M-3 35q-8-19-33-20t-38-16q-10-12-2-17 12-4 13 10-12 4-8-5m78 40q1-15 22-18t33-15q9-14-2-15-8 0-6 9',bronze,2.7)
      + line('M-2 9q8 20 1 43t-22 33m31-9q16 26 45 21t21-14q-7-6-10 2m-65-9q-23 27-48 21t-14-13m58-10q0 17 10 26',gold,2.8)
      + repeat(6,i=>at(-91+i*32,90+9*Math.sin(i),.55,line('M-15 2q10 3 17-1t13-2',gold,2)))
      + at(-59,-51,.48,raven())+at(60,-55,.48,'<g transform="scale(-1 1)">'+raven()+'</g>')
      + heart(1,111,.23,'#d6a17b'))
    + trim(650);
}

export function chapter(i) {
  const id = 'chapter-'+i;
  const scenes = [
    null,
    ['Een schip met drakenkop en beschilderde schilden wordt op rollen over land getrokken.', () => portage(id)],
    ['Vanuit een houten werkplaats kijkt een botenbouwer uit op de sneeuw. Rond de uitgeholde stam liggen verse houtkrullen.', workshop],
    ['De Dnjepr stroomt in schuimende krullen rond de rotsen. Een reiziger loodst zijn schip met een stok door het water.', () => rapids(id)],
    ['Een schip met een ravenzeil vaart langs de torens, baksteenbanden en koepels van Constantinopel.', () => harbour(id)],
  ];
  const [description, draw] = scenes[i];
  return frame(description, draw()+trim(650), materials(id,i===3));
}
export function completion() {
  return frame('Een goudkleurige broche met de wereldboom, twee raven en de wereldslang die de rand vormt. Onder de wortels zit een klein hart.',brooch('brooch'),materials('brooch'));
}
