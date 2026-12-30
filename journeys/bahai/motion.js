// De tuinen van Haifa hero choreography. The gardens come to life: water runs down the channels beside
// the stairs towards the shrine, fountains play, cypresses and palms sway, the sun breathes over the
// sea and the water shimmers, ships drift, clouds pass and gulls glide across. Now and then evening
// falls: a shine runs over the golden dome, the lamps along the stairs light up one terrace after
// another, from the top of the mountain down to the shrine, and the dome glows.
// Runs inside animateScene() from /motion.js.
export function animate({ gsap, q, random, alive }) {
  gsap.from(q('.layer'), { y: 24, opacity: .3, duration: 1.8, stagger: .15, ease: 'power2.out' });

  // The sky and the sea.
  gsap.fromTo(q('.sun-glow'), { scale: 1, opacity: .8 }, { scale: 1.1, opacity: 1, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%' });
  q('.shimmer').forEach(s => gsap.to(s, { opacity: .15, duration: random(1.2, 2.6), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: random(0, 2) }));
  q('.drift').forEach((c, i) => gsap.fromTo(c, { x: -24 }, { x: 30, duration: random(28, 40), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * 8));
  q('.ship').forEach((s, i) => {
    gsap.fromTo(s, { x: -16 }, { x: 16, duration: 36 + i * 10, ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * 9);
    gsap.to(s, { y: 1.2, duration: random(2, 3), ease: 'sine.inOut', repeat: -1, yoyo: true });
  });
  q('.gull').forEach((g, i) => {
    gsap.fromTo(g, { x: -40, y: 0 }, { x: 300, y: -30, duration: random(34, 46), ease: 'none', repeat: -1, delay: i * 4 }).progress(random(0, .6));
    gsap.set(g.firstElementChild, { transformOrigin: '50% 100%' });
    gsap.to(g.firstElementChild, { scaleY: .4, duration: .45, ease: 'sine.inOut', repeat: -1, yoyo: true, repeatDelay: random(.4, 1.6) });
  });

  // The gardens: swaying trees, flowing water and playing fountains.
  q('.cypress').forEach(c => gsap.fromTo(c, { rotation: -1.4 }, { rotation: 1.4, duration: random(3.5, 5.5), ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 100%' }).seek(random(0, 3)));
  q('.palm').forEach(c => gsap.fromTo(c, { rotation: -2 }, { rotation: 2, duration: random(4, 6), ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 100%' }));
  gsap.to(q('.flow'), { attr: { 'stroke-dashoffset': 24 }, duration: 1.4, ease: 'none', repeat: -1 });
  q('.jet').forEach(j => gsap.fromTo(j, { scaleY: .7 }, { scaleY: 1.15, duration: random(.6, 1), ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 100%' }));

  // Evening falls for a moment.
  const lamps = q('.lamp'), glows = q('.lamp-glow'), [dome] = q('.dome-glow'), [glint] = q('.dome-glint');
  gsap.set(dome, { transformOrigin: '50% 50%' });
  const evening = () => {
    if (!alive()) return;
    gsap.timeline({ onComplete: () => gsap.delayedCall(random(14, 20), evening) })
      .fromTo(glint, { opacity: 0, x: -4 }, { opacity: .9, x: 5, duration: 1.2, ease: 'sine.inOut' }, 0)
      .to(glint, { opacity: 0, duration: .8 }, 1.2)
      .to(lamps, { opacity: 1, duration: .5, stagger: { each: .18, from: 'end' } }, .4)
      .to(glows, { opacity: .7, duration: .5, stagger: { each: .18, from: 'end' } }, .4)
      .fromTo(dome, { opacity: 0, scale: .8 }, { opacity: .75, scale: 1.12, duration: 1.4, ease: 'sine.out' }, 1.5)
      .to(lamps, { opacity: .35, duration: 1.6, stagger: { each: .1, from: 'end' } }, 4.2)
      .to(glows, { opacity: 0, duration: 1.6, stagger: { each: .1, from: 'end' } }, 4.2)
      .to(dome, { opacity: 0, duration: 2 }, 4.4);
  };
  gsap.delayedCall(3.5, evening);
}
