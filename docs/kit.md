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

**Last review:** journey 39. **Next review due:** journey 42.

## Log

At the end of each new journey, add one line: which kit pieces it used, what it had to draw itself that felt shareable, and any friction. Write "nothing to note" if so.

- `40 kalender`: used `C`, `SKINS`, `frame`, `at`, `dim`, `dl`, `backdrop`, `label`, `sparkle`, `rays`, `heart`, `cloud`, `palm` and `burst` from `art-kit.js`, plus `setupGame`, `hintBar` (at `y: 590` to clear the hero caption) and `burstAt` from `game.js`. Story-specific drawings (Janus arch and medallion, tear-off calendar pad, Roman scroll, Babylonian ziggurat, Dutch windmill and border post); no friction.

## Past reviews

- After 23: created `art-kit.js`, `game.js` and `npm run play` from the code journeys 20–23 had in common.
- After 26 (journeys 24–26): no kit piece was worked around, and no kit figure was used where the story didn't call for it. Added `frame` and `SKINS` to `art-kit.js` (from 8 journeys' chapter wrappers and the constitution and Magic Bus skin tones), a warning in `npm run check` for SVG classes that `styles.css` also styles, and a note on setting GSAP transform origins up front in the journey-game skill. Left alone: a shared plain person, palms and the Dutch flag (they differ on purpose per story, or appear only twice).
- After 29 (journeys 27–29): no kit piece was worked around, and no kit figure was used where the story didn't call for it. Added `palm` to `art-kit.js` (from `apenkoning` and `taklamakan`, which had near-identical copies); `apenkoning` and `taklamakan` now use it, while `anton-de-kom` and `keti-koti` keep their own thicker-trunked palms. Left alone: the camel, explorer, dead poplar, shrub and dune ripples (one journey each), the two different monkeys (`rishikesh`, `apenkoning`), and the older journeys' own copies of `sparkle`, `label`, `heart` and `cloud`.
- After 32 (journeys 30–32): no kit piece was worked around, and no kit figure was used where the story didn't call for it. `hintBar()` now defaults to y 624, because 662 sat under the hero caption on the journey home; the five games drawn around 662 (`zelda-tijdlijn`, `sanskriet`, `magic-bus`, `rishikesh`, `uit-afrika`) pass it explicitly, since 624 would cover their figures. Added `strip()` to `art-kit.js` and `scrollLayer()` to `game.js` for side-scrolling backgrounds (from `magic-bus`, `uit-afrika` and `ruiters`; only `ruiters` uses them, the other two keep their own code). Left alone: the horse (`ruiters`, and a static one in `zelda-mythen`), the camel (`taklamakan`, `ruiters`, different styles), and the goat, cup, ger, target and arrow (one journey each).
- After 36 (journeys 33–36): no kit figure was used where the story didn't call for it; the only workaround was `kerstlicht` drawing its own near-copy of `treeline()`, which now uses the kit's. Added `rays()` to `art-kit.js` (the ray ring for suns and haloes that `apenkoning`, `taklamakan`, `grondwet` and `kerstlicht` each drew; `burst()` now uses it, and only `kerstlicht` switched over) and `camel()` (the `ruiters` camel that `pasta` had copied; both now pass their own load, a quiver or a pack, and render byte for byte as before; `taklamakan` keeps its own camel in another style). Journey 36 had already added six shared motion classes to `styles.css` (`m-spin`, `m-pulse`, `m-flicker`, `m-rise`, `m-fall`, `m-glint`). Left alone: the five-pointed star, flame, snowflake, oil lamp and four-pointed glint (only `kerstlicht`; the kit's `sparkle` covers the glint), the three horses (`ruiters`, `zelda-mythen`, `sinterklaas`, different on purpose), the stepped-gable houses and the Norse motifs (one journey each), and the small `at()` translate helper (two journeys, different signatures).
- After 39 (journeys 37–39): no kit figure was used where the story didn't call for it, and `game.js` needed no changes (`maanlanding` used `setupGame()` and `hintBar()` cleanly); `bahai` had hand-written its six chapter `<svg>` wrappers and now uses `frame()`. Added `at()` to `art-kit.js` (now written in five journeys: `miklagard`, `kerstlicht`, `bahai`, `maanlanding` and `hunebedden`, settling on `(x, y, inner, k = 1)`), `dim()` and `dl()` (copied across `kerstlicht`, `bahai` and `hunebedden` for CSS opacity and delay wrappers), and `flame()` (the `m-flicker` teardrop flame from `kerstlicht`, `bahai` and three scenes in `hunebedden`); `bahai` and `hunebedden` switched over while older journeys keep their own copies. Left alone: a shared plain/working person (differs on purpose per story), cypress and silver birch (one journey each), polygonal `starPath`, dashed callouts, lon/lat map projections, distant sky birds, and the story-specific props of `bahai`, `maanlanding` and `hunebedden`.
