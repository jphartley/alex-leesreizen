// Sanskriet hero choreography and the letter lesson. Runs inside animateScene() from /motion.js.
// Ambient: clouds drift, the sun glows, ripples and lily pads move, a dragonfly wanders over the pond and
// the three letter cards sway on the washing line. Now and then they lift one by one and show their sound
// (ka, ma, la), the "= lotus" label pulses and the lotus bud swells.
// On the journey home, on a desktop with a keyboard, the scene becomes a tiny Duolingo-style lesson: click
// it (or Tab to it) and the cards come off the line. Each letter is shown big with its sound, then Alex
// picks it from three cards over the pond (arrow keys and space, or a click). A review round asks for all
// three again in a random order, with the cards dealt afresh each time. Then he hangs
// them on the washing line in the right order to spell kamala (कमल), and the lotus blooms. A wrong card
// only wobbles and shows its own sound, which teaches it too: there is no score, timer or way to lose.
// Keys, focus, the hint bar and sound come from the shared /game.js. Nothing is stored.
//
// The cards are plain objects tweened by GSAP and drawn each tick by setting attributes.
import { setupGame, burstAt } from '../../game.js';
import { C } from '../../art-kit.js';
import { LETTERS, HANG, ROW, CENTRE, PROG, LOTUS, PIN } from './art.js';

// Each letter has its own soft note (C, E and G), so kamala ends as a chord.
const NOTES = [523.25, 659.25, 783.99];
const GREEN = '#e2ead0';
const S = k => LETTERS[k].sound;
const HINTS = {
  start: 'Klik op de waslijn en leer drie Devanagari-letters',
  learn: k => `Nieuwe letter! Deze spreek je uit als ${S(k)}.`,
  ask: k => `Welke letter is ${S(k)}? Kies met ← → en druk op spatie`,
  right: k => `Goed zo! Dat is ${S(k)}.`,
  wrong: (got, want) => `Dat is ${S(got)}. Zoek ${S(want)} nog eens!`,
  recap: 'Herhaling! Weet je ze alle drie nog?',
  review: k => `Herhaling: welke letter is ${S(k)}?`,
  build: 'Hang nu kamala aan de waslijn: eerst ka, dan ma, dan la',
  next: k => `Welke letter is ${S(k)}? Hang hem aan de waslijn`,
  placed: (k, n) => `Ja, ${S(k)}! Welke letter is ${S(n)}?`,
  order: (got, want) => `Dat is ${S(got)}. Eerst ${S(want)}!`,
  lotus: 'Ka + ma + la = kamala. Dat betekent lotus!',
  inside: 'Elke letter had zijn eigen a al in zich. Knap, Alex!',
  again: 'Nog een keer? Druk op spatie · Esc: stoppen',
};

