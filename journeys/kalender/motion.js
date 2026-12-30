// Kalender hero choreography and desktop word game ("Verborgen goden in onze kalender").
// Ambient: stars twinkle, lanterns sway, Janus's two faces take turns glowing back and ahead, and every
// few seconds the 31 DEC sheet lifts to peek at 1 JAN.
// On desktop journey home: click or Tab to the Arch of Janus to unscramble three god names hidden inside
// Dutch month and weekday words: MARS (in maart), WODAN (in woensdag) and JANUS (in januari, with one decoy
// letter). Type letters directly on the keyboard, use ← → + Space/Enter, or click tiles; when idle for a
// moment, the golden ring steps calmly across the remaining tiles so Space alone also plays every round.
// Finishing JANUS tears off 31 DEC to reveal 1 JAN and launches New Year's Eve fireworks to Auld Lang Syne.
import { setupGame, burstAt } from '../../game.js';
import { C } from '../../art-kit.js';
import { WORDS, SLOT_Y, LEDGE_Y, slotX, tileX, FIREWORKS } from './art.js';

const ALPHA = [...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const SCALE_NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880];
// Traditional Scottish New Year melody (Auld Lang Syne opening phrase, public domain).
const AULD_LANG_SYNE = [[392, 1], [523.25, 1.5], [523.25, .5], [523.25, 1], [659.25, 1], [587.33, 1.5], [523.25, .5], [587.33, 1], [659.25, 1], [523.25, 2]];

const HINTS = {
  start: 'Klik op de boog van Janus en zoek de verborgen goden!',
  ask: [
    'Ronde 1/3 · Welke god zit in MAART? Typ of kies de 4 letters!',
    'Ronde 2/3 · Welke oppergod hoor je in WOENSDAG? (5 letters)',
    'Ronde 3/3 · Wie opent 1 JANUARI? Pas op: 1 fopletter!',
  ],
  solved: [
    'Ja, MARS! Het oude Romeinse jaar begon in maart.',
    'Goed zo, WODAN! De Germanen gaven woensdag zijn naam.',
    'JANUS! 31 december waait weg — gelukkig nieuwjaar, Alex!',
  ],
  wrong: 'Nog niet die letter — kijk welke letter nu past!',
  tip: ch => `Tip: de volgende letter van deze god is een ${ch}!`,
  again: 'Nog een keer puzzelen? Druk op spatie · Esc: stoppen',
};

