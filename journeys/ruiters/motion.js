// De eerste ruiters hero choreography and the Parthian-shot game. Runs inside animateScene() from /motion.js.
// Ambient: a horse archer gallops to the right across the steppe; the hills, grass and foreground scroll
// past at different speeds while the horse's legs swing. Now and then a straw target on a post passes,
// and once it is behind the rider, he turns in the saddle and shoots backwards (the Parthian shot).
// On the journey home, on a desktop with a keyboard, the scene becomes playable: click the steppe (or Tab
// to it) and press the space bar once a target is behind the rider; he turns and the arrow flies back
// into the target. Pressing while the target is still in front only gives a friendly hint. Three rounds:
// one target, then two, then three in a row, each a little faster. A target that rides out of range
// just restarts the round. After the third round the horse leaps for joy. There is no score, timer or
// way to lose. Keys, focus, the hint bar and sound come from the shared /game.js. Nothing is stored.
//
// The horse, the targets and the arrow are plain objects drawn each tick by setting attributes.
import { setupGame, burstAt } from '../../game.js';
import { RX, GROUND, TARGET_Y, NOCK, HIPS, startHint } from './art.js';

const SPEEDS = [170, 200, 230];        // ground speed per round, in units per second
const GAPS = [0, 190, 175];            // distance between targets per round
const IDLE_SPEED = 120;
const BEHIND = RX - 44, NEAR = RX - 110, FAR = RX - 300, LOST = 96; // shootable: LOST < x < BEHIND
const FLIGHT = .36;
const LEG_OFF = [0, .5, Math.PI, Math.PI + .5];
const HINTS = {
  start: startHint,
  intro: 'Het Parthische schot: je schiet naar áchteren!',
  play: 'Spatie als het doel achter je is · Esc: stoppen',
  front: 'Nog niet! Wacht tot het doel achter je is…',
  hit: 'Raak!',
  two: 'Goed zo! Nu komen er twee doelen…',
  three: 'Laatste ronde: drie doelen achter elkaar!',
  miss: 'Eén doel gemist. Geen zorgen, nog een keer!',
  win: 'Drie rondes raak! Je bent een echte steppe-ruiter.',
  recap: 'Snel als een ruiter: zo maakte het paard de wereld kleiner.',
  again: 'Nog een rondje over de steppe?',
};
// An original little victory tune: [frequency, beats].
const WIN = [[392, .5], [523.25, .5], [659.25, .5], [587.33, .5], [659.25, .5], [783.99, 1.5]];