export function animate({ gsap, q, random, alive, svg, container }) {
  gsap.from(q('.layer'), { y: 20, opacity: .4, duration: 1.6, stagger: .15, ease: 'power2.out' });
  q('.cloud').forEach((c, i) => gsap.fromTo(c, { x: -14 }, { x: 16, duration: 18 + i * 5, ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(random(0, 10)));
  gsap.fromTo(q('.sun-glow'), { scale: .9, opacity: .8 }, { scale: 1.15, opacity: .5, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  gsap.fromTo(q('.ripples'), { x: -8, opacity: .35 }, { x: 8, opacity: .7, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.pad').forEach(p => gsap.fromTo(p, { rotation: -2 }, { rotation: 2, duration: random(5, 8), ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' }).seek(random(0, 4)));
  const [fly] = q('.fly');
  const wander = () => alive() && gsap.to(fly, { x: random(-60, 420), y: random(-40, 40), duration: random(2.5, 4.5), ease: 'sine.inOut', delay: random(.8, 3), onComplete: wander });
  if (fly) wander();

  const tileEls = q('.tile'), [word] = q('.word'), [prog] = q('.prog'), [slots] = q('.slots'), [ropeGlow] = q('.rope-glow');
  const [budEl] = q('.bud'), [bloomEl] = q('.bloom'), [lotusGlow] = q('.lotus-glow'), [burstEl] = q('.burst'), [segLotus] = q('.seg-lotus');
  const petals = q('.bp'), segFills = q('.seg-fill'), segGlyphs = q('.seg-glyph');
  if (tileEls.length !== 3 || !word) return;
  const part = cls => tileEls.map(el => el.querySelector(cls));
  const rings = part('.tile-ring'), cards = part('.tile-card'), romans = part('.tile-roman'), pins = part('.tile-pin');
  // Set the origins once: changing them later on a transformed element makes GSAP shift it (smoothOrigin).
  gsap.set([budEl, ...petals], { transformOrigin: '50% 100%' });
  gsap.set(word, { transformOrigin: '50% 50%' });

  const tiles = HANG.map(({ x, y }) => ({ x, y, s: 1, rot: 0, o: 1, hang: 1, lift: 0 }));
  // mode: idle, demo, move (a transition, no input), ask (pick the new letter), build (spell kamala),
  // win, done. order[p] is the card at answer position p; sel is the selected position.
  const state = { mode: 'idle', focused: false, lesson: 0, need: 0, sel: 1, order: [0, 1, 2], queue: [], placed: [false, false, false], cool: 0, run: null };
  let fx = [], demo = null, demoCall = null;
  const choosing = () => state.mode === 'ask' || state.mode === 'review' || state.mode === 'build';
  const target = () => state.mode === 'build' ? state.need : state.lesson;
  const open = p => !(state.mode === 'build' && state.placed[state.order[p]]);
  const keep = t => (fx.push(t), t);
  const later = (sec, fn) => { state.run?.kill(); state.run = gsap.delayedCall(sec, () => alive() && fn()); };

  const game = setupGame({
    svg, container, gsap, q, alive, start: HINTS.start,
    help: 'Spel: klik op de waslijn of ga ernaartoe met Tab. Je leert drie Devanagari-letters: ka, ma en la. Kies steeds de goede letter met de pijltjestoetsen links en rechts en druk op de spatiebalk, of klik op een kaartje. Dan volgt een herhaling van alle drie. Daarna hang je de drie letters op de goede volgorde aan de waslijn: kamala, dat betekent lotus. Stop met Escape.',
    keys: [' ', 'Enter', 'ArrowLeft', 'ArrowRight'],
    onKey: (key, down) => {
      if (!down) return;
      if (key === 'ArrowLeft') move(-1);
      else if (key === 'ArrowRight') move(1);
      else if (state.mode === 'done') startGame();
      else pick();
    },
    onStart: () => onFocus(), onStop: () => onBlur(),
    when: choosing,
  });
  const { say, tone, melody } = game;

  const render = time => {
    tiles.forEach((t, k) => {
      const sway = t.hang * Math.sin(time * 1.3 + k * 1.9) * 2.2;
      tileEls[k].setAttribute('transform', `translate(${t.x.toFixed(1)} ${(t.y + t.lift).toFixed(1)}) rotate(${(t.rot + sway).toFixed(2)} 0 ${PIN}) scale(${t.s.toFixed(3)})`);
      tileEls[k].setAttribute('opacity', t.o.toFixed(2));
      rings[k].setAttribute('opacity', choosing() && state.order[state.sel] === k ? (.75 + .25 * Math.sin(time * 5)).toFixed(2) : 0);
    });
  };
  const tick = time => {
    if (!alive() || document.body.classList.contains('calm')) return;
    game.cue(choosing() && state.order[state.sel] === target());
    render(time);
  };
  gsap.ticker.add(tick);

  const pickOne = list => list[Math.min(list.length - 1, Math.floor(random(0, list.length)))];
  const shuffle = () => {
    const a = [0, 1, 2];
    for (let i = 2; i > 0; i--) { const j = Math.min(i, Math.floor(random(0, i + 1))); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Deals the cards for a question: a new random order (never the same as the last question), and the
  // selection starting on a random wrong card, so the answer can be one or two steps away either way.
  const deal = want => {
    let order;
    do order = shuffle(); while (order.join() === state.order.join());
    return { order, sel: pickOne([0, 1, 2].filter(p => order[p] !== want)) };
  };
  // Cards rise into the answer row over the pond, in state.order, left to right (never by letter).
  const toRow = (except = -1, delay = .3) => tiles.forEach((t, k) => {
    if (k === except) return;
    const p = state.order.indexOf(k), { x, y } = ROW[p];
    gsap.killTweensOf([t, romans[k]]);
    Object.assign(t, { x, y: y + 30, s: 1, rot: 0, o: 0, hang: 0, lift: 0 });
    gsap.set(pins[k], { opacity: 0 });
    gsap.set(romans[k], { opacity: 0 });  // answer cards never show their sound until picked
    keep(gsap.to(t, { y, o: 1, duration: .5, delay: delay + p * .08, ease: 'power2.out' }));
  });

  // ---- The lesson -----------------------------------------------------------------------------------

  const startGame = () => {
    demo?.kill(); demoCall?.kill();
    state.mode = 'move';
    gsap.to(word, { opacity: 0, scale: 1, duration: .4 });
    gsap.to([slots, ropeGlow, lotusGlow, bloomEl], { opacity: 0, duration: .4 });
    gsap.to(budEl, { opacity: 1, scale: 1, duration: .5 });
    gsap.to(prog, { opacity: 1, duration: .5 });
    gsap.set([...segFills, ...segGlyphs, segLotus], { opacity: 0 });
    gsap.to(romans, { opacity: 0, duration: .3 });
    gsap.to(cards, { attr: { fill: C.paper }, duration: .3 });
    tiles.forEach((t, k) => keep(gsap.to(t, { y: t.y + 40, o: 0, rot: (k - 1) * 8, lift: 0, duration: .55, delay: k * .08, ease: 'power1.in', overwrite: true })));
    later(.9, () => learn(0));
  };

  // A new letter: big in the middle, with its sound and its note twice.
  const learn = k => {
    Object.assign(state, { mode: 'move', lesson: k });
    const t = tiles[k];
    gsap.killTweensOf(t);
    Object.assign(t, { x: CENTRE.x, y: CENTRE.y, s: 1.2, rot: 0, o: 0, hang: 0, lift: 0 });
    gsap.set(pins[k], { opacity: 0 });
    gsap.set(cards[k], { attr: { fill: C.paper } });
    gsap.set(romans[k], { opacity: 1 });
    keep(gsap.to(t, { s: CENTRE.s, o: 1, duration: .6, ease: 'back.out(1.6)' }));
    say(HINTS.learn(k));
    tone(NOTES[k], .3, .07, 'sine', .3); tone(NOTES[k], .3, .06, 'sine', .8);
    later(2.8, () => ask(k));
  };

  const ask = k => {
    Object.assign(state, deal(k));
    // The big card fades away where it is, so its path can't give the answer away; then all three cards
    // rise into the row together.
    keep(gsap.to(tiles[k], { s: 1.3, o: 0, duration: .4, ease: 'power1.in' }));
    later(.45, () => {
      toRow(-1, .05);
      later(.7, () => { state.mode = 'ask'; say(HINTS.ask(k)); });
    });
  };

  const move = d => {
    if (!choosing()) return;
    let p = state.sel + d;
    while (p >= 0 && p <= 2 && !open(p)) p += d;
    if (p < 0 || p > 2) return;
    state.sel = p;
    tone(440, .05, .03, 'sine');
  };

  const pick = () => {
    if (!choosing() || gsap.ticker.time < state.cool) return;
    state.cool = gsap.ticker.time + .35;
    const k = state.order[state.sel], want = target();
    if (k !== want) wrong(k, want);
    else if (state.mode === 'ask') learned(k);
    else if (state.mode === 'review') reviewed(k);
    else placed(k);
  };

  // A wrong card wobbles on its own and shows its sound for a moment.
  const wrong = (k, want) => {
    const t = tiles[k];
    keep(gsap.timeline().to(t, { rot: -7, duration: .07 }).to(t, { rot: 7, duration: .1, repeat: 3, yoyo: true }).to(t, { rot: 0, duration: .08 }));
    keep(gsap.timeline().to(romans[k], { opacity: 1, duration: .2 }).to(romans[k], { opacity: 0, duration: .3 }, '+=1.3'));
    tone(196, .16, .05);
    if (state.mode === 'ask') say(HINTS.wrong(k, want), HINTS.ask(want), 2.2);
    else if (state.mode === 'review') say(HINTS.wrong(k, want), HINTS.review(want), 2.2);
    else say(HINTS.order(k, want), HINTS.next(want), 2.2);
  };

  // The right card turns green, hops, and flies into its pill at the top.
  const learned = k => {
    state.mode = 'move';
    const t = tiles[k];
    gsap.to(cards[k], { attr: { fill: GREEN }, duration: .25 });
    gsap.to(romans[k], { opacity: 1, duration: .2 });
    burstAt(gsap, burstEl, t.x, t.y, 1.1);
    tone(NOTES[k], .2, .07, 'sine'); tone(NOTES[k] * 2, .25, .05, 'sine', .14);
    say(HINTS.right(k));
    keep(gsap.timeline()
      .to(t, { lift: -14, duration: .22, ease: 'sine.out', yoyo: true, repeat: 1 })
      .to(t, { x: PROG[k].x, y: PROG[k].y, s: .3, o: 0, duration: .7, ease: 'power2.in' }, '+=.5')
      .call(() => { if (!alive()) return; gsap.to([segFills[k], segGlyphs[k]], { opacity: 1, duration: .3 }); tone(NOTES[k] * 2, .12, .04, 'sine'); }));
    tiles.forEach((o, j) => j !== k && keep(gsap.to(o, { o: 0, y: o.y + 24, duration: .5, delay: .9 })));
    later(2.4, () => (k < 2 ? learn(k + 1) : recap()));
  };

  // A review round: all three letters once more, in a random order (not starting with la, just learned),
  // with the cards dealt afresh for every question.
  const recap = () => {
    state.mode = 'move';
    say(HINTS.recap);
    let queue;
    do queue = shuffle(); while (queue[0] === 2);
    later(1.6, () => review(queue));
  };
  const review = queue => {
    const k = queue[0];
    Object.assign(state, { mode: 'move', lesson: k, queue: queue.slice(1), ...deal(k) });
    gsap.set(cards, { attr: { fill: C.paper } });
    gsap.set(romans, { opacity: 0 });
    toRow(-1, .1);
    later(.8, () => { state.mode = 'review'; say(HINTS.review(k)); });
  };
  const reviewed = k => {
    state.mode = 'move';
    const t = tiles[k];
    gsap.to(cards[k], { attr: { fill: GREEN }, duration: .25 });
    gsap.to(romans[k], { opacity: 1, duration: .2 });
    burstAt(gsap, burstEl, t.x, t.y, 1.1);
    tone(NOTES[k], .2, .07, 'sine'); tone(NOTES[k] * 2, .25, .05, 'sine', .14);
    say(HINTS.right(k));
    gsap.fromTo([segFills[k], segGlyphs[k]], { opacity: .3 }, { opacity: 1, duration: .5 });
    keep(gsap.to(t, { lift: -14, duration: .22, ease: 'sine.out', yoyo: true, repeat: 1 }));
    tiles.forEach(o => keep(gsap.to(o, { o: 0, y: o.y + 24, duration: .45, delay: 1.2 })));
    later(1.9, () => (state.queue.length ? review(state.queue) : build()));
  };

  // The finale: spell kamala by hanging ka, ma and la on the washing line in order.
  const build = () => {
    Object.assign(state, { mode: 'move', need: 0, placed: [false, false, false], ...deal(0) });
    gsap.to(slots, { opacity: 1, duration: .5 });
    gsap.set(cards, { attr: { fill: C.paper } });
    gsap.set(romans, { opacity: 0 });
    say(HINTS.build);
    toRow(-1, .2);
    later(2.4, () => { state.mode = 'build'; say(HINTS.next(0)); });
  };

  const placed = k => {
    const t = tiles[k];
    state.placed[k] = true;
    state.need++;
    state.mode = 'move';
    gsap.to(cards[k], { attr: { fill: GREEN }, duration: .25 });
    gsap.to(romans[k], { opacity: 1, duration: .2 });
    tone(NOTES[k], .25, .07, 'sine');
    keep(gsap.timeline()
      .to(t, { x: HANG[k].x, y: HANG[k].y, duration: .8, ease: 'power2.inOut' })
      .call(() => { if (!alive()) return; gsap.set(pins[k], { opacity: 1 }); tone(NOTES[k] * 2, .1, .04, 'sine'); })
      .to(t, { hang: 1, duration: .6 }));
    if (state.need === 3) { later(1.1, win); return; }
    const near = [0, 1, 2].filter(open).sort((a, b) => Math.abs(a - state.sel) - Math.abs(b - state.sel));
    state.sel = near[0];
    say(HINTS.placed(k, state.need));
    later(.5, () => { state.mode = 'build'; });
  };

  // kamala: the line glows like the Devanagari headline, the notes become a chord and the lotus opens.
  const win = () => {
    state.mode = 'win';
    gsap.to(slots, { opacity: 0, duration: .4 });
    gsap.fromTo(ropeGlow, { opacity: 0 }, { opacity: .9, duration: .6 });
    gsap.to([segFills[3], segLotus], { opacity: 1, duration: .4 });
    melody([[NOTES[0], 1], [NOTES[1], 1], [NOTES[2], 1], [1046.5, 2]], .3);
    say(HINTS.lotus);
    tiles.forEach((t, k) => keep(gsap.to(t, { lift: -10, duration: .2, yoyo: true, repeat: 1, delay: .1 + k * .3 })));
    gsap.to(budEl, { opacity: 0, scale: .6, duration: .5, delay: 1.1 });
    gsap.set(bloomEl, { opacity: 1, delay: 1.2 });
    keep(gsap.fromTo(petals, { scale: 0 }, { scale: 1, duration: .8, stagger: .06, ease: 'back.out(1.7)', delay: 1.2 }));
    gsap.to(lotusGlow, { opacity: 1, duration: 1, delay: 1.3 });
    keep(gsap.delayedCall(1.4, () => alive() && burstAt(gsap, burstEl, LOTUS.x, LOTUS.y - 50, 1.8)));
    later(3.6, () => { say(HINTS.inside); later(3.4, done); });
  };

  const done = () => {
    if (!state.focused) { idle(); return; }
    state.mode = 'done';
    say(HINTS.again);
  };

  // ---- Ambient demo and leaving -----------------------------------------------------------------------

  // The cards lift one by one and show ka, ma, la; then the label pulses and the bud swells.
  const runDemo = () => {
    if (!alive() || state.mode !== 'idle' || state.focused) return;
    state.mode = 'demo';
    demo = gsap.timeline({ onComplete: () => { if (!alive()) return; if (state.mode === 'demo') state.mode = 'idle'; scheduleDemo(); } });
    tiles.forEach((t, k) => {
      demo.to(t, { lift: -12, duration: .3, ease: 'sine.out' }, k)
        .to(romans[k], { opacity: 1, duration: .3 }, k)
        .to(t, { lift: 0, duration: .5, ease: 'sine.in' }, k + .6);
    });
    demo.to(word, { scale: 1.08, duration: .4, yoyo: true, repeat: 1 }, 3)
      .to(budEl, { scaleY: 1.1, scaleX: 1.05, duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 3)
      .to(romans, { opacity: 0, duration: .5 }, 4.6);
  };
  const scheduleDemo = (wait = random(7, 11)) => { demoCall?.kill(); demoCall = gsap.delayedCall(wait, runDemo); };
  scheduleDemo(random(2.5, 4));
  if (!game.active) return () => gsap.ticker.remove(tick);

  // Back to the resting picture: the cards hang on the line in order and the lotus closes.
  const idle = () => {
    state.run?.kill();
    demo?.kill();
    fx.forEach(t => t.kill());
    fx = [];
    tiles.forEach(t => gsap.killTweensOf(t));
    state.mode = 'idle';
    gsap.to([prog, slots, ropeGlow, lotusGlow, bloomEl], { opacity: 0, duration: .4 });
    gsap.to(word, { opacity: 1, duration: .6 });
    gsap.to(budEl, { opacity: 1, scale: 1, duration: .6 });
    gsap.to(romans, { opacity: 0, duration: .3 });
    gsap.to(cards, { attr: { fill: C.paper }, duration: .3 });
    tiles.forEach((t, k) => {
      gsap.set(pins[k], { opacity: 1 });
      gsap.to(t, { x: HANG[k].x, y: HANG[k].y, s: 1, rot: 0, o: 1, hang: 1, lift: 0, duration: .8, ease: 'power2.inOut' });
    });
    say(HINTS.start);
    scheduleDemo();
  };

  const onClick = e => {
    if (state.mode === 'done') { startGame(); return; }
    const el = e.target.closest?.('.tile');
    if (!el || !choosing()) return;
    const p = state.order.indexOf(tileEls.indexOf(el));
    if (p < 0 || !open(p)) return;
    state.sel = p;
    pick();
  };
  svg.addEventListener('click', onClick);

  const onFocus = () => {
    state.focused = true;
    if (state.mode === 'idle' || state.mode === 'demo') startGame();
  };
  // A finished kamala may play out first; anything else goes straight back to the resting picture.
  const onBlur = () => {
    state.focused = false;
    if (state.mode !== 'win' && state.mode !== 'idle') idle();
    else if (state.mode === 'idle') say(HINTS.start);
  };
  return () => {
    gsap.ticker.remove(tick);
    svg.removeEventListener('click', onClick);
    game.cleanup();
  };
}
