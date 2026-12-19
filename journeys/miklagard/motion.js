import { setupGame } from '../../game.js';
import { lanes, stops, passages, welcome } from './art.js';

const instructions = [
  'Zoek open water · ← → sturen · spatie om te roeien',
  'Zoek de sleephelling met de boomstammetjes · ← → en spatie',
  'Nog één doorgang tussen de rotsen · ← → en spatie',
];
const moveHint = ['De doorgang ligt links.', 'De sleephelling ligt rechts.', 'Er is ruimte in het midden.'];

export function animate({ gsap, svg, container, alive, q }) {
  const [boat] = q('.mk-boat'), [cargo] = q('.mk-freight'), [flags] = q('.mk-celebration');
  let lane, leg, mode, run;
  const [bale] = q('.mk-bale');
  const dx = i => lanes[i] - lanes[1], dy = i => stops[i] - stops[0];
  const game = setupGame({
    gsap, svg, container, alive, q, start: welcome,
    help: 'Klik of gebruik Tab. Stuur met de pijltjes naar een vrije doorgang en roei met spatie. Gebruik bij de sleephelling spatie om te lossen en te slepen. Escape stopt het spel.',
    keys: ['ArrowLeft', 'ArrowRight', ' ', 'Enter'],
    onKey: (key, down) => { if (down && alive()) act(key); },
    onStart: () => reset(true), onStop: () => reset(false),
  });

  function reset(playing) {
    run?.kill();
    gsap.killTweensOf(boat);
    lane = 1;
    leg = 0;
    mode = playing ? 'steer' : 'demo';
    gsap.set(boat, { x: 0, y: 0 });
    gsap.set([flags, cargo], { opacity: 0 });
    gsap.set(bale, { opacity: 1 });
    game.cue(false);
    game.say(playing ? instructions[0] : welcome);
    if (!playing) {
      run = gsap.timeline({ repeat: -1, repeatDelay: 3, delay: 2 });
      run.to(boat, { x: dx(0), duration: 2 }).to(boat, { y: dy(1), duration: 2.4 })
        .to(boat, { x: dx(2), duration: 2.5 }).to(cargo, { opacity: 1, duration: .6 }).set(bale, { opacity: 0 })
        .to(boat, { y: dy(2), duration: 2.5 }).to(cargo, { opacity: 0, duration: .5 }).set(bale, { opacity: 1 })
        .to(boat, { x: dx(1), duration: 1.8 }).to(boat, { y: dy(3), duration: 2.5 })
        .to(flags, { opacity: 1, duration: 1 }).to([boat, flags], { opacity: 0, duration: .8 }, '+=1')
        .set(boat, { x: 0, y: 0 }).to(boat, { opacity: 1, duration: .8 });
    }
    gsap.set(boat, { opacity: 1 });
  }
  function advance() {
    mode = 'cross';
    game.cue(false);
    game.tone(294, .16, .04);
    run = gsap.timeline({ onComplete: () => {
      if (!alive()) return;
      leg++;
      if (leg < passages.length) {
        mode = 'steer';
        game.say(instructions[leg]);
      } else {
        mode = 'arrived';
        gsap.set(flags, { opacity: 1 });
        game.tune([294, 370, 440, 587]);
        game.say('Welkom in Miklagard, Alex! · Spatie voor een nieuwe reis');
      }
    } });
    run.to(boat, { y: dy(leg + 1), duration: leg === 1 ? 2.8 : 1.8, ease: 'sine.inOut' })
      .to(cargo, { opacity: 0, duration: .35 }).set(bale, { opacity: 1 });
  }
  function act(key) {
    if (mode === 'arrived') {
      if (key === ' ' || key === 'Enter') reset(true);
      return;
    }
    if (mode === 'haul') {
      if (key === ' ' || key === 'Enter') {
        game.say('Samen trekken! Aan de overkant gaat de lading weer aan boord.');
        advance();
      }
      return;
    }
    if (mode !== 'steer' && mode !== 'turn') return;
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      run?.kill();
      lane = Math.max(0, Math.min(2, lane + (key === 'ArrowLeft' ? -1 : 1)));
      game.cue(false);
      mode = 'turn';
      run = gsap.to(boat, { x: dx(lane), duration: .45, onComplete: () => {
        if (!alive()) return;
        mode = 'steer';
        game.cue(lane === passages[leg]);
      } });
      return;
    }
    if (mode === 'turn') return;
    if (lane !== passages[leg]) {
      game.say(moveHint[leg], instructions[leg]);
    } else if (leg === 1) {
      mode = 'unload';
      game.cue(false);
      game.say('Leg aan bij de sleephelling…');
      run = gsap.timeline({ onComplete: () => {
        if (!alive()) return;
        mode = 'haul';
        game.say('De lading staat op de kant. Spatie om de boot te slepen!');
        game.cue(true);
      } });
      run.to(boat, { y: 417 - stops[0], duration: .85 }).to(cargo, { opacity: 1, duration: .6 }).set(bale, { opacity: 0 });
    } else {
      game.say(leg ? 'De Bosporus! Daar ligt de haven.' : 'Mooi gevaren! Op naar de volgende rivier.');
      advance();
    }
  }

  q('.mk-ripple').forEach((ripple, i) => {
    gsap.to(ripple, { y: 3 + i % 4, opacity: .4, duration: 3 + i % 5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
  gsap.to(q('.mk-rocking'), { rotation: 2.5, svgOrigin: '0 0', yoyo: true, repeat: -1, duration: 3.8, ease: 'sine.inOut' });
  reset(false);
  return () => {
    run?.kill();
    game.cleanup();
    gsap.set([boat, flags, cargo, bale], { clearProps: 'all' });
  };
}
