import { setupGame } from '../../game.js';
import { ledges, startHint } from './art.js';

const instructions = 'Spatie om te springen als de geit op de gele plek staat';
const approachTime = [3.4, 3.1, 2.8];

export function animate({ gsap, q, svg, container, alive }) {
  const [goat] = q('.koffie-geit'), [hearts] = q('.koffie-feest');
  q('.koffie-wolk').forEach((el, i) => gsap.to(el, { x: 25 + i * 6, duration: 12 + i, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  gsap.from(q('.koffie-wolk'), { opacity: .6, duration: 2 });
  gsap.to(q('.koffie-sprong'), { opacity: .7, duration: 2.8, stagger: .45, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  const [sceneBranch] = q('.koffie-tak');
  gsap.set(sceneBranch, { transformOrigin: '20% 85%' });
  gsap.to(sceneBranch, { rotation: 2.8, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  let mode = 'approach', round = 0, elapsed = 0, offset = 0, takeoff = 0;
  const game = setupGame({
    gsap, q, svg, container, alive, start: startHint, keys: [' '],
    help: 'Klik of gebruik Tab. Spring met spatie vanaf de gele plek. Stop met Escape.',
    onStart: () => { reset(); game.say(instructions); },
    onStop: () => { reset(); game.say(startHint); },
    onKey: (_, down) => {
      if (!down || mode !== 'approach') return;
      if (offset >= 5) jump();
      else {
        mode = 'practice';
        elapsed = 0;
        game.cue(false);
        game.say('Een oefensprongetje! Loop nog iets verder naar de gele plek.');
      }
    },
  });
  function reset() {
    mode = 'approach'; round = 0; elapsed = 0; offset = -21;
    hearts.setAttribute('opacity', '0');
    game.cue(false);
  }
  function jump() {
    takeoff = offset; mode = 'jump'; elapsed = 0;
    game.cue(false);
    if (game.focused()) game.tone(392, .15, .035);
  }
  function tick(_, dt) {
    if (!alive() || document.body.classList.contains('calm')) return;
    elapsed += Math.min(dt, 80) / 1000;
    const [baseX, baseY] = ledges[round];
    let x = baseX, y = baseY - 8, tilt = 0;
    if (mode === 'approach') {
      const t = elapsed / approachTime[round];
      offset = -21 + 45 * Math.min(1, t);
      x += offset;
      y -= 3 * Math.abs(Math.sin(t * Math.PI * 8));
      game.cue(game.focused() && offset >= 13);
      if (!game.focused() && t >= 1) jump();
      else if (t > 1.42) {
        mode = 'practice'; elapsed = 0; game.cue(false);
        game.say('De geit neemt een nieuwe aanloop.', instructions);
      }
    } else if (mode === 'practice') {
      const t = Math.min(1, elapsed / 1.1);
      x += offset + (-21 - offset) * t;
      y -= 19 * Math.sin(Math.PI * t);
      if (t === 1) { mode = 'approach'; elapsed = 0; game.say(instructions); }
    } else if (mode === 'jump') {
      const t = Math.min(1, elapsed / 1.5);
      const [nextX, nextY] = ledges[round + 1];
      x += takeoff + (nextX - 21 - baseX - takeoff) * t;
      y += (nextY - baseY) * t - 68 * Math.sin(Math.PI * t);
      tilt = -12 * Math.sin(2 * Math.PI * t);
      if (t === 1) {
        round++; elapsed = 0; offset = -21;
        if (round === ledges.length - 1) {
          mode = 'reward'; hearts.setAttribute('opacity', '1');
          if (game.focused()) {
            game.say('De bessen zijn bereikt! De geit neemt een hapje.');
            game.tune([392, 494, 587]);
          }
        } else {
          mode = 'approach';
          if (game.focused()) game.say(round === 1 ? 'Mooi gesprongen! Op naar de volgende rots.' : 'Nog één sprong naar de koffiebessen!', instructions);
        }
      }
    } else {
      x += -21 + 25 * Math.min(1, elapsed);
      tilt = 3 * Math.sin(elapsed * 5);
      if (elapsed > 4) {
        reset();
        if (game.focused()) game.say('Nog een rondje? ' + instructions);
      }
    }
    goat.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${tilt.toFixed(2)})`);
  }
  gsap.ticker.add(tick);
  return () => { gsap.ticker.remove(tick); game.cleanup(); };
}
