// Uit Afrika hero choreography and the land-bridge game. Runs inside animateScene() from /motion.js.
// Ambient: a little group of early humans walks along the dotted route on the world map in short legs
// (the Levant, Siberia, the Bering Strait, Panama, Patagonia) while the strip below scrolls past savanna,
// steppe, ice and mountains. At the Bering Strait the strip turns into a cross-section of the sea between
// two banks: the ice-age sea sinks, the land bridge lies dry, the group crosses and the sea rises again.
// On the journey home, on a desktop with a keyboard, the scene becomes playable: click the map (or Tab to
// it) and the group walks from Africa to the Bering Strait. There the sea rises and falls like the tides
// of an ice age (the ice on the far bank grows as the sea sinks); press the space bar while the land
// bridge lies dry and the group crosses. A press while the sea is high just waits ("nog te nat"). Three
// groups cross, each time with a faster sea, and leave a little camp on the far bank. After the third the
// group walks on to Patagonia and lights a campfire. There is no score, timer or way to lose. Keys,
// focus, the hint bar and sound come from the shared /game.js. Nothing is stored.
//
// The walkers are plain objects ({ x, face, hop }) drawn each tick by setting attributes; the sea level
// ('tide') is a number the ticker turns into the water's height and the ice's size.
import { setupGame, walkTo, burstAt } from '../../game.js';
import { LEN, along, D_BERING, PLACES, SETS, STOPS, STRIP, gy, WATER_DROP } from './art.js';

const PERIODS = [6, 4.8, 3.8]; // seconds per tide, per round: a little faster every time
const SK = 1.6, DRY = .7, CUE = .82, WALK = 110;
const FIRE_X = 450;
const HINTS = {
  start: 'Klik op de kaart en loop mee uit Afrika',
  walk: 'Op pad uit Afrika! Volg de stippen over de kaart…',
  arrive: 'Bij de Beringstraat. De zee ligt in de weg…',
  ice: 'IJstijd: het water zit vast in ijs. Wacht tot de zee zakt…',
  play: 'Spatie als de landbrug droog ligt · Esc: stoppen',
  wet: 'Nog te nat! Wacht tot de zee zakt…',
  cross: 'De landbrug ligt droog. Snel naar de overkant!',
  next: n => `Groep ${n} is over! Daar komt de volgende…`,
  south: 'Alaska! Nu stap voor stap naar het zuiden…',
  win: 'Patagonië! Tienduizenden jaren, stap voor stap.',
  recap: 'Van Afrika tot de zuidpunt. Goed gelopen, Alex!',
  again: 'Terug naar Afrika… nog een keer lopen?',
};
// An original little arrival tune: [frequency, beats].
const WIN = [[392, .5], [440, .5], [523.25, .5], [587.33, 1], [523.25, .5], [659.25, 1.5]];
const pick = (list, d) => list.reduce((a, x) => (d >= x.from - .01 ? x : a), list[0]);

