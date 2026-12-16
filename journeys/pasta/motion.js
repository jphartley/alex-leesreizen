// Pasta hero choreography and the pasta-press game. Runs inside animateScene() from /motion.js.
// Ambient: the drying spaghetti sways, the pot steams, Vesuvius puffs and the bronze die under the press
// turns one shape at a time. Now and then the press squeezes out the shape at the outlet and it drops
// into the bowl; the order slip on the wall names it ("uit de pers").
// On the journey home, on a desktop with a keyboard, the scene becomes playable: click the press (or Tab
// to it) and the slip turns into an order. The die keeps turning by itself, or Alex turns it with the
// arrow keys; he presses the space bar when the shape named on the slip is at the outlet. A right shape
// lands in the bowl and the hint tells what its Italian name means (farfalle = vlinders); a wrong one
// tumbles away with its own name, which teaches it too. Three rounds: one order, then two, then three,
// all six shapes once, the die turning a little faster each round. Then the bowl gets tomato sauce and
// steam. There is no score, timer or way to lose. Keys, focus, the hint bar and sound come from the
// shared /game.js. Nothing is stored.
//
// The die angle and the falling piece are plain objects drawn each tick by setting attributes.
import { setupGame, burstAt } from '../../game.js';
import { C } from '../../art-kit.js';
import { SHAPES, DIE, OUTLET, BOWL, startHint } from './art.js';

const ROUNDS = [1, 2, 3];               // orders per round (6 in all: every shape once)
const WAITS = [2.1, 1.7, 1.35];         // pause at each stop of the die, per round, in seconds
const IDLE_WAIT = 2.2, TURN = .45, ARROW_PAUSE = 2.6;
const NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880];
const N = SHAPES.length;
const name = k => SHAPES[k].name;
const HINTS = {
  start: startHint,
  intro: 'Lees de bestelling en draai de juiste vorm naar de uitgang',
  play: k => `Maak ${name(k)}! Spatie: persen · ← →: draaien · Esc: stoppen`,
  wrong: (got, want) => `Dat is ${name(got)}. Zoek ${name(want)}!`,
  two: 'Goed zo! Nu twee bestellingen…',
  three: 'Laatste ronde: drie bestellingen!',
  win: 'Buonissimo! Zes vormen, allemaal goed.',
  recap: 'Er zijn ruim driehonderd vormen. Jij kent er nu zes!',
  again: 'Nog een keer koken?',
};
// An original little tarantella-like tune: [frequency, beats].
const WIN = [[659.25, .5], [587.33, .5], [523.25, .5], [587.33, .5], [659.25, .5], [659.25, .5], [659.25, 1], [523.25, .5], [783.99, 1.5]];
const mod = (n, m) => ((n % m) + m) % m;

