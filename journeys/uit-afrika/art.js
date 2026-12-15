// Uit Afrika artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
//
// The hero is a storybook world map (top) above a side-scrolling strip (bottom) where a little group of
// early humans walks. The map is drawn from rough longitude/latitude outlines with one simple projection,
// cut in the Atlantic so that Africa, Asia and the Americas sit in one row and the Bering Strait is in
// the middle. The route, its places and the strip's geometry are exported for the land-bridge game in
// motion.js: at the Bering Strait the strip turns into a cross-section of the sea between two banks.
import { C, SKINS, frame, backdrop, label, sparkle, heart, tuft, cloud, treeline, burst } from '../../art-kit.js';
import { hintBar } from '../../game.js';

const slug = 'uit-afrika';
const f = n => n.toFixed(1);

// ---- The map ---------------------------------------------------------------------------------------

// Longitudes west of 25°W are moved to the east side (+360) so the Americas sit to the right of Asia.
const U = lon => (lon < -25 ? lon + 360 : lon);
const X = lon => 28 + (lon + 20) * 1.84;
const Y = lat => 50 + (80 - lat) * 2.78;
const P = ([lon, lat]) => [X(U(lon)), Y(lat)];
const shape = pts => `M${pts.map(p => P(p).map(f).join(' ')).join('L')}Z`;
export const MAP = { x0: 28, x1: 692, y0: 44, y1: 452 };
const LAND = '#ebe1c7', SEA = '#c3d8cd';

const AFRICA = [[-17, 21], [-16, 14], [-13, 9], [-8, 4.5], [-3, 5], [3, 6], [8, 4.5], [9.5, 1], [9, -4], [12, -6], [13, -12], [12, -17], [15, -27], [18, -33], [20, -35], [26, -34], [32, -28], [35, -24], [35, -19], [40, -15], [40, -10], [39, -5], [42, -1], [48, 5], [51, 11], [43.3, 12.7], [42.8, 15], [40, 20], [38, 24], [35, 28], [34.3, 31.3], [32, 31], [25, 32], [20, 31], [15, 32], [10, 34], [10, 37], [0, 36], [-6, 36], [-10, 30], [-13, 27]];
// Europe and Asia in one outline. The Black Sea and the Caspian are painted over it afterwards.
const EURASIA = [[-9, 37], [-9, 43], [-2, 43.5], [-4, 48], [2, 51], [5, 53], [8, 54], [8, 57], [10, 57.5], [11, 55], [14, 54], [20, 55], [21, 57.5], [24, 59], [30, 60], [26, 65], [22, 66], [17, 62], [19, 60], [16, 56], [12, 56], [11, 59], [5, 58], [5, 62], [14, 67], [20, 70], [28, 71], [33, 69], [41, 67], [44, 68], [60, 69], [70, 73], [80, 73], [100, 77], [113, 74], [130, 71], [150, 71], [160, 69], [170, 70], [180, 69], [190.3, 66], [184, 64.5], [178, 62.5], [169, 60.5], [164, 60], [163, 57], [160, 53], [156.7, 51], [155.5, 56], [156, 59], [148, 59.5], [143, 59], [139, 54.5], [141, 52.5], [140, 48], [135, 43], [131, 42.5], [129, 40], [127.5, 39.5], [129, 35], [126.5, 34.5], [126, 37], [125, 39.5], [121.5, 39], [121.5, 37], [119, 37], [122, 36], [120, 34], [121.5, 31.5], [122, 30], [120, 26.5], [117, 23.5], [113, 22], [110, 21], [108, 21.5], [106, 19], [108.5, 15.5], [109, 12], [105, 8.6], [104.5, 10.5], [100.5, 13.5], [100, 10], [103, 5], [104, 1.5], [101, 3], [98.5, 8], [98.5, 13], [97.5, 16.5], [94.5, 16], [94, 19], [92, 21.5], [90, 22], [87, 21.5], [85, 19.5], [80.3, 15.5], [80, 10.3], [77.5, 8.1], [76, 10], [73, 17], [72.8, 21], [70, 21], [67, 24.8], [62, 25], [57, 25.7], [56.3, 27.1], [54, 26.7], [51, 27.5], [49, 30], [48, 29.8], [50, 26.5], [51.5, 24], [54, 24.2], [56.4, 26], [59.8, 22.5], [57.5, 18.5], [52, 16], [45, 12.8], [43.3, 12.7], [42.8, 15], [40, 20], [38, 24], [35, 28], [34.3, 31.3], [35.5, 34], [36, 36.5], [33, 36.2], [30, 36.2], [27.5, 37], [26.5, 39.5], [26, 40.4], [23.5, 40], [24, 38], [22, 36.5], [21, 38], [19.5, 41], [19, 42], [15, 45], [13, 45.5], [12.4, 44.5], [16, 41.5], [18.5, 40.2], [16, 38], [15.7, 38], [16, 40], [12.5, 41.8], [10, 44], [8, 44], [4, 43.3], [3, 42], [0, 38.8], [-1, 37.5], [-5, 36]];
const AMERICAS = [[-168, 65.5], [-165, 68.5], [-156, 71.3], [-141, 69.7], [-128, 70], [-115, 68.5], [-95, 68], [-85, 70], [-80, 63], [-78, 58], [-82, 52], [-92, 57], [-94, 59], [-88, 64], [-82, 66], [-75, 69], [-67, 62], [-62, 66], [-61, 60], [-65, 59.5], [-61, 56], [-56, 52], [-60, 50], [-65, 49], [-64, 46], [-66, 44.5], [-70, 43], [-70, 41.7], [-74, 40.5], [-76, 38], [-76, 35], [-81, 31.5], [-80, 26], [-81.5, 25.2], [-83, 29], [-85, 29.7], [-89, 30], [-90, 29], [-94, 29.5], [-97.5, 26.5], [-97.5, 22], [-96, 19], [-94, 18], [-91, 18.7], [-90.5, 21], [-87, 21.5], [-88, 16], [-83.5, 15], [-83.5, 10.8], [-82, 9], [-80, 9.3], [-77.5, 8.5], [-75, 11], [-71.5, 12], [-71, 11], [-68, 10.5], [-62, 10.7], [-61, 8.5], [-57, 6], [-52, 5], [-50, 1.5], [-48, -1], [-44, -2.5], [-40, -3], [-35, -5.5], [-35, -9], [-39, -13.5], [-39, -18], [-41, -22], [-45, -23.5], [-48.5, -26], [-48.5, -28.5], [-52, -32], [-55, -35], [-58, -34.5], [-57, -37.5], [-62, -39], [-65, -41], [-63.5, -42.5], [-65.5, -45], [-67.5, -46.5], [-65.8, -48], [-68.5, -50.5], [-69, -52.5], [-68.5, -54], [-65, -55], [-70, -55], [-74, -52], [-75.5, -47], [-73.5, -42], [-73.5, -37], [-71.5, -30], [-70.5, -23], [-70.2, -18.5], [-76, -14], [-79, -8], [-81, -5], [-80, -2], [-80, 0.5], [-78.5, 2], [-77.5, 4], [-77.4, 8], [-79.5, 8.9], [-83, 8.3], [-85.7, 10], [-87.5, 13], [-91, 14], [-94, 16], [-97, 16], [-101, 17.5], [-105.5, 20], [-105.5, 23], [-109, 25.5], [-112, 29], [-114.7, 31.7], [-117, 32.5], [-120.5, 34.5], [-122.5, 37.5], [-124, 40.5], [-124, 46.5], [-123, 48.5], [-127, 51], [-130, 55], [-134, 58], [-140, 59.5], [-147, 60.8], [-152, 59], [-154, 57.5], [-158, 56], [-162, 55], [-158, 58.7], [-162, 59.8], [-165, 62], [-161, 64.5]];
const HUDSON = [[-95, 59], [-92, 57], [-82, 52], [-78, 58], [-80, 63], [-85, 64], [-88, 64]];
const ISLANDS = [
  [[-5, 50], [1.5, 51], [0, 53], [-2, 56], [-3, 58.6], [-6, 58], [-5, 55], [-3, 54], [-4.5, 52]],
  [[130, 31], [132, 34], [135, 34], [140, 35.5], [141, 38], [142, 41.5], [140, 41], [139.5, 38], [136, 36.5], [133, 35.5], [131, 34]],
  [[95, 5.5], [98, 4], [104, -1], [106, -6], [102, -4], [96, 2]], [[109, 1.5], [111, 2], [115, 5], [117.5, 6.5], [119, 5], [117, 1], [116, -3.5], [112, -3.5], [110, -2]],
  [[105, -6], [114, -7.8], [114, -8.5], [106, -7]], [[131, -1], [138, -1.8], [145, -4.5], [150, -10], [142, -9], [138, -8], [134, -3.5]],
  [[114, -22], [122, -18], [126, -14], [130, -12.5], [136, -12], [136.5, -15], [140, -17.5], [142, -10.5], [145, -15], [149, -20], [153, -25], [153, -29], [150.5, -35], [147, -38.5], [144, -38.3], [140, -38], [138, -35.5], [135, -34.5], [131, -31.5], [124, -33.5], [118, -35], [115, -34], [115, -30], [113.5, -26]],
  [[173, -35], [178, -37.5], [175, -41.5], [174, -39]], [[172.5, -40.5], [174, -41.5], [171, -44.5], [168, -46.5], [166.5, -45.5]],
  [[44, -25], [47, -25], [50, -15], [49.5, -12], [47, -15], [44, -20]], [[120.2, 23], [121, 25.2], [122, 25], [121.5, 22]],
];
const RED_SEA = [[33, 29], [35, 28], [37, 24], [39.5, 20], [42, 15], [43.3, 12.7], [42, 13], [39, 16], [37, 21], [34.5, 26], [32.5, 29.8]];
const BLACK_SEA = [[28, 41.8], [28.5, 44], [30, 45.5], [32, 46.6], [33.5, 44.6], [35.5, 45], [37, 45.3], [39.5, 43.5], [41.6, 41.6], [39, 41], [35, 42], [31, 41.2], [29.2, 41.2]];
const CASPIAN = [[47, 45], [50, 46.5], [53, 46], [53, 42], [54, 40], [53.5, 37], [50, 37], [49, 40], [50, 41]];

