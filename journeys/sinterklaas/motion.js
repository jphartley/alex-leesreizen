// Sinterklaas hero choreography and the chimney game. Runs inside animateScene() from /motion.js.
// Ambient: the town of stepped gables scrolls slowly under the gift-bringer (a slower skyline behind it
// for depth), chimneys smoke, the moon glows and the gift-bringer bobs. Now and then a present drops
// neatly down a chimney, and every second delivery another gift-bringer from the text takes over.
// On the journey home, on a desktop with a keyboard, the scene becomes playable: click the roofs (or Tab
// to them) and press the space bar to drop a present. The present keeps falling while the roofs move on,
// so it has to be dropped a little before the chimney arrives. Three presents per round, three rounds:
// Sinterklaas on his horse (pakjesavond), Santa Claus with his sleigh (Christmas Eve) and the Befana on
// her broom (5 January), each flying a little faster. A miss lands on a roof and the hint says whether
// it was early or late. At the end all three fly past the moon together. There is no score, timer or way
// to lose. Keys, focus, the hint bar and sound come from the shared /game.js. Nothing is stored.
//
// The scroll distance and the falling present are plain values drawn each tick by setting attributes.
import { setupGame, burstAt, scrollLayer } from '../../game.js';
import { FLY, HOUSES, CHIMNEY, roofY, chimneyTop, startHint } from './art.js';

const G = 900;                 // gravity for the falling present, px/s²
const HALF = 9;                // half the present's height
const TOL = 20;                // how far (px) from a chimney's centre a present still drops in
const IDLE_SPEED = 55;
const ROUNDS = [
  { speed: 100, intro: 'Pakjesavond! Gooi drie cadeaus door de schoorsteen' },
  { speed: 128, intro: 'Kerstavond: nu vliegt Santa Claus met zijn slee!' },
  { speed: 156, intro: '5 januari: nu komt de Befana op haar bezem!' },
];
const PER_ROUND = 3;
const HINTS = {
  start: startHint,
  play: 'Spatie: cadeau laten vallen · Esc: stoppen',
  hit: ['Raak! Precies door de schoorsteen.', 'Mooi zo! Dat cadeau is binnen.', 'Ja! Weer een blij kind.'],
  late: 'Net te laat. Laat hem iets eerder vallen.',
  early: 'Net te vroeg. Wacht nog heel even.',
  win: 'Alle cadeaus zijn bezorgd! Kijk, ze vliegen samen.',
  recap: 'Sinterklaas, Santa Claus en de Befana: allemaal cadeaubrengers.',
  again: 'Nog een keer bezorgen?',
};
const NOTES = [659.25, 783.99, 880];
// Jingle Bells (James Lord Pierpont, 1857; public domain), the chorus opening: [frequency, beats].
const WIN = [[659.25, .5], [659.25, .5], [659.25, 1], [659.25, .5], [659.25, .5], [659.25, 1], [659.25, .5], [783.99, .5], [523.25, .75], [587.33, .25], [659.25, 2]];
const mod = (n, m) => ((n % m) + m) % m;

