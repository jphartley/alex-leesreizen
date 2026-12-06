// Taklamakan hero choreography: the sun glows, clouds drift, the caravan sways along the dune, and now and
// then a gust lifts sand from the dune crests. Runs inside animateScene() from /motion.js.
export function animate({ gsap, q, random, alive }) {
  gsap.from(q('.layer'), { y: 24, opacity: .3, duration: 1.8, stagger: .2, ease: 'power2.out' });
  gsap.fromTo(q('.sun-glow'), { scale: 1, opacity: .4 }, { scale: 1.3, opacity: .12, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  gsap.to(q('.sun-rays'), { rotation: 360, duration: 120, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
  gsap.fromTo(q('.cloud'), { x: -16 }, { x: 22, duration: 20, ease: 'sine.inOut', repeat: -1, yoyo: true });

  // The caravan drifts slowly along the dune; every camel sways at its own pace.
  gsap.fromTo(q('.caravan'), { x: -26 }, { x: 40, duration: 36, ease: 'sine.inOut', repeat: -1, yoyo: true });
  q('.camel-bob').forEach(camel => gsap.fromTo(camel, { y: 0, rotation: -.8 }, { y: -3, rotation: .8, duration: random(1.6, 2.2), ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 100%' }).seek(random(0, 2)));

  // Sand streaks slide sideways and fade, looping softly.
  q('.sand-wisp').forEach(wisp => {
    const drift = () => alive() && gsap.fromTo(wisp, { x: 0, opacity: 0 }, { x: random(50, 90), opacity: .9, duration: random(2.5, 4), ease: 'sine.inOut', yoyo: true, repeat: 1, onComplete: () => gsap.delayedCall(random(1, 4), drift) });
    gsap.delayedCall(random(0, 3), drift);
  });

  // The gust: the dune tops shift a little and the sand streaks race across the picture.
  const gust = () => {
    if (!alive()) return;
    const tl = gsap.timeline({ onComplete: () => gsap.delayedCall(random(10, 18), gust) });
    tl.to(q('.sand-wisp'), { x: '+=140', opacity: .95, duration: 3, ease: 'sine.inOut', stagger: .25 }, 0)
      .to(q('.sand-wisp'), { opacity: 0, duration: 1.5 }, 2.4)
      .fromTo(q('.dune-back'), { x: 0 }, { x: 6, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0);
  };
  gsap.delayedCall(4, gust);
}