// The walk of the first travellers, in unwrapped longitudes (Americas +360), loosely along coasts and
// plains. Index 23 is the Chukotka side of the Bering Strait.
const ROUTE_LL = [[37, -3], [38, 5], [38, 12], [36, 20], [32, 27.5], [35, 32], [38, 35], [45, 37], [52, 36], [60, 38], [68, 40], [76, 43], [85, 48], [95, 52], [105, 53], [115, 54], [125, 58], [135, 61], [145, 64], [155, 66], [165, 67.5], [175, 67.5], [184, 66.5], [190.4, 65.8],
  [192.5, 65.6], [200, 65], [210, 63.5], [222, 60], [233, 54], [240, 45], [241, 38], [245, 32], [250, 26], [258, 20], [267, 16.5], [276, 10], [281, 8.5], [283, 3], [282, -3], [284, -10], [290.5, -18], [289.5, -30], [288.5, -38], [288, -46], [290, -52], [292, -54]];
export const ROUTE = ROUTE_LL.map(([lon, lat]) => [X(lon), Y(lat)]);
const CUM = ROUTE.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - ROUTE[i - 1][0], p[1] - ROUTE[i - 1][1]) : 0), a), []);
export const LEN = CUM[CUM.length - 1];
// The point d map units along the route.
export function along(d) {
  d = Math.max(0, Math.min(LEN, d));
  let i = 1;
  while (i < CUM.length - 1 && CUM[i] < d) i++;
  const t = (d - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1), a = ROUTE[i - 1], b = ROUTE[i];
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t };
}
export const D_BERING = CUM[23];
// Places along the route (shown on the label above the strip) and the landscape sets, by route point.
export const PLACES = [[0, 'AFRIKA'], [5, 'AZIË'], [24, 'NOORD-AMERIKA'], [36, 'ZUID-AMERIKA'], [44, 'PATAGONIË']].map(([i, name]) => ({ from: CUM[i], name }));
export const SETS = [[0, 'sv'], [5, 'st'], [16, 'ij'], [29, 'zu']].map(([i, key]) => ({ from: CUM[i], key }));
// Distances of the stops the ambient demo walks between: the Levant, Siberia, the Bering Strait, Panama, Patagonia.
export const STOPS = [5, 15, 23, 36, ROUTE.length - 1].map(i => CUM[i]);

