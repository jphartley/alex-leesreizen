// Magic Bus hero choreography and the topography game. Runs inside animateScene() from /motion.js.
// Ambient: the Magic Bus drives the route on the map in short legs (Munich, Belgrade, Istanbul, Tehran,
// Kabul, Delhi) while the road below scrolls past windmills, mosques, desert mountains and palms; at
// Delhi it fades back to Amsterdam.
// On the journey home, on a desktop with a keyboard, the scene becomes playable: click the map (or Tab
// to it) and the map zooms in on Amsterdam. The sign names a country (Oostenrijk, Turkije, Afghanistan)
// and the bus drives off; press the space bar to stop it there. The countries carry no names until the
// bus stops in one, so stopping too early simply teaches that country's name and the bus drives on; a
// bus that drives through the target backs up to its border to try again. After Afghanistan the bus
// drives on through the Khyber Pass to Delhi by itself, the map zooms out and every country gets its
// name. There is no score, timer or way to lose. Keys, focus, the hint bar and sound come from the
// shared /game.js. Nothing is stored.
//
// The bus is a plain object ({ d: distance along the route, v: speed in map units per second }) moved
// by the ticker; the camera ({ x, y, z }) follows it. Everything is drawn each tick by setting attributes.
import { setupGame } from '../../game.js';
import { MAP, LEN, ZONES, NAMES, ORDER, STOPS, BOSPORUS_X, along } from './art.js';

const ROUNDS = [{ k: 'at', z: 3, speed: 20 }, { k: 'tr', z: 2.2, speed: 32 }, { k: 'af', z: 1.7, speed: 44 }];
const BRAKE = .35, SK = 6, BUS_X = 300;
const SET_OF = { nl: 'eu', de: 'eu', at: 'eu', yu: 'eu', bg: 'eu', tr: 'tr', ir: 'as', af: 'as', pk: 'as', in: 'in' };
const BORDERS = ZONES.slice(1).map(z => z.from);
const HINTS = {
  start: 'Klik op de kaart en rijd met de Magic Bus naar India',
  ready: 'Instappen! De bus vertrekt vanaf de Dam…',
  play: k => `Spatie als de bus in ${NAMES[k]} is · Esc: stoppen`,
  early: (k, t) => `Dit is ${NAMES[k]}. ${NAMES[t]} komt verderop. Rij door!`,
  over: (k, t) => `Oeps, dit is al ${NAMES[k]}! Terug naar ${NAMES[t]}…`,
  right: k => `Ja, ${NAMES[k]}! Een stempel in je paspoort.`,
  next: k => `Volgende bestemming: ${NAMES[k]}`,
  asia: 'Bij Istanbul steek je over: welkom in Azië!',
  final: 'Laatste stuk: over de Khyberpas naar Delhi…',
  arrive: 'Delhi! Zo’n tienduizend kilometer over land.',
  recap: 'Tien landen in één busrit. Goed gereden, Alex!',
  again: 'Terug naar de Dam… Nog een rit?',
};
// An original little arrival tune: [frequency, beats].
const ARRIVE = [[523.25, .5], [659.25, .5], [783.99, .5], [1046.5, 1], [880, .5], [1046.5, 1.5]];

// The Bosporus as a distance along the route (the first point east of it).
let BOSPORUS_D = 0;
for (let d = 0; d < LEN; d += .5) if (along(d).x >= BOSPORUS_X) { BOSPORUS_D = d; break; }
const zoneAt = d => ZONES.find(z => d <= z.to) ?? ZONES[ZONES.length - 1];

