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

**Last review:** journey 29. **Next review due:** journey 32.

## Log

At the end of each new journey, add one line: which kit pieces it used, what it had to draw itself that felt shareable, and any friction. Write "nothing to note" if so.

- Journey 30 (`uit-afrika`): used `C`, `SKINS`, `frame`, `backdrop`, `label`, `sparkle`, `heart`, `tuft`, `cloud`, `treeline` and `burst`, and `walkTo`/`burstAt`/`setupGame` from `game.js`; no kit figure fitted. Drew its own early-human `person()` (side view, with spear, pack, a heavy neanderthal variant), a mammoth, a campfire, acacia and spruce, and a lon/lat world map cut in the Atlantic (the Magic Bus map is a separate regional map). The person, mammoth and campfire may be shareable if another prehistory journey appears. Friction: none.

- Journey 31 (`koffie`): used the palette, frame, backdrop, clouds, grass, heart, hint bar and shared game controls. Drew a goat, a coffee branch and a cup with a saucer. The cup could suit a future café scene. No friction.
- Journey 32 (`ruiters`): used the palette, skin tones, frame, label, sparkle, heart, grass, clouds, burst, hint bar, `setupGame()` and `burstAt()`. Drew a side-view horse with separately swinging legs (and a grazing pose), a horse archer with a riding and a turned shooting pose, a straw target, an arrow, a camel and a ger. The horse is the most reusable piece. No friction.

## Past reviews

- After 23: created `art-kit.js`, `game.js` and `npm run play` from the code journeys 20–23 had in common.
- After 26 (journeys 24–26): no kit piece was worked around, and no kit figure was used where the story didn't call for it. Added `frame` and `SKINS` to `art-kit.js` (from 8 journeys' chapter wrappers and the constitution and Magic Bus skin tones), a warning in `npm run check` for SVG classes that `styles.css` also styles, and a note on setting GSAP transform origins up front in the journey-game skill. Left alone: a shared plain person, palms and the Dutch flag (they differ on purpose per story, or appear only twice).
- After 29 (journeys 27–29): no kit piece was worked around, and no kit figure was used where the story didn't call for it. Added `palm` to `art-kit.js` (from `apenkoning` and `taklamakan`, which had near-identical copies); `apenkoning` and `taklamakan` now use it, while `anton-de-kom` and `keti-koti` keep their own thicker-trunked palms. Left alone: the camel, explorer, dead poplar, shrub and dune ripples (one journey each), the two different monkeys (`rishikesh`, `apenkoning`), and the older journeys' own copies of `sparkle`, `label`, `heart` and `cloud`.
