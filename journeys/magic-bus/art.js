// Met de Magic Bus artwork: original SVG illustrations, all local, with no image services.
// Every id is prefixed with the journey slug so several journeys can share a page.
//
// The hero is a map of the Hippie Trail from Amsterdam to Delhi (top) above a road where the Magic Bus
// drives (bottom). The map is drawn from rough longitude/latitude outlines with one simple projection;
// borders are those of the 1970s (Yugoslavia is still one country). The map, the route and the zones
// along it are exported for the topography game in motion.js.
import { C, cloud, sparkle, heart, tuft, flower } from '../../art-kit.js';
import { hintBar } from '../../game.js';

const slug = 'magic-bus';
const f = n => n.toFixed(1);

// ---- The map ---------------------------------------------------------------------------------------

// Map units equal screen pixels when the map is not zoomed: Amsterdam lands near (75, 120), Delhi near
// (648, 365). The map panel is MAP; its centre is where the camera looks.
const X = lon => 70 + (lon - 4.9) * 8;
const Y = lat => 120 + (52.4 - lat) * 10.3;
const P = ([lon, lat]) => [X(lon), Y(lat)];
const shape = pts => `M${pts.map(p => P(p).map(f).join(' ')).join('L')}Z`;
export const MAP = { x0: 32, x1: 688, y0: 56, y1: 448, cx: 360, cy: 252 };

const LAND = '#ebe1c7', SEA = '#c3d8cd', BORDER = '#faf5e6';
const SEAS = [
  // North Sea, Skagerrak and the Baltic, with the English Channel; Britain, Norway and Sweden stay land.
  [[-1.5, 60], [5, 60], [5.5, 58.9], [7, 58], [8.2, 58.1], [9.6, 59], [10.6, 59.4], [11.2, 58.9], [11.8, 58], [12.6, 56.3], [12.9, 55.5], [14.2, 55.4], [16, 56.2], [16.6, 57.5], [16.5, 59.4], [23.5, 59.4], [23.4, 58.6], [21.6, 57.4], [21, 56.6], [21.1, 55.7], [21.2, 55.2], [19.6, 54.4], [18.6, 54.6], [16.5, 54.5], [14.2, 53.9], [13.5, 54.4], [12.3, 54.2], [11, 54], [10.8, 53.9], [10, 54.4], [9.9, 54.8], [8.65, 54.9], [8.6, 54.4], [8.9, 53.95], [8.5, 53.55], [8, 53.7], [7.2, 53.25], [6.9, 53.45], [6, 53.5], [5, 53.3], [4.7, 52.95], [4.55, 52.45], [4.1, 52], [3.6, 51.7], [3.36, 51.37], [2.5, 51.1], [1.6, 50.95], [1.55, 50.4], [1, 49.95], [0.1, 49.7], [-0.3, 49.3], [-1.5, 49.4], [-1.5, 50.75], [0.3, 50.75], [1, 50.95], [1.4, 51.2], [0.7, 51.5], [1.75, 52.5], [1.6, 52.95], [0.3, 53.1], [0.1, 53.6], [-0.5, 54.4], [-1.5, 54.6]],
  // The Mediterranean, tracing Italy, Greece and the south coast of Turkey.
  [[-1.5, 35.7], [3, 36.8], [10, 37.3], [11, 36.8], [10.2, 34.2], [11.5, 33.1], [15, 32.3], [19.9, 30.9], [20.1, 32.2], [23, 32.6], [25, 31.6], [29, 30.9], [32.3, 31.3], [34.3, 31.3], [35, 32.8], [35.9, 34.7], [36.2, 36.6], [35.5, 36.6], [34, 36.3], [32.5, 36.1], [30.6, 36.7], [29.2, 36.4], [27.4, 37], [26.5, 38.4], [26.2, 39.4], [26, 40.6], [23.7, 40.2], [22.6, 40.5], [23, 39], [23.5, 38], [22.5, 37], [21.7, 36.8], [21.1, 37.8], [21.3, 38.4], [20.7, 39], [20, 39.7], [19.4, 41.9], [18.5, 42.45], [17.6, 43], [16.4, 43.5], [15.9, 43.65], [15.2, 44.2], [14.9, 45], [14.4, 45.3], [13.6, 45.6], [12.3, 45.3], [12.4, 44.2], [13.6, 43.5], [14.7, 42.1], [16, 41.4], [18.5, 40.1], [18.4, 39.8], [17, 40.5], [16.5, 39.7], [17.1, 39], [16.1, 38], [15.6, 38.2], [15.7, 40], [14, 40.8], [12.3, 41.7], [10.5, 42.9], [10.2, 43.9], [8.8, 44.4], [7.6, 43.8], [6.5, 43.1], [4.8, 43.4], [3.1, 43.1], [3.2, 41.9], [0.9, 41], [-1.5, 39.5]],
  // The Black Sea.
  [[28, 42], [27.9, 42.6], [28.6, 43.75], [28.7, 44.4], [29.7, 45.2], [30.8, 46.5], [31.6, 46.6], [33.5, 46], [33, 45.3], [32.5, 45.4], [33.5, 44.5], [35, 44.8], [36.5, 45.2], [37.5, 44.7], [38.8, 44.2], [40, 43.4], [41.6, 41.6], [40, 40.9], [38.3, 40.95], [35.2, 42], [33.5, 42], [31.2, 41.1], [29.1, 41.25]],
  // The Caspian Sea.
  [[46.9, 44.8], [47.5, 45.6], [49.2, 46.4], [51.5, 47], [53, 46.6], [53.2, 45.3], [51.3, 45.2], [51, 44.4], [52.6, 42.6], [52.9, 41.2], [53.9, 40.6], [53, 39.4], [53.9, 37.3], [50.3, 37], [49, 37.6], [48.9, 38.4], [49.4, 40.3], [50.4, 40.4], [49.5, 40.9], [48.5, 41.9], [47.4, 43], [47.5, 43.9]],
  // The Persian Gulf and the Arabian Sea.
  [[47.9, 29.9], [48.6, 30], [50.1, 30.2], [50.8, 28.9], [52.5, 27.6], [54.7, 26.5], [56.4, 27.1], [57.3, 25.9], [59, 25.4], [61.6, 25.2], [64.5, 25.2], [66.6, 25.4], [67.4, 23.9], [68.5, 23.6], [70.2, 22.9], [69, 22.2], [70.5, 20.8], [72.6, 21.2], [72.8, 18], [57, 18], [59.8, 22.4], [58.8, 23.6], [57, 23.9], [56.4, 24.9], [56.3, 26.2], [55.5, 25.5], [54, 24.2], [52, 24], [51.6, 25], [51.5, 26], [50.8, 24.8], [50.2, 26.3], [49.5, 27], [48.4, 28.5]],
  // The Red Sea.
  [[32.6, 29.9], [34.9, 29.5], [35, 28], [36.8, 25.5], [38.5, 23], [39.3, 21], [39.8, 19], [37.2, 19], [37.4, 21.5], [35.6, 23.9], [33.9, 26.6]],
];
const ISLANDS = [
  [[8.1, 55.5], [8.65, 54.9], [9.45, 54.83], [10.1, 54.8], [10.5, 55.6], [10.3, 56.3], [10.9, 56.5], [10.5, 57.3], [10.6, 57.75], [9.6, 57.2], [8.6, 57.1], [8.1, 56.6]],
  [[9.9, 55.1], [10.8, 55], [10.9, 55.6], [10.3, 55.6]], [[11.1, 55.3], [12.3, 55], [12.6, 55.7], [12.3, 56.1], [11.4, 55.9]],
  [[12.4, 38.1], [15.6, 38.3], [15.1, 36.7], [12.5, 37.6]], [[8.2, 41.1], [9.8, 41], [9.6, 39.1], [8.4, 38.9]], [[8.6, 43], [9.5, 42.9], [9.2, 41.4], [8.6, 41.9]],
  [[23.5, 35.6], [26.3, 35.3], [26, 35], [23.6, 35.2]], [[32.3, 35.1], [34.6, 35.6], [33.9, 34.7], [32.4, 34.7]],
];
// The Sea of Marmara and its straits, drawn over Turkey: the bus crosses the Bosporus at Istanbul.
const MARMARA = [[26.2, 40.05], [26.7, 40.4], [27.5, 40.35], [28.9, 40.95], [29.05, 41.2], [29.15, 41.2], [29.02, 40.95], [29.9, 40.75], [29, 40.35], [27.5, 40.25], [26.5, 40.15], [26.15, 40]];
const NEPAL = [[80.1, 28.8], [81, 30.2], [82, 30], [83.5, 29.2], [85, 28.6], [86, 27.95], [88.1, 27.9], [88.2, 26.4], [86.5, 26.4], [84.5, 27.3], [83, 27.4], [81.5, 27.9]];