export function animate({ gsap, q, random, alive, svg, container }) {
  gsap.from(q('.layer'), { y: 18, opacity: .4, duration: 1.4, stagger: .2, ease: 'power2.out' });
  q('.cloud').forEach((c, i) => gsap.fromTo(c, { x: -16 }, { x: 16, duration: 14 + i * 5, ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(random(0, 8)));
  gsap.fromTo(q('.sun-glow'), { scale: .9 }, { scale: 1.15, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  gsap.fromTo(q('.halo'), { scale: .8, opacity: .45 }, { scale: 1.25, opacity: .8, duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });

  const [mapEl] = q('.map'), [routeEl] = q('.route-line'), [trailEl] = q('.trail'), [bordersEl] = q('.borders'), [ridgesEl] = q('.ridges');
  const [marker] = q('.marker'), [stamp] = q('.passport'), [stampIn] = q('.passport-in'), [stampText] = q('.passport-text');
  const [signIn] = q('.sign-in'), [signCap] = q('.sign-cap'), [signText] = q('.sign-text');
  const [farEl] = q('.far'), [midEl] = q('.mid'), [dashEl] = q('.dashes'), [foreEl] = q('.fore'), [postEl] = q('.post'), [busEl] = q('.bus'), [veil] = q('.veil');
  if (!mapEl || !marker || !busEl) return;
  const wheels = q('.bus .wheel'), puffs = q('.puff'), petals = q('.petal');
  const sets = Object.fromEntries(q('.set').map(s => [s.dataset.set, s]));
  const overlay = q('.overlay [data-bx]').map(el => ({ el, x: +el.dataset.bx, y: +el.dataset.by }));
  const labels = Object.fromEntries(q('.cl').map(el => [el.dataset.k, el]));
  // Set scale origins once up front: setting them inside a tween shifts SVG elements (smoothOrigin).
  gsap.set([stampIn, ...q('.cl-in')], { transformOrigin: '50% 50%' });

  const bus = { d: 0, v: 0, goal: null, bob: 0, hop: 0 };
  const cam = { x: MAP.cx, y: MAP.cy, z: 1, follow: false };
  const state = { mode: 'idle', focused: false, round: 0, run: null, set: 'eu', zone: 'nl', asia: false };
  const shown = new Set();
  let demo = null, lastZ = 0, stampAt = { x: 0, y: 0 }, party = [];

  const game = setupGame({
    svg, container, gsap, q, alive, start: HINTS.start,
    help: 'Spel: klik op de kaart of ga ernaartoe met Tab. Het bord noemt een land en de Magic Bus rijdt over de kaart. Druk op de spatiebalk om de bus in dat land te laten stoppen. De landen krijgen pas een naam als je erin stopt. Stop met Escape.',
    onKey: (key, down) => down && attempt(),
    onStart: () => onFocus(), onStop: () => onBlur(),
    when: () => ['play', 'pause', 'brake'].includes(state.mode),
  });
  const { say, tone, tune, melody } = game;
  const target = () => ROUNDS[state.round]?.k;
  const targetZone = () => ZONES.find(z => z.k === target());

  // ---- Drawing ----
  const screen = (x, y) => [MAP.cx + (x - cam.x) * cam.z, MAP.cy + (y - cam.y) * cam.z];
  const render = time => {
    const z = cam.z;
    mapEl.setAttribute('transform', `translate(${(MAP.cx - cam.x * z).toFixed(2)} ${(MAP.cy - cam.y * z).toFixed(2)}) scale(${z.toFixed(4)})`);
    if (Math.abs(z - lastZ) > .001) {
      lastZ = z;
      bordersEl?.setAttribute('stroke-width', (1.3 / z).toFixed(3));
      ridgesEl?.setAttribute('stroke-width', (1.2 / z).toFixed(3));
      routeEl?.setAttribute('stroke-width', (1.6 / z).toFixed(3));
      routeEl?.setAttribute('stroke-dasharray', `${(5 / z).toFixed(2)} ${(4 / z).toFixed(2)}`);
      trailEl?.setAttribute('stroke-width', (3 / z).toFixed(3));
    }
    trailEl?.setAttribute('stroke-dashoffset', (LEN + 2 - bus.d).toFixed(2));
    for (const o of overlay) {
      if (o.el === marker || o.el === stamp) continue;
      const [sx, sy] = screen(o.x, o.y);
      o.el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
    }
    const b = along(bus.d), [mx, my] = screen(b.x, b.y);
    marker.setAttribute('transform', `translate(${mx.toFixed(1)} ${my.toFixed(1)})`);
    const [tx, ty] = screen(stampAt.x, stampAt.y);
    stamp.setAttribute('transform', `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);

    // The road: everything scrolls with the distance driven.
    const side = bus.d * SK, moving = Math.abs(bus.v) > .5;
    farEl?.setAttribute('transform', `translate(${(-((side * .25) % 720)).toFixed(1)} 0)`);
    midEl?.setAttribute('transform', `translate(${(-((side * .5) % 720)).toFixed(1)} 0)`);
    dashEl?.setAttribute('transform', `translate(${(-(side % 60)).toFixed(1)} 0)`);
    foreEl?.setAttribute('transform', `translate(${(-((side * 1.25) % 720)).toFixed(1)} 0)`);
    const near = BORDERS.map(bd => (bd - bus.d) * SK).find(r => r > -420 && r < 460);
    postEl?.setAttribute('transform', `translate(${near === undefined ? -300 : (BUS_X + near).toFixed(1)} 600)`);
    const turn = (side / 17 * 180 / Math.PI) % 360;
    wheels.forEach(w => w.setAttribute('transform', `rotate(${turn.toFixed(1)})`));
    bus.bob = moving ? Math.sin(time * 19) * 1.3 : bus.bob * .8;
    busEl.setAttribute('transform', `translate(${BUS_X} ${(646 + bus.bob + bus.hop).toFixed(2)})`);
    puffs.forEach((p, i) => {
      const t = ((time * 1.6 + i / 3) % 1);
      p.setAttribute('transform', `translate(${(-t * 46).toFixed(1)} ${(-t * 14).toFixed(1)})`);
      p.setAttribute('opacity', moving ? (.75 * (1 - t)).toFixed(2) : 0);
    });
  };

  // ---- Driving ----
  const crossBorder = k => {
    if (state.mode === 'play' || state.mode === 'auto') tone(880, .05, .03, 'sine');
    if (SET_OF[k] !== state.set) {
      gsap.to(sets[state.set], { opacity: 0, duration: 1.2 });
      state.set = SET_OF[k];
      gsap.to(sets[state.set], { opacity: 1, duration: 1.2 });
    }
    if (state.mode === 'auto' && ORDER.indexOf(k) > ORDER.indexOf('af')) reveal(k);
  };
  const tick = (time, dtMs) => {
    if (!alive() || document.body.classList.contains('calm')) return;
    const dt = Math.min(dtMs / 1000, .05);
    if (bus.v) {
      let v = bus.v;
      if (bus.goal) v *= Math.max(.18, Math.min(1, Math.abs(bus.goal.d - bus.d) / 12));
      const before = bus.d;
      bus.d = Math.max(0, Math.min(LEN, bus.d + v * dt));
      if (before < BOSPORUS_D && bus.d >= BOSPORUS_D && state.mode === 'play' && !state.asia) { state.asia = true; say(HINTS.asia, HINTS.play(target())); }
      if (bus.goal && (bus.v > 0 ? bus.d >= bus.goal.d - .05 : bus.d <= bus.goal.d + .05)) {
        const { d, done } = bus.goal;
        Object.assign(bus, { d, v: 0, goal: null });
        done?.();
      }
    }
    const z = zoneAt(bus.d);
    if (z.k !== state.zone) { state.zone = z.k; crossBorder(z.k); }
    if (state.mode === 'play') {
      const tz = targetZone();
      if (bus.d > tz.to + 3) overshoot();
      else {
        const stop = bus.d + bus.v * BRAKE / 2, m = (tz.to - tz.from) * .25;
        game.cue(bus.v > 0 && stop > tz.from + m && stop < tz.to - m);
      }
    }
    // The camera: follows the bus in the game, rests on the whole map otherwise. It never shows past the
    // edge of the map.
    const b = along(bus.d), want = cam.follow ? [b.x + 18 / cam.z, b.y] : [MAP.cx, MAP.cy];
    const hx = (MAP.x1 - MAP.x0) / 2 / cam.z, hy = (MAP.y1 - MAP.y0) / 2 / cam.z;
    const k = 1 - Math.exp(-dt * 3.5);
    cam.x += (Math.max(MAP.x0 + hx, Math.min(MAP.x1 - hx, want[0])) - cam.x) * k;
    cam.y += (Math.max(MAP.y0 + hy, Math.min(MAP.y1 - hy, want[1])) - cam.y) * k;
    render(time);
  };
  gsap.ticker.add(tick);

  const driveTo = (d, speed, done) => { bus.goal = { d, done }; bus.v = Math.sign(d - bus.d) * speed; };
  const reveal = k => {
    if (shown.has(k) || !labels[k]) return;
    shown.add(k);
    gsap.to(labels[k], { opacity: 1, duration: .3 });
    gsap.fromTo(labels[k].firstElementChild, { scale: .6 }, { scale: 1, duration: .5, ease: 'back.out(2)' });
  };
  const hideLabels = () => { shown.clear(); gsap.to(Object.values(labels), { opacity: 0, duration: .4 }); };
  const setSign = (cap, text) => {
    gsap.timeline().to(signIn, { scaleY: 0, duration: .15, transformOrigin: '50% 50%' }).call(() => { signCap.textContent = cap; signText.textContent = text; }).to(signIn, { scaleY: 1, duration: .25, ease: 'back.out(2)' });
  };
  const zoom = (z, follow, duration = 1.4) => { cam.follow = follow; return gsap.to(cam, { z, duration, ease: 'sine.inOut', overwrite: 'auto' }); };

  // ---- The ambient demo: short legs across the map ----
  const scheduleDemo = (wait = random(4, 7)) => {
    demo?.kill();
    demo = gsap.delayedCall(wait, () => {
      if (!alive() || state.mode !== 'idle' || state.focused) return;
      const next = STOPS.find(s => s > bus.d + 1);
      if (next === undefined) { backToStart(() => scheduleDemo(random(2, 3))); return; }
      state.mode = 'demo';
      driveTo(next, 30, () => { if (state.mode === 'demo') state.mode = 'idle'; scheduleDemo(bus.d >= LEN - 1 ? 3 : random(4, 7)); });
    });
  };
  // Fades the bus back to the Dam.
  const backToStart = done => {
    gsap.timeline().to([marker, trailEl], { opacity: 0, duration: .6 }).call(() => { Object.assign(bus, { d: 0, v: 0, goal: null }); }).to([marker, trailEl], { opacity: 1, duration: .6 }).call(() => alive() && done?.());
  };
  scheduleDemo(random(1.5, 2.5));
  if (!game.active) return () => gsap.ticker.remove(tick);

  // ---- The game ----
  const depart = (speed = ROUNDS[state.round].speed) => {
    if (!alive() || !state.focused) return;
    state.mode = 'play';
    bus.goal = null;
    tone(392, .1, .05); tone(494, .14, .05, 'triangle', .12);
    gsap.to(bus, { v: speed, duration: .8, ease: 'sine.in', overwrite: 'auto' });
  };
  const startRound = (first = false) => {
    if (!alive()) return;
    const r = ROUNDS[state.round];
    state.mode = 'pause';
    setSign('RIJ NAAR', NAMES[r.k].toUpperCase());
    zoom(r.z, true);
    say(first ? HINTS.ready : HINTS.next(r.k), HINTS.play(r.k));
    state.run = gsap.delayedCall(first ? 2 : 1.8, () => alive() && state.focused && state.mode === 'pause' && depart());
  };

  const attempt = () => {
    if (state.mode !== 'play' || bus.v <= 0) return;
    state.mode = 'brake';
    game.cue(false);
    tone(262, .08, .04, 'sine');
    gsap.to(bus, { v: 0, duration: BRAKE, ease: 'power1.out', overwrite: 'auto', onComplete: stopped });
  };

  const stopped = () => {
    if (!alive() || state.mode !== 'brake') return;
    const k = zoneAt(bus.d).k, t = target(), tz = targetZone();
    if (bus.d > tz.to) { overshoot(); return; }
    reveal(k);
    if (k !== t) {
      state.mode = 'pause';
      tone(330, .14, .05); tone(294, .18, .04, 'sine', .14);
      say(HINTS.early(k, t), HINTS.play(t));
      state.run = gsap.delayedCall(2.2, () => alive() && state.focused && state.mode === 'pause' && depart());
      return;
    }
    // The right country: a stamp, then the next round or the last stretch to Delhi.
    state.mode = 'stamp';
    const b = along(bus.d);
    stampAt = { x: b.x, y: b.y };
    stampText.textContent = NAMES[k].toUpperCase();
    gsap.fromTo(stamp, { opacity: 0 }, { opacity: 1, duration: .15 });
    gsap.fromTo(stampIn, { scale: 1.8 }, { scale: 1, duration: .35, ease: 'power3.in' });
    gsap.to(stamp, { opacity: 0, duration: .6, delay: 2.2 });
    tune([523.25, 659.25, 783.99], .1, .16);
    say(HINTS.right(k));
    state.round++;
    state.run = gsap.delayedCall(2.4, () => {
      if (!alive() || !state.focused) return;
      if (state.round < ROUNDS.length) startRound();
      else finalLeg();
    });
  };

  const overshoot = () => {
    const k = zoneAt(bus.d).k, t = target(), tz = targetZone();
    state.mode = 'pause';
    game.cue(false);
    reveal(k);
    tone(220, .2, .05, 'sine');
    say(HINTS.over(k, t));
    gsap.to(bus, {
      v: 0, duration: .3, overwrite: 'auto', onComplete: () => {
        if (!alive() || !state.focused) return;
        // Back up to just before the target's border and try again, a little slower.
        state.run = gsap.delayedCall(.8, () => {
          if (!alive() || !state.focused) return;
          driveTo(Math.max(0, tz.from - 12), 40, () => {
            if (!alive() || !state.focused) return;
            say(HINTS.play(t));
            state.run = gsap.delayedCall(.9, () => alive() && state.focused && state.mode === 'pause' && depart(ROUNDS[state.round].speed * .8));
          });
        });
      },
    });
  };

  // After Afghanistan: the bus drives on to Delhi by itself, then the whole map gets its names.
  const finalLeg = () => {
    state.mode = 'auto';
    setSign('RIJ NAAR', 'DELHI');
    zoom(1.5, true);
    say(HINTS.final);
    tone(392, .1, .05); tone(494, .14, .05, 'triangle', .12);
    driveTo(LEN, 50, arrive);
  };
  const arrive = () => {
    if (!alive()) return;
    state.mode = 'win';
    say(HINTS.arrive);
    melody(ARRIVE, .32);
    zoom(1, false, 2);
    ORDER.filter(k => !shown.has(k)).forEach((k, i) => gsap.delayedCall(1 + i * .35, () => { if (alive() && state.mode === 'win') { reveal(k); tone(660 + i * 40, .08, .03, 'sine'); } }));
    party = petals.map((p, i) => gsap.fromTo(p, { y: 30, opacity: 0, rotation: 0 }, { keyframes: [{ y: -10, opacity: 1, duration: .6 }, { y: -70, opacity: 0, rotation: 90, duration: 1.6 }], repeat: 2, delay: i * .25, ease: 'sine.out', transformOrigin: '50% 50%' }));
    gsap.to(bus, { hop: -6, duration: .2, yoyo: true, repeat: 3 });
    state.run = gsap.delayedCall(3.6, () => {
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
      .call(restore)
      .to(veil, { opacity: 0, duration: 1, ease: 'sine.out' }, '+=.3');
  };
  const restore = () => {
    party.forEach(t => t.kill());
    party = [];
    gsap.set(petals, { opacity: 0 });
    hideLabels();
    gsap.set(Object.values(labels), { opacity: 0 });
    Object.assign(bus, { d: 0, v: 0, goal: null });
    Object.assign(state, { round: 0, asia: false });
    Object.assign(cam, { x: MAP.cx, y: MAP.cy, z: 1, follow: false });
  };
  const afterReset = () => {
    if (!alive()) return;
    if (!state.focused) { idle(); return; }
    startRound(true);
  };

  // Leaving mid-game: the map zooms out, the names disappear and the demo returns.
  const idle = () => {
    state.run?.kill();
    gsap.killTweensOf(bus);
    Object.assign(bus, { v: 0, goal: null });
    Object.assign(state, { mode: 'idle', round: 0, asia: false });
    game.cue(false);
    zoom(1, false, 1);
    hideLabels();
    gsap.to(stamp, { opacity: 0, duration: .3 });
    setSign('MAGIC BUS', 'AMSTERDAM → DELHI');
    say(HINTS.start);
    scheduleDemo();
  };

  const onFocus = () => {
    state.focused = true;
    if (state.mode !== 'idle' && state.mode !== 'demo') return;
    demo?.kill();
    gsap.killTweensOf(bus);
    Object.assign(bus, { v: 0, goal: null });
    state.mode = 'pause';
    state.round = 0;
    state.asia = false;
    hideLabels();
    if (bus.d > 0) backToStart(() => state.focused && startRound(true));
    else startRound(true);
  };
  const onBlur = () => {
    state.focused = false;
    if (['play', 'pause', 'brake', 'stamp', 'auto'].includes(state.mode)) { idle(); return; }
    say(HINTS.start);
  };
  return () => {
    gsap.ticker.remove(tick);
    game.cleanup();
  };
}
