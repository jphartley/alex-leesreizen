// Het terugkerende licht hero choreography. The child swings and hangs still for a moment at each end of
// the swing, like the sun at the solstice, and a puff of breath appears at the front. Around it the
// evening lives: stars twinkle, geese cross the sky, the windmill turns, fairy lights and lanterns glow,
// smoke rises, grass sways and snow falls in two layers. Now and then the light returns: rays open
// around the low sun, a warm glow spreads, light runs over the snow, the robin hops and sings and a
// little snow slides off the branch. Runs inside animateScene() from /motion.js.
export function animate({ gsap, q, random, alive }) {
  gsap.from(q('.layer'), { y: 24, opacity: .3, duration: 1.8, stagger: .15, ease: 'power2.out' });

  // The sun: a breathing halo and a slowly turning ring of rays.
  const [glow] = q('.sun-glow');
  gsap.set([glow, ...q('.ray-ring'), ...q('.sun-rays')], { transformOrigin: '50% 50%' });
  gsap.fromTo(glow, { scale: 1, opacity: .85 }, { scale: 1.12, opacity: 1, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.to(q('.ray-ring'), { rotation: 360, duration: 140, ease: 'none', repeat: -1 });

  // The swing: sine easing slows it to a near stop at both ends. Rotation -16 is the front of the swing.
  gsap.fromTo(q('.swing'), { rotation: -16 }, { rotation: 16, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true, svgOrigin: '258 365' });
  gsap.set(q('.scarf-tail'), { transformOrigin: '100% 50%' });
  gsap.fromTo(q('.scarf-tail'), { rotation: 10 }, { rotation: -10, duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.set(q('.pompom'), { transformOrigin: '50% 100%' });
  gsap.fromTo(q('.pompom'), { rotation: 14 }, { rotation: -14, duration: 2.4, ease: 'sine.inOut', repeat: -1, yoyo: true });
  const [breath] = q('.breath');
  gsap.set(breath, { transformOrigin: '0% 50%' });
  gsap.timeline({ repeat: -1, delay: 4.8, repeatDelay: 3.2 })
    .fromTo(breath, { opacity: 0, scale: .4, x: 0 }, { opacity: .85, scale: 1, x: 4, duration: .6, ease: 'sine.out' })
    .to(breath, { opacity: 0, scale: 1.4, x: 10, duration: 1, ease: 'sine.in' });

  // The sky: stars, the evening star, drifting clouds and a skein of geese.
  q('.star-dot').forEach(s => gsap.to(s, { opacity: .12, duration: random(1.6, 3.4), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: random(0, 3) }));
  gsap.fromTo(q('.venus'), { scale: .8, opacity: .75 }, { scale: 1.15, opacity: 1, duration: 2.2, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  q('.cloudlet').forEach((c, i) => gsap.fromTo(c, { x: -20 }, { x: 26, duration: random(26, 36), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * 6));
  gsap.fromTo(q('.geese'), { x: 0, y: 0 }, { x: 900, y: -40, duration: 55, ease: 'none', repeat: -1, repeatDelay: 12, delay: 1 });
  q('.goose').forEach(g => { gsap.set(g, { transformOrigin: '50% 50%' }); gsap.to(g, { scaleY: .3, duration: .35, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: random(0, .4) }); });

  // The village: the windmill turns and windows glimmer.
  gsap.set(q('.sails'), { transformOrigin: '50% 50%' });
  gsap.to(q('.sails'), { rotation: 360, duration: 36, ease: 'none', repeat: -1 });
  q('.village-light').forEach(v => gsap.to(v, { opacity: .4, duration: random(1.5, 4), repeat: -1, yoyo: true, ease: 'sine.inOut', delay: random(0, 3) }));

  // The farm: fairy lights in a gentle chase, glowing windows, flickering lanterns, a star and smoke.
  q('.fairy').forEach((f, i) => gsap.fromTo(f, { opacity: .3 }, { opacity: 1, duration: .8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: (i % 4) * .4 }));
  gsap.fromTo(q('.lit'), { opacity: .75 }, { opacity: 1, duration: 2.6, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.lantern-glow').forEach(l => {
    gsap.set(l, { transformOrigin: '50% 50%' });
    const flick = () => alive() && gsap.to(l, { opacity: random(.6, 1), scale: random(.88, 1.12), duration: random(.15, .45), ease: 'sine.inOut', onComplete: flick });
    flick();
  });
  q('.flicker').forEach(f => gsap.fromTo(f, { scaleY: .85, scaleX: 1.05 }, { scaleY: 1.15, scaleX: .92, duration: random(.3, .6), repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 100%' }));
  gsap.fromTo(q('.tree-star-glow'), { scale: .8, opacity: .6 }, { scale: 1.3, opacity: 1, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 50%' });
  q('.puff').forEach((puff, i) => gsap.fromTo(puff, { x: 0, y: 0, scale: .6, opacity: .65 }, { x: 18, y: -46, scale: 1.5, opacity: 0, duration: 7, ease: 'sine.out', repeat: -1, delay: i * 1.4, transformOrigin: '50% 50%' }));

  // The snow: grass sways, glints sparkle, and flakes fall in a far and a near layer.
  q('.grass').forEach(g => gsap.fromTo(g, { rotation: -3 }, { rotation: 3, duration: random(3, 5), repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 100%' }).seek(random(0, 3)));
  q('.snow-glint').forEach(g => { gsap.set(g, { transformOrigin: '50% 50%' }); gsap.fromTo(g, { opacity: 0, scale: .4 }, { opacity: .95, scale: 1, duration: .5, repeat: -1, yoyo: true, repeatDelay: random(2, 6), delay: random(0, 6), ease: 'sine.inOut' }); });
  const fall = (cls, [d0, d1], dist) => q(cls).forEach(f => {
    const d = random(d0, d1), tl = gsap.timeline({ repeat: -1 });
    tl.fromTo(f, { y: -30 }, { y: dist, duration: d, ease: 'none' }, 0)
      .fromTo(f, { opacity: 0 }, { opacity: .9, duration: d * .15 }, 0)
      .to(f, { opacity: 0, duration: d * .2 }, d * .8);
    tl.progress(random(0, 1));
    gsap.fromTo(f, { x: -10 }, { x: 10, duration: random(2.5, 4.5), ease: 'sine.inOut', repeat: -1, yoyo: true });
  });
  fall('.flake', [14, 22], 220);
  fall('.flake-big', [8, 13], 300);

  // The robin breathes and now and then looks around.
  const [robin] = q('.robin'), [head] = q('.robin-head');
  gsap.set(robin, { transformOrigin: '50% 100%' });
  gsap.set(head, { transformOrigin: '30% 80%' });
  gsap.fromTo(robin, { scaleY: 1 }, { scaleY: .95, duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true });
  const look = () => {
    if (!alive()) return;
    gsap.timeline({ onComplete: () => gsap.delayedCall(random(3, 7), look) })
      .to(head, { rotation: random(-18, 14), duration: .25, ease: 'power2.out' })
      .to(head, { rotation: 0, duration: .35, delay: random(.4, 1.2), ease: 'sine.inOut' });
  };
  gsap.delayedCall(2, look);

  // The light returns.
  const [rays] = q('.sun-rays'), [warmth] = q('.warmth'), [clump] = q('.clump'), notes = q('.note'), shines = q('.shine');
  const light = () => {
    if (!alive()) return;
    gsap.timeline({ onComplete: () => gsap.delayedCall(random(12, 18), light) })
      .fromTo(rays, { opacity: 0, scale: .7, rotation: 0 }, { opacity: .8, scale: 1, rotation: 10, duration: 2.2, ease: 'sine.out' }, 0)
      .to(rays, { opacity: 0, rotation: 18, duration: 2.8, ease: 'sine.in' }, 2.6)
      .fromTo(warmth, { opacity: 0 }, { opacity: .9, duration: 2, ease: 'sine.inOut' }, 0)
      .to(warmth, { opacity: 0, duration: 3, ease: 'sine.inOut' }, 2.8)
      .fromTo(shines, { opacity: 0, x: -30 }, { opacity: .9, x: 0, duration: 1.4, stagger: .25, ease: 'sine.out' }, .8)
      .to(shines, { opacity: 0, x: 30, duration: 1.8, stagger: .25, ease: 'sine.in' }, 2.6)
      .to(robin, { y: -7, duration: .18, ease: 'power2.out', yoyo: true, repeat: 3 }, 1)
      .fromTo(notes, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 4, y: -10, duration: .8, stagger: .35, ease: 'sine.out' }, 1.3)
      .to(notes, { opacity: 0, x: 10, y: -22, duration: 1, stagger: .35, ease: 'sine.in' }, 2.1)
      .fromTo(clump, { opacity: 0, y: 0 }, { opacity: 1, duration: .2 }, 1.6)
      .to(clump, { y: 172, duration: 1.1, ease: 'power2.in' }, 1.7)
      .to(clump, { opacity: 0, duration: .3 }, 2.8);
  };
  gsap.delayedCall(4, light);
}