// The ten countries on the route, in driving order. at: where the name sits (inside the country); off:
// where its label is drawn, in screen pixels from there, so the small European countries don't overlap.
const COUNTRIES = [
  { k: 'nl', name: 'Nederland', fill: '#e8cf96', at: [5.5, 52.5], off: [0, 32], pts: [[3.36, 51.37], [3.9, 51.2], [4.4, 51.4], [5, 51.45], [5.8, 51.15], [5.85, 50.75], [6.05, 50.85], [6.1, 51.15], [6.2, 51.5], [5.95, 51.8], [6.8, 51.95], [7.05, 52.25], [6.7, 52.5], [7.05, 52.65], [7.2, 53.25], [6.9, 53.45], [6, 53.5], [5, 53.3], [4.7, 52.95], [4.55, 52.45], [4.1, 52], [3.6, 51.7]] },
  { k: 'de', name: 'Duitsland', fill: '#bccb93', at: [10, 51], off: [36, -22], pts: [[7.2, 53.25], [7.05, 52.65], [6.7, 52.5], [7.05, 52.25], [6.8, 51.95], [5.95, 51.8], [6.2, 51.5], [6.1, 51.15], [6.05, 50.85], [6.1, 50.4], [6.4, 49.8], [6.35, 49.45], [7.6, 49.05], [8.2, 48.97], [7.55, 47.6], [8.6, 47.65], [9.6, 47.55], [10.2, 47.3], [10.5, 47.55], [11.2, 47.4], [12.2, 47.6], [13, 47.47], [13.05, 47.75], [12.9, 48], [12.75, 48.15], [13, 48.3], [13.45, 48.57], [13.8, 48.75], [12.5, 49.6], [12.1, 50.3], [12.95, 50.45], [14.3, 50.9], [14.85, 50.9], [14.6, 51.8], [14.7, 52.6], [14.2, 53.3], [14.3, 53.75], [13.5, 54.4], [12.3, 54.2], [11, 54], [10.8, 53.9], [10, 54.4], [10.1, 54.8], [9.45, 54.83], [8.65, 54.9], [8.6, 54.4], [8.9, 53.95], [8.5, 53.55], [8, 53.7]] },
  { k: 'at', name: 'Oostenrijk', fill: '#e6b8a0', at: [14.4, 47.45], off: [-46, 12], pts: [[9.55, 47.05], [9.6, 47.55], [10.2, 47.3], [10.5, 47.55], [11.2, 47.4], [12.2, 47.6], [13, 47.47], [13.05, 47.75], [12.9, 48], [12.75, 48.15], [13, 48.3], [13.45, 48.57], [13.8, 48.75], [14.7, 48.6], [15, 49], [16, 48.75], [16.95, 48.6], [17.15, 48], [16.6, 47.75], [16.45, 47.4], [16.1, 46.85], [15.65, 46.7], [14.6, 46.42], [13.7, 46.52], [12.4, 46.7], [12.15, 47], [11.1, 46.95], [10.45, 46.85]] },
  { k: 'yu', name: 'Joegoslavië', fill: '#ead49b', at: [19, 44.4], off: [-40, 28], pts: [[13.7, 46.52], [14.6, 46.42], [15.65, 46.7], [16.1, 46.85], [16.6, 46.45], [17.3, 45.95], [18.8, 45.85], [19, 46.15], [20.25, 46.1], [20.8, 45.75], [21.4, 45.2], [22, 44.6], [22.5, 44.7], [22.7, 44.3], [22.45, 44], [22.55, 43.5], [22.95, 43.15], [22.45, 42.45], [22.85, 42], [22.9, 41.35], [22, 41.15], [21, 40.9], [20.6, 41.05], [20.5, 41.6], [20.6, 42], [20.1, 42.55], [19.6, 42.6], [19.3, 42.2], [18.5, 42.45], [17.6, 43], [16.4, 43.5], [15.9, 43.65], [15.2, 44.2], [14.9, 45], [14.4, 45.3], [13.6, 45.1], [13.6, 45.5], [13.7, 45.75], [13.6, 46.1]] },
  { k: 'bg', name: 'Bulgarije', fill: '#b5cfb4', at: [25, 42.6], off: [18, -32], pts: [[22.68, 44.22], [23, 43.85], [24.5, 43.7], [25.6, 43.65], [26.4, 44.05], [27.3, 44.12], [28, 43.8], [28.6, 43.75], [27.9, 42.6], [28, 42], [27, 42.1], [26.6, 41.75], [26.1, 41.35], [25, 41.45], [24, 41.55], [22.9, 41.35], [22.85, 42], [22.45, 42.45], [22.95, 43.15], [22.55, 43.5], [22.45, 44]] },
  { k: 'tr', name: 'Turkije', fill: '#e3ae93', at: [34, 39.3], off: [0, 0], pts: [[26.05, 40.65], [26.35, 40.95], [26.65, 41.3], [26.6, 41.75], [27, 42.1], [28, 42], [29.1, 41.25], [31.2, 41.1], [33.5, 42], [35.2, 42], [38.3, 40.95], [40, 40.9], [41.6, 41.6], [42.8, 41.5], [43.5, 41.1], [43.7, 40.2], [44.8, 39.7], [44.4, 39.1], [44.25, 38.3], [44.8, 37.2], [42.8, 37.3], [40, 36.8], [38, 36.85], [36.6, 36.2], [36.2, 36.6], [35.5, 36.6], [34, 36.3], [32.5, 36.1], [30.6, 36.7], [29.2, 36.4], [27.4, 37], [26.5, 38.4], [26.2, 39.4], [26.15, 40.05]] },
  { k: 'ir', name: 'Iran', fill: '#ebd6a0', at: [54, 32.8], off: [0, 0], pts: [[44.8, 39.7], [46.5, 38.9], [48, 38.8], [48.9, 38.4], [49, 37.6], [50.3, 37], [53.9, 37.3], [55.4, 38], [57.4, 38], [59.3, 37.5], [60.4, 36.6], [61.2, 35.6], [61, 35], [60.95, 34.3], [60.6, 33.1], [60.85, 31.5], [61.7, 31.3], [60.87, 29.86], [61.9, 28.6], [62.8, 28.3], [63.3, 27.1], [62.3, 26.4], [61.6, 25.2], [59, 25.4], [57.3, 25.9], [56.4, 27.1], [54.7, 26.5], [52.5, 27.6], [50.8, 28.9], [50.1, 30.2], [48.6, 30], [48, 30.5], [47.7, 31.4], [46.1, 33], [45.4, 33.9], [46.1, 35.2], [45.5, 35.9], [44.8, 37.2], [44.25, 38.3], [44.4, 39.1]] },
  { k: 'af', name: 'Afghanistan', fill: '#c3cd95', at: [65.5, 33.6], off: [0, 0], pts: [[61.2, 35.6], [62.3, 35.3], [63.1, 35.9], [64.5, 36.3], [65.7, 37.6], [67.8, 37.2], [68.9, 37.3], [70.2, 37.9], [71.3, 38.3], [71.6, 37.9], [71.5, 37], [72.7, 37], [74.9, 37.25], [73, 36.6], [71.6, 36.5], [71.25, 36.1], [71.6, 35.2], [71.15, 34.6], [71.05, 34.15], [70, 34], [70.3, 33.4], [69.5, 33], [69.3, 31.9], [68.2, 31.8], [67, 31.3], [66.4, 29.9], [62.5, 29.4], [60.87, 29.86], [61.7, 31.3], [60.85, 31.5], [60.6, 33.1], [60.95, 34.3], [61, 35]] },
  { k: 'pk', name: 'Pakistan', fill: '#b3d0bd', at: [69.4, 29.4], off: [0, 4], pts: [[61.6, 25.2], [62.3, 26.4], [63.3, 27.1], [62.8, 28.3], [61.9, 28.6], [60.87, 29.86], [62.5, 29.4], [66.4, 29.9], [67, 31.3], [68.2, 31.8], [69.3, 31.9], [69.5, 33], [70.3, 33.4], [70, 34], [71.05, 34.15], [71.15, 34.6], [71.6, 35.2], [71.25, 36.1], [71.6, 36.5], [73, 36.6], [74.5, 37], [75.8, 36.6], [76.5, 35.6], [74.3, 34.8], [73.9, 33.7], [74.6, 32.8], [75.3, 32.3], [74.62, 31.85], [74.6, 31.4], [74.55, 31.1], [73.9, 30.4], [73.4, 29.9], [72, 28], [70.5, 27.9], [69.6, 27.2], [70.3, 25.7], [71.1, 24.6], [70, 24.2], [68.8, 23.9], [68.2, 23.7], [67.4, 23.9], [66.6, 25.4], [64.5, 25.2]] },
  { k: 'in', name: 'India', fill: '#efc29c', at: [77.5, 25.6], off: [0, 0], pts: [[68.2, 23.7], [68.8, 23.9], [70, 24.2], [71.1, 24.6], [70.3, 25.7], [69.6, 27.2], [70.5, 27.9], [72, 28], [73.4, 29.9], [73.9, 30.4], [74.55, 31.1], [74.6, 31.4], [74.62, 31.85], [75.3, 32.3], [74.6, 32.8], [73.9, 33.7], [74.3, 34.8], [76.5, 35.6], [77.8, 35.5], [78.3, 34.6], [78.9, 34.3], [78.6, 33.1], [79.4, 32.5], [78.7, 31.3], [79.6, 30.9], [80.25, 30.45], [81, 30.2], [80.1, 28.8], [81.5, 27.9], [83, 27.4], [84.5, 27.3], [86.5, 26.4], [88.2, 26.4], [88.2, 18], [73, 18], [72.8, 21], [72.6, 21.2], [70.5, 20.8], [69, 22.2], [70.2, 22.9], [68.5, 23.6]] },
];
export const NAMES = Object.fromEntries(COUNTRIES.map(c => [c.k, c.name]));
export const ORDER = COUNTRIES.map(c => c.k);