// ---- The strip -------------------------------------------------------------------------------------

// y0..y1 is the strip; feet the ground line of the road; left, right and road the walkers' x positions.
// BANK is where the sea trench begins and ends (x), SEABED and TOP the two ground heights of the Bering scene.
export const STRIP = { y0: 466, y1: 722, feet: 640, left: 150, right: 540, road: 300 };
const BANK = { l: 215, r: 505, slope: 47 }, SEABED = 652, TOP = 604;
const smooth = t => t * t * (3 - 2 * t);
// The ground height at x in the Bering scene.
export const gy = x => x < BANK.l ? TOP : x < BANK.l + BANK.slope ? TOP + (SEABED - TOP) * smooth((x - BANK.l) / BANK.slope)
  : x < BANK.r - BANK.slope ? SEABED : x < BANK.r ? TOP + (SEABED - TOP) * smooth((BANK.r - x) / BANK.slope) : TOP;
export const WATER_TOP = 604, WATER_DROP = 70;
export const CAMPS = [600, 645, 690];

// ---- People, animals and small props ---------------------------------------------------------------

const WOOD = '#7a5f3e', FUR = '#8a5d3f', FUR_DARK = '#6b4a32';

// An early human facing right, standing on its origin (the feet), about 66 tall (the spear is taller).
// heavy gives the broader body and brow ridge of a neanderthal.
function person({ skin = SKINS[3], cloth = C.rust, hair = '#3b342e', pack = false, spear = false, heavy = false } = {}) {
  const w = heavy ? 11 : 9;
  return `<ellipse rx="16" ry="3.5" fill="${C.green}" opacity=".16"/>
  <path d="M-5 -28V-4M5 -28V-4" stroke="#6b5a48" stroke-width="${heavy ? 7 : 6}" stroke-linecap="round"/><path d="M-9 -3h8M1 -3h9" stroke="#4a392c" stroke-width="4" stroke-linecap="round"/>
  ${pack ? `<circle cx="-13" cy="-42" r="8" fill="${C.woodDark}"/><path d="M-9 -50l12 10" stroke="#6b5a48" stroke-width="2"/>` : ''}
  <path d="M${-w} -50Q0 -57 ${w} -50L${w + 3} -24L${w - 2} -20L${w - 6} -23L0 -19L${-w + 5} -23L${-w + 2} -20L${-w - 3} -24Z" fill="${cloth}"/>
  <path d="M${-w + 1} -40H${w - 1}" stroke="#00000026" stroke-width="2"/>
  ${spear ? `<path d="M14 -30L20 -92" stroke="${WOOD}" stroke-width="2.6" stroke-linecap="round"/><path d="M17.5 -88L20.6 -99L23.4 -88Z" fill="#d4ccb8"/>` : ''}
  <path d="M4 -48L${spear ? 14 : 11} -36" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="0" cy="-60" r="${heavy ? 10 : 8.5}" fill="${skin}"/>
  <path d="M-9 -61Q-9 -71 0 -70Q9 -71 9 -62Q4 -66 -2 -65Q-6 -64 -9 -59Z" fill="${hair}"/>
  <circle cx="4" cy="-60" r="1.5" fill="${C.ink}"/>${heavy ? `<path d="M1 -64h9" stroke="${hair}" stroke-width="2.6" stroke-linecap="round"/>` : ''}`;
}
const WALKERS = [
  { off: 0, k: 1.2, opts: { skin: SKINS[3], cloth: C.rust, pack: true, spear: true } },
  { off: -34, k: 1.2, opts: { skin: SKINS[5], cloth: C.tunic, hair: '#2f2823' } },
  { off: -62, k: .9, opts: { skin: SKINS[1], cloth: C.gold, hair: '#6b4a32' } },
];

// A woolly mammoth facing right, standing on its origin (the feet), about 100 wide and 78 tall.
const mammoth = () => `<ellipse rx="52" ry="6" fill="${C.green}" opacity=".16"/>
  <path d="M-28 -34V-2M-12 -32V-2M14 -32V-2M30 -34V-2" stroke="${FUR_DARK}" stroke-width="11" stroke-linecap="round"/>
  <path d="M-46 -48q-10 4-8 18" stroke="${FUR_DARK}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cy="-46" rx="46" ry="29" fill="${FUR}"/><path d="M-40 -34Q-30 -20 -20 -30Q-10 -18 0 -28Q10 -16 22 -28Q32 -18 40 -32Q30 -24 0 -26Q-30 -24 -40 -34Z" fill="${FUR_DARK}" opacity=".8"/>
  <circle cx="36" cy="-60" r="23" fill="${FUR}"/><path d="M20 -78Q36 -92 52 -74Q40 -80 26 -72Z" fill="${FUR_DARK}"/>
  <ellipse cx="29" cy="-56" rx="8" ry="12" fill="${FUR_DARK}"/>
  <path d="M54 -58Q68 -46 62 -18Q62 -10 68 -9" stroke="#7d5236" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M50 -44Q76 -40 82 -66" stroke="#f1e8cf" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="47" cy="-64" r="2.4" fill="${C.ink}"/>`;

// A flat-topped acacia and a spruce standing on (x, y); k scales them.
const acacia = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0Q-2 -18 -8 -34M-2 -16Q8 -26 14 -36" stroke="${WOOD}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-38" rx="34" ry="9" fill="#7c9a5c"/><ellipse cx="14" cy="-43" rx="22" ry="7" fill="#8fab68"/></g>`;
const spruce = (x, y, k, fill) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -62L-16 -26H-9L-22 0H22L9 -26H16Z" fill="${fill}"/><rect x="-3" width="6" height="6" fill="${FUR_DARK}"/></g>`;

// A campfire standing on (x, y); k scales it. The flames have class "flame" and the glow "fire-glow".
const campfire = (x, y, k = 1, glow = true) => `<g transform="translate(${x} ${y}) scale(${k})">${glow ? `<ellipse class="fire-glow m-twinkle" cy="-14" rx="46" ry="30" fill="#f4d98f" opacity=".45"/>` : ''}
  <path d="M-16 -3L14 -10M16 -3L-14 -10" stroke="${C.woodDark}" stroke-width="6" stroke-linecap="round"/>
  <path class="flame" d="M0 -12Q-13 -22 -5 -38Q-4 -28 2 -32Q10 -24 0 -12Z" fill="#e59a4b"/><path class="flame" d="M0 -12Q-6 -18 -1 -27Q3 -22 5 -17Q4 -13 0 -12Z" fill="#f4d98f"/></g>`;

