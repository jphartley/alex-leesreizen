// Rishikesh hero choreography and the "who's who" game. Runs inside animateScene() from /motion.js.
// Ambient: clouds drift, the river glints, incense curls up, the Beatles breathe, the monkey hops along
// the wall now and then and the peacock sometimes shows off its fan.
// On the journey home, on a desktop with a keyboard, the scene becomes playable, for someone who knows
// little about the band: click it (or Tab to it) and the monkey hops past the four Beatles while each one
// introduces himself with his name, the thing to recognise him by and a little sound. Then they swap
// places. Each round the hint asks for one Beatle (the last one with a clue from the text: the drummer
// went home after ten days) while the monkey hops along the wall; press the space bar when it sits above
// him and it drops a marigold garland. A wrong pick shows that Beatle's name and what he plays, then the
// monkey hops on. After all four have a garland the peacock opens its fan. There is no score, timer or
// way to lose. Keys, focus, the hint bar and sound come from the shared /game.js. Nothing is stored.
//
// The monkey, the falling garland and the Beatles' positions are plain objects tweened by GSAP and drawn
// each tick by setting attributes.
import { setupGame } from '../../game.js';
import { KEYS, NAMES, SEATS, BASE, S, WALL_Y, NECK } from './art.js';

const INFO = { john: 'hij draagt een rond brilletje.', paul: 'hij speelt basgitaar.', george: 'hij speelt sitar.', ringo: 'hij is de drummer.' };
const ROUNDS = [
  { k: 'john', ask: 'Waar is John? Hij draagt een rond brilletje.', pause: 1.25 },
  { k: 'paul', ask: 'Waar is Paul? Hij speelt basgitaar.', pause: 1.15 },
  { k: 'george', ask: 'Waar is George? Hij speelt sitar.', pause: 1.05 },
  { k: 'ringo', ask: 'De drummer ging na tien dagen naar huis. Waar is hij?', pause: 1 },
];
const HINTS = {
  start: 'Klik op het terras en leer The Beatles kennen',
  hello: 'Maak kennis met The Beatles!',
  meet: k => `Dit is ${NAMES[k]}: ${INFO[k]}`,
  swap: 'Onthoud ze goed… Ze wisselen van plek!',
  how: 'Spatie als het aapje boven de goede Beatle zit',
  right: k => `Ja, dit is ${NAMES[k]}! Een bloemenslinger voor hem.`,
  wrong: k => `Nee, dit is ${NAMES[k]}: ${INFO[k]}`,
  win: 'Hoera! John, Paul, George en Ringo: de Fab Four!',
  again: 'Nu ken jij The Beatles. Nog een keer?',
  peek: 'Kijk nog één keer goed wie waar zit…',
};
// An original little tune in a raga-like scale, over a soft drone: [frequency, beats].
const TUNE = [[293.66, 1], [329.63, .5], [369.99, .5], [440, 1], [493.88, .5], [440, .5], [369.99, 1], [329.63, .5], [293.66, 1.5]];