// The Magic Bus route, roughly along the old main roads: Utrecht, Arnhem, Cologne, Frankfurt, Nuremberg,
// Munich, Salzburg, Graz, Zagreb, Belgrade, Niš, Sofia, Plovdiv, Edirne, Istanbul, Ankara, Erzurum,
// Tabriz, Tehran, Mashhad, Herat, Kandahar, Kabul, the Khyber Pass, Peshawar, Lahore, Amritsar, Delhi.
const ROUTE_LL = [[4.9, 52.37], [5.12, 52.09], [5.9, 51.98], [6.96, 50.94], [8.68, 50.11], [9.93, 49.79], [11.08, 49.45], [11.58, 48.14], [13.04, 47.8], [14.24, 47.57], [15.44, 47.07], [15.65, 46.55], [15.98, 45.81], [18, 45.16], [20.46, 44.79], [21.9, 43.32], [22.75, 43], [23.32, 42.7], [24.75, 42.15], [25.55, 41.93], [26.7, 41.66], [28.98, 41.01], [29.92, 40.77], [32.85, 39.93], [37, 39.75], [39.5, 39.75], [41.27, 39.9], [44.08, 39.55], [46.29, 38.08], [48.48, 36.67], [51.39, 35.69], [54.97, 36.42], [59.6, 36.3], [60.62, 35.24], [61.1, 34.66], [62.2, 34.35], [63.4, 32.4], [65.71, 31.61], [68.42, 33.55], [69.17, 34.53], [70.45, 34.43], [71.08, 34.12], [71.58, 34], [73.05, 33.6], [74.35, 31.55], [74.87, 31.63], [75.85, 30.9], [76.78, 30.38], [77.2, 28.61]];
export const ROUTE = ROUTE_LL.map(P);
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
const inside = ([x, y], pts) => {
  let hit = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
// The zones of the route per country, found by testing the drawn outlines, so a stop always matches the
// colour under the bus. Small gaps between outlines count as the country before.
const SHAPES = COUNTRIES.map(c => ({ k: c.k, pts: c.pts.map(P) }));
export const ZONES = (() => {
  const zones = [];
  for (let d = 0; d <= LEN; d += .5) {
    const p = along(d), hit = [...SHAPES].reverse().find(s => inside([p.x, p.y], s.pts));
    const k = hit?.k ?? zones[zones.length - 1]?.k ?? 'nl';
    if (zones[zones.length - 1]?.k === k) zones[zones.length - 1].to = d;
    else zones.push({ k, from: d, to: d });
  }
  zones[zones.length - 1].to = LEN;
  return zones;
})();
// Distances of the stops the ambient demo drives between: Munich, Belgrade, Istanbul, Tehran, Kabul, Delhi.
export const STOPS = [7, 14, 21, 30, 39, ROUTE.length - 1].map(i => CUM[i]);
// Where Istanbul's Bosporus is crossed, in map x.
export const BOSPORUS_X = X(29.05);

// ---- The bus ---------------------------------------------------------------------------------------

const BUS = { body: '#f2e3bf', band: '#d79f55', stripe: '#6f9a86', glass: '#cfe0d8', tyre: '#3b342e', hub: '#cbbfa5' };
const SKINS = ['#e3b9a0', '#c99572', '#f0cdb4', '#a8775a', '#d7a988'];
const HAIRS = ['#6b4a32', '#d9b46a', '#3b342e', '#a2643c', '#8c6a4c'];
const decal = (x, y, r, petal, mid = C.yellow) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${f(Math.cos(a * Math.PI / 180) * r)}" cy="${f(Math.sin(a * Math.PI / 180) * r)}" r="${r * .62}" fill="${petal}"/>`).join('')}<circle r="${r * .55}" fill="${mid}"/></g>`;
const peace = (x, y, r, col) => `<g transform="translate(${x} ${y})" fill="none" stroke="${col}" stroke-width="2.2"><circle r="${r}"/><path d="M0 ${-r}V${r}M0 0L${f(-r * .7)} ${f(r * .7)}M0 0L${f(r * .7)} ${f(r * .7)}"/></g>`;
// A head in a bus window, centred on x.
const passenger = (x, k) => `<path d="M${x - 9} -66Q${x - 10} -86 ${x} -85Q${x + 10} -86 ${x + 9} -66Z" fill="${HAIRS[k % 5]}"/><path d="M${x - 10} -66Q${x} -72 ${x + 10} -66Z" fill="${[C.rust, C.sage, C.tunic, C.gold][k % 4]}"/><circle cx="${x}" cy="-76" r="6.5" fill="${SKINS[k % 5]}"/><path d="M${x - 7} -79H${x + 7}" stroke="${[C.rust, C.yellow, C.rose][k % 3]}" stroke-width="2"/>`;

// The Magic Bus, an old coach facing right, standing on its origin; about 242 wide and 128 tall.
// Its wheels have class "wheel" so the hero can turn them.
function bus({ dest = 'DELHI', people = true, hood = false, lit = false, hearts = false } = {}) {
  const wins = [-106, -76, -46, -16, 14, 44];
  const glass = lit ? '#f4d98f' : BUS.glass;
  const wheel = x => `<path d="M${x - 22} -16A22 22 0 0 1 ${x + 22} -16Z" fill="#5b4f45"/><g transform="translate(${x} -16)"><g class="wheel"><circle r="17" fill="${BUS.tyre}"/><circle r="9.5" fill="${BUS.hub}"/><path d="M0 -9V9M-9 0H9M-6.4 -6.4L6.4 6.4M-6.4 6.4L6.4 -6.4" stroke="#9a8f78" stroke-width="2"/><circle r="3" fill="#7d725e"/></g></g>`;
  const decals = hearts
    ? `${heart(-98, -42, .22, C.rose)}${heart(-70, -44, .18, C.rust)}${heart(100, -42, .2, C.rose)}`
    : `${decal(-100, -42, 5, C.cream)}${decal(-72, -45, 4, C.pink, C.rust)}${peace(100, -41, 8, C.green)}`;
  return `<ellipse cx="2" cy="1" rx="124" ry="6" fill="${C.green}" opacity=".18"/>
  <path d="M-104 -112H82M-100 -104V-112M-40 -104V-112M20 -104V-112M78 -104V-112" stroke="#7d6a55" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="-98" y="-128" width="24" height="16" rx="6" fill="${C.rust}"/><path d="M-96 -126H-76" stroke="#d48d6f" stroke-width="3"/>
  <rect x="-66" y="-124" width="40" height="12" rx="3" fill="${C.sage}"/><rect x="-50" y="-127" width="8" height="4" rx="2" fill="#41644f"/>
  <rect x="-18" y="-130" width="22" height="18" rx="7" fill="${C.tunic}"/>
  <rect x="12" y="-122" width="46" height="10" rx="5" fill="${C.gold}"/><path d="M24 -122V-112M44 -122V-112" stroke="#a8843a" stroke-width="2"/>
  <path d="M-118 -20V-90Q-118 -104 -104 -104H92Q110 -104 115 -88L122 -60V-24Q122 -16 114 -16H-110Q-118 -16 -118 -20Z" fill="${BUS.body}"/>
  <path d="M-118 -54H121.4V-24Q121.4 -16 114 -16H-110Q-118 -16 -118 -22Z" fill="${BUS.band}"/>
  <path d="M-118 -60H120.4V-54H-118Z" fill="${BUS.stripe}"/>
  ${wins.map((x, i) => `<rect x="${x}" y="-92" width="24" height="26" rx="4" fill="${glass}"/>${people && i % 2 === (i > 3 ? 0 : 1) ? passenger(x + 12, i) : ''}`).join('')}
  <path d="M82 -92H104Q110 -92 112 -84L117 -64H82Z" fill="${glass}"/>
  ${people ? `<circle cx="96" cy="-76" r="6" fill="${SKINS[1]}"/><path d="M89 -66Q96 -72 103 -66Z" fill="${C.sage}"/><path d="M90 -78Q90 -86 96 -86Q102 -86 102 -79Z" fill="${HAIRS[2]}"/>` : ''}
  <rect x="52" y="-102" width="44" height="9" rx="2" fill="#2f3a33"/><text x="74" y="-95.3" text-anchor="middle" font-family="sans-serif" font-size="6.6" font-weight="700" fill="#f4d98f">${dest}</text>
  ${decals}
  <text x="2" y="-30" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" letter-spacing="1" fill="${C.green}">MAGIC BUS</text>
  <circle cx="118.5" cy="-34" r="4.5" fill="#f4d98f"/><rect x="100" y="-23" width="25" height="6" rx="3" fill="#8e9182"/><rect x="-124" y="-23" width="12" height="6" rx="3" fill="#8e9182"/>
  ${hood ? `<path d="M112 -60L136 -88L141 -83L119 -57Z" fill="${BUS.band}"/>` : ''}
  ${wheel(-78)}${wheel(76)}`;
}

// ---- People ----------------------------------------------------------------------------------------

// A traveller standing on (x, y), facing right, about 120 tall at s = 1.
function traveler(x, y, s, { skin = SKINS[0], hair = HAIRS[0], shirt = C.rust, pants = C.tunic, band = C.yellow, pack = false, thumb = false, tool = false }) {
  const arm = thumb ? `<path d="M12 -86Q26 -86 30 -100" stroke="${shirt}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="31" cy="-102" r="4.5" fill="${skin}"/><rect x="29.5" y="-112" width="3.4" height="8" rx="1.7" fill="${skin}"/>`
    : tool ? `<path d="M12 -86Q24 -74 32 -68" stroke="${shirt}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="33" cy="-67" r="4.5" fill="${skin}"/><path d="M34 -67L50 -78" stroke="#8e9182" stroke-width="3.5" stroke-linecap="round"/><path d="M47 -84l6 1-1 5" stroke="#8e9182" stroke-width="3" fill="none"/>`
    : `<path d="M12 -86Q20 -70 17 -54" stroke="${shirt}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="17" cy="-52" r="4.5" fill="${skin}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${pack ? `<rect x="-29" y="-94" width="17" height="38" rx="6" fill="${C.wood}"/><rect x="-30" y="-102" width="19" height="9" rx="4.5" fill="${C.sage}"/>` : ''}
    <path d="M-10 -50L-15 0H-3L0 -40L3 0H15L10 -50Z" fill="${pants}"/><path d="M-16 0h12v-4h-12ZM4 0h12v-4H4Z" fill="#5a4636"/>
    <path d="M-13 -86Q-20 -70 -17 -54" stroke="${shirt}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-15 -48V-84Q-15 -95 0 -95Q15 -95 15 -84V-48Z" fill="${shirt}"/><path d="M-15 -56H15" stroke="${C.cream}" stroke-width="2" stroke-dasharray="3 3" opacity=".7"/>
    ${arm}
    <path d="M-13 -102Q-15 -84 -10 -80H8Q13 -88 12 -102Z" fill="${hair}"/>
    <circle cy="-106" r="12" fill="${skin}"/>
    <path d="M-12.5 -107Q-12 -121 0 -121Q12 -121 12.5 -107Q6 -114 -12.5 -107Z" fill="${hair}"/>
    <path d="M-12 -110.5H12" stroke="${band}" stroke-width="2.6"/><circle cx="5" cy="-105" r="1.4" fill="${C.ink}"/>
  </g>`;
}
// A traveller sitting cross-legged on (x, y), facing the viewer; optionally with a guitar.
function sitter(x, y, s, { skin = SKINS[0], hair = HAIRS[0], shirt = C.sage, pants = C.tunic, band = C.rose, guitar = false, eyes = 'closed' }) {
  const face = eyes === 'closed' ? `<path d="M-6 -66q2.5 2 5 0M1 -66q2.5 2 5 0" stroke="${C.ink}" stroke-width="1.3" fill="none"/>` : `<circle cx="-3.5" cy="-66" r="1.3" fill="${C.ink}"/><circle cx="3.5" cy="-66" r="1.3" fill="${C.ink}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-15 -60Q-17 -40 -12 -36H12Q17 -40 15 -60Z" fill="${hair}"/>
    <path d="M-30 0Q-28 -16 0 -16Q28 -16 30 0Z" fill="${pants}"/>
    <path d="M-14 -12V-42Q-14 -52 0 -52Q14 -52 14 -42V-12Z" fill="${shirt}"/>
    ${guitar ? `<path d="M4 -20L44 -52" stroke="${C.woodDark}" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="-16" rx="17" ry="12" fill="${C.wood}" transform="rotate(-38 0 -16)"/><circle cx="1" cy="-17" r="3.5" fill="#6e503b"/><path d="M-12 -42Q-16 -28 -4 -18M12 -42Q22 -36 30 -42" stroke="${shirt}" stroke-width="6" fill="none" stroke-linecap="round"/>`
      : `<path d="M-12 -42Q-22 -24 -22 -8M12 -42Q22 -24 22 -8" stroke="${shirt}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-22" cy="-7" r="4" fill="${skin}"/><circle cx="22" cy="-7" r="4" fill="${skin}"/>`}
    <circle cy="-64" r="11" fill="${skin}"/>${face}
    <path d="M-11.5 -66Q-11 -78 0 -78Q11 -78 11.5 -66Q5 -72 -11.5 -66Z" fill="${hair}"/><path d="M-11 -69H11" stroke="${band}" stroke-width="2.4"/>
  </g>`;
}

// ---- The hero: map and road ------------------------------------------------------------------------

// Side-view scenery strips per region, each 720 wide starting at x0; the road's horizon is y 598.
const SETS = {
  eu: x0 => `<path d="M${x0} 598V560Q${x0 + 60} 540 ${x0 + 130} 556T${x0 + 260} 548T${x0 + 400} 552T${x0 + 560} 546T${x0 + 720} 556V598Z" fill="#b2c493"/>
    <path d="M${x0 + 250} 556L${x0 + 312} 492L${x0 + 352} 530L${x0 + 392} 478L${x0 + 470} 556Z" fill="#b8c2b4"/><path d="M${x0 + 312} 492L${x0 + 326} 507L${x0 + 312} 503L${x0 + 299} 506ZM${x0 + 392} 478L${x0 + 409} 497L${x0 + 392} 492L${x0 + 377} 496Z" fill="#f4f2e8"/>
    <g transform="translate(${x0 + 96} 566)"><path d="M-10 0L-6 -46H6L10 0Z" fill="${C.woodDark}"/><path d="M-8 -46Q0 -56 8 -46Z" fill="#6e503b"/><g transform="translate(0 -46)"><path d="M0 0L-30 -30M0 0L30 -30M0 0L-30 30M0 0L30 30" stroke="#efe3c4" stroke-width="5"/></g><circle cy="-46" r="3" fill="#6e503b"/></g>
    <g transform="translate(${x0 + 560} 560)"><path d="M-12 0V-30H12V0Z" fill="#c9cbb9"/><path d="M-6 -30L0 -64L6 -30Z" fill="#8e9182"/></g>
    <circle cx="${x0 + 640}" cy="550" r="13" fill="#91ab86"/><circle cx="${x0 + 664}" cy="554" r="10" fill="#7fa074"/><circle cx="${x0 + 196}" cy="552" r="11" fill="#91ab86"/>`,
  tr: x0 => `<path d="M${x0} 598V566Q${x0 + 90} 548 ${x0 + 200} 562T${x0 + 420} 556T${x0 + 720} 564V598Z" fill="#d6c299"/>
    <g transform="translate(${x0 + 330} 566)" fill="#c6b49c"><path d="M-70 0V-34H70V0Z"/><path d="M-44 -34A44 40 0 0 1 44 -34Z" fill="#d3c4ae"/><path d="M-70 -34A18 16 0 0 1 -34 -34ZM34 -34A18 16 0 0 1 70 -34Z" fill="#d3c4ae"/><path d="M0 -74V-82" stroke="#c6b49c" stroke-width="2"/><path d="M-96 0V-96L-92 -104L-88 -96V0ZM88 0V-96L92 -104L96 -96V0Z"/><path d="M-99 -70H-85M85 -70H99" stroke="#c6b49c" stroke-width="3"/></g>
    ${[110, 136, 560, 590, 650].map(x => `<path d="M${x0 + x} 566Q${x0 + x - 8} 540 ${x0 + x} 516Q${x0 + x + 8} 540 ${x0 + x} 566Z" fill="#7f9a6c"/>`).join('')}`,
  as: x0 => `<path d="M${x0} 598V556L${x0 + 70} 520L${x0 + 120} 540L${x0 + 200} 494L${x0 + 270} 536L${x0 + 330} 512L${x0 + 420} 548L${x0 + 500} 500L${x0 + 590} 540L${x0 + 650} 516L${x0 + 720} 556V598Z" fill="#cdb08a"/>
    <path d="M${x0 + 200} 494L${x0 + 222} 507L${x0 + 196} 512ZM${x0 + 500} 500L${x0 + 524} 514L${x0 + 498} 518Z" fill="#e9dcc6"/>
    <path d="M${x0} 598V574Q${x0 + 180} 560 ${x0 + 360} 572T${x0 + 720} 574V598Z" fill="#d8bf98"/>
    <g fill="#c9a77e"><path d="M${x0 + 120} 588V566H${x0 + 160} V588ZM${x0 + 150} 588V556H${x0 + 184} V588Z"/><path d="M${x0 + 600} 588V562H${x0 + 646}V588Z"/></g><g fill="#a5845f"><path d="M${x0 + 135} 588v-10h8v10ZM${x0 + 163} 588v-12h8v12ZM${x0 + 617} 588v-12h9v12Z"/></g>
    ${[60, 74, 400, 414].map(x => `<path d="M${x0 + x} 590Q${x0 + x - 6} 568 ${x0 + x} 546Q${x0 + x + 6} 568 ${x0 + x} 590Z" fill="#9cac66"/>`).join('')}`,
  in: x0 => `<path d="M${x0} 598V562Q${x0 + 120} 546 ${x0 + 260} 560T${x0 + 520} 554T${x0 + 720} 562V598Z" fill="#bccb94"/>
    <g transform="translate(${x0 + 380} 570)" fill="#d6a77f"><path d="M-46 0V-70H46V0H22V-40Q0 -62 -22 -40V0Z"/><path d="M-52 -70H52V-80H-52Z" fill="#c9966d"/><path d="M-30 -80V-92H30V-80Z"/><path d="M-14 -92A14 12 0 0 1 14 -92Z" fill="#c9966d"/></g>
    ${[[120, 1], [168, -1], [600, 1], [640, -1]].map(([x, d]) => `<g transform="translate(${x0 + x} 586)"><path d="M0 0Q${3 * d} -28 ${-2 * d} -56" stroke="${C.woodDark}" stroke-width="5" fill="none"/><g transform="translate(${-2 * d} -56)" fill="#6f9463"><path d="M0 0Q-18 -10 -30 2Q-16 -2 0 0ZM0 0Q18 -10 30 2Q16 -2 0 0ZM0 0Q-8 -18 -22 -20Q-10 -12 0 0ZM0 0Q8 -18 22 -20Q10 -12 0 0Z"/></g></g>`).join('')}`,
};
// A border post beside the road, standing on its origin: a booth and a raised barrier.
const post = () => `<path d="M14 0V-44H48V0Z" fill="#efe3c4"/><path d="M10 -44H52L46 -54H16Z" fill="${C.sage}"/><rect x="22" y="-36" width="18" height="12" rx="2" fill="${BUS.glass}"/><text x="31" y="-8" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="800" fill="${C.green}">GRENS</text>
  <rect x="-4" y="-34" width="8" height="34" fill="#6e5a48"/><g transform="translate(0 -30) rotate(-70)"><rect y="-4" width="84" height="8" rx="2" fill="#f3e6c8"/>${[6, 30, 54].map(x => `<rect x="${x}" y="-4" width="12" height="8" fill="${C.rust}"/>`).join('')}</g>`;

function hero(id) {
  const p = `${slug}-${id}`;
  const countries = COUNTRIES.map(c => `<path data-k="${c.k}" d="${shape(c.pts)}" fill="${c.fill}"/>`).join('');
  const routeD = `M${ROUTE.map(q => q.map(f).join(' ')).join('L')}`;
  const ridge = (lon, lat, n) => Array.from({ length: n }, (_, i) => { const [x, y] = P([lon + i * 1.4, lat - (i % 2) * .6]); return `<path d="M${f(x - 5)} ${f(y + 3)}L${f(x)} ${f(y - 4)}L${f(x + 5)} ${f(y + 3)}" />`; }).join('');
  // Screen-space overlay: placed at map points by motion.js each frame (data-bx/by), so it doesn't scale.
  const at = (x, y) => `data-bx="${f(x)}" data-by="${f(y)}" transform="translate(${f(x)} ${f(y)})"`;
  const labels = COUNTRIES.map(c => {
    const [x, y] = P(c.at), [ox, oy] = c.off, w = c.name.length * 6.6 + 16;
    return `<g class="cl" data-k="${c.k}" ${at(x, y)} opacity="0"><g class="cl-in">${ox || oy ? `<path d="M0 0L${ox} ${oy}" stroke="${C.green}" stroke-width="1.2" opacity=".6"/><circle r="2.2" fill="${C.green}"/>` : ''}<rect x="${f(ox - w / 2)}" y="${oy - 9}" width="${f(w)}" height="18" rx="9" fill="${C.paper}" opacity=".95"/><text x="${ox}" y="${oy + 3.8}" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="800" letter-spacing=".6" fill="${C.green}">${c.name.toUpperCase()}</text></g></g>`;
  }).join('');
  const city = ([lon, lat], name, dx, dy, anchor) => { const [x, y] = P([lon, lat]); return `<g class="city" ${at(x, y)}><circle r="${name ? 3.6 : 2.4}" fill="${C.green}"/>${name ? `<circle r="6.5" fill="none" stroke="${C.green}" stroke-width="1.2" opacity=".5"/><text x="${dx}" y="${dy}" text-anchor="${anchor}" font-family="sans-serif" font-size="11" font-weight="700" fill="${C.ink}">${name}</text>` : ''}</g>`; };
  const [bx, by] = ROUTE[0];
  const far = Object.entries(SETS).map(([k, draw]) => `<g class="set" data-set="${k}" opacity="${k === 'eu' ? 1 : 0}">${draw(0)}${draw(720)}</g>`).join('');
  const hills = x0 => `<path d="M${x0} 600V584Q${x0 + 90} 570 ${x0 + 180} 582T${x0 + 360} 580T${x0 + 540} 578T${x0 + 720} 584V600Z" fill="#a9b47a"/>`;
  const fore = x0 => [30, 150, 260, 410, 520, 640].map((x, i) => tuft(x0 + x, 662 + (i % 3) * 14, i % 2 ? '#7f9a5e' : '#6f9463')).join('');
  return `<svg data-scene viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustratie van een oude landkaart van Amsterdam tot Delhi, met de stippellijn van de Magic Bus door tien gekleurde landen, en daaronder de kleurige Magic Bus met bagage op het dak op een landweg">
  <defs><clipPath id="${p}-map"><rect x="${MAP.x0}" y="${MAP.y0}" width="${MAP.x1 - MAP.x0}" height="${MAP.y1 - MAP.y0}" rx="18"/></clipPath><clipPath id="${p}-road"><rect x="32" y="462" width="656" height="242" rx="18"/></clipPath>
    <linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#e5e6cf"/><stop offset="1" stop-color="#f7eed6"/></linearGradient></defs>
  <rect width="720" height="760" fill="#efe6cf"/>
  <g fill="#e4d9bd" opacity=".7"><circle cx="20" cy="30" r="3"/><circle cx="700" cy="736" r="3"/><circle cx="700" cy="30" r="3"/><circle cx="20" cy="736" r="3"/></g>
  <g class="layer">
    <rect x="${MAP.x0 + 4}" y="${MAP.y0 + 6}" width="${MAP.x1 - MAP.x0}" height="${MAP.y1 - MAP.y0}" rx="18" fill="#d9caa6" opacity=".6"/>
    <g clip-path="url(#${p}-map)">
      <rect x="${MAP.x0}" y="${MAP.y0}" width="${MAP.x1 - MAP.x0}" height="${MAP.y1 - MAP.y0}" fill="${LAND}"/>
      <g class="map">
        <g fill="${SEA}">${SEAS.map(s => `<path d="${shape(s)}"/>`).join('')}</g>
        <g fill="${LAND}">${ISLANDS.map(s => `<path d="${shape(s)}"/>`).join('')}<path d="${shape(NEPAL)}" fill="#e2d8b9"/></g>
        <g class="borders" stroke="${BORDER}" stroke-width="1.3" stroke-linejoin="round">${countries}</g>
        <path d="${shape(MARMARA)}" fill="${SEA}"/>
        <g class="ridges" stroke="#a88d6c" stroke-width="1.2" fill="none" opacity=".45" stroke-linecap="round">${ridge(10.5, 47.2, 4)}${ridge(66, 35.4, 4)}${ridge(47, 34.4, 3)}${ridge(40, 39.2, 3)}</g>
        <g class="waves" stroke="#e0ebe4" stroke-width="1.2" fill="none" opacity=".8" stroke-linecap="round"><path d="M40 210q6-4 12 0t12 0M300 300q6-4 12 0t12 0M560 420q6-4 12 0t12 0M280 180q6-4 12 0t12 0M450 400q6-4 12 0t12 0"/></g>
        <path class="route-line" d="${routeD}" fill="none" stroke="${C.green}" stroke-width="1.6" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
        <path class="trail" d="${routeD}" fill="none" stroke="${C.rust}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(LEN + 2)} ${f(LEN + 2)}" stroke-dashoffset="${f(LEN + 2)}"/>
      </g>
      <g class="overlay">
        ${city(ROUTE_LL[7], '', 0, 0)}${city(ROUTE_LL[14], '', 0, 0)}${city(ROUTE_LL[30], '', 0, 0)}${city(ROUTE_LL[39], '', 0, 0)}${city(ROUTE_LL[44], '', 0, 0)}
        ${city(ROUTE_LL[0], 'Amsterdam', 8, 15, 'start')}${city(ROUTE_LL[21], 'Istanbul', -8, 16, 'end')}${city(ROUTE_LL[ROUTE_LL.length - 1], 'Delhi', -10, 4, 'end')}
        ${labels}
        <g class="passport" ${at(bx, by)} opacity="0"><g transform="rotate(-10)"><g class="passport-in"><ellipse cy="-44" rx="54" ry="20" fill="${C.paper}" opacity=".85"/><ellipse cy="-44" rx="54" ry="20" fill="none" stroke="${C.rust}" stroke-width="2.6"/><ellipse cy="-44" rx="48" ry="15" fill="none" stroke="${C.rust}" stroke-width="1" stroke-dasharray="3 3"/><text class="passport-text" y="-40" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" letter-spacing="1" fill="${C.rust}">GOED</text></g></g></g>
        <g class="marker" ${at(bx, by)}><circle class="halo" r="15" fill="${C.glow}" opacity=".7"/><g transform="translate(0 4)"><rect x="-12" y="-13" width="25" height="11" rx="3" fill="${BUS.band}"/><rect x="-12" y="-13" width="25" height="5" rx="2.5" fill="${BUS.body}"/><path d="M-9 -12h4v3h-4ZM-3 -12h4v3h-4ZM3 -12h4v3h-4Z" fill="${C.tunic}"/><circle cx="-6" cy="-2" r="2.6" fill="${C.ink}"/><circle cx="7" cy="-2" r="2.6" fill="${C.ink}"/></g></g>
      </g>
    </g>
    <rect x="${MAP.x0}" y="${MAP.y0}" width="${MAP.x1 - MAP.x0}" height="${MAP.y1 - MAP.y0}" rx="18" fill="none" stroke="#cdbb93" stroke-width="2"/>
    <g transform="translate(270 418)" opacity=".75"><circle r="17" fill="${C.paper}" opacity=".8"/><path d="M0 -15L4 0L0 15L-4 0Z" fill="${C.green}"/><path d="M0 -15L4 0H-4Z" fill="${C.rust}"/><text y="-19" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="800" fill="${C.green}">N</text></g>
    <g class="sign" transform="translate(48 382)"><g class="sign-in"><rect width="198" height="52" rx="9" fill="${C.green}"/><rect x="4" y="4" width="190" height="44" rx="6" fill="none" stroke="#cfe0b4" stroke-width="1.2" opacity=".7"/>
      <text class="sign-cap" x="99" y="20" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" letter-spacing="2" fill="#cfe0b4">MAGIC BUS</text>
      <text class="sign-text" x="99" y="39" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" letter-spacing=".5" fill="#f7f1df">AMSTERDAM → DELHI</text></g></g>
  </g>
  <g class="layer">
    <rect x="36" y="468" width="656" height="242" rx="18" fill="#d9caa6" opacity=".6"/>
    <g clip-path="url(#${p}-road)">
      <rect x="32" y="462" width="656" height="242" fill="url(#${p}-sky)"/>
      <circle cx="612" cy="506" r="22" fill="#f3d98f"/><circle class="sun-glow" cx="612" cy="506" r="34" fill="#f3d98f" opacity=".3"/>
      ${cloud(170, 500, .7)}${cloud(450, 488, .55)}
      <g class="far">${far}</g>
      <g class="mid">${hills(0)}${hills(720)}</g>
      <path d="M0 598H720V646H0Z" fill="#bdb196"/><path d="M0 598H720" stroke="#a99d82" stroke-width="2"/><path d="M0 646H720V710H0Z" fill="#9cac66"/>
      <g class="dashes" fill="#f3ead2">${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 60}" y="620" width="28" height="3.5" rx="1.75"/>`).join('')}</g>
      <g class="post" transform="translate(-300 600)">${post()}</g>
      <g class="puffs" fill="#f4efe2">${[0, 1, 2].map(i => `<circle class="puff" cx="${172 - i * 14}" cy="${624 - i * 4}" r="${5 + i * 2}" opacity="0"/>`).join('')}</g>
      <g class="bus" transform="translate(300 646)">${bus()}</g>
      <g class="petals">${[[230, 560, C.rose], [280, 540, C.yellow], [330, 552, C.cream], [380, 536, C.pink], [420, 556, C.yellow], [250, 530, C.cream]].map(([x, y, c], i) => `<g transform="translate(${x} ${y})"><g class="petal" opacity="0">${i % 3 === 2 ? peace(0, 0, 6, C.green) : decal(0, 0, 4, c, C.rust)}</g></g>`).join('')}</g>
      <g class="fore">${fore(0)}${fore(720)}</g>
    </g>
    <rect x="32" y="462" width="656" height="242" rx="18" fill="none" stroke="#cdbb93" stroke-width="2"/>
  </g>
  <rect class="veil" width="720" height="760" fill="#efe6cf" opacity="0"/>
  ${hintBar('Klik op de kaart en rijd met de Magic Bus naar India')}