export function animate({ gsap, q, random, alive, svg, container }) {
  gsap.from(q('.rt-layer'), { y: 16, opacity: .5, duration: 1.4, stagger: .15, ease: 'power2.out' });
  gsap.set(q('.rt-sun'), { transformOrigin: '50% 50%' });
  gsap.to(q('.rt-sun'), { scale: 1.06, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.fromTo(q('.rt-dust'), { x: 0, y: 0, opacity: .7, scale: .6 }, { x: -60, y: -10, opacity: 0, scale: 1.4, duration: 1.1, ease: 'power1.out', repeat: -1, stagger: .37, transformOrigin: '50% 50%' });
  q('.rt-cloud').forEach((el, i) => gsap.to(el, { x: -30 - i * 12, duration: 16 + i * 4, ease: 'sine.inOut', repeat: -1, yoyo: true }));

  const layers = [['.rt-far', .15], ['.rt-mid', .35], ['.rt-near', 1], ['.rt-fore', 1.4]].map(([s, k]) => ({ el: q(s)[0], k }));
  const [body] = q('.rt-body'), [arrowEl] = q('.rt-arrow'), [burstEl] = q('.burst'), [veil] = q('.rt-veil');
  const [ridePose] = q('.rt-ride'), [shootPose] = q('.rt-shoot'), [nock] = q('.rt-nock');
  const legs = q('.rt-leg').map(el => ({ el, i: +el.dataset.i }));
  const targets = q('.rt-target').map(el => ({ el, stuck: el.querySelector('.rt-stuck'), x: -200, on: false, hit: false }));
  if (!body || !arrowEl || !targets.length) return;

  const ride = { v: IDLE_SPEED, d: 0, phase: 0, hop: 0 };
  const arrow = { on: false, t: 0, x0: 0, y0: 0, x1: 0, y1: 0, target: null, done: null };
  const state = { mode: 'idle', focused: false, round: 0, busy: false, run: null, shot: 0 };
  let demo = null;

  const game = setupGame({
    svg, container, gsap, q, alive, start: HINTS.start,
    help: 'Spel: klik op de steppe of ga ernaartoe met Tab. Een boogschutter galoppeert langs strobalen. Druk op de spatiebalk zodra een doel achter de ruiter is: hij draait zich om en schiet naar achteren. Drie rondes. Stop met Escape.',
    onKey: (key, down) => down && attempt(),
    onStart: () => onFocus(), onStop: () => onBlur(),
    when: () => state.mode === 'play',
  });
  const { say, tone, melody } = game;

  // ---- Drawing ----
  const render = () => {
    layers.forEach(({ el, k }) => el?.setAttribute('transform', `translate(${(-((ride.d * k) % 720)).toFixed(1)} 0)`));
    const bob = -4 * Math.abs(Math.sin(ride.phase)) + ride.hop;
    body.setAttribute('transform', `translate(0 ${bob.toFixed(1)}) rotate(${(ride.hop * .9).toFixed(1)})`);
    legs.forEach(({ el, i }) => {
      const [x, y] = HIPS[i], a = 28 * Math.sin(ride.phase + LEG_OFF[i]);
      el.setAttribute('transform', `translate(${x} ${y}) rotate(${(-a).toFixed(1)})`);
    });
    targets.forEach(t => t.on && t.el.setAttribute('transform', `translate(${t.x.toFixed(1)} ${GROUND})`));
    if (arrow.on) {
      const u = Math.min(1, arrow.t / FLIGHT);
      const x = arrow.x0 + (arrow.x1 - arrow.x0) * u, y = arrow.y0 + (arrow.y1 - arrow.y0) * u - 36 * Math.sin(Math.PI * u);
      const dx = arrow.x1 - arrow.x0, dy = arrow.y1 - arrow.y0 - 36 * Math.PI * Math.cos(Math.PI * u);
      const angle = Math.atan2(dy, dx) * 180 / Math.PI - 180;
      arrowEl.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
    }
  };

  const tick = (time, dtMs) => {
    if (!alive() || document.body.classList.contains('calm')) return;
    const dt = Math.min(dtMs / 1000, .05);
    ride.d += ride.v * dt;
    ride.phase += dt * (4 + ride.v * .045);
    targets.forEach(t => {
      if (!t.on) return;
      t.x -= ride.v * dt;
      if (t.x < -90) { t.on = false; gsap.set(t.el, { opacity: 0 }); }
    });
    if (arrow.on) {
      arrow.t += dt;
      if (arrow.t >= FLIGHT) land();
    }
    if (state.mode === 'idle') {
      const t = targets.find(t => t.on && !t.hit && t.x < RX - 170 && t.x > LOST);
      if (t && !state.busy) shoot(t, false);
    }
    if (state.mode === 'play') {
      game.cue(!state.busy && targets.some(t => t.on && !t.hit && t.x < NEAR && t.x > FAR));
      judge();
    }
    render();
  };
  gsap.ticker.add(tick);

  // ---- Shooting ----
  const setPose = shooting => {
    gsap.to(ridePose, { opacity: shooting ? 0 : 1, duration: .1, overwrite: 'auto' });
    gsap.to(shootPose, { opacity: shooting ? 1 : 0, duration: .1, overwrite: 'auto' });
  };
  // Turn in the saddle, release after a short draw; the arrow is aimed where the target will be.
  const shoot = (t, loud, done) => {
    const shot = ++state.shot;
    state.busy = true;
    game.cue(false);
    setPose(true);
    gsap.set(nock, { opacity: 1 });
    gsap.delayedCall(.14, () => {
      if (!alive() || shot !== state.shot) return;
      gsap.set(nock, { opacity: 0 });
      Object.assign(arrow, {
        on: true, t: 0, target: t, done,
        x0: RX + NOCK[0], y0: GROUND + NOCK[1] - 4 * Math.abs(Math.sin(ride.phase)),
        x1: t.x - ride.v * FLIGHT + 2, y1: GROUND + TARGET_Y - 2,
      });
      gsap.set(arrowEl, { opacity: 1 });
      if (loud) tone(330, .08, .04, 'triangle');
    });
  };
  const land = () => {
    const t = arrow.target, done = arrow.done;
    arrow.on = false;
    gsap.set(arrowEl, { opacity: 0 });
    if (t) {
      t.hit = true;
      gsap.set(t.stuck, { opacity: 1 });
      burstAt(gsap, burstEl, t.x, GROUND + TARGET_Y, .7);
    }
    if (state.focused) tone(660, .12, .06, 'sine');
    const shot = state.shot;
    gsap.delayedCall(.28, () => {
      if (!alive() || shot !== state.shot) return;
      setPose(false);
      state.busy = false;
      done?.();
    });
  };

  // ---- Targets ----
  const clearTargets = () => targets.forEach(t => { t.on = false; t.hit = false; t.x = -200; gsap.set(t.el, { opacity: 0 }); gsap.set(t.stuck, { opacity: 0 }); });
  const spawn = xs => xs.forEach((x, k) => {
    const t = targets[k];
    Object.assign(t, { x, on: true, hit: false });
    gsap.set(t.stuck, { opacity: 0 });
    t.el.setAttribute('transform', `translate(${x} ${GROUND})`);
    gsap.set(t.el, { opacity: 1 });
  });
  const resetRider = () => {
    state.shot++;
    arrow.on = false;
    state.busy = false;
    gsap.set(arrowEl, { opacity: 0 });
    gsap.set(ridePose, { opacity: 1 });
    gsap.set(shootPose, { opacity: 0 });
  };

  // ---- The ambient demo: one target now and then ----
  const scheduleDemo = (wait = random(3, 5.5)) => {
    demo?.kill();
    demo = gsap.delayedCall(wait, () => {
      if (!alive() || state.mode !== 'idle' || state.focused) return;
      if (targets.some(t => t.on)) { scheduleDemo(1); return; }
      spawn([780]);
      scheduleDemo(random(5, 8));
    });
  };
  scheduleDemo(random(1, 2));
  if (!game.active) return () => gsap.ticker.remove(tick);

  // ---- The game ----
  const begin = () => {
    if (!alive() || !state.focused) return;
    demo?.kill();
    state.run?.kill();
    clearTargets();
    resetRider();
    Object.assign(state, { round: 0, mode: 'ready' });
    gsap.to(ride, { v: SPEEDS[0], duration: 1, overwrite: 'auto' });
    say(HINTS.intro, HINTS.play, 3);
    tone(392, .1, .05); tone(523.25, .14, .05, 'triangle', .12);
    state.run = gsap.delayedCall(1.4, spawnRound);
  };
  // Spawn the round's targets off the right edge, once the old ones have ridden off.
  const spawnRound = () => {
    if (!alive() || !state.focused || !['ready', 'between'].includes(state.mode)) return;
    if (targets.some(t => t.on)) { state.run = gsap.delayedCall(.3, spawnRound); return; }
    const r = state.round;
    spawn(Array.from({ length: r + 1 }, (_, k) => 780 + k * GAPS[r]));
    state.mode = 'play';
  };
  const attempt = () => {
    if (state.mode !== 'play' || state.busy) return;
    const ready = targets.filter(t => t.on && !t.hit && t.x < BEHIND && t.x > LOST).sort((a, b) => b.x - a.x)[0];
    if (ready) { shoot(ready, true); return; }
    if (targets.some(t => t.on && !t.hit && t.x >= BEHIND)) { tone(220, .2, .05, 'sine'); say(HINTS.front, HINTS.play); return; }
    tone(262, .1, .03, 'sine');
  };
  // Once every target of the round is hit or out of range, the round is won or tried again.
  const judge = () => {
    if (state.busy) return;
    const round = targets.slice(0, state.round + 1);
    if (!round.every(t => t.hit || !t.on || t.x <= LOST)) return;
    game.cue(false);
    if (round.every(t => t.hit)) {
      state.round++;
      if (state.round === SPEEDS.length) { win(); return; }
      state.mode = 'between';
      say(state.round === 1 ? HINTS.two : HINTS.three, HINTS.play);
      gsap.to(ride, { v: SPEEDS[state.round], duration: 1, overwrite: 'auto' });
      state.run = gsap.delayedCall(1.4, spawnRound);
      return;
    }
    state.mode = 'between';
    tone(247, .2, .04, 'sine');
    say(HINTS.miss, HINTS.play);
    state.run = gsap.delayedCall(1.6, spawnRound);
  };
  const win = () => {
    state.mode = 'win';
    say(HINTS.win);
    melody(WIN, .3);
    gsap.to(ride, { v: 140, duration: 1.5, overwrite: 'auto' });
    gsap.to(ride, { hop: -12, duration: .22, ease: 'sine.out', yoyo: true, repeat: 3, delay: .3 });
    gsap.delayedCall(.5, () => alive() && burstAt(gsap, burstEl, RX + 20, GROUND - 190, 1.3));
    state.run = gsap.delayedCall(5, () => {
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

  // Leaving mid-game: fade the targets away and let the demo return.
  const idle = () => {
    demo?.kill();
    state.run?.kill();
    state.mode = 'idle';
    game.cue(false);
    say(HINTS.start);
    gsap.to(ride, { v: IDLE_SPEED, hop: 0, duration: 1, overwrite: 'auto' });
    state.run = gsap.timeline()
      .to(veil, { opacity: .5, duration: .4 })
      .call(() => { clearTargets(); resetRider(); })
      .to(veil, { opacity: 0, duration: .5 })
      .call(() => alive() && scheduleDemo());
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
    game.cleanup();
  };
}
