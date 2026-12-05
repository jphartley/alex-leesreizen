// De reis van de apenkoning hero choreography: Hanuman floats on his leap towards the sun, the sun glows
// and slowly turns its rays, the sea glitters and the palms on Lanka sway. Now and then Hanuman springs a
// little higher and the dotted path lights up. Runs inside animateScene() from /motion.js.
export function animate({ gsap, q, random, alive }) {
  gsap.from(q('.layer'), { y: 24, opacity: .3, duration: 1.8, stagger: .2, ease: 'power2.out' });
  gsap.fromTo(q('.sun-glow'), { scale: 1, opacity: .35 }, { scale: 1.25, opacity: .12, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  gsap.to(q('.sun-rays'), { rotation: 360, duration: 120, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
  q('.cloud').forEach((c, i) => gsap.fromTo(c, { x: -18 }, { x: 24, duration: random(18, 26), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * 4));
  gsap.fromTo(q('.waves'), { x: -14 }, { x: 14, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.fromTo(q('.waves-back'), { x: 12 }, { x: -12, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.glitter').forEach((g, i) => {
    gsap.set(g, { transformOrigin: '50% 50%' });
    gsap.fromTo(g, { scaleX: .85, opacity: .5 }, { scaleX: 1.1, opacity: 1, duration: random(2.4, 3.6), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * .7);
  });

  // The dotted path crawls forward, like footprints in the sky.
  gsap.to(q('.arc'), { strokeDashoffset: -60, duration: 4, ease: 'none', repeat: -1 });

  // Palms on Lanka sway from their base.
  const palms = q('.palm');
  gsap.set(palms, { transformOrigin: '50% 100%' });
  palms.forEach(t => gsap.fromTo(t, { rotation: -2 }, { rotation: 2, duration: random(4, 6), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(random(0, 4)));

  // Hanuman hovers: a slow bob and a gentle tilt, and his tail swishes.
  gsap.set(q('.bob'), { transformOrigin: '50% 50%' });
  gsap.fromTo(q('.bob'), { y: -7, rotation: -2 }, { y: 7, rotation: 2, duration: 3.2, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.set(q('.tail'), { transformOrigin: '100% 100%' });
  gsap.fromTo(q('.tail'), { rotation: -6 }, { rotation: 8, duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true });

  q('.bird').forEach(bird => {
    gsap.set(bird, { transformOrigin: '50% 50%' });
    const flap = () => alive() && gsap.to(bird, { scaleY: .45, duration: .16, repeat: 3, yoyo: true, ease: 'sine.inOut', onComplete: () => gsap.delayedCall(random(3, 8), flap) });
    gsap.delayedCall(random(1, 4), flap);
  });
  gsap.fromTo(q('.birds'), { x: -30, y: 0 }, { x: 80, y: -16, duration: 28, ease: 'sine.inOut', repeat: -1, yoyo: true });

  // The leap: now and then Hanuman springs a little higher towards the sun, the rays flare and he settles back.
  const spring = () => {
    if (!alive()) return;
    const tl = gsap.timeline({ onComplete: () => gsap.delayedCall(random(10, 18), spring) });
    tl.to(q('.leap'), { x: 36, y: -34, duration: 1.3, ease: 'power2.out' }, 0)
      .to(q('.leap'), { x: 0, y: 0, duration: 3, ease: 'sine.inOut' }, 1.3)
      .to(q('.sun-glow'), { opacity: .5, duration: 1.2, ease: 'sine.out' }, 0)
      .to(q('.arc'), { opacity: 1, duration: 1, ease: 'sine.out' }, 0)
      .to(q('.arc'), { opacity: .7, duration: 2.5, ease: 'sine.inOut' }, 1.5);
  };
  gsap.delayedCall(4, spring);
}
