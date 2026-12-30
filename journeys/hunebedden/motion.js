// Hunebedden en Stonehenge hero choreography. Morning rises behind the distant stone circle, hearth
// smoke curls up from the timber-and-daub longhouses, clouds and birds drift across the valley, and a
// gentle breeze stirs the ripening wheat, birch trees and heathland grass. Every now and then the sun
// brightens through the stone arches on the horizon and casts a warm golden gleam across the mossy
// capstones of the hunebed in the foreground.
// Runs inside animateScene() from /motion.js.
export function animate({ gsap, q, random, alive }) {
  gsap.from(q('.hb-layer'), { y: 20, opacity: .35, duration: 1.7, stagger: .16, ease: 'power2.out' });

  // Morning sun halo and drifting clouds.
  gsap.fromTo(q('.hb-sun'), { scale: .96, opacity: .82 }, {
    scale: 1.08, opacity: 1, duration: 6.5, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%',
  });
  q('.hb-cloud').forEach((c, i) => {
    gsap.fromTo(c, { x: -22 }, { x: 26, duration: random(26, 38), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * 7);
  });

  // Gliding birds with soft wingbeats.
  q('.hb-bird').forEach((b, i) => {
    gsap.fromTo(b, { x: -40, y: 0 }, { x: 240, y: -22, duration: random(30, 42), ease: 'none', repeat: -1, delay: i * 4 }).progress(random(0, .6));
    if (b.firstElementChild) {
      gsap.set(b.firstElementChild, { transformOrigin: '50% 100%' });
      gsap.to(b.firstElementChild, { scaleY: .4, duration: .48, ease: 'sine.inOut', repeat: -1, yoyo: true, repeatDelay: random(.4, 1.4) });
    }
  });

  // Rising hearth smoke from the Neolithic longhouses.
  q('.hb-puff').forEach((p, i) => {
    gsap.fromTo(p, { y: 8, x: 0, scale: .65, opacity: 0 }, {
      y: -26, x: -10 - (i % 3) * 3, scale: 1.35, opacity: .55,
      duration: 4.6, ease: 'sine.out', repeat: -1, delay: (i % 4) * 1.15,
      onRepeat() { gsap.set(p, { opacity: 0 }); },
    });
    gsap.to(p, { opacity: 0, duration: 1.4, repeat: -1, repeatDelay: 3.2, delay: 3.2 + (i % 4) * 1.15 });
  });

  // Gentle breeze through the grain field, silver birches and heathland tufts.
  q('.hb-wheat').forEach((w, i) => {
    gsap.set(w, { transformOrigin: '50% 100%' });
    gsap.fromTo(w, { rotation: -3 }, { rotation: 4.5, duration: random(2.6, 3.8), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * .18);
  });
  q('.hb-tree').forEach((t, i) => {
    gsap.set(t, { transformOrigin: '50% 100%' });
    gsap.fromTo(t, { rotation: -1.1 }, { rotation: 1.1, duration: 5 + i * .8, ease: 'sine.inOut', repeat: -1, yoyo: true });
  });
  q('.hb-tuft').forEach((t, i) => {
    gsap.set(t, { transformOrigin: '50% 100%' });
    gsap.fromTo(t, { rotation: -2.5 }, { rotation: 2.5, duration: random(3.2, 4.6), ease: 'sine.inOut', repeat: -1, yoyo: true }).seek(i * .9);
  });

  // Coordinated moment: a solstice sunbeam brightens through the horizon trilithons and gleams on the hunebed.
  const [beam] = q('.hb-beam'), gleams = q('.hb-gleam');
  const sunbeam = () => {
    if (!alive()) return;
    const tl = gsap.timeline({ onComplete: () => { if (alive()) gsap.delayedCall(random(13, 18), sunbeam); } });
    if (beam) tl.to(beam, { opacity: .82, duration: 1.8, ease: 'sine.inOut' }, 0).to(beam, { opacity: .35, duration: 2.2, ease: 'sine.inOut' }, 3.4);
    if (gleams.length) {
      tl.fromTo(gleams, { opacity: 0, x: -3 }, { opacity: .75, x: 4, duration: 1.4, stagger: .22, ease: 'sine.inOut' }, .8)
        .to(gleams, { opacity: 0, duration: 1.4, stagger: .16, ease: 'sine.out' }, 2.8);
    }
  };
  gsap.delayedCall(3.2, sunbeam);
}