export function animate({ gsap, q, random, alive, svg, container }) {
  gsap.from(q('.layer'), { y: 18, opacity: .4, duration: 1.4, stagger: .15, ease: 'power2.out' });
  q('.cloud').forEach((c, i) => gsap.fromTo(c, { x: -14 }, { x: 14, duration: 16 + i * 5, ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(random(0, 8)));
  gsap.set([...q('.canopy'), ...q('.sun-glow')], { transformOrigin: '50% 100%' });
  q('.canopy').forEach((c, i) => gsap.fromTo(c, { rotation: -1.2 }, { rotation: 1.2, duration: 5 + i * .7, ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(random(0, 4)));
  gsap.fromTo(q('.sun-glow'), { opacity: .2 }, { opacity: .45, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.fromTo(q('.glint'), { opacity: 0 }, { opacity: .9, duration: 2.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.fromTo(q('.wisp'), { y: 4, opacity: .2 }, { y: -6, opacity: .75, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.fromTo(q('.birds'), { x: -20 }, { x: 30, duration: 18, ease: 'sine.inOut', repeat: -1, yoyo: true });

  const [monkeyEl] = q('.monkey'), [dropEl] = q('.drop'), [fanEl] = q('.fan'), [headEl] = q('.p-head'), [veil] = q('.veil');
  const petals = q('.petal');
  const parts = Object.fromEntries(q('.beatle').map(el => [el.dataset.k, {
    el, halo: el.querySelector('.b-halo'), garland: el.querySelector('.garland'), tag: el.querySelector('.nametag'),
  }]));
  if (!monkeyEl || KEYS.some(k => !parts[k])) return;
  const all = key => KEYS.map(k => parts[k][key]);
  // Set origins once up front: changing them inside a tween shifts SVG elements afterwards.
  gsap.set(fanEl, { transformOrigin: '50% 100%', scale: .3 });
  gsap.set(headEl, { transformOrigin: '50% 100%' });
  gsap.fromTo(headEl, { rotation: -4 }, { rotation: 5, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true });

  const monkey = { x: SEATS[0], hop: 0, face: 1, seat: 0, dir: 1, moving: false };
  const drop = { x: SEATS[0], y: WALL_Y - 26 };
  const seatX = Object.fromEntries(KEYS.map((k, i) => [k, SEATS[i]]));
  const state = { mode: 'idle', focused: false, round: 0, run: null, patrol: null };
  let order = [...KEYS], hopTl = null, demo = null, party = [], fanTl = null;

  const game = setupGame({
    svg, container, gsap, q, alive, start: HINTS.start,
    help: 'Spel: klik op het terras of ga ernaartoe met Tab. Eerst stellen de vier Beatles zich voor, daarna wisselen ze van plek. Het aapje huppelt over het muurtje. Druk op de spatiebalk als het aapje boven de Beatle zit die de hint noemt, dan krijgt hij een bloemenslinger. Stop met Escape.',
    onKey: (key, down) => down && attempt(),
    onStart: () => onFocus(), onStop: () => onBlur(),
    when: () => state.mode === 'play' || state.mode === 'pause',
  });
  const { say, tone, melody } = game;
  // Each Beatle's little sound: a guitar strum, a bass line, a sitar over a drone, and drums.
  const sounds = {
    john: () => [196, 246.94, 293.66, 392].forEach((n, i) => tone(n, .5, .045, 'triangle', i * .035)),
    paul: () => [[98, 0], [123.47, .22], [146.83, .44], [98, .66]].forEach(([n, t]) => tone(n, .2, .09, 'triangle', t)),
    george: () => { tone(146.83, 1.1, .03, 'sine'); [[587.33, 0], [659.25, .16], [587.33, .32], [523.25, .5]].forEach(([n, t]) => tone(n, .22, .035, 'sawtooth', t)); },
    ringo: () => [0, .2, .4, .5].forEach((t, i) => { tone(i === 1 ? 140 : 80, .09, .14, 'sine', t); tone(2400, .02, .012, 'square', t + .1); }),
  };

  // ---- Drawing ----
  const render = time => {
    KEYS.forEach((k, i) => parts[k].el.setAttribute('transform', `translate(${seatX[k].toFixed(1)} ${(BASE + Math.sin(time * 1.3 + i * 1.7) * .7).toFixed(2)}) scale(${S})`));
    monkeyEl.setAttribute('transform', `translate(${monkey.x.toFixed(1)} ${(WALL_Y + monkey.hop).toFixed(1)}) scale(${(1.1 * monkey.face).toFixed(2)} 1.1)`);
    dropEl.setAttribute('transform', `translate(${drop.x.toFixed(1)} ${drop.y.toFixed(1)}) scale(${S})`);
  };
  const target = () => ROUNDS[state.round]?.k;
  const tick = time => {
    if (!alive() || document.body.classList.contains('calm')) return;
    if (state.mode === 'play') game.cue(!monkey.moving && order[monkey.seat] === target());
    render(time);
  };
  gsap.ticker.add(tick);

  // The monkey hops to seat i in one jump, whatever the distance.
  const hopTo = (i, d = .45) => {
    hopTl?.kill();
    monkey.moving = true;
    hopTl = gsap.timeline()
      .set(monkey, { face: Math.sign(SEATS[i] - monkey.x) || monkey.face })
      .to(monkey, { x: SEATS[i], duration: d, ease: 'sine.inOut' })
      .to(monkey, { keyframes: [{ hop: -30, duration: d / 2, ease: 'sine.out' }, { hop: 0, duration: d / 2, ease: 'sine.in' }] }, 0)
      .call(() => { monkey.moving = false; monkey.seat = i; });
    return hopTl;
  };
  const nearest = () => SEATS.reduce((b, x, i) => Math.abs(x - monkey.x) < Math.abs(SEATS[b] - monkey.x) ? i : b, 0);
  const showFan = (hold = 2.5) => {
    fanTl?.kill();
    fanTl = gsap.timeline().to(fanEl, { opacity: 1, scale: 1, duration: .8, ease: 'back.out(1.4)' }).to(fanEl, { opacity: 0, scale: .3, duration: .7, ease: 'sine.in' }, `+=${hold}`);
  };

  // ---- The ambient demo: the monkey hops somewhere else; sometimes the peacock shows off ----
  const scheduleDemo = (wait = random(3, 6)) => {
    demo?.kill();
    demo = gsap.delayedCall(wait, () => {
      if (!alive() || state.mode !== 'idle' || state.focused) return;
      if (random(0, 1) < .3) showFan();
      let n = monkey.seat + (random(0, 1) < .5 ? -1 : 1);
      if (n < 0 || n > 3) n = monkey.seat - Math.sign(n - monkey.seat);
      hopTo(n, .5).call(() => scheduleDemo());
    });
  };
  scheduleDemo(random(1.5, 2.5));
  if (!game.active) return () => gsap.ticker.remove(tick);

  // ---- The game ----
  // Patrol: the monkey waits above a Beatle, then hops to the next one, turning at the ends.
  const patrol = () => {
    state.patrol?.kill();
    state.patrol = gsap.delayedCall(ROUNDS[state.round].pause, () => {
      if (!alive() || state.mode !== 'play') return;
      let n = monkey.seat + monkey.dir;
      if (n < 0 || n > 3) { monkey.dir *= -1; n = monkey.seat + monkey.dir; }
      state.patrol = hopTo(n).call(() => alive() && state.mode === 'play' && patrol());
    });
  };

  const shuffle = done => {
    state.mode = 'swap';
    const next = [...order];
    do { for (let i = next.length - 1; i > 0; i--) { const j = Math.floor(random(0, i + 1)); [next[i], next[j]] = [next[j], next[i]]; } } while (next.every((k, i) => k === order[i]));
    state.run = gsap.timeline()
      .to(all('el'), { opacity: 0, duration: .35 })
      .call(() => { order = next; order.forEach((k, i) => { seatX[k] = SEATS[i]; }); tone(523.25, .06, .03, 'sine'); })
      .to(all('el'), { opacity: 1, duration: .35, stagger: .07 })
      .call(() => alive() && done?.());
  };

  const nextRound = () => {
    if (!alive() || !state.focused) return;
    const r = ROUNDS[state.round];
    state.mode = 'play';
    if (state.round === 0) say(HINTS.how, r.ask, 2.2); else say(r.ask);
    patrol();
  };

  // Each Beatle introduces himself while the monkey hops above him; then the names go and they swap.
  const intro = () => {
    state.mode = 'intro';
    say(HINTS.hello);
    const tl = gsap.timeline({ delay: 1.4 });
    order.forEach((k, i) => tl.call(() => {
      if (!alive()) return;
      const g = parts[k];
      hopTo(i, .4);
      say(HINTS.meet(k));
      sounds[k]();
      gsap.to(g.tag, { opacity: 1, duration: .3 });
      gsap.fromTo(g.halo, { opacity: .85 }, { opacity: .2, duration: 1.8 });
    }, null, i * 2.5));
    tl.call(() => { say(HINTS.swap); gsap.to([...all('tag'), ...all('halo')], { opacity: 0, duration: .5 }); }, null, order.length * 2.5)
      .call(() => alive() && state.focused && shuffle(nextRound), null, '+=1.6');
    state.run = tl;
  };

  const attempt = () => {
    if (state.mode !== 'play') return;
    state.mode = 'drop';
    game.cue(false);
    state.patrol?.kill();
    const seat = nearest(), settle = monkey.moving || monkey.x !== SEATS[seat];
    if (settle) hopTo(seat, .18);
    const k = order[seat], ok = k === target();
    state.run = gsap.timeline({ delay: settle ? .2 : 0 })
      .call(() => {
        Object.assign(drop, { x: SEATS[seat], y: WALL_Y - 26 });
        gsap.set(dropEl, { opacity: 1 });
        gsap.to(monkey, { hop: -8, duration: .1, yoyo: true, repeat: 1 });
        tone(660, .06, .04, 'sine');
      })
      .to(drop, { y: BASE - S * NECK, duration: .45, ease: 'power2.in' })
      .call(() => (ok ? right : wrong)(k));
  };

  const right = k => {
    if (!alive()) return;
    state.mode = 'pause';
    const g = parts[k];
    gsap.set(dropEl, { opacity: 0 });
    gsap.to([g.garland, g.tag], { opacity: 1, duration: .2 });
    gsap.fromTo(g.halo, { opacity: .9 }, { opacity: 0, duration: 1.6 });
    sounds[k]();
    say(HINTS.right(k));
    state.round++;
    state.run = gsap.delayedCall(2.3, () => {
      if (!alive() || !state.focused) return;
      gsap.to(g.tag, { opacity: 0, duration: .3 });
      if (state.round < ROUNDS.length) shuffle(nextRound); else win();
    });
  };

  const wrong = k => {
    if (!alive()) return;
    state.mode = 'pause';
    const g = parts[k];
    gsap.to(drop, { y: BASE + 8, duration: .3, ease: 'power1.in' });
    gsap.to(dropEl, { opacity: 0, duration: .4 });
    gsap.to(g.tag, { opacity: 1, duration: .2 });
    tone(330, .12, .05); tone(262, .18, .04, 'sine', .12);
    gsap.delayedCall(.4, () => alive() && sounds[k]());
    say(HINTS.wrong(k), ROUNDS[state.round].ask, 2.4);
    state.run = gsap.delayedCall(2.6, () => {
      if (!alive() || !state.focused) return;
      gsap.to(g.tag, { opacity: 0, duration: .3 });
      state.mode = 'play';
      patrol();
    });
  };

  // All four have a garland: names, glow, petals, the peacock's fan and a little tune.
  const win = () => {
    if (!alive()) return;
    state.mode = 'win';
    say(HINTS.win);
    melody(TUNE, .3);
    tone(146.83, 3.6, .03, 'sine');
    gsap.to(all('tag'), { opacity: 1, duration: .4, stagger: .15 });
    gsap.fromTo(all('halo'), { opacity: 0 }, { opacity: .6, duration: .6, stagger: .15 });
    fanTl?.kill();
    gsap.to(fanEl, { opacity: 1, scale: 1, duration: .9, ease: 'back.out(1.4)' });
    party = petals.map((p, i) => gsap.fromTo(p, { y: -40, opacity: 0 }, { keyframes: [{ y: 0, opacity: 1, duration: .5 }, { y: 120, opacity: 0, duration: 1.8 }], repeat: 2, delay: i * .18, ease: 'sine.in' }));
    gsap.to(monkey, { hop: -14, duration: .18, yoyo: true, repeat: 5, ease: 'sine.out' });
    state.run = gsap.delayedCall(5.5, reset);
  };
  const reset = () => {
    if (!alive()) return;
    state.mode = 'reset';
    if (state.focused) say(HINTS.again);
    state.run = gsap.timeline({ onComplete: afterReset })
      .to(veil, { opacity: .6, duration: 1, ease: 'sine.in' })
      .call(restore)
      .to(veil, { opacity: 0, duration: 1, ease: 'sine.out' }, '+=.3');
  };
  const restore = () => {
    party.forEach(t => t.kill());
    party = [];
    gsap.set([...petals, ...all('garland'), ...all('tag'), ...all('halo'), dropEl], { opacity: 0 });
    gsap.set(fanEl, { opacity: 0, scale: .3 });
    state.round = 0;
  };
  const afterReset = () => {
    if (!alive()) return;
    if (!state.focused) { idle(); return; }
    state.mode = 'pause';
    say(HINTS.peek);
    gsap.to(all('tag'), { opacity: 1, duration: .3 });
    state.run = gsap.delayedCall(2.6, () => {
      if (!alive() || !state.focused) return;
      gsap.to(all('tag'), { opacity: 0, duration: .3 });
      shuffle(nextRound);
    });
  };

  // Leaving mid-game: garlands and names go, the monkey settles and the demo returns.
  const idle = () => {
    state.run?.kill();
    state.patrol?.kill();
    party.forEach(t => t.kill());
    party = [];
    Object.assign(state, { mode: 'idle', round: 0 });
    game.cue(false);
    gsap.to([...all('garland'), ...all('tag'), ...all('halo'), ...petals, dropEl, veil], { opacity: 0, duration: .4 });
    gsap.to(all('el'), { opacity: 1, duration: .3 });
    gsap.to(fanEl, { opacity: 0, scale: .3, duration: .5 });
    hopTo(nearest(), .3);
    say(HINTS.start);
    scheduleDemo();
  };

  const onFocus = () => {
    state.focused = true;
    if (state.mode !== 'idle') return;
    demo?.kill();
    fanTl?.kill();
    gsap.to(fanEl, { opacity: 0, scale: .3, duration: .3 });
    intro();
  };
  const onBlur = () => {
    state.focused = false;
    if (state.mode !== 'idle') idle();
    else say(HINTS.start);
  };
  return () => {
    gsap.ticker.remove(tick);
    game.cleanup();
  };
}