</svg>`;
}

// ---- Chapter scenes (720 × 650) --------------------------------------------------------------------

const frame = (label, inner, defs = '') => `<svg viewBox="0 0 720 650" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${defs ? `<defs>${defs}</defs>` : ''}${inner}</svg>`;

// Chapter 2: why so far? Mountains, prayer flags, a stupa and two travellers resting with tea.
function freedom() {
  const p = `${slug}-free`;
  const flags = Array.from({ length: 15 }, (_, i) => {
    const x = 40 + i * 44, y = 128 + Math.sin(i / 14 * Math.PI) * 52;
    return `<path class="m-sway" style="--d:${-(i % 5) * .6}s" d="M${x} ${f(y)}h20v26h-20Z" fill="${[C.tunic, C.cream, C.rust, C.olive, C.yellow][i % 5]}"/>`;
  }).join('');
  return frame('Illustratie van besneeuwde bergen met gebedsvlaggen in de wind, een witte stoepa met een gouden punt, een theekraampje en twee reizigers met lang haar op een kleed: één mediteert en één speelt gitaar',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    <circle cx="580" cy="96" r="38" fill="#f6e2a6"/>
    <path d="M0 330L90 220L150 262L250 150L340 250L420 180L520 270L610 160L720 260V420H0Z" fill="#c9d0c4"/>
    <path d="M250 150L282 186L262 180L240 192L222 182ZM610 160L640 196L618 190L598 200L586 188ZM90 220L112 246L94 242L76 248ZM420 180L446 210L428 205L408 212L398 202Z" fill="#f7f5ec"/>
    <path d="M0 380Q120 330 260 360T520 340T720 360V650H0Z" fill="#9fb58a"/>
    <path d="M30 128Q360 220 690 128" stroke="#8c6a4c" stroke-width="1.5" fill="none"/>${flags}
    <g transform="translate(560 420)"><path d="M-70 0V-22H70V0Z" fill="#e9e3d2"/><path d="M-56 -22V-36H56V-22Z" fill="#f2ede0"/><path d="M-50 -36A50 46 0 0 1 50 -36Z" fill="#fbf8ee"/><path d="M-16 -80H16V-96H-16Z" fill="#efe9da"/><path d="M-10 -96L0 -150L10 -96Z" fill="${C.gold}"/><circle cy="-152" r="4" fill="${C.gold}"/><path d="M-70 -14H70" stroke="#d8cfb8" stroke-width="2"/></g>
    <path d="M0 470Q200 440 360 460T720 450V650H0Z" fill="#87a477"/>
    <g transform="translate(120 492)"><path d="M-46 0V-60H46V0Z" fill="${C.wood}"/><path d="M-56 -60H56L46 -84H-46Z" fill="${C.rust}"/><path d="M-44 -72H44" stroke="#f3e6c8" stroke-width="5" stroke-dasharray="11 11"/><rect x="-26" y="-50" width="52" height="18" rx="3" fill="#f3e6c8"/><text y="-37" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="${C.green}">CHAI</text><path d="M-10 -8Q-14 -24 0 -24Q14 -24 10 -8Z" fill="#8e9182"/><path d="M10 -18q8 -2 8 6" stroke="#8e9182" stroke-width="3" fill="none"/></g>
    <ellipse cx="350" cy="548" rx="150" ry="26" fill="${C.rust}"/><ellipse cx="350" cy="548" rx="132" ry="18" fill="none" stroke="#e7b48f" stroke-width="3" stroke-dasharray="8 6"/>
    ${sitter(290, 544, 1.3, { skin: SKINS[0], hair: HAIRS[1], shirt: C.cream, pants: C.sage, band: C.rose })}
    ${sitter(410, 544, 1.3, { skin: SKINS[1], hair: HAIRS[3], shirt: C.tunic, pants: '#8c6a4c', band: C.yellow, guitar: true, eyes: 'open' })}
    <g transform="translate(486 540)"><path d="M-7 0L-9 -20H9L7 0Z" fill="#e9dcc0" opacity=".9"/><path d="M-8 -12H8V-2H-8Z" fill="#c98d5a"/><path class="m-steam" d="M-2 -24q-6 -10 0 -18t0 -18" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"/></g>
    <g fill="${C.gold}"><ellipse cx="514" cy="548" rx="7" ry="3"/><ellipse cx="528" cy="546" rx="7" ry="3"/><ellipse cx="520" cy="541" rx="7" ry="3"/></g>
    ${sparkle(470, 300, .9, -1, '#c9a24a')}${sparkle(180, 260, .7, -2.4, '#c9a24a')}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#dfe4d3"/><stop offset="1" stop-color="#f6efdb"/></linearGradient>`);
}