export function animate({ gsap, q, random, alive, svg, container }) {
  gsap.from(q('.layer'), { y: 18, opacity: .45, duration: 1.4, stagger: .14, ease: 'power2.out' });
  q('.sky-star').forEach((s, i) => gsap.fromTo(s, { opacity: .35 }, { opacity: 1, duration: 2.2 + (i % 3) * .8, ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(random(0, 3)));
  q('.lantern').forEach((l, i) => {
    gsap.set(l, { transformOrigin: '50% 0%' });
    gsap.fromTo(l, { rotation: -2.4 }, { rotation: 2.4, duration: 4.2 + i * .7, ease: 'sine.inOut', repeat: -1, yoyo: true });
  });
  gsap.fromTo(q('.lantern-glow'), { opacity: .28 }, { opacity: .52, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.fromTo(q('.eve-sparks'), { y: 4, opacity: .35 }, { y: -8, opacity: .85, duration: 3.4, ease: 'sine.inOut', repeat: -1, yoyo: true });

  const [janusL] = q('.janus-left'), [janusR] = q('.janus-right');
  const [calPad] = q('.cal-pad'), [leafDec] = q('.leaf-dec'), [garland] = q('.rest-garland'), lanterns = q('.lantern');
  const [board] = q('.word-board'), [clueText] = q('.clue-text'), [burstEl] = q('.burst');
  const slotEls = q('.slot'), tileEls = q('.letter-tile'), fwEls = q('.fw');
  if (!board || !calPad || tileEls.length < 6 || slotEls.length < 5) return;

  const slotBoxes = slotEls.map(el => el.querySelector('.slot-box'));
  const slotChars = slotEls.map(el => el.querySelector('.slot-char'));
  const tileRings = tileEls.map(el => el.querySelector('.tile-ring'));
  const tileCards = tileEls.map(el => el.querySelector('.tile-card'));
  const tileChars = tileEls.map(el => el.querySelector('.tile-char'));
  const fwRays = fwEls.map(el => el.querySelector('.fw-rays'));

  gsap.set(leafDec, { transformOrigin: '50% 6%' });
  fwRays.forEach(el => el && gsap.set(el, { transformOrigin: '50% 50%' }));

  const tiles = tileEls.map((_, i) => ({ x: tileX(6, i), y: LEDGE_Y, s: 1, rot: 0, o: 0, char: '', used: true }));
  const state = {
    mode: 'idle',
    focused: false,
    round: 0,
    step: 0,
    count: 4,
    sel: 0,
    misses: 0,
    nextStepAt: 0,
    manualUntil: 0,
    coolUntil: 0,
    run: null,
  };
  let fx = [], demo = null, demoCall = null;
  const keep = t => (fx.push(t), t);
  const later = (sec, fn) => { state.run?.kill(); state.run = gsap.delayedCall(sec, () => alive() && fn()); };
  const playing = () => state.mode === 'play';
  const expected = () => WORDS[state.round].word[state.step];
  const unusedIndices = () => tiles.slice(0, state.count).map((t, i) => (!t.used ? i : -1)).filter(i => i >= 0);

  const game = setupGame({
    svg, container, gsap, q, alive,
    start: HINTS.start,
    help: 'Woordspel: klik op de boog van Janus of ga ernaartoe met Tab. Vorm in drie rondes de verborgen godennaam achter maart, woensdag en januari door de letters te typen of met de pijltjestoetsen en spatie te kiezen. Stop met Escape.',
    keys: [' ', 'Enter', 'ArrowLeft', 'ArrowRight', ...ALPHA],
    onKey: (key, down) => {
      if (!down) return;
      if (state.mode === 'done' && (key === ' ' || key === 'Enter')) { startGame(); return; }
      if (!playing()) return;
      if (key === 'ArrowLeft') stepCursor(-1, true);
      else if (key === 'ArrowRight') stepCursor(1, true);
      else if (key === ' ' || key === 'Enter') pickTile(state.sel);
      else if (/^[a-zA-Z]$/.test(key)) typeLetter(key.toUpperCase());
    },
    onStart: () => onFocus(),
    onStop: () => onBlur(),
    when: playing,
  });
  const { say, tone, melody } = game;

  const render = time => {
    tiles.forEach((t, i) => {
      tileEls[i].setAttribute('transform', `translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) rotate(${t.rot.toFixed(2)}) scale(${t.s.toFixed(3)})`);
      tileEls[i].setAttribute('opacity', t.o.toFixed(2));
      const active = playing() && !t.used && state.sel === i;
      tileRings[i].setAttribute('opacity', active ? (.72 + .28 * Math.sin(time * 5.5)).toFixed(2) : '0');
    });
  };

  const tick = time => {
    if (!alive() || document.body.classList.contains('calm')) return;
    if (playing() && time >= state.manualUntil && time >= state.nextStepAt) {
      const open = unusedIndices();
      if (open.length > 1) {
        const pos = open.indexOf(state.sel);
        state.sel = open[(pos + 1) % open.length];
      }
      state.nextStepAt = time + .65;
    }
    const selTile = tiles[state.sel];
    game.cue(playing() && !!selTile && !selTile.used && selTile.char === expected());
    render(time);
  };
  gsap.ticker.add(tick);

  const shuffleChars = (arr, word) => {
    const out = [...arr];
    do {
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.min(i, Math.floor(random(0, i + 1)));
        [out[i], out[j]] = [out[j], out[i]];
      }
    } while (out.slice(0, word.length).join('') === word);
    return out;
  };

  const stepCursor = (dir, manual = false) => {
    const open = unusedIndices();
    if (!open.length) return;
    const cur = Math.max(0, open.indexOf(state.sel));
    state.sel = open[(cur + dir + open.length) % open.length];
    if (manual) {
      state.manualUntil = gsap.ticker.time + 3.5;
      tone(440, .05, .03, 'sine');
    }
  };

  // ---- Game rounds ----------------------------------------------------------------------------------

  const startGame = () => {
    demo?.kill(); demoCall?.kill();
    fx.forEach(t => t.kill()); fx = [];
    state.mode = 'move';
    gsap.to([calPad, garland, ...lanterns], { opacity: 0, duration: .35 });
    gsap.set(fwEls, { opacity: 0 });
    gsap.set(leafDec, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
    gsap.to(board, { opacity: 1, duration: .4, delay: .15 });
    later(.45, () => setupRound(0));
  };

  const setupRound = r => {
    const spec = WORDS[r], wordLen = spec.word.length, count = spec.tiles.length;
    const chars = shuffleChars(spec.tiles, spec.word);
    Object.assign(state, { mode: 'move', round: r, step: 0, count, misses: 0, manualUntil: 0 });
    clueText.textContent = spec.clue;

    // Position the active word slots symmetrically inside the arch.
    slotEls.forEach((el, i) => {
      if (i < wordLen) {
        el.setAttribute('transform', `translate(${slotX(wordLen, i)} ${SLOT_Y})`);
        gsap.set(el, { opacity: 1 });
        gsap.set(slotBoxes[i], { attr: { fill: '#efe8d2', stroke: '#bba882' } });
        slotChars[i].textContent = '';
      } else {
        gsap.set(el, { opacity: 0 });
      }
    });

    // Deal scrambled letter tiles along the stone ledge.
    tiles.forEach((t, i) => {
      gsap.killTweensOf(t);
      if (i < count) {
        const x = tileX(count, i);
        Object.assign(t, { x, y: LEDGE_Y + 26, s: 1, rot: 0, o: 0, char: chars[i], used: false });
        tileChars[i].textContent = chars[i];
        gsap.set(tileCards[i], { attr: { fill: C.paper } });
        keep(gsap.to(t, { y: LEDGE_Y, o: 1, duration: .42, delay: i * .06, ease: 'back.out(1.4)' }));
      } else {
        Object.assign(t, { o: 0, char: '', used: true });
      }
    });

    // Start selection on a wrong tile so the cue always rises cleanly after the prompt appears.
    const wrongIdx = chars.map((c, i) => (c !== spec.word[0] ? i : -1)).filter(i => i >= 0);
    state.sel = wrongIdx[Math.min(wrongIdx.length - 1, Math.floor(random(0, wrongIdx.length)))] ?? 0;
    say(HINTS.ask[r]);
    later(.55, () => {
      state.mode = 'play';
      state.nextStepAt = gsap.ticker.time + .55;
    });
  };

  const typeLetter = ch => {
    const want = expected();
    const matchRight = tiles.findIndex((t, i) => i < state.count && !t.used && t.char === ch && ch === want);
    if (matchRight >= 0) {
      state.sel = matchRight;
      pickTile(matchRight);
      return;
    }
    const matchAny = tiles.findIndex((t, i) => i < state.count && !t.used && t.char === ch);
    if (matchAny >= 0) {
      state.sel = matchAny;
      wrongPick(matchAny);
    } else {
      wrongPick(state.sel);
    }
  };

  const wrongPick = idx => {
    if (gsap.ticker.time < state.coolUntil) return;
    state.coolUntil = gsap.ticker.time + .28;
    state.misses++;
    const t = tiles[idx];
    if (t && !t.used) {
      keep(gsap.timeline().to(t, { rot: -8, duration: .06 }).to(t, { rot: 8, duration: .09, repeat: 3, yoyo: true }).to(t, { rot: 0, duration: .06 }));
    }
    tone(196, .15, .05);
    const msg = state.misses >= 2 ? HINTS.tip(expected()) : HINTS.wrong;
    say(msg, HINTS.ask[state.round], 2);
  };

  const pickTile = idx => {
    if (!playing() || gsap.ticker.time < state.coolUntil) return;
    const t = tiles[idx];
    if (!t || t.used) return;
    const spec = WORDS[state.round], want = expected();
    if (t.char !== want) { wrongPick(idx); return; }

    state.coolUntil = gsap.ticker.time + .22;
    state.mode = 'move';
    state.misses = 0;
    t.used = true;
    const slotIdx = state.step, targetX = slotX(spec.word.length, slotIdx);
    state.step++;

    gsap.to(tileCards[idx], { attr: { fill: '#dfead0' }, duration: .18 });
    tone(SCALE_NOTES[slotIdx % SCALE_NOTES.length], .2, .07, 'sine');

    keep(gsap.timeline()
      .to(t, { x: targetX, y: SLOT_Y, s: .84, duration: .36, ease: 'power2.inOut' })
      .call(() => {
        if (!alive()) return;
        t.o = 0;
        slotChars[slotIdx].textContent = want;
        gsap.set(slotBoxes[slotIdx], { attr: { fill: '#dfead0', stroke: '#7d9b6a' } });
        burstAt(gsap, burstEl, targetX, SLOT_Y, .75);
      }));

    if (state.step >= spec.word.length) {
      // Fade any leftover decoy tile and celebrate the solved god!
      tiles.forEach((other, j) => { if (j < state.count && !other.used) keep(gsap.to(other, { o: 0, y: LEDGE_Y + 18, duration: .3 })); });
      later(.45, () => finishRound());
      return;
    }

    // Pick an unused next tile (preferring a non-matching one so auto-cue always has a clean rising edge).
    const open = unusedIndices();
    const nonMatch = open.filter(i => tiles[i].char !== expected());
    state.sel = nonMatch.length ? nonMatch[0] : open[0];
    later(.4, () => {
      state.mode = 'play';
      state.nextStepAt = gsap.ticker.time + .5;
    });
  };

  const finishRound = () => {
    const r = state.round;
    say(HINTS.solved[r]);
    tone(523.25, .18, .07, 'sine');
    tone(659.25, .18, .07, 'sine', .12);
    tone(783.99, .3, .07, 'sine', .24);
    if (r < WORDS.length - 1) {
      later(1.9, () => setupRound(r + 1));
    } else {
      later(.8, () => celebrateNewYear());
    }
  };

  const fireBurst = (k, delay) => {
    const el = fwEls[k], raysEl = fwRays[k], { x, y } = FIREWORKS[k];
    if (!el || !raysEl) return;
    keep(gsap.delayedCall(delay, () => {
      if (!alive()) return;
      burstAt(gsap, burstEl, x, y, 1.35);
      gsap.fromTo(el, { opacity: 1 }, { opacity: 0, duration: 1.25, ease: 'power1.out' });
      gsap.fromTo(raysEl, { scale: .25, rotation: 0 }, { scale: 1.25, rotation: 22, duration: 1.25, ease: 'power2.out' });
    }));
  };

  const celebrateNewYear = () => {
    state.mode = 'win';
    gsap.to(board, { opacity: 0, duration: .35 });
    gsap.to([calPad, garland, ...lanterns], { opacity: 1, duration: .4, delay: .15 });
    gsap.to([janusL, janusR], { opacity: .55, duration: .5 });
    melody(AULD_LANG_SYNE, .28);

    // Tear off 31 DEC to reveal 1 JAN underneath!
    keep(gsap.timeline({ delay: .45 })
      .to(leafDec, { rotation: -14, y: -10, duration: .35, ease: 'sine.out' })
      .to(leafDec, { x: -150, y: -120, rotation: -38, opacity: 0, duration: .95, ease: 'power2.in' }));

    fireBurst(0, .7);
    fireBurst(1, 1.25);
    fireBurst(2, 1.8);
    fireBurst(1, 2.5);

    later(3.5, () => {
      if (!state.focused) { idle(); return; }
      state.mode = 'done';
      say(HINTS.again);
    });
  };

  // ---- Ambient demo and reset -----------------------------------------------------------------------

  const runDemo = () => {
    if (!alive() || state.mode !== 'idle' || state.focused) return;
    state.mode = 'demo';
    demo = gsap.timeline({
      onComplete: () => {
        if (!alive()) return;
        if (state.mode === 'demo') state.mode = 'idle';
        scheduleDemo();
      },
    });
    demo.to(janusL, { opacity: .5, duration: .6, yoyo: true, repeat: 1 }, 0)
      .to(leafDec, { rotation: -11, y: -6, duration: .7, ease: 'sine.inOut', yoyo: true, repeat: 1 }, .9)
      .to(janusR, { opacity: .5, duration: .6, yoyo: true, repeat: 1 }, 1.2);
  };
  const scheduleDemo = (wait = random(6, 9)) => { demoCall?.kill(); demoCall = gsap.delayedCall(wait, runDemo); };
  scheduleDemo(random(2.2, 3.8));
  if (!game.active) return () => gsap.ticker.remove(tick);

  const idle = () => {
    state.run?.kill();
    demo?.kill();
    fx.forEach(t => t.kill()); fx = [];
    tiles.forEach(t => { gsap.killTweensOf(t); Object.assign(t, { o: 0, used: true }); });
    state.mode = 'idle';
    gsap.to(board, { opacity: 0, duration: .3 });
    gsap.set(fwEls, { opacity: 0 });
    gsap.set(leafDec, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
    gsap.to([calPad, garland, ...lanterns], { opacity: 1, duration: .45 });
    gsap.to([janusL, janusR], { opacity: .18, duration: .4 });
    say(HINTS.start);
    scheduleDemo();
  };

  const onClick = e => {
    if (state.mode === 'done') { startGame(); return; }
    const el = e.target.closest?.('.letter-tile');
    if (!el || !playing()) return;
    const idx = tileEls.indexOf(el);
    if (idx < 0 || idx >= state.count || tiles[idx].used) return;
    state.sel = idx;
    pickTile(idx);
  };
  svg.addEventListener('click', onClick);

  const onFocus = () => {
    state.focused = true;
    if (state.mode === 'idle' || state.mode === 'demo') startGame();
  };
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