export function animate({ gsap, q, random, alive, svg, container }) {
  // ---- Ambient loops ----
  gsap.set(q('.pa-strands'), { transformOrigin: '50% 0%' });
  gsap.to(q('.pa-strands'), { skewX: 3, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.pa-steam path').forEach((el, i) => gsap.fromTo(el, { y: 10, opacity: 0 }, { y: -26, opacity: .8, duration: 2.6, ease: 'sine.out', repeat: -1, delay: i * .85 }));
  gsap.set(q('.pa-flame'), { transformOrigin: '50% 100%' });
  gsap.to(q('.pa-flame'), { scaleY: .8, duration: .5, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.to(q('.pa-plume'), { x: 6, opacity: .5, duration: 5, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.to(q('.pa-ring'), { opacity: .35, duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.set(q('.pa-handle'), { transformOrigin: '50% 50%' });

  const [spinEl] = q('.pa-spin'), [dropEl] = q('.pa-drop'), [ram] = q('.pa-ram'), [handle] = q('.pa-handle');
  const [burstEl] = q('.burst'), [veil] = q('.pa-veil'), [sauceEl] = q('.pa-sauce'), [title] = q('.pa-slip-title');
  const shapes = q('.pa-shape'), inBowl = q('.pa-in'), lines = q('.pa-line'), ticks = q('.pa-tick');
  if (!spinEl || !dropEl) return;

  const spin = { a: 0, to: 0, turning: null };
  const drop = { x: OUTLET[0], y: OUTLET[1], s: .2, r: 0 };
  const state = { mode: 'idle', focused: false, round: 0, orders: [], done: 0, busy: false, run: null, auto: null };
  const selected = () => mod(Math.round(-spin.to / 60), N);
  const settled = () => !spin.turning && !state.busy;

  const game = setupGame({
    svg, container, gsap, q, alive, start: HINTS.start,
    keys: [' ', 'Enter', 'ArrowLeft', 'ArrowRight'],
    help: 'Spel: klik op de pastapers of ga ernaartoe met Tab. Op het briefje staat welke pastavorm je moet maken. De bronzen schijf draait vanzelf, of draai hem met de pijltjestoetsen. Druk op de spatiebalk als de juiste vorm onderaan bij de uitgang staat. Drie rondes. Stop met Escape.',
    onKey: (key, down) => { if (!down) return; if (key === 'ArrowLeft') turn(1, true); else if (key === 'ArrowRight') turn(-1, true); else attempt(); },
    onStart: () => onFocus(), onStop: () => onBlur(),
    when: () => state.mode === 'play',
  });
  const { say, tone, melody } = game;

  // ---- Drawing ----
  const tick = () => {
    if (!alive() || document.body.classList.contains('calm')) return;
    spinEl.setAttribute('transform', `rotate(${spin.a.toFixed(2)})`);
    dropEl.setAttribute('transform', `translate(${drop.x.toFixed(1)} ${drop.y.toFixed(1)}) rotate(${drop.r.toFixed(1)}) scale(${drop.s.toFixed(3)})`);
    if (state.mode === 'play') game.cue(settled() && selected() === want());
  };
  gsap.ticker.add(tick);

  // ---- The die ----
  // dir -1 brings the next shape to the outlet (the die turns clockwise), +1 the previous one.
  const turn = (dir, byHand = false) => {
    if (state.busy || state.mode === 'win') return;
    if (byHand && !['play', 'ready', 'between'].includes(state.mode)) return;
    spin.to += dir * 60;
    spin.turning?.kill();
    spin.turning = gsap.to(spin, { a: spin.to, duration: byHand ? .28 : TURN, ease: 'power2.inOut', onComplete: () => { spin.turning = null; dieStopped(); } });
    if (byHand) { tone(300, .05, .025, 'triangle'); schedule(ARROW_PAUSE); }
  };
  const dieStopped = () => {
    if (state.mode === 'idle') lines[0].textContent = name(selected());
  };
  // The die turns on its own: one step after each pause.
  const schedule = wait => {
    state.auto?.kill();
    state.auto = gsap.delayedCall(wait, () => {
      if (!alive()) return;
      if (state.busy || state.mode === 'win') { schedule(.6); return; }
      turn(-1);
      schedule((state.mode === 'idle' ? IDLE_WAIT : WAITS[state.round] ?? IDLE_WAIT) + TURN);
    });
  };

  // ---- Pressing ----
  const show = k => shapes.forEach((el, i) => gsap.set(el, { opacity: i === k ? 1 : 0 }));
  // Squeeze the press; the shape at the outlet comes out and falls. keep: it stays in the bowl.
  const press = (k, { keep = true, done } = {}) => {
    state.busy = true;
    game.cue(false);
    const [bx, by] = BOWL[k];
    Object.assign(drop, { x: OUTLET[0], y: OUTLET[1] - 4, s: .2, r: 0 });
    show(k);
    const tl = gsap.timeline({ onComplete: () => { if (!alive()) return; state.busy = false; done?.(); } });
    tl.to(ram, { y: 40, duration: .28, ease: 'power2.in' })
      .to(handle, { scaleX: -1, duration: .28, ease: 'sine.inOut' }, 0)
      .set(dropEl, { opacity: 1 })
      .to(drop, { s: .9, y: OUTLET[1] + 12, duration: .22, ease: 'back.out(2)' })
      .to(ram, { y: 0, duration: .5, ease: 'power1.out' }, '<')
      .to(handle, { scaleX: 1, duration: .5, ease: 'sine.inOut' }, '<');
    if (keep) {
      tl.to(drop, { x: bx, y: by, s: .6, r: random(-30, 30), duration: .38, ease: 'power2.in' })
        .set(dropEl, { opacity: 0 }).set(inBowl[k], { opacity: 1 })
        .call(() => tone(NOTES[k], .12, .05, 'sine'));
    } else {
      const side = random(0, 1) < .5 ? -1 : 1;
      tl.to(drop, { x: OUTLET[0] + side * 110, y: 600, r: side * 200, s: .7, duration: .55, ease: 'power1.in' })
        .to(dropEl, { opacity: 0, duration: .25 });
    }
    return tl;
  };

  // ---- The ambient demo ----
  let demo = null;
  const clearBowl = (fade = 0) => { inBowl.forEach(el => gsap.to(el, { opacity: 0, duration: fade, overwrite: 'auto' })); gsap.to(sauceEl, { opacity: 0, duration: fade, overwrite: 'auto' }); };
  const scheduleDemo = (wait = random(4.5, 7)) => {
    demo?.kill();
    demo = gsap.delayedCall(wait, () => {
      if (!alive() || state.mode !== 'idle' || state.focused) return;
      if (!settled()) { scheduleDemo(.5); return; }
      press(selected(), { done: () => gsap.delayedCall(2.2, () => alive() && state.mode === 'idle' && clearBowl(.8)) });
      scheduleDemo();
    });
  };
  schedule(IDLE_WAIT);
  scheduleDemo(random(2, 3.5));
  if (!game.active) return () => gsap.ticker.remove(tick);

  // ---- The game ----
  const want = () => state.orders[state.done];
  const roundStart = r => ROUNDS.slice(0, r).reduce((a, b) => a + b, 0);
  // The slip shows this round's orders; the current one in rust, finished ones ticked.
  const drawSlip = () => {
    const first = roundStart(state.round), count = ROUNDS[state.round];
    title.textContent = 'BESTELLING';
    lines.forEach((el, i) => {
      const k = state.orders[first + i], has = i < count;
      el.textContent = has ? name(k) : '';
      const finished = has && first + i < state.done;
      el.setAttribute('fill', finished ? C.sage : first + i === state.done ? C.rust : C.ink);
      gsap.to(ticks[i], { opacity: finished ? 1 : 0, duration: .25 });
    });
  };
  const idleSlip = () => {
    title.textContent = 'UIT DE PERS';
    lines.forEach((el, i) => { el.textContent = i ? '' : name(selected()); el.setAttribute('fill', C.ink); });
    ticks.forEach(el => gsap.set(el, { opacity: 0 }));
  };

  const begin = () => {
    if (!alive() || !state.focused) return;
    demo?.kill();
    state.run?.kill();
    clearBowl();
    const orders = SHAPES.map((_, k) => k);
    for (let i = orders.length - 1; i > 0; i--) { const j = Math.floor(random(0, i + 1)); [orders[i], orders[j]] = [orders[j], orders[i]]; }
    if (orders[0] === selected()) orders.push(orders.shift()); // the first order is never already at the outlet
    Object.assign(state, { orders, round: 0, done: 0, mode: 'play' });
    drawSlip();
    say(HINTS.intro, HINTS.play(want()), 2.6);
    tone(392, .1, .05); tone(523.25, .14, .05, 'triangle', .12);
    schedule(WAITS[0]);
  };
  const attempt = () => {
    if (state.mode !== 'play' || state.busy) return;
    if (spin.turning) { spin.turning.kill(); spin.turning = null; spin.to = -60 * Math.round(-spin.a / 60); gsap.to(spin, { a: spin.to, duration: .15 }); }
    const got = selected(), k = want();
    state.auto?.kill();
    if (got !== k) {
      tone(220, .2, .05, 'sine');
      press(got, { keep: false, done: () => schedule(WAITS[state.round]) });
      say(HINTS.wrong(got, k), HINTS.play(k), 2.4);
      return;
    }
    press(got, { done: next });
    state.done++;
    drawSlip();
    const more = state.done < roundStart(state.round + 1);
    say(SHAPES[got].meaning, more ? HINTS.play(want()) : null, 2.6);
  };
  // After a right shape: the next order, the next round, or the win.
  const next = () => {
    if (!alive() || state.mode !== 'play') return;
    if (state.done < roundStart(state.round + 1)) { schedule(WAITS[state.round]); return; }
    state.round++;
    state.mode = 'between';
    if (state.round === ROUNDS.length) { state.run = gsap.delayedCall(1.4, () => alive() && win()); return; }
    state.run = gsap.delayedCall(1.4, () => {
      if (!alive() || !state.focused) return;
      say(state.round === 1 ? HINTS.two : HINTS.three);
      tone(523.25, .1, .05); tone(659.25, .14, .05, 'triangle', .12);
      state.run = gsap.delayedCall(2.2, nextRound);
    });
  };
  const nextRound = () => {
      if (!alive() || !state.focused) return;
      state.mode = 'play';
      drawSlip();
      say(HINTS.play(want()));
      schedule(WAITS[state.round]);
  };
  const win = () => {
    state.mode = 'win';
    state.auto?.kill();
    game.cue(false);
    say(HINTS.win);
    melody(WIN, .3);
    gsap.to(sauceEl, { opacity: 1, duration: .6, delay: .3 });
    gsap.delayedCall(.5, () => alive() && burstAt(gsap, burstEl, 360, 548, 1.4));
    state.run = gsap.delayedCall(4.5, () => {
      if (!alive()) return;
      if (state.focused) say(HINTS.recap);
      state.run = gsap.delayedCall(4.5, () => {
        if (!alive()) return;
        if (!state.focused) { idle(); return; }
        say(HINTS.again);
        state.run = gsap.delayedCall(1.8, begin);
      });
    });
  };

  // Leaving mid-game: fade the order away and let the demo return.
  const idle = () => {
    demo?.kill();
    state.run?.kill();
    state.mode = 'idle';
    game.cue(false);
    say(HINTS.start);
    state.run = gsap.timeline()
      .to(veil, { opacity: .5, duration: .4 })
      .call(() => { clearBowl(); idleSlip(); })
      .to(veil, { opacity: 0, duration: .5 })
      .call(() => { if (!alive()) return; schedule(IDLE_WAIT); scheduleDemo(); });
  };
  const onFocus = () => {
    state.focused = true;
    if (state.mode !== 'idle') return;
    gsap.killTweensOf(veil);
    gsap.set(veil, { opacity: 0 });
    begin();
  };
  const onBlur = () => {
    state.focused = false;
    if (state.mode !== 'idle') { idle(); return; }
    say(HINTS.start);
  };
  return () => {
    gsap.ticker.remove(tick);
    state.auto?.kill();
    game.cleanup();
  };
}