// ---- The landscape sets of the strip ----------------------------------------------------------------

const SKY = { sv: '#f6e4b8', st: '#e9ebd1', ij: '#dce9ee', zu: '#e4ecdc' };
const GROUND = { sv: '#d9c380', st: '#c8c68a', ij: '#edf2f0', zu: '#a8ba87' };
const TUFT = { sv: '#a8b062', st: '#9aa35e', ij: '#8aa294', zu: '#5f8a63' };
const tile = fn => `${fn(0)}${fn(720)}`;
const FAR = {
  sv: o => `<path d="M${o} 604Q${o + 100} 566 ${o + 210} 592T${o + 420} 586T${o + 640} 578T${o + 720} 604Z" fill="#cbb987"/><path d="M${o + 430} 604L${o + 500} 552L${o + 585} 604Z" fill="#c2ae82"/>`,
  st: o => `<path d="M${o} 604L${o + 80} 530L${o + 130} 566L${o + 210} 510L${o + 300} 604Z" fill="#b9c3c2"/><path d="M${o + 300} 604L${o + 420} 520L${o + 510} 604Z" fill="#c4cdca"/><path d="M${o + 500} 604L${o + 600} 545L${o + 720} 604Z" fill="#b9c3c2"/><path d="M${o + 210} 510l16 24-14-6-12 6ZM${o + 420} 520l18 26-16-6-14 8ZM${o + 80} 530l12 18-10-4-8 6Z" fill="#f7f5ed"/>`,
  ij: o => `<path d="M${o} 604V556L${o + 70} 536L${o + 160} 556L${o + 250} 534L${o + 340} 560L${o + 340} 604Z" fill="#d3e5ec"/><path d="M${o + 340} 604V552L${o + 430} 530L${o + 520} 552L${o + 620} 538L${o + 720} 556V604Z" fill="#c9dde6"/><path d="M${o + 70} 536L${o + 160} 556L${o + 130} 604H${o + 40}Z" fill="#e8f3f6" opacity=".7"/>`,
  zu: o => `<path d="M${o} 604L${o + 60} 548L${o + 100} 572L${o + 170} 500L${o + 250} 604Z" fill="#8fa8a0"/><path d="M${o + 250} 604L${o + 360} 520L${o + 450} 604Z" fill="#9db4aa"/><path d="M${o + 430} 604L${o + 540} 540L${o + 620} 590L${o + 660} 560L${o + 720} 604Z" fill="#8fa8a0"/><path d="M${o + 170} 500l18 30-16-6-14 8ZM${o + 360} 520l20 34-18-8-16 10ZM${o + 540} 540l16 26-14-6-12 8Z" fill="#f7f9f6"/>`,
};
const MID = {
  sv: o => `${acacia(o + 70, 622, 1)}${acacia(o + 310, 624, .8)}${acacia(o + 540, 622, 1.1)}`,
  st: o => [[60, 14], [150, 9], [330, 16], [470, 10], [610, 13]].map(([x, r], i) => `<path d="M${o + x} 622V${622 - r}" stroke="${WOOD}" stroke-width="3"/><circle cx="${o + x}" cy="${606 - r}" r="${r}" fill="${i % 2 ? '#8da36a' : '#a0b177'}"/>`).join('') + `<ellipse cx="${o + 240}" cy="622" rx="16" ry="8" fill="#a39b86"/><ellipse cx="${o + 540}" cy="622" rx="12" ry="6" fill="#b3ab96"/>`,
  ij: o => `${spruce(o + 60, 624, .9, '#5f7f6e')}${spruce(o + 110, 622, 1.1, '#6f8e7c')}${spruce(o + 380, 624, 1, '#5f7f6e')}${spruce(o + 570, 622, 1.2, '#6f8e7c')}<ellipse cx="${o + 250}" cy="624" rx="40" ry="9" fill="#f6f8f7"/>`,
  zu: o => `${spruce(o + 90, 624, 1, '#4f7c5d')}${spruce(o + 140, 622, 1.2, '#5f8a67')}${spruce(o + 360, 624, .9, '#4f7c5d')}${spruce(o + 420, 622, 1.1, '#5f8a67')}${spruce(o + 600, 624, 1, '#4f7c5d')}`,
};
const FORE = key => o => [40, 170, 310, 470, 620].map((x, i) => tuft(o + x + (i % 2) * 20, 706 + (i % 3) * 5, TUFT[key], '')).join('');
// A pair of small footprints every 60 px, behind the walkers.
const FOOT = Array.from({ length: 14 }, (_, i) => `<ellipse cx="${i * 60 + 10}" cy="${650 + (i % 2) * 7}" rx="5" ry="2.6"/><ellipse cx="${i * 60 + 24}" cy="${654 + (i % 2) * 7}" rx="5" ry="2.6"/>`).join('');

