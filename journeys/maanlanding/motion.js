import { setupGame } from '../../game.js';
import { START, GATES, INVITE } from './art.js';

export function animate({ gsap, q, alive, svg, container }) {
  const [ship] = q('.lander-trip'), [shadow] = q('.craft-shadow');
  const [guide] = q('.flight-guide'), [gate] = q('.gate-mark');
  const [path] = q('.flight-path'), [dot] = q('.flight-dot');
  const [flame] = q('.motor-glow'), [walker] = q('.first-step');
  const position = { ...START };
  let stage = 0, mode = 'idle', run, tip = START.x;
  const game = setupGame({
    svg, container, gsap, q, alive, start: INVITE,
    help: 'Klik of gebruik Tab. Druk op de spatiebalk als de stip tussen de haakjes staat. Escape stopt het spel.',
    keys: [' '], onStart: start, onStop: idle,
    onKey: (_, down) => {
      if (!down) return;
      if (mode === 'landed') start();
      else if (mode === 'aim') choose();
    },
  });

  function draw() {
    ship.setAttribute('transform', `translate(${position.x - START.x} ${position.y - START.y})`);
    shadow.setAttribute('cx', position.x);
    shadow.setAttribute('rx', 50 + (position.y - START.y) * .14);
    shadow.setAttribute('opacity', .16 + (position.y - START.y) * .0014);
  }

  function reset() {
    run?.kill();
    game.cue(false);
    guide.setAttribute('opacity', 0);
    walker.setAttribute('opacity', 0);
    flame.setAttribute('visibility', 'visible');
    Object.assign(position, START);
    draw();
    stage = 0;
  }

  function idle() {
    reset();
    mode = 'idle';
    game.say(INVITE);
    run = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 1.4 })
      .to(position, { x: 303, y: 354, duration: 7, ease: 'sine.inOut', onUpdate: draw })
      .to(position, { x: 373, y: 395, duration: 6, ease: 'sine.inOut', onUpdate: draw });
  }

  function start() {
    reset();
    aim();
  }

  function aim() {
    if (!alive()) return;
    mode = 'aim';
    const target = GATES[stage], sweep = { distance: 0 };
    guide.setAttribute('opacity', 1);
    gate.setAttribute('transform', `translate(${target.x} ${target.y})`);
    const r = target.radius;
    q('.gate-fill')[0].setAttribute('x', -r);
    q('.gate-fill')[0].setAttribute('width', 2 * r);
    q('.gate-ends')[0].setAttribute('d', `M${8-r} -12h-8v24h8M${r-8} -12h8v24h-8`);
    game.say(['Kies je koers · spatie als de stip tussen de haakjes staat',
      'Langs de krater · spatie tussen de haakjes',
      'De laatste meters · kies de vlakke landingsplek'][stage]);
    const update = () => {
      tip = 145 + 430 * (stage === 1 ? 1 - sweep.distance : sweep.distance);
      path.setAttribute('d', `M${position.x} ${position.y} Q${position.x} ${target.y} ${tip} ${target.y}`);
      dot.setAttribute('cx', tip);
      dot.setAttribute('cy', target.y);
      game.cue(Math.abs(tip - target.x) < r * .55);
    };
    update();
    run = gsap.timeline({ onComplete: () => retry('De opening kwam voorbij. Probeer dezelfde koers nog eens.') })
      .to(sweep, { distance: 1, duration: 6.5 - stage * .55, ease: 'none', onUpdate: update });
  }

  function retry(hint) {
    if (!alive()) return;
    mode = 'retry';
    game.cue(false);
    game.say(hint);
    run = gsap.delayedCall(1.7, aim);
  }

  function choose() {
    const target = GATES[stage];
    run.kill();
    if (Math.abs(tip - target.x) > target.radius) {
      retry('Nog even zweven. Kies de stip binnen de twee haakjes.');
      return;
    }
    game.cue(false);
    mode = 'flying';
    game.say(['Koers vast. De afdaling begint!', 'Voorbij de krater. Nog één stukje!', 'Landingskoers vast. Rustig zakken…'][stage]);
    game.tone(280, .12, .035);
    const from = { ...position }, end = tip, flight = { t: 0 };
    run = gsap.timeline({ onComplete: () => {
      if (!alive()) return;
      stage++;
      if (stage < GATES.length) aim();
      else {
        mode = 'landed';
        flame.setAttribute('visibility', 'hidden');
        run = gsap.to(walker, { attr: { opacity: 1 }, duration: 1 });
        game.say('Zacht geland! De eerste stap. Spatie voor een nieuwe vlucht.');
      }
    } }).to(guide, { attr: { opacity: 0 }, duration: .45 })
      .to(flight, { t: 1, duration: 2.3, ease: 'sine.inOut', onUpdate: () => {
        position.x = from.x + (end - from.x) * flight.t ** 2;
        position.y = target.y - (target.y - from.y) * (1 - flight.t) ** 2;
        draw();
      } }, 0);
  }

  gsap.to(flame, { opacity: .25, duration: .85, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  q('.radio-wave').forEach((wave, i) => {
    gsap.fromTo(wave, { opacity: .08 }, { opacity: .65, duration: 2, delay: i * .45, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
  idle();
  return () => {
    reset();
    game.cleanup();
    ship.removeAttribute('transform');
  };
}
