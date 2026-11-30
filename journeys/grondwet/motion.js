// De Grondwet hero choreography: the flag on the Ridderzaal waves, swans drift on the Hofvijver and the
// fountain plays. Now and then a breeze crosses the pond: glints run over the water, the fountain leaps,
// the island trees and tulips bend. Runs inside animateScene() from /motion.js.
export function animate({ gsap, q, random, alive }) {
  gsap.from(q('.layer'), { y: 24, opacity: .3, duration: 1.8, stagger: .2, ease: 'power2.out' });
  gsap.fromTo(q('.sun-glow'), { scale: 1, opacity: .4 }, { scale: 1.3, opacity: .12, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  q('.cloud').forEach((c, i) => gsap.fromTo(c, { x: -18 }, { x: 24, duration: random(18, 26), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * 4));
  gsap.fromTo(q('.ripples'), { x: -14 }, { x: 14, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.fromTo(q('.ripples-back'), { x: 12 }, { x: -12, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true });
  gsap.set(q('.flag'), { transformOrigin: '0% 50%' });
  gsap.fromTo(q('.flag'), { scaleX: 1, skewY: 0 }, { scaleX: .9, skewY: 4, duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true });

  // The fountain breathes; the spray grows from its base.
  const [spray] = q('.spray');
  gsap.set(spray, { transformOrigin: '50% 100%' });
  gsap.fromTo(spray, { scaleY: .92, opacity: .85 }, { scaleY: 1.04, opacity: 1, duration: 1.6, ease: 'sine.inOut', repeat: -1, yoyo: true });

  // Swans bob and glide slowly to and fro.
  q('.swan').forEach((swan, i) => {
    gsap.fromTo(swan, { y: 0 }, { y: 3, duration: random(2.4, 3.2), ease: 'sine.inOut', repeat: -1, yoyo: true });
    gsap.to(swan, { x: i ? -50 : 60, duration: random(26, 34), ease: 'sine.inOut', repeat: -1, yoyo: true });
  });

  gsap.to(q('.birds'), { motionPath: { path: [{ x: 60, y: -12 }, { x: 130, y: 6 }, { x: 200, y: -8 }], curviness: 1.2 }, duration: 30, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.bird').forEach(bird => {
    gsap.set(bird, { transformOrigin: '50% 50%' });
    const flap = () => alive() && gsap.to(bird, { scaleY: .45, duration: .16, repeat: 3, yoyo: true, ease: 'sine.inOut', onComplete: () => gsap.delayedCall(random(3, 8), flap) });
    gsap.delayedCall(random(1, 4), flap);
  });

  const tulips = q('.tulip'), [trees] = q('.island-tree');
  gsap.set([...tulips, trees], { transformOrigin: '50% 100%' });
  tulips.forEach(t => gsap.fromTo(t, { rotation: -2 }, { rotation: 2, duration: random(4, 6), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(random(0, 4)));

  // The lamp by the water glows softly on and off, like a lamp that has just been lit.
  gsap.to(q('.lamp-glow'), { opacity: .55, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 2 });

  // The breeze: glints run over the pond, the fountain leaps and the trees and tulips bend (skewX layers
  // on top of the idle rotation).
  const breeze = () => {
    if (!alive()) return;
    const tl = gsap.timeline({ onComplete: () => gsap.delayedCall(random(10, 18), breeze) });
    tl.fromTo(q('.glint'), { x: 0 }, { x: 1000, duration: 5.5, ease: 'sine.inOut', stagger: .4 }, 0)
      .fromTo(q('.glint'), { opacity: 0 }, { opacity: .7, duration: 1.5 }, 0)
      .to(q('.glint'), { opacity: 0, duration: 1.5 }, 3.8)
      .to(spray, { scaleX: 1.15, duration: .8, ease: 'sine.out' }, 1)
      .to(spray, { scaleX: 1, duration: 2.2, ease: 'elastic.out(1, 0.5)' }, 1.8)
      .to(trees, { skewX: -4, duration: 1, ease: 'sine.out' }, .6)
      .to(trees, { skewX: 0, duration: 2.4, ease: 'elastic.out(1, 0.5)' }, 1.6);
    tulips.forEach((t, i) => tl.to(t, { skewX: -8, duration: .8, ease: 'sine.out' }, 1.2 + i * .1)
      .to(t, { skewX: 0, duration: 2.2, ease: 'elastic.out(1, 0.5)' }, 2 + i * .1));
  };
  gsap.delayedCall(3, breeze);
}