// The Bering Strait as a cross-section: two banks, the dry sea floor between them and the sea on top.
// Everything here is hidden until the walkers reach the strait.
function bering(p) {
  const water = `<path d="M${BANK.l - 10} ${WATER_TOP}q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V760H${BANK.l - 10}Z" fill="#7fb0b5" opacity=".72"/><path d="M${BANK.l - 10} ${WATER_TOP + 12}q20 -6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#e9f4f2" stroke-width="2.4" fill="none" opacity=".7"/>`;
  const camps = CAMPS.map(x => `<g class="camp" opacity="0" transform="translate(${x} ${TOP + 4})">${campfire(0, 0, .6, false)}<g transform="translate(-14 0) scale(.66)">${person({ skin: SKINS[3], cloth: C.rust, pack: true })}</g><g transform="translate(14 0) scale(-.6 .6)">${person({ skin: SKINS[1], cloth: C.gold })}</g></g>`).join('');
  return `<g class="bering" opacity="0">
    <rect y="${STRIP.y0}" width="720" height="${STRIP.y1 - STRIP.y0}" fill="#dcebf0"/>
    <path d="M0 604V560L70 540L150 560L260 546L400 566L520 548L640 562L720 552V604Z" fill="#d3e5ec"/><path d="M70 540L150 560L120 604H40Z" fill="#e8f3f6" opacity=".6"/>
    <g class="ice"><path d="M430 604Q462 524 560 506Q650 488 720 522V604Z" fill="#e8f3f6"/><path d="M500 560Q560 520 640 528" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M470 590Q520 560 600 566" stroke="#c6dce6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/></g>
    <g clip-path="url(#${p}-trench)"><g class="water">${water}</g></g>
    <rect x="${BANK.l}" y="${SEABED}" width="${BANK.r - BANK.l}" height="100" fill="#b6c28a"/><path d="M${BANK.l} ${SEABED}H${BANK.r}" stroke="#9cb06e" stroke-width="6"/>
    ${tuft(300, SEABED + 2, '#7a9a5e', '')}${tuft(380, SEABED + 2, '#7a9a5e', '')}<ellipse cx="340" cy="${SEABED + 22}" rx="14" ry="4" fill="#c9bf9c"/>
    <path d="M0 ${TOP}H${BANK.l}C${BANK.l + 23} ${TOP} ${BANK.l + 24} ${SEABED} ${BANK.l + BANK.slope} ${SEABED}V760H0Z" fill="#c9d4a0"/>
    <path d="M${BANK.r} ${TOP}H720V760H${BANK.r - BANK.slope}V${SEABED}C${BANK.r - 24} ${SEABED} ${BANK.r - 23} ${TOP} ${BANK.r} ${TOP}Z" fill="#c9d4a0"/>
    <path d="M0 ${TOP}H${BANK.l}M${BANK.r} ${TOP}H720" stroke="#a9bd7a" stroke-width="5"/>
    <g transform="translate(652 ${TOP - 14}) scale(.5)">${mammoth()}</g>
    ${camps}
  </g>`;
}

