// Het terugkerende licht hero choreography: the child swings and hangs still for a moment at each end
// of the swing, like the sun at the solstice. Stars twinkle, snow drifts down, the farmhouse windows
// glow and smoke rises. Now and then the light returns: rays open around the low sun and glints run
// over the snow. Runs inside animateScene() from /motion.js.
export function animate({ gsap, q, random, alive }) {
  gsap.from(q('.layer'), { y: 24, opacity: .3, duration: 1.8, stagger: .2, ease: 'power2.out' });
  gsap.fromTo(q('.sun-glow'), { scale: 1, opacity: .35 }, { scale: 1.25, opacity: .15, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });

  // The swing: sine easing slows it to a near stop at both ends, the moment the text compares to the sun.
  gsap.fromTo(q('.swing'), { rotation: -16 }, { rotation: 16, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true, svgOrigin: '258 365' });
  gsap.set(q('.scarf-tail'), { transformOrigin: '100% 50%' });
  gsap.fromTo(q('.scarf-tail'), { rotation: -8 }, { rotation: 8, duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true });

  q('.star-dot').forEach(s => gsap.fromTo(s, { opacity: .25 }, { opacity: .9, duration: random(1.8, 3.6), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: random(0, 3) }));
  gsap.fromTo(q('.lit'), { opacity: .82 }, { opacity: 1, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.puff').forEach((puff, i) => gsap.fromTo(puff, { x: 0, y: 0, scale: .7, opacity: .6 }, { x: 16, y: -40, scale: 1.4, opacity: 0, duration: 6, ease: 'sine.out', repeat: -1, delay: i * 2, transformOrigin: '50% 50%' }));

  // Snowflakes fall a little way, fading in and out so the loop never jumps.
  q('.flake').forEach(flake => {
    const d = random(9, 15);
    const tl = gsap.timeline({ repeat: -1 });
    tl.fromTo(flake, { y: -40 }, { y: 80, duration: d, ease: 'none' }, 0)
      .fromTo(flake, { opacity: 0 }, { opacity: .85, duration: d * .2 }, 0)
      .to(flake, { opacity: 0, duration: d * .2 }, d * .8);
    tl.progress(random(0, 1));
    gsap.fromTo(flake, { x: -8 }, { x: 8, duration: random(2.5, 4), ease: 'sine.inOut', repeat: -1, yoyo: true });
  });

  // The light returns: rays open around the sun, the glow swells and glints run over the snow.
  const [rays] = q('.sun-rays');
  gsap.set(rays, { transformOrigin: '50% 50%' });
  const light = () => {
    if (!alive()) return;
    const tl = gsap.timeline({ onComplete: () => gsap.delayedCall(random(12, 20), light) });
    tl.fromTo(rays, { opacity: 0, scale: .8, rotation: 0 }, { opacity: .75, scale: 1, rotation: 8, duration: 2.2, ease: 'sine.out' }, 0)
      .to(rays, { opacity: 0, rotation: 14, duration: 2.6, ease: 'sine.in' }, 2.6)
      .fromTo(q('.glint'), { opacity: 0, x: -30 }, { opacity: .9, x: 0, duration: 1.4, stagger: .3, ease: 'sine.out' }, .8)
      .to(q('.glint'), { opacity: 0, x: 30, duration: 1.8, stagger: .3, ease: 'sine.in' }, 2.6);
  };
  gsap.delayedCall(4, light);
}