export function animate({ gsap, q, random, alive, svg, container }) {
  gsap.from(q('.layer'), { y: 18, opacity: .4, duration: 1.4, stagger: .2, ease: 'power2.out' });
  gsap.fromTo(q('.halo'), { scale: .8, opacity: .45 }, { scale: 1.25, opacity: .8, duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  gsap.set(q('.flame'), { transformOrigin: '50% 100%' });
  gsap.fromTo(q('.flame'), { scaleY: .85 }, { scaleY: 1.12, duration: .4, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: .13 });

  const [trail] = q('.trail'), [marker] = q('.marker'), [far] = q('.far'), [mid] = q('.mid'), [fore] = q('.fore'), [feet] = q('.dashes');
  const [ber] = q('.bering'), [water] = q('.water'), [ice] = q('.ice'), [pill] = q('.place-text'), [fire] = q('.fire'), [veil] = q('.veil');
  const [walkersEl] = q('.walkers'), [burstEl] = q('.burst');
  const camps = q('.camp');
  const walkerEls = q('.walker').map(el => ({ el, off: +el.dataset.off, k: +el.dataset.k, y: STRIP.feet }));
  const sets = {};
  q('[data-set]').forEach(el => (sets[el.dataset.set] ??= []).push(el));
  if (!marker || !trail || !ber || !walkersEl || !walkerEls.length) return;

  const walk = { d: 0, v: 0, goal: null };            // distance along the route and speed in map units per second
  const g = { x: STRIP.road, face: 1, hop: 0, walking: false };
  const tide = { L: 0, t: 0, on: false, period: PERIODS[0] }; // L: 0 = sea high, 1 = land bridge dry
  const state = { mode: 'idle', focused: false, round: 0, run: null, bridge: false, zone: null, set: 'sv' };
  let demo = null;

  const game = setupGame({
    svg, container, gsap, q, alive, start: HINTS.start,
    help: 'Spel: klik op de kaart of ga ernaartoe met Tab. Een groepje vroege mensen loopt uit Afrika naar de Beringstraat. Druk daar op de spatiebalk als de zee laag staat en de landbrug droog ligt, zodat de groep kan oversteken. Dat doe je drie keer. Stop met Escape.',
    onKey: (key, down) => down && attempt(),
    onStart: () => onFocus(), onStop: () => onBlur(),
    when: () => state.mode === 'tide',
  });
  const { say, tone, tune, melody } = game;

  // ---- Drawing ----
  const render = (time, dt) => {
    const b = along(walk.d);
    marker.setAttribute('transform', `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`);
    trail.setAttribute('stroke-dashoffset', (LEN + 2 - walk.d).toFixed(2));
    // The strip: every layer scrolls with the distance walked, the near ones faster.
    const side = walk.d * SK;
    far?.setAttribute('transform', `translate(${(-((side * .25) % 720)).toFixed(1)} 0)`);
    mid?.setAttribute('transform', `translate(${(-((side * .5) % 720)).toFixed(1)} 0)`);
    fore?.setAttribute('transform', `translate(${(-((side * 1.25) % 720)).toFixed(1)} 0)`);
    feet?.setAttribute('transform', `translate(${(-(side % 60)).toFixed(1)} 0)`);
    // The sea and the ice of the Bering scene.
    water?.setAttribute('transform', `translate(0 ${(tide.L * WATER_DROP).toFixed(1)})`);
    const s = .55 + .5 * tide.L;
    ice?.setAttribute('transform', `translate(0 ${(604 * (1 - s)).toFixed(1)}) scale(1 ${s.toFixed(3)})`);
    // The walkers: on the road, or following the ground of the land bridge.
    const moving = walk.v > 0 || g.walking, k = 1 - Math.exp(-dt * 10);
    walkerEls.forEach((w, i) => {
      const x = g.x + w.off * g.face;
      w.y += ((state.bridge ? gy(x) + 4 : STRIP.feet) - w.y) * k;
      const bob = moving ? Math.abs(Math.sin(time * 9 + i * 1.3)) * -3 : 0;
      w.el.setAttribute('transform', `translate(${x.toFixed(1)} ${(w.y + bob + g.hop).toFixed(1)}) scale(${(g.face * w.k).toFixed(2)} ${w.k})`);
    });
  };
  const showSet = key => {
    if (key === state.set || !sets[key]) return;
    gsap.to(sets[state.set], { opacity: 0, duration: 1.2, overwrite: 'auto' });
    state.set = key;
    gsap.to(sets[key], { opacity: 1, duration: 1.2, overwrite: 'auto' });
  };
  const tick = (time, dtMs) => {
    if (!alive() || document.body.classList.contains('calm')) return;
    const dt = Math.min(dtMs / 1000, .05);
    if (walk.v) {
      walk.d = Math.min(LEN, walk.d + walk.v * dt);
      if (walk.goal && walk.d >= walk.goal.d - .05) {
        const { d, done } = walk.goal;
        Object.assign(walk, { d, v: 0, goal: null });
        done?.();
      }
    }
    const place = pick(PLACES, walk.d);
    if (place !== state.zone) { state.zone = place; if (!state.bridge && pill) pill.textContent = place.name; }
    showSet(pick(SETS, walk.d).key);
    if (tide.on) {
      tide.t += dt;
      tide.L = (1 - Math.cos(tide.t / tide.period * Math.PI * 2)) / 2;
    }
    if (state.mode === 'tide') game.cue(tide.on && tide.L > CUE);
    else if (state.mode === 'demoTide' && tide.L > .86) demoCross();
    render(time, dt);
  };
  gsap.ticker.add(tick);

  // ---- Walking, the land bridge ----
  const driveTo = (d, speed, done) => { walk.goal = { d, done }; walk.v = speed; };
  const placeWalkers = x => { g.x = x; g.face = 1; walkerEls.forEach(w => (w.y = state.bridge ? gy(x + w.off) + 4 : STRIP.feet)); };

  // The strip turns into the Bering scene and the group appears on the Siberian bank.
  const enterBridge = done => {
    state.bridge = true;
    walk.v = 0;
    if (pill) pill.textContent = 'DE LANDBRUG';
    Object.assign(tide, { L: 0, t: 0, on: false });
    state.run = gsap.timeline({ onComplete: () => alive() && done?.() })
      .to(walkersEl, { opacity: 0, duration: .35 }, 0)
      .to(ber, { opacity: 1, duration: .9 }, 0)
      .call(() => placeWalkers(STRIP.left), null, .35)
      .to(walkersEl, { opacity: 1, duration: .4 }, .4)
      .to({}, { duration: .1 }, 1);
  };
  // The group walks across the dry sea floor; done runs when it arrives on the far bank.
  const crossBridge = (loud, done) => {
    tide.on = false;
    game.cue(false);
    gsap.to(tide, { L: 1, duration: .4, overwrite: 'auto' });
    if (loud) tune([392, 494, 587], .1, .14);
    g.walking = true;
    const tl = walkTo(gsap, g, STRIP.right, { face: 1, speed: 150 });
    tl.eventCallback('onComplete', () => { g.walking = false; if (alive()) done(); });
    state.run = tl;
  };
  // The sea rises behind the group and the picture goes back to the road, in Alaska.
  const exitBridge = done => {
    state.run = gsap.timeline({ onComplete: () => alive() && done?.() })
      .to(tide, { L: 0, duration: 1.6, ease: 'sine.inOut' }, 0)
      .to(walkersEl, { opacity: 0, duration: .4 }, .8)
      .to(ber, { opacity: 0, duration: 1.2 }, .8)
      .call(() => { state.bridge = false; placeWalkers(STRIP.road); if (pill) pill.textContent = 'NOORD-AMERIKA'; }, null, 1.2)
      .to(walkersEl, { opacity: 1, duration: .4 }, 1.2)
      .set(camps, { opacity: 0 }, 2)
      .to({}, { duration: .1 }, 2);
  };

  // ---- The ambient demo: short legs, one crossing at the Bering Strait ----
  const demoBridge = () => {
    state.mode = 'demoBridge';
    enterBridge(() => {
      if (state.mode !== 'demoBridge') return;
      Object.assign(tide, { t: 0, on: true, period: 5 });
      state.mode = 'demoTide';
    });
  };
  const demoCross = () => {
    state.mode = 'demoCross';
    crossBridge(false, () => {
      if (state.mode !== 'demoCross') return;
      exitBridge(() => { if (state.mode !== 'demoCross') return; state.mode = 'idle'; scheduleDemo(random(1.5, 2.5)); });
    });
  };
  const scheduleDemo = (wait = random(3, 5)) => {
    demo?.kill();
    demo = gsap.delayedCall(wait, () => {
      if (!alive() || state.mode !== 'idle' || state.focused) return;
      const next = STOPS.find(s => s > walk.d + 1);
      if (next === undefined) { softReset(() => scheduleDemo(random(1.5, 2.5))); return; }
      state.mode = 'demo';
      driveTo(next, WALK, () => {
        if (state.mode !== 'demo') return;
        if (next === D_BERING) { demoBridge(); return; }
        state.mode = 'idle';
        scheduleDemo(random(2, 3.5));
      });
    });
  };
  // Back to the start of the route, with a soft fade.
  const restoreAll = () => {
    gsap.killTweensOf([g, tide, walk, ber, walkersEl, fire, ...camps]);
    Object.assign(walk, { d: 0, v: 0, goal: null });
    Object.assign(g, { x: STRIP.road, face: 1, hop: 0, walking: false });
    Object.assign(tide, { L: 0, t: 0, on: false });
    Object.assign(state, { round: 0, bridge: false, zone: null });
    walkerEls.forEach(w => (w.y = STRIP.feet));
    gsap.set([ber, fire, ...camps], { opacity: 0 });
    gsap.set(walkersEl, { opacity: 1 });
    game.cue(false);
  };
  const softReset = done => {
    state.run?.kill();
    state.run = gsap.timeline()
      .to(veil, { opacity: .7, duration: .6 })
      .call(restoreAll)
      .to(veil, { opacity: 0, duration: .6 }, '+=.2')
      .call(() => alive() && done?.());
  };
  scheduleDemo(random(1.5, 2.5));
  if (!game.active) return () => gsap.ticker.remove(tick);

  // ---- The game ----
  const begin = () => {
    if (!alive() || !state.focused) return;
    restoreAll();
    state.mode = 'walk';
    say(HINTS.walk);
    tone(392, .1, .05); tone(494, .14, .05, 'triangle', .12);
    driveTo(D_BERING, WALK, () => {
      if (state.mode !== 'walk') return;
      state.mode = 'bridge';
      say(HINTS.arrive);
      enterBridge(startTide);
    });
  };
  const startTide = () => {
    if (!alive() || !state.focused || state.mode !== 'bridge' && state.mode !== 'camp') return;
    Object.assign(tide, { t: 0, on: true, period: PERIODS[state.round] });
    state.mode = 'tide';
    if (state.round === 0) say(HINTS.ice, HINTS.play, 4.5); else say(HINTS.play);
  };
  const attempt = () => {
    if (state.mode !== 'tide' || !tide.on) return;
    if (tide.L < DRY) { tone(220, .2, .05, 'sine'); say(HINTS.wet, HINTS.play); return; }
    state.mode = 'cross';
    say(HINTS.cross);
    crossBridge(true, arrived);
  };
  // A group is across: a camp on the far bank and a new group on the near one, or on to Patagonia.
  const arrived = () => {
    if (!alive() || state.mode !== 'cross') return;
    const r = state.round++;
    if (state.round < PERIODS.length) {
      state.mode = 'camp';
      if (state.focused) say(HINTS.next(state.round));
      state.run = gsap.timeline({ onComplete: () => alive() && state.focused && state.mode === 'camp' && startTide() })
        .to(camps[r], { opacity: 1, duration: .6 }, 0)
        .to(tide, { L: 0, duration: 1.6, ease: 'sine.inOut' }, 0)
        .to(walkersEl, { opacity: 0, duration: .4 }, .9)
        .call(() => placeWalkers(STRIP.left), null, 1.3)
        .to(walkersEl, { opacity: 1, duration: .4 }, 1.3)
        .to({}, { duration: .1 }, 2);
      return;
    }
    state.mode = 'south';
    if (state.focused) say(HINTS.south);
    exitBridge(() => { if (state.mode === 'south') driveTo(LEN, WALK, finish); });
  };
  const finish = () => {
    if (!alive() || state.mode !== 'south') return;
    state.mode = 'win';
    if (state.focused) say(HINTS.win);
    melody(WIN, .32);
    gsap.to(fire, { opacity: 1, duration: .8 });
    g.walking = true;
    const tl = walkTo(gsap, g, FIRE_X - 70, { face: 1, speed: 80 });
    tl.eventCallback('onComplete', () => {
      g.walking = false;
      if (!alive()) return;
      burstAt(gsap, burstEl, FIRE_X, STRIP.feet - 70, 1.3);
      gsap.to(g, { hop: -6, duration: .2, yoyo: true, repeat: 3 });
    });
    state.run = gsap.delayedCall(5.4, () => {
      if (!alive()) return;
      if (state.focused) say(HINTS.recap);
      state.run = gsap.delayedCall(4, reset);
    });
  };
  const reset = () => {
    if (!alive()) return;
    state.mode = 'reset';
    if (state.focused) say(HINTS.again);
    state.run = gsap.timeline({ onComplete: afterReset })
      .to(veil, { opacity: .7, duration: 1, ease: 'sine.in' })
      .call(restoreAll)
      .to(veil, { opacity: 0, duration: 1, ease: 'sine.out' }, '+=.3');
  };
  const afterReset = () => {
    if (!alive()) return;
    if (!state.focused) { state.mode = 'idle'; say(HINTS.start); scheduleDemo(); return; }
    begin();
  };

  // Leaving mid-game: fade back to Africa and let the demo return.
  const idle = () => {
    demo?.kill();
    state.run?.kill();
    state.mode = 'idle';
    game.cue(false);
    say(HINTS.start);
    softReset(() => scheduleDemo());
  };
  const onFocus = () => {
    state.focused = true;
    if (!['idle', 'demo', 'demoBridge', 'demoTide', 'demoCross'].includes(state.mode)) return;
    demo?.kill();
    state.run?.kill();
    gsap.killTweensOf(veil);
    gsap.set(veil, { opacity: 0 });
    const dirty = walk.d > 0 || state.bridge;
    state.mode = 'walk';
    if (dirty) softReset(begin); else begin();
  };
  const onBlur = () => {
    state.focused = false;
    if (['walk', 'bridge', 'tide', 'cross', 'camp', 'south'].includes(state.mode)) { idle(); return; }
    say(HINTS.start);
  };
  return () => {
    gsap.ticker.remove(tick);
    game.cleanup();
  };
}