// The journey-home and chapter-1 scene, and the landing card.
function hero(id) {
  const p = `${slug}-${id}`;
  const lines = [-60, -30, 0, 30, 60].map(lat => `<path d="M${MAP.x0} ${f(Y(lat))}H${MAP.x1}" stroke="#fbf6e6" stroke-width="1" opacity=".5"${lat === 0 ? ' stroke-dasharray="4 6"' : ''}/>`).join('');
  const names = [['AFRIKA', 20, 5], ['AZIË', 98, 48], ['NOORD-AMERIKA', 250, 47], ['ZUID-AMERIKA', 304, -14], ['AUSTRALIË', 134, -27]].map(([t, lon, lat]) => label(f(X(lon)), f(Y(lat)), t, 11, '#a99f82')).join('');
  const route = `M${ROUTE.map(p2 => p2.map(f).join(' ')).join('L')}`;
  const start = ROUTE[0];
  const walkers = WALKERS.map((w, i) => `<g class="walker" data-off="${w.off}" data-k="${w.k}" transform="translate(${STRIP.road + w.off} ${STRIP.feet}) scale(${w.k})">${person(w.opts)}</g>`).join('');
  const sets = ['sv', 'st', 'ij', 'zu'];
  const per = (fn, key) => `<g data-set="${key}" opacity="${key === 'sv' ? 1 : 0}">${tile(fn)}</g>`;
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een wereldkaart met een stippellijn van Oost-Afrika door Azië en over de Beringstraat naar Amerika, helemaal tot de zuidpunt van Zuid-Amerika. Onder de kaart loopt een groepje vroege mensen met speren en bundels door een landschap dat verandert van savanne naar sneeuw en bergen.">
  <defs>
    <clipPath id="${p}-mapclip"><rect x="${MAP.x0}" y="${MAP.y0}" width="${MAP.x1 - MAP.x0}" height="${MAP.y1 - MAP.y0}" rx="22"/></clipPath>
    <clipPath id="${p}-strip"><rect y="${STRIP.y0}" width="720" height="${STRIP.y1 - STRIP.y0}"/></clipPath>
    <clipPath id="${p}-feet"><rect x="0" y="600" width="270" height="110"/></clipPath>
    <clipPath id="${p}-trench"><rect x="${BANK.l}" y="540" width="${BANK.r - BANK.l}" height="200"/></clipPath>
  </defs>
  <rect width="720" height="760" fill="#f4efdf"/>
  <g class="layer">
    <rect x="${MAP.x0}" y="${MAP.y0}" width="${MAP.x1 - MAP.x0}" height="${MAP.y1 - MAP.y0}" rx="22" fill="${SEA}"/>
    <g clip-path="url(#${p}-mapclip)">
      ${lines}
      <g fill="${LAND}">${[AFRICA, EURASIA, AMERICAS, ...ISLANDS].map(pts => `<path d="${shape(pts)}"/>`).join('')}</g>
      <g fill="${SEA}">${[RED_SEA, BLACK_SEA, CASPIAN, HUDSON].map(pts => `<path d="${shape(pts)}"/>`).join('')}</g>
      ${names}
      <path d="${route}" fill="none" stroke="#a28056" stroke-width="1.8" stroke-dasharray="5 5" stroke-linejoin="round" opacity=".75"/>
      <path class="trail" d="${route}" fill="none" stroke="#b76e55" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(LEN + 2)} ${f(LEN + 2)}" stroke-dashoffset="${f(LEN + 2)}"/>
      <g class="marker" transform="translate(${f(start[0])} ${f(start[1])})"><circle class="halo" r="12" fill="${C.yellow}" opacity=".55"/><circle r="6" fill="${C.rust}"/><circle r="2.3" fill="#fbf6e6"/></g>
    </g>
    <rect x="${MAP.x0}" y="${MAP.y0}" width="${MAP.x1 - MAP.x0}" height="${MAP.y1 - MAP.y0}" rx="22" fill="none" stroke="#d8cfb4" stroke-width="3"/>
  </g>
  <g class="layer" clip-path="url(#${p}-strip)">
    ${sets.map(k => `<rect data-set="${k}" y="${STRIP.y0}" width="720" height="${STRIP.y1 - STRIP.y0}" fill="${SKY[k]}" opacity="${k === 'sv' ? 1 : 0}"/>`).join('')}
    <g class="far">${sets.map(k => per(FAR[k], k)).join('')}</g>
    ${sets.map(k => `<rect data-set="${k}" y="606" width="720" height="120" fill="${GROUND[k]}" opacity="${k === 'sv' ? 1 : 0}"/>`).join('')}
    <g class="mid">${sets.map(k => per(MID[k], k)).join('')}</g>
    <g clip-path="url(#${p}-feet)"><g class="dashes" fill="#8a6f52" opacity=".34">${FOOT}</g></g>
    <g class="fore">${sets.map(k => per(FORE(k), k)).join('')}</g>
    ${bering(p)}
    <g transform="translate(360 490)"><rect class="place-pill" x="-92" y="-14" width="184" height="26" rx="13" fill="#f9f7e5" opacity=".9"/><text class="place-text" y="4" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" letter-spacing="1.5" fill="${C.green}">AFRIKA</text></g>
    <g class="fire" opacity="0">${campfire(450, STRIP.feet + 2, 1.3)}</g>
    <g class="walkers">${walkers}</g>
    <g class="burst-holder">${burst(10, 14, 40)}</g>
  </g>
  <rect class="veil" width="720" height="760" fill="#f7f5ed" opacity="0"/>
  ${hintBar('Klik op de kaart en wandel mee uit Afrika', { y: 662 })}
  </svg>`;
}

// ---- Chapter illustrations (720×650) ----------------------------------------------------------------

// Chapter 2: the oldest Homo sapiens bones, found in a cave in Morocco.
function dig() {
  const skull = `<g transform="translate(360 482)"><path d="M-74 24Q0 12 74 24L64 52Q0 60 -64 52Z" fill="${C.rust}"/><path d="M-74 24Q0 12 74 24" stroke="#e59a7e" stroke-width="3" fill="none"/>
    <ellipse cy="-18" rx="38" ry="34" fill="#efe3c8"/><path d="M-30 -2Q-30 22 -20 26H20Q30 22 30 -2Z" fill="#e6d8b8"/>
    <ellipse cx="-14" cy="-8" rx="9.5" ry="10" fill="${C.ink}"/><ellipse cx="14" cy="-8" rx="9.5" ry="10" fill="${C.ink}"/><path d="M0 4l-5 11h10Z" fill="${C.ink}"/>
    <path d="M-16 20h32" stroke="#bfae86" stroke-width="2"/><path d="M-12 18v6M-6 18v6M0 18v6M6 18v6M12 18v6" stroke="#bfae86" stroke-width="1.6"/>
    <path d="M-30 -30Q0 -56 30 -30" stroke="#fffaf0" stroke-width="3" fill="none" opacity=".7"/></g>`;
  const grid = [0, 1, 2, 3, 4].map(i => `<path d="M${200 + i * 80} 410V560" stroke="#a28056" stroke-width="2" stroke-dasharray="4 5"/>`).join('') + [0, 1, 2].map(i => `<path d="M190 ${420 + i * 60}H540" stroke="#a28056" stroke-width="2" stroke-dasharray="4 5"/>`).join('');
  return frame('Illustratie van een grot in een rotswand in Marokko. Op een rood kleed ligt een oude, mensachtige schedel, naast een penseel en een troffel. Een onderzoeker met een hoed kijkt toe en daarboven staat 300.000 jaar.',
    `${backdrop('#f1e6c8', '#f7edd4')}
    <path d="M60 470L150 260Q210 170 300 200Q360 120 440 180Q540 150 590 260L670 470Z" fill="#c9a577"/>
    <path d="M150 260Q210 170 300 200Q360 120 440 180Q540 150 590 260L560 300Q440 250 360 290Q250 240 150 300Z" fill="#d9b98a"/>
    <path d="M250 470Q250 330 360 330Q470 330 470 470Z" fill="#6e5846"/><path d="M270 470Q270 352 360 352Q450 352 450 470Z" fill="#4a392c"/>
    <rect x="30" y="460" width="660" height="190" fill="#e0c595"/><path d="M30 470Q200 450 360 466T690 458V480H30Z" fill="#d9b98a"/>
    ${grid}${skull}
    <g transform="translate(470 510) rotate(-18)"><rect width="46" height="7" rx="3" fill="${WOOD}"/><path d="M44 -2l16 5-16 5Z" fill="#cfc7b5"/></g>
    <g transform="translate(250 518) rotate(24)"><rect width="38" height="6" rx="3" fill="${WOOD}"/><path d="M-2 -4h-14l4 7 10 3Z" fill="#d9a85a"/></g>
    <g transform="translate(575 520) scale(1.5)"><ellipse rx="16" ry="3.5" fill="${C.green}" opacity=".16"/><path d="M-5 -28V-4M5 -28V-4" stroke="#6b5a48" stroke-width="6" stroke-linecap="round"/><path d="M-10 -52Q0 -58 10 -52L13 -24H-13Z" fill="#b9a77a"/><path d="M8 -46L16 -34" stroke="${SKINS[2]}" stroke-width="5" stroke-linecap="round"/><circle cy="-60" r="8.5" fill="${SKINS[2]}"/><path d="M-13 -62Q0 -86 13 -62Q0 -58 -13 -62Z" fill="#f4e9cc"/><circle cx="4" cy="-60" r="1.5" fill="${C.ink}"/></g>
    <g transform="translate(360 150)"><path d="M-130 -30H130L108 0L130 30H-130L-108 0Z" fill="${C.green}"/>${label(0, 9, '300.000 JAAR', 26, '#fbf6e6')}</g>
    ${label(360, 314, 'JEBEL IRHOUD · MAROKKO', 13, '#6e5846')}
    ${sparkle(110, 340, .8, -1)}${sparkle(620, 330, .7, -2.2)}`);
}

// Chapter 3: a campfire where two kinds of people meet, and a reed boat setting off over the sea.
function meeting() {
  return frame('Illustratie van een strand bij zonsondergang. Bij een kampvuur zitten een mens en een neanderthaler naast elkaar met een kind tussen hen in. Rechts vaart een klein rieten bootje met twee reizigers de zee op, richting de zon.',
    `<defs><linearGradient id="${slug}-c3-sky" x2="0" y2="1"><stop stop-color="#f6cf9a"/><stop offset=".55" stop-color="#f8e3bd"/><stop offset="1" stop-color="#f8f0da"/></linearGradient></defs>
    <rect width="720" height="650" fill="url(#${slug}-c3-sky)"/>
    <g transform="translate(470 330)"><circle r="96" fill="#f7d98f" opacity=".4"/><circle r="64" fill="#f0b76a"/><circle r="52" fill="#f7cf86"/></g>
    ${cloud(150, 110, 1.3, 'm-drift')}${cloud(600, 90, .9, 'm-drift')}
    <rect y="330" width="720" height="150" fill="#8fc0bd"/><rect y="330" width="720" height="26" fill="#b9d8d0"/>
    <path d="M380 340H560M400 356H540M360 372H580" stroke="#f7d98f" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <g class="m-float"><g transform="translate(540 392)"><path d="M-70 0Q-50 24 0 26Q50 24 70 0Q40 8 0 8Q-40 8 -70 0Z" fill="#c9a24a"/><path d="M-70 0Q-80 -14 -72 -22Q-62 -4 -50 0Z" fill="#d9b86a"/><path d="M70 0Q80 -14 72 -22Q62 -4 50 0Z" fill="#d9b86a"/><path d="M-60 12Q0 22 60 12" stroke="#a8843a" stroke-width="3" fill="none"/>
      <g transform="translate(-22 -2) scale(.9)"><path d="M-5 -28V-4M5 -28V-4" stroke="#6b5a48" stroke-width="6" stroke-linecap="round"/><path d="M-9 -50Q0 -57 9 -50L11 -24H-11Z" fill="${C.sage}"/><circle cy="-60" r="8.5" fill="${SKINS[3]}"/><path d="M-9 -61Q-9 -71 0 -70Q9 -71 9 -62Q4 -66 -2 -65Z" fill="#3b342e"/></g>
      <g transform="translate(18 -2) scale(.9)"><path d="M-5 -28V-4M5 -28V-4" stroke="#6b5a48" stroke-width="6" stroke-linecap="round"/><path d="M-9 -50Q0 -57 9 -50L11 -24H-11Z" fill="${C.tunic}"/><circle cy="-60" r="8.5" fill="${SKINS[5]}"/><path d="M-9 -61Q-9 -71 0 -70Q9 -71 9 -62Q4 -66 -2 -65Z" fill="#2f2823"/></g></g></g>
    <path d="M0 470Q180 440 360 462T720 450V650H0Z" fill="#e8d3a0"/><path d="M0 560Q200 520 400 556T720 540V650H0Z" fill="#dec48c"/>
    <path d="M0 470Q180 440 360 462T720 450" stroke="#fbf6e6" stroke-width="6" fill="none" opacity=".7"/>
    <g transform="translate(200 560)">${campfire(0, 0, 1.4)}
      <g transform="translate(-70 6) scale(1.5)">${person({ skin: SKINS[1], cloth: C.rust, pack: false })}</g>
      <g transform="translate(86 6) scale(-1.55 1.55)">${person({ skin: '#e9c5ac', cloth: '#8c7456', hair: '#8a5a3a', heavy: true })}</g>
      <g transform="translate(14 14) scale(1.05)">${person({ skin: SKINS[4], cloth: C.gold, hair: '#6b4a32' })}</g></g>
    <g class="m-float">${heart(210, 400, .45, '#c98f9d')}</g>
    ${label(540, 440, 'OVER ZEE', 14, '#6e5846')}
    ${sparkle(90, 220, .8, -1)}${sparkle(640, 180, .7, -2)}`);
}

// Chapter 4: the Bering land bridge, a grass plain with mammoths and a hunting group.
function landbridge() {
  const big = (x, y, k, d) => `<g class="m-bob" style="--d:${d}s"><g transform="translate(${x} ${y}) scale(${k})">${mammoth()}</g></g>`;
  return frame('Illustratie van de landbrug tussen Siberië en Alaska: een grasvlakte vol mammoeten onder een bleke lucht, met ijsmuren in de verte. Drie jagers met speren lopen achter de kudde aan.',
    `<defs><linearGradient id="${slug}-c4-sky" x2="0" y2="1"><stop stop-color="#cfe2ea"/><stop offset="1" stop-color="#eef3ec"/></linearGradient></defs>
    <rect width="720" height="650" fill="url(#${slug}-c4-sky)"/>
    <path d="M0 360V290L90 250L190 292L290 240L400 300L500 250L610 296L720 262V360Z" fill="#d3e5ec"/><path d="M90 250L190 292L160 360H60Z" fill="#e8f3f6" opacity=".8"/><path d="M500 250L610 296L580 360H470Z" fill="#e8f3f6" opacity=".8"/>
    <path d="M0 360Q180 330 360 352T720 340V650H0Z" fill="#cfd6a0"/><path d="M0 470Q200 430 400 462T720 450V650H0Z" fill="#bcc88a"/>
    ${cloud(160, 120, 1.2, 'm-drift')}${cloud(560, 160, 1, 'm-drift')}
    ${big(430, 420, .6, -1)}${big(560, 405, .5, -2.4)}${big(330, 392, .46, -.6)}
    ${big(500, 560, 1.5, -1.6)}
    <g transform="translate(150 560) scale(1.4)">${person({ skin: SKINS[3], cloth: C.rust, pack: true, spear: true })}</g>
    <g transform="translate(96 574) scale(1.4)">${person({ skin: SKINS[5], cloth: C.tunic, spear: true, hair: '#2f2823' })}</g>
    <g transform="translate(50 584) scale(1.1)">${person({ skin: SKINS[1], cloth: C.gold, hair: '#6b4a32' })}</g>
    ${tuft(260, 600, '#8a9a58', 'm-sway')}${tuft(640, 610, '#8a9a58', 'm-sway')}${tuft(380, 520, '#8a9a58', 'm-sway')}
    ${label(360, 70, 'BERINGIA', 22, '#6e8794')}
    ${sparkle(110, 220, .7, -1)}${sparkle(640, 220, .6, -2.3)}`);
}

// Chapter 5: the far south, with granite towers, a glacier lake and a camp at dusk.
function patagonia() {
  const stars = [[90, 90, .8], [200, 150, .6], [330, 70, .9], [470, 120, .7], [600, 80, .8], [660, 190, .6]].map(([x, y, s], i) => sparkle(x, y, s, -i * .7, '#f7e9b5')).join('');
  return frame('Illustratie van Patagonië in de schemering: scherpe granieten bergtoppen met sneeuw, een turquoise gletsjermeer en een kampvuur waaromheen drie reizigers zitten. De eerste sterren verschijnen.',
    `<defs><linearGradient id="${slug}-c5-sky" x2="0" y2="1"><stop stop-color="#34506a"/><stop offset=".6" stop-color="#8c97a8"/><stop offset="1" stop-color="#e7c8a0"/></linearGradient></defs>
    <rect width="720" height="650" fill="url(#${slug}-c5-sky)"/>${stars}
    <path d="M0 420L70 330L110 360L170 230L200 300L240 250L300 380L340 300L400 150L440 260L470 220L540 380L590 310L650 340L720 400V470H0Z" fill="#6b7f8e"/>
    <path d="M170 230L200 300L184 292L172 262L158 296Z M400 150L440 260L420 250L404 196L386 252Z M240 250L270 320L250 308Z" fill="#f2f4f1"/>
    <path d="M0 440L120 390L220 430L330 380L470 440L600 390L720 430V500H0Z" fill="#8fa3a0"/>
    <path d="M0 470Q200 450 400 470T720 460V520H0Z" fill="#5f9a96"/><path d="M60 486Q200 474 340 486M380 496Q500 484 640 494" stroke="#a9d3cc" stroke-width="3" fill="none" opacity=".7"/>
    <path d="M0 520Q200 490 400 516T720 500V650H0Z" fill="#7d9166"/><path d="M0 580Q240 540 460 576T720 560V650H0Z" fill="#69805a"/>
    ${treeline(560, 540, 30, '#3f5f4a', '', -20, 200)}${treeline(560, 546, 34, '#4a6b52', '', 560, 740)}
    <g transform="translate(360 590)">${campfire(0, 0, 1.7)}
      <g transform="translate(-86 6) scale(1.5)">${person({ skin: SKINS[3], cloth: C.rust, pack: true })}</g>
      <g transform="translate(94 6) scale(-1.5 1.5)">${person({ skin: SKINS[5], cloth: C.tunic, hair: '#2f2823' })}</g>
      <g transform="translate(-34 18) scale(1.1)">${person({ skin: SKINS[1], cloth: C.gold, hair: '#6b4a32' })}</g></g>
    ${label(360, 70, 'PATAGONIË', 22, '#e7ecf0')}`);
}

// The closing picture: people of every skin tone holding hands in front of the Earth.
function folk({ skin, cloth, hair }) {
  return `<ellipse rx="22" ry="5" fill="${C.green}" opacity=".16"/><path d="M-7 -40V-6M7 -40V-6" stroke="#6b5a48" stroke-width="8" stroke-linecap="round"/><path d="M-13 -7h12v7h-12ZM1 -7h14v7H1Z" fill="#5a4636"/>
  <path d="M-15 -78Q0 -84 15 -78L20 -36H-20Z" fill="${cloth}"/><path d="M-20 -52h40" stroke="#00000022" stroke-width="3"/>
  <circle cy="-94" r="14" fill="${skin}"/><path d="M-15 -96Q-15 -112 0 -111Q15 -112 15 -97Q8 -104 0 -102Q-9 -102 -15 -92Z" fill="${hair}"/>
  <circle cx="-5" cy="-93" r="1.8" fill="${C.ink}"/><circle cx="5" cy="-93" r="1.8" fill="${C.ink}"/><path d="M-4 -86q4 3 8 0" stroke="${C.ink}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
}
function together() {
  const cast = [[SKINS[0], C.rust, '#6b4a32'], [SKINS[3], C.sage, '#2f2823'], [SKINS[2], C.gold, '#d9b46a'], [SKINS[5], C.tunic, '#2f2823'], [SKINS[1], C.rose, '#3b342e'], [SKINS[4], C.moss, '#6b4a32']];
  const xs = cast.map((_, i) => 130 + i * 92);
  const hold = xs.slice(0, -1).map((x, i) => `<path d="M${x + 15} -60Q${x + 46} -40 ${x + 77} -60" stroke="${cast[i][0]}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('');
  return frame('Illustratie van de aarde met zes mensen met verschillende huidskleuren en kleren die elkaar bij de hand houden. Boven hen hangt een lint met de woorden voor Alex, omringd door hartjes.',
    `${backdrop('#e8e2cc', '#f3efdc')}
    <g transform="translate(360 290)"><circle r="110" fill="#8fc0bd"/><circle r="110" fill="none" stroke="#fbf6e6" stroke-width="5" opacity=".6"/>
      <path d="M-86 -30Q-60 -70 -20 -52Q-6 -34 -34 -20Q-30 12 -52 30Q-72 14 -86 -30Z" fill="#cfd8a4"/><path d="M10 -76Q50 -90 70 -50Q56 -30 40 -34Q30 -8 4 -12Q-4 -46 10 -76Z" fill="#cfd8a4"/><path d="M26 6Q60 -4 76 24Q70 56 44 74Q30 50 26 6Z" fill="#cfd8a4"/></g>
    <g transform="translate(360 150)"><path d="M-150 -26H150L128 0L150 26H-150L-128 0Z" fill="${C.rust}"/><path d="M-150 -26H-170L-150 0L-170 26H-150Z" fill="#a8473c" opacity=".6"/>${label(0, 9, 'VOOR ALEX', 26, '#fbf6e6')}</g>
    <path d="M60 560Q360 520 660 560V650H60Z" fill="#cfd8a4"/><path d="M60 600Q360 570 660 600V650H60Z" fill="#b7c58a"/>
    <g transform="translate(0 574)">${hold}${cast.map(([skin, cloth, hair], i) => `<g transform="translate(${xs[i]} 0) scale(1.05)">${folk({ skin, cloth, hair })}</g>`).join('')}</g>
    <g class="m-float">${heart(130, 300, .6, '#c98f9d')}${heart(600, 320, .5, C.rust)}${heart(150, 420, .35, C.rust)}${heart(570, 230, .4, '#c98f9d')}</g>
    ${sparkle(110, 210, .9, -1)}${sparkle(620, 200, .8, -2.4)}${sparkle(330, 90, .6, -.5)}`);
}

export const chapter = i => [null, dig, meeting, landbridge, patagonia][i]();
export const completion = () => together();
export { hero };
export const card = () => hero('card');
