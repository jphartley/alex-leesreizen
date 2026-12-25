# The shared kit: rules and reviews

The kit is `art-kit.js` (palette, scenery helpers, figures) and `game.js` (game plumbing and motion helpers). It exists to save effort on things journeys really share. It must not decide what a journey looks like.

## Fit first

- **Design the scene from the text, before looking at the kit.** Decide what each illustration should show for this story. Only then check whether a kit piece fits that picture.
- **Use a kit piece only when it is what you would have drawn anyway.** A cloud is a cloud. But don't put the adventurer in a story about Suriname or tea, a princess where the text has none, or a sparkle where the scene doesn't need one, just because they exist.
- **Draw new things freely.** Most of each journey's art should still be its own. If a kit piece almost fits, draw your own version in the journey rather than bending the story to it, and note it in the log below.
- **Keep journeys distinct.** If a new journey starts to look like the last one (same figure, same layout, same props), change it.
- The house style (warm paper, muted greens, flat shapes) is the one thing every journey shares; that comes from the palette, not from reusing figures.

## Review every three journeys

The kit is reviewed after every third new journey, with `/kit-review` (`.agents/skills/kit-review/SKILL.md`). It is a separate step once the journey is committed, so it never holds up a journey.

Once a review is due, every new journey ends with a reminder to run it, until a review has been done. Skipping is fine: the reminder simply comes back after the next journey.

**Last review:** journey 32. **Next review due:** journey 35.

## Log

At the end of each new journey, add one line: which kit pieces it used, what it had to draw itself that felt shareable, and any friction. Write "nothing to note" if so.

- 33 `pasta`: used `C`, `frame`, `label`, `sparkle`, `heart`, `cloud`, `burst`, `hintBar`, `setupGame` and `burstAt`. Drew its own pasta press, bronze die, six pasta shapes, bowl, pot, ship and a camel (a near-copy of the `ruiters` pack camel; a third camel would make it worth sharing). The game needs arrows as well as space, so `npm run play` only presses space on the cue; the wrong-shape and arrow paths were checked with a one-off script.
- 34 `miklagard`: used `frame`, `cloud`, `label`, `heart`, `hintBar` and `setupGame`. Drew a river chart, two views of a wooden boat, a boatbuilder and a Byzantine harbour. The game uses direction keys between space presses, so the full voyage needs a multi-key playtest.
- 35 `sinterklaas`: used `C`, `frame`, `label`, `sparkle`, `heart`, `cloud`, `burst`, `strip`, `hintBar`, `setupGame`, `burstAt` and `scrollLayer`. `strip()` with `scrollLayer()` fitted the scrolling town exactly (two layers at different speeds). Drew its own stepped-gable houses with a matching `roofY()` for collisions, Sinterklaas on a horse (a third horse after `ruiters` and `zelda-mythen`, again in a different style), a sleigh with reindeer, the Befana, Ded Moroz and a small present. Nothing to note on friction.
- 36 `kerstlicht`: used `C`, `backdrop`, `label`, `sparkle` and `heart`. No game. Added six shared motion classes to `styles.css` for chapter art (`m-spin`, `m-pulse`, `m-flicker`, `m-rise`, `m-fall`, `m-glint`), because the chapters needed turning sun rays, flames, sparks, falling snow and a coin shine that the old six couldn't do. Drew its own swing with a child seen from the side (rotated with `svgOrigin`), a robin, a snowman, a farmhouse with fairy lights, a decorated fir, lanterns, a village with a turning windmill, Stonehenge with medallions for Saturnalia and Yule, a Sol Invictus coin, calendar sheets, an open codex with an oil lamp, a year wheel (two offset circles with `evenodd` make a band of varying width) and a cosy window with a Christmas tree and a cat. Shareable candidates for the next review: a sun with a turning ray ring, a five-pointed star, a four-pointed glint, a flame and a snowflake, which several journeys draw for themselves. Friction: the `m-*` classes set a CSS transform and some set opacity, so an element with its own `transform` or `opacity` attribute needs a wrapping group (now noted in the new-journey skill).

## Past reviews

- After 23: created `art-kit.js`, `game.js` and `npm run play` from the code journeys 20–23 had in common.
- After 26 (journeys 24–26): no kit piece was worked around, and no kit figure was used where the story didn't call for it. Added `frame` and `SKINS` to `art-kit.js` (from 8 journeys' chapter wrappers and the constitution and Magic Bus skin tones), a warning in `npm run check` for SVG classes that `styles.css` also styles, and a note on setting GSAP transform origins up front in the journey-game skill. Left alone: a shared plain person, palms and the Dutch flag (they differ on purpose per story, or appear only twice).
- After 29 (journeys 27–29): no kit piece was worked around, and no kit figure was used where the story didn't call for it. Added `palm` to `art-kit.js` (from `apenkoning` and `taklamakan`, which had near-identical copies); `apenkoning` and `taklamakan` now use it, while `anton-de-kom` and `keti-koti` keep their own thicker-trunked palms. Left alone: the camel, explorer, dead poplar, shrub and dune ripples (one journey each), the two different monkeys (`rishikesh`, `apenkoning`), and the older journeys' own copies of `sparkle`, `label`, `heart` and `cloud`.
- After 32 (journeys 30–32): no kit piece was worked around, and no kit figure was used where the story didn't call for it. `hintBar()` now defaults to y 624, because 662 sat under the hero caption on the journey home; the five games drawn around 662 (`zelda-tijdlijn`, `sanskriet`, `magic-bus`, `rishikesh`, `uit-afrika`) pass it explicitly, since 624 would cover their figures. Added `strip()` to `art-kit.js` and `scrollLayer()` to `game.js` for side-scrolling backgrounds (from `magic-bus`, `uit-afrika` and `ruiters`; only `ruiters` uses them, the other two keep their own code). Left alone: the horse (`ruiters`, and a static one in `zelda-mythen`), the camel (`taklamakan`, `ruiters`, different styles), and the goat, cup, ger, target and arrow (one journey each).
