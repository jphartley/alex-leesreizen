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

**Last review:** journey 26. **Next review due:** journey 29.

## Log

At the end of each new journey, add one line: which kit pieces it used, what it had to draw itself that felt shareable, and any friction. Write "nothing to note" if so.

- 27 `rishikesh`: used `C`, `SKINS`, `frame`, `cloud`, `sparkle`, `heart`, `tuft`, `flower`, `hintBar` and `setupGame`; no figures (none fit). Drew its own Beatles (seated, with their instruments), monkey, peacock with a fan, marigold garland, temple tower, suspension bridge, river, seated and yoga people. Shareable maybe: the monkey, the peacock and the garland. Friction: nothing to note; `frame` and `SKINS` fitted as they were.
- 28 `apenkoning`: used `C`, `SKINS`, `backdrop`, `label`, `sparkle`, `heart`, `cloud`, `tuft` and `armPath`; no figures (none fit). Drew its own `monkey()` (side view, with Hanuman and Sun Wukong dressings, three leg poses), the pilgrim monk, a boy with a tail and a girl with a radar, dragon balls and palms. Shareable maybe: the monkey and the palm. Friction: `frame` not needed (chapters use `backdrop` directly, like `grondwet`).
- 29 `taklamakan`: used `C`, `SKINS`, `backdrop`, `label`, `sparkle`, `heart`, `cloud` and `tuft`; no figures (none fit). Drew its own camel (side view, with blanket and pack), explorer with a pith helmet, dead poplar, green shrub and palm, dune ripples, the Silk Road map and the green-belt ring map. Shareable maybe: the camel and the palm (a palm is now in `apenkoning` and `taklamakan`). Friction: nothing to note; `backdrop` fitted as it was.

## Past reviews

- After 23: created `art-kit.js`, `game.js` and `npm run play` from the code journeys 20–23 had in common.
- After 26 (journeys 24–26): no kit piece was worked around, and no kit figure was used where the story didn't call for it. Added `frame` and `SKINS` to `art-kit.js` (from 8 journeys' chapter wrappers and the constitution and Magic Bus skin tones), a warning in `npm run check` for SVG classes that `styles.css` also styles, and a note on setting GSAP transform origins up front in the journey-game skill. Left alone: a shared plain person, palms and the Dutch flag (they differ on purpose per story, or appear only twice).