export function animate({ gsap, q, random, alive, svg, container }) {
  // ---- Ambient loops ----
  gsap.to(q('.sk-bob'), { y: 7, duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.set(q('.sk-legs'), { transformOrigin: '50% 0%' });
  gsap.to(q('.sk-legs'), { skewX: 8, duration: .35, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.to(q('.sk-moonglow'), { opacity: .6, duration: 3.5, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.sk-smoke').forEach((el, i) => gsap.fromTo(el, { y: 6, opacity: .2 }, { y: -14, opacity: 1, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: (i % 5) * .5 }));
  gsap.to(q('.cloud'), { x: 18, duration: 14, ease: 'sine.inOut', repeat: -1, yoyo: true });

  const [town] = q('.sk-town'), [far] = q('.sk-far'), [dropEl] = q('.sk-drop'), [box] = q('.sk-giftbox');
  const [burstEl] = q('.burst'), [parade] = q('.sk-parade'), [pips] = q('.sk-pips'), [veil] = q('.sk-veil');
  const flyers = q('.sk-flyer'), pipEls = q('.sk-pip');
  if (!town || !dropEl) return;

  const state = { mode: 'idle', focused: false, dist: 0, speed: IDLE_SPEED, flyer: 0, round: 0, done: 0, run: null, demoAt: 0, demoHits: 0 };
  const gift = { y: FLY.y, vy: 0, x: FLY.x, r: 0, falling: false, shown: false, landed: false };

  const game = setupGame({
    svg, container, gsap, q, alive, start: HINTS.start,
    help: 'Spel: klik op de daken of ga ernaartoe met Tab. Druk op de spatiebalk om een cadeau te laten vallen. Het cadeau valt terwijl de daken doorschuiven, dus laat het net vóór de schoorsteen los. Drie rondes. Stop met Escape.',
    onKey: (key, down) => down && attempt(),
    onStart: () => onFocus(), onStop: () => onBlur(),
    when: () => state.mode === 'play',
  });
  const { say, tone, melody } = game;

  // ---- Geometry ----
  // The chimney nearest to the present, with its horizontal distance (screen space, + is ahead).
  const nearest = () => {
    const off = mod(state.dist, 720);
    let best = null;
    for (const h of HOUSES) {
      const dx = mod(h.x + h.ch - off - FLY.x + 360, 720) - 360;
      if (!best || Math.abs(dx) < Math.abs(best.dx)) best = { h, dx };
    }
    return best;
  };
  // The next chimney ahead, and where it will be when a present dropped now reaches its top.
  const prediction = () => {
    const off = mod(state.dist, 720);
    let best = null;
    for (const h of HOUSES) {
      const t = Math.sqrt(2 * (chimneyTop(h) - HALF - FLY.y) / G);
      const dx = mod(h.x + h.ch - off - FLY.x + 360, 720) - 360 - state.speed * t;
      if (!best || Math.abs(dx) < Math.abs(best)) best = dx;
    }
    return best;
  };
  const roofUnder = () => {
    const lx = mod(FLY.x + state.dist, 720), h = HOUSES.find(h => lx >= h.x && lx < h.x + h.w) || HOUSES[0];
    return roofY(h, lx - h.x);
  };

  // ---- Drawing and physics ----
  const tick = (time, dtMs) => {
    if (!alive() || document.body.classList.contains('calm')) return;
    const dt = Math.min(dtMs / 1000, .05);
    state.dist += state.speed * dt;
    scrollLayer(town, state.dist, 1);
    scrollLayer(far, state.dist, .35);
    if (gift.falling) {
      const before = gift.y;
      gift.vy += G * dt;
      gift.y += gift.vy * dt;
      const { h, dx } = nearest(), top = chimneyTop(h);
      if (Math.abs(dx) < TOL && before + HALF <= top && gift.y + HALF >= top) landed(true, top, dx);
      else if (gift.y + HALF >= roofUnder()) landed(false, roofUnder() - HALF, dx);
    } else if (gift.landed) gift.x -= state.speed * dt;
    if (gift.shown) dropEl.setAttribute('transform', `translate(${gift.x.toFixed(1)} ${gift.y.toFixed(1)}) rotate(${gift.r.toFixed(1)})`);
    const ready = !gift.falling && !gift.landed;
    if (state.mode === 'play') game.cue(ready && Math.abs(prediction()) < TOL / 2);
    if (state.mode === 'idle' && ready && time > state.demoAt && Math.abs(prediction()) < 3) drop();
  };
  gsap.ticker.add(tick);

  // ---- The present ----
  const drop = () => {
    Object.assign(gift, { x: FLY.x, y: FLY.y + 4, vy: 0, r: 0, falling: true, shown: true, landed: false });
    gsap.killTweensOf(dropEl);
    gsap.set(dropEl, { opacity: 1 });
    gsap.set(box, { scale: 1, transformOrigin: '50% 50%' });
    gsap.to(gift, { r: random(-20, 20), duration: .5 });
    tone(392, .08, .04, 'triangle');
  };
  const landed = (hit, y, dx) => {
    gift.falling = false;
    gift.y = y;
    if (hit) {
      gift.x = FLY.x;
      gsap.to(box, { scale: .2, duration: .18, ease: 'power1.in' });
      gsap.to(dropEl, { opacity: 0, duration: .18, onComplete: () => { gift.shown = false; } });
      burstAt(gsap, burstEl, FLY.x, y - 6, .9);
      delivered();
      return;
    }
    gift.landed = true;
    gsap.timeline({ onComplete: () => { gift.shown = false; gift.landed = false; } })
      .to(gift, { y: y - 12, duration: .14, ease: 'power1.out' }).to(gift, { y, duration: .16, ease: 'power1.in' })
      .to(dropEl, { opacity: 0, duration: .5, delay: .25 });
    if (state.mode !== 'play') return;
    tone(220, .2, .05, 'sine');
    say(dx < 0 ? HINTS.late : HINTS.early, HINTS.play, 2.2);
  };

  // ---- Gift-bringers ----
  const showFlyer = (k, fade = .5) => {
    state.flyer = k;
    flyers.forEach((el, i) => gsap.to(el, { opacity: i === k ? 1 : 0, duration: fade, overwrite: 'auto' }));
  };

  // ---- The ambient demo ----
  const armDemo = (wait = random(3.5, 6)) => { state.demoAt = gsap.ticker.time + wait; };
  const delivered = () => {
    if (state.mode === 'idle') {
      state.demoHits++;
      if (state.demoHits % 2 === 0) gsap.delayedCall(1.2, () => alive() && state.mode === 'idle' && showFlyer((state.flyer + 1) % 3, .8));
      armDemo();
      return;
    }
    if (state.mode !== 'play') return;
    tone(NOTES[state.done % 3], .14, .06, 'sine');
    gsap.to(pipEls[state.done], { opacity: 1, duration: .25 });
    state.done++;
    if (state.done < PER_ROUND) { say(HINTS.hit[state.done - 1], HINTS.play); return; }
    say(HINTS.hit[2]);
    state.mode = 'between';
    game.cue(false);
    state.run = gsap.delayedCall(1.6, nextRound);
  };
  armDemo(random(1.5, 3));
  if (!game.active) return () => gsap.ticker.remove(tick);

  // ---- The game ----
  const startRound = r => {
    if (!alive() || !state.focused) return;
    Object.assign(state, { round: r, done: 0, mode: 'between' });
    pipEls.forEach(el => gsap.to(el, { opacity: 0, duration: .25 }));
    showFlyer(r);
    gsap.to(state, { speed: ROUNDS[r].speed, duration: 1.2, ease: 'sine.inOut' });
    say(ROUNDS[r].intro);
    tone(523.25, .1, .05); tone(659.25, .14, .05, 'triangle', .12);
    state.run = gsap.delayedCall(2.2, () => {
      if (!alive() || !state.focused) return;
      state.mode = 'play';
      say(HINTS.play);
    });
  };
  const nextRound = () => {
    if (!alive()) return;
    if (state.round + 1 < ROUNDS.length) { startRound(state.round + 1); return; }
    win();
  };
  const begin = () => {
    if (!alive() || !state.focused) return;
    state.run?.kill();
    gsap.to(pips, { opacity: 1, duration: .4 });
    startRound(0);
  };
  const attempt = () => {
    if (state.mode !== 'play' || gift.falling || gift.landed) return;
    drop();
  };
  const win = () => {
    state.mode = 'win';
    game.cue(false);
    say(HINTS.win);
    melody(WIN, .3);
    burstAt(gsap, burstEl, 560, 150, 2);
    gsap.to(state, { speed: IDLE_SPEED, duration: 1.5 });
    gsap.fromTo(parade, { x: -720, opacity: 1 }, { x: 760, duration: 8, ease: 'none', onComplete: () => gsap.set(parade, { opacity: 0 }) });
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

  // Leaving mid-game: back to Sinterklaas at an easy pace, and let the demo return.
  const idle = () => {
    state.run?.kill();
    state.mode = 'idle';
    game.cue(false);
    say(HINTS.start);
    gsap.to(state, { speed: IDLE_SPEED, duration: 1 });
    state.run = gsap.timeline()
      .to(veil, { opacity: .45, duration: .4 })
      .call(() => { gsap.set(pips, { opacity: 0 }); pipEls.forEach(el => gsap.set(el, { opacity: 0 })); showFlyer(0, 0); gsap.set(parade, { opacity: 0 }); })
      .to(veil, { opacity: 0, duration: .5 })
      .call(() => { if (alive()) armDemo(); });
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
    if (state.mode === 'idle') { say(HINTS.start); return; }
    idle();
  };
  return () => {
    gsap.ticker.remove(tick);
    game.cleanup();
  };
}