// Chapter 3: ten thousand kilometres. A breakdown on a mountain road, a pothole and a queue at a border.
function trail() {
  const p = `${slug}-trail`;
  return frame('Illustratie van de Magic Bus die met pech langs een hobbelige bergweg staat: de motorkap staat open en er komt stoom uit, een reiziger houdt een moersleutel vast, en verderop staat een rij wachtenden bij een slagboom aan de grens',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    ${cloud(150, 110, 1, 'm-drift')}${cloud(520, 80, .8, 'm-drift')}
    <path d="M0 300L110 190L180 240L290 140L380 230L470 170L560 240L650 180L720 220V420H0Z" fill="#c4a580"/>
    <path d="M290 140L314 162L292 158L270 166ZM470 170L492 190L470 186L452 192Z" fill="#ece0ca"/>
    <path d="M0 360Q160 310 330 340T720 320V650H0Z" fill="#d6bc94"/>
    <path d="M-20 650Q160 520 330 470T560 360Q600 344 640 340" stroke="#b9ab8f" stroke-width="70" fill="none"/>
    <path d="M-20 650Q160 520 330 470T560 360Q600 344 640 340" stroke="#f1e6cc" stroke-width="3" fill="none" stroke-dasharray="16 16"/>
    <g transform="translate(560 352)"><path d="M18 0V-34H44V0Z" fill="#efe3c4"/><path d="M14 -34H48L42 -42H20Z" fill="${C.sage}"/><rect x="-4" y="-26" width="6" height="26" fill="#6e5a48"/><path d="M0 -24H-70" stroke="#f3e6c8" stroke-width="6"/><path d="M-14 -24H-24M-38 -24H-48M-62 -24H-70" stroke="${C.rust}" stroke-width="6"/></g>
    ${[[470, 384, 0], [490, 380, 1], [510, 375, 2], [528, 371, 3]].map(([x, y, k]) => traveler(x, y, .34, { skin: SKINS[k], hair: HAIRS[k], shirt: [C.rust, C.tunic, C.sage, C.gold][k], pack: true })).join('')}
    <g transform="translate(300 520) scale(.95)">${bus({ hood: true })}</g>
    <g transform="translate(436 430)"><path class="m-steam" d="M0 0q-12 -16 0 -30t0 -30" stroke="#fbf8ee" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/><path class="m-steam" style="--d:-1.2s" d="M14 4q-10 -14 0 -28t0 -28" stroke="#fbf8ee" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/></g>
    ${traveler(470, 556, .95, { skin: SKINS[2], hair: HAIRS[0], shirt: C.olive, pants: C.tunic, band: C.rust, tool: true })}
    <ellipse cx="130" cy="590" rx="34" ry="8" fill="#9a8c70"/><ellipse cx="128" cy="588" rx="24" ry="4" fill="#857860"/>
    <g transform="translate(92 470)"><path d="M0 0V-86" stroke="${C.woodDark}" stroke-width="6"/><path d="M-8 -86H74L86 -72L74 -58H-8Z" fill="${C.green}"/><text x="36" y="-68" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#f7f1df">DELHI</text><path d="M-8 -50H66L76 -40L66 -30H-8Z" fill="#6f9a86"/><text x="30" y="-36" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#f7f1df">3400 km</text></g>
    ${tuft(40, 640, '#b19a6c', 'm-sway')}${tuft(640, 610, '#b19a6c', 'm-sway')}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#e9dcc0"/><stop offset="1" stop-color="#f6ecd6"/></linearGradient>`);
}

// Chapter 4: a single ticket and a night under the stars beside the bus.
function ticket() {
  const p = `${slug}-night`;
  const stars = [[60, 60], [150, 110], [240, 50], [330, 120], [420, 70], [520, 40], [600, 120], [680, 70], [110, 200], [460, 190], [640, 220], [300, 220]];
  return frame('Illustratie van een nacht onder de sterren: de Magic Bus staat geparkeerd met warme lichtjes achter de ramen, twee reizigers liggen in slaapzakken bij een kampvuur, en een kaartje van Amsterdam naar Delhi zweeft in de lucht',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    ${stars.map(([x, y], i) => i % 3 ? `<circle class="m-twinkle" style="--d:${-i * .7}s" cx="${x}" cy="${y}" r="${1.6 + (i % 2)}" fill="#f7f1df"/>` : sparkle(x, y, .7, -i * .5, '#f4e6b8')).join('')}
    <path d="M560 70a34 34 0 1 0 30 52a28 28 0 1 1 -30 -52Z" fill="#f4e6b8"/>
    <path d="M0 400L120 320L210 360L330 290L450 350L560 300L720 360V650H0Z" fill="#3e5550"/>
    <path d="M0 450Q200 420 380 440T720 430V650H0Z" fill="#4f665a"/>
    <g transform="translate(500 500) scale(.8)" filter="url(#${p}-dim)">${bus({ lit: true, people: false })}</g>
    <g transform="translate(250 540)"><path d="M-30 6L30 -6M-30 -6L30 6" stroke="#6e503b" stroke-width="7" stroke-linecap="round"/><path class="m-bob" d="M-18 0Q-20 -30 0 -50Q20 -30 18 0Z" fill="#e8a25a"/><path class="m-bob" style="--d:-.6s" d="M-9 0Q-10 -18 0 -32Q10 -18 9 0Z" fill="#f4d98f"/><path class="m-steam" d="M0 -60q-8 -14 0 -26t0 -26" stroke="#8a9a90" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><circle r="60" fill="#f4d98f" opacity=".08"/></g>
    <g transform="translate(130 580)"><rect x="-60" y="-16" width="120" height="28" rx="14" fill="${C.rust}"/><circle cx="-62" cy="-4" r="12" fill="${SKINS[0]}"/><path d="M-74 -6Q-74 -20 -62 -18Q-50 -18 -52 -8Q-60 -14 -74 -6Z" fill="${HAIRS[1]}"/></g>
    <g transform="translate(380 600)"><rect x="-60" y="-16" width="120" height="28" rx="14" fill="${C.sage}"/><circle cx="62" cy="-4" r="12" fill="${SKINS[3]}"/><path d="M50 -8Q52 -20 62 -18Q74 -18 74 -6Q66 -14 50 -8Z" fill="${HAIRS[2]}"/></g>
    <g class="m-float"><g transform="translate(170 150) rotate(-8)"><rect x="-120" y="-56" width="240" height="112" rx="8" fill="#f7f1df"/><path d="M60 -50V50" stroke="#cdbb93" stroke-width="2" stroke-dasharray="4 5"/><rect x="-120" y="-56" width="240" height="24" rx="8" fill="${BUS.band}"/><rect x="-120" y="-40" width="240" height="8" fill="${BUS.band}"/>
      <text x="-106" y="-38" font-family="sans-serif" font-size="12" font-weight="800" letter-spacing="1.5" fill="${C.green}">MAGIC BUS</text>
      <text x="-106" y="-8" font-family="sans-serif" font-size="13" font-weight="800" fill="${C.ink}">AMSTERDAM</text><text x="-106" y="12" font-family="sans-serif" font-size="13" font-weight="800" fill="${C.ink}">→ DELHI</text>
      <text x="-106" y="40" font-family="sans-serif" font-size="9.5" font-weight="700" letter-spacing="1" fill="#8c6a4c">ENKELE REIS</text>
      <text x="90" y="8" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="800" fill="${C.rust}">ƒ 350</text>${peace(90, -24, 9, C.green)}</g></g>`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#2c4443"/><stop offset="1" stop-color="#55695f"/></linearGradient><filter id="${p}-dim"><feColorMatrix type="matrix" values=".66 0 0 0 0 0 .7 0 0 0 0 0 .76 0 0 0 0 0 1 0"/></filter>`);
}

// Chapter 5: the way home. A signpost with three choices, a hitchhiker and a plane.
function home() {
  const p = `${slug}-home`;
  const arm = (y, dir, text, fill, w) => dir > 0
    ? `<path d="M6 ${y}H${w}L${w + 16} ${y + 14}L${w} ${y + 28}H6Z" fill="${fill}"/><text x="${(w + 6) / 2 + 2}" y="${y + 19}" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#f7f1df">${text}</text>`
    : `<path d="M-6 ${y}H${-w}L${-w - 16} ${y + 14}L${-w} ${y + 28}H-6Z" fill="${fill}"/><text x="${-(w + 6) / 2 - 2}" y="${y + 19}" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#f7f1df">${text}</text>`;
  return frame('Illustratie van een wegwijzer met drie borden, Magic Bus, Liften en Schiphol, op een kruispunt: een reiziger met rugzak steekt zijn duim op, in de verte rijdt de bus en in de lucht vliegt een vliegtuigje',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    <circle cx="140" cy="110" r="40" fill="#f3d98f"/>${cloud(420, 120, 1, 'm-drift')}${cloud(640, 200, .7, 'm-drift')}
    <g class="m-drift"><g transform="translate(540 120) rotate(-8)"><path d="M-40 0Q-40 -7 -30 -7H34Q46 -7 50 0Q46 7 34 7H-30Q-40 7 -40 0Z" fill="#f7f1df"/><path d="M-4 -6L-22 -30H-12L14 -6ZM-4 6L-22 30H-12L14 6Z" fill="#dfe5df"/><path d="M-36 -4L-46 -20H-38L-28 -5Z" fill="#dfe5df"/>${[-18, -8, 2, 12, 22].map(x => `<circle cx="${x}" cy="-1" r="1.8" fill="${C.tunic}"/>`).join('')}</g></g>
    <path d="M0 380Q180 340 360 360T720 350V650H0Z" fill="#b5c493"/>
    <path d="M0 450H720V520H0Z" fill="#c9bd9f"/><path d="M0 485H720" stroke="#f3ead2" stroke-width="3" stroke-dasharray="22 18"/>
    <path d="M330 450L300 360H350L380 450Z" fill="#c9bd9f"/>
    <g transform="translate(120 450) scale(.42)">${bus({ dest: 'AMSTERDAM' })}</g>
    <path d="M0 520Q240 500 420 516T720 510V650H0Z" fill="#9cac66"/>
    <g transform="translate(360 600)"><path d="M0 0V-230" stroke="${C.woodDark}" stroke-width="10"/>${arm(-222, -1, 'MAGIC BUS', C.green, 110)}${arm(-180, 1, 'SCHIPHOL', C.tunic, 108)}${arm(-138, 1, 'LIFTEN', C.rust, 86)}</g>
    ${traveler(560, 590, 1.2, { skin: SKINS[4], hair: HAIRS[4], shirt: C.gold, pants: C.tunic, band: C.rose, pack: true, thumb: true })}
    ${flower(80, 610, C.pink)}${flower(110, 626)}${flower(640, 628, C.yellow)}${tuft(220, 640, '#7f9a5e', 'm-sway')}${tuft(470, 632, '#7f9a5e', 'm-sway')}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#dfe6d6"/><stop offset="1" stop-color="#f6efdb"/></linearGradient>`);
}

// Chapter 6: 1979. A closed barrier at sunset and the old bus resting in the grass.
function end() {
  const p = `${slug}-end`;
  return frame('Illustratie van een zonsondergang achter de bergen: de weg eindigt bij een gesloten slagboom met een bord waarop gesloten en 1979 staat, en de oude Magic Bus staat stil in het hoge gras met bloemen',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    <circle cx="470" cy="330" r="70" fill="#f4cf8c"/>
    <g class="m-float" stroke="#6d6270" stroke-width="2" fill="none"><path d="m200 150 9-5 9 5"/><path d="m232 168 7-4 7 4"/><path d="m180 180 6-3 6 3"/></g>
    <path d="M0 360L100 280L190 320L300 240L400 320L520 260L620 320L720 280V650H0Z" fill="#8a7a84"/>
    <path d="M0 420Q200 380 380 400T720 390V650H0Z" fill="#9c9a7c"/>
    <path d="M520 420Q470 470 440 650H720V420Z" fill="#b5a88c"/><path d="M520 420Q470 470 440 650" stroke="#f1e2c4" stroke-width="3" stroke-dasharray="16 14" fill="none" transform="translate(70 0)"/>
    <g transform="translate(560 470)"><rect x="-80" y="-6" width="10" height="44" fill="#6e5a48"/><rect x="80" y="-6" width="10" height="44" fill="#6e5a48"/><path d="M-76 0H86" stroke="#f3e6c8" stroke-width="12"/><path d="M-60 0H-40M-20 0H0M20 0H40M60 0H80" stroke="${C.rust}" stroke-width="12"/>
      <g transform="translate(5 -64)"><rect x="-56" y="-26" width="112" height="52" rx="6" fill="#f7f1df"/><rect x="-52" y="-22" width="104" height="44" rx="4" fill="none" stroke="${C.rust}" stroke-width="2"/><text y="-2" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="${C.rust}">GESLOTEN</text><text y="16" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="${C.ink}">1979</text><path d="M-30 26V58M30 26V58" stroke="#6e5a48" stroke-width="4"/></g></g>
    <g transform="translate(220 560) scale(.85)" opacity=".85">${bus({ people: false })}</g>
    <path d="M0 560Q200 540 380 556T720 548V650H0Z" fill="#7d8f5e"/>
    ${[40, 90, 140, 200, 250, 300, 350, 420].map((x, i) => tuft(x, 586 + (i % 3) * 10, i % 2 ? '#6b7f50' : '#8a9a66', 'm-sway')).join('')}
    ${flower(110, 600, C.pink)}${flower(180, 610, C.yellow)}${flower(260, 598)}${flower(330, 612, C.pink)}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#a99aac"/><stop offset=".55" stop-color="#e8b99c"/><stop offset="1" stop-color="#f5dcb4"/></linearGradient>`);
}

export function chapter(i) {
  return [null, freedom, trail, ticket, home, end][i]?.() ?? '';
}

export function completion() {
  const p = `${slug}-done`;
  return frame('Illustratie van de Magic Bus met hartjes op de zijkant en voor Alex op het bordje, rijdend over een zonnige weg tussen bloemen naar de bergen in de verte',
    `<rect width="720" height="650" fill="url(#${p}-sky)"/>
    <circle cx="560" cy="120" r="46" fill="#f3d98f"/>${cloud(160, 110, 1, 'm-drift')}${cloud(400, 70, .7, 'm-drift')}
    <path d="M0 330L120 230L200 280L320 190L420 270L520 220L620 280L720 240V650H0Z" fill="#c9d0c4"/>
    <path d="M320 190L344 214L322 208L300 218ZM520 220L540 240L520 236L502 242Z" fill="#f7f5ec"/>
    <path d="M0 400Q200 350 400 380T720 370V650H0Z" fill="#b5c493"/>
    <path d="M0 470H720V540H0Z" fill="#c9bd9f"/><path d="M0 505H720" stroke="#f3ead2" stroke-width="3" stroke-dasharray="22 18"/>
    <g class="m-bob"><g transform="translate(360 532) scale(1.15)">${bus({ dest: 'VOOR ALEX', hearts: true })}</g></g>
    <path d="M0 540Q240 524 420 536T720 532V650H0Z" fill="#9cac66"/>
    ${[[160, 300, .5, -1], [560, 280, .4, -2.5], [470, 230, .3, -1.6]].map(([x, y, s, d]) => `<g class="m-float" style="--d:${d}s">${heart(x, y, s, C.rose)}</g>`).join('')}
    ${flower(80, 600, C.pink)}${flower(130, 620)}${flower(220, 606, C.yellow)}${flower(500, 616, C.pink)}${flower(590, 600)}${flower(650, 624, C.yellow)}
    ${tuft(40, 640, '#7f9a5e', 'm-sway')}${tuft(320, 636, '#7f9a5e', 'm-sway')}${tuft(690, 640, '#7f9a5e', 'm-sway')}
    ${sparkle(300, 330, .8, -1)}${sparkle(620, 360, .6, -2)}`,
    `<linearGradient id="${p}-sky" x2="0" y2="1"><stop stop-color="#dfe6d6"/><stop offset="1" stop-color="#f6efdb"/></linearGradient>`);
}

export { hero };
export const card = () => hero('card');
