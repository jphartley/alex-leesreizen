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

**Last review:** journey 23 (kit created from journeys 20–23). **Next review due:** journey 26.

## Log

At the end of each new journey, add one line: which kit pieces it used, what it had to draw itself that felt shareable, and any friction. Write "nothing to note" if so.

- 23 `zelda-tijdlijn`: kit built from this journey; nothing to note yet.
- 24 `sanskriet`: used `C`, `cloud`, `sparkle`, `heart`, `burst` and `setupGame`/`burstAt`; no figures (none fit). Drew its own letter cards, lotus, lily pads, temple, seated figures and street. Shareable maybe: the lily pad and lotus. Friction: `npm run play` presses only one key, so an arrow-key game can't be auto-played (a one-off script did it); and setting a GSAP `transformOrigin` only in a tween's `to` side shifts the element (smoothOrigin), so set origins once up front.
- 25 `grondwet`: used `C`, `backdrop`, `label`, `sparkle`, `heart`, `cloud`, `treeline` and `tuft`; no figures or game pieces (none fit). Drew its own Binnenhof and Hofvijver, crown, throne, palace, balance scale, scroll and plain people (waist-up `bust` and standing `figure`). Shareable maybe: the simple non-adventure people and the crown. Friction: nothing to note.
- 26 `magic-bus`: used `C`, `cloud`, `sparkle`, `heart`, `tuft`, `flower`, `hintBar` and `setupGame`; no figures (none fit). Drew its own map of the route (rough lon/lat outlines with a projection, zones found by point-in-polygon), the Magic Bus, hippie travellers (standing and cross-legged), a border post and scrolling road scenery per region. Shareable maybe: the bus and the simple travellers. Friction: SVG class names can collide with page CSS (`.stamp` and `.route` are styled in `styles.css`, and a CSS transform beats the transform attribute), so check hero classes against `styles.css`; and as noted for 24, set GSAP transform origins once up front.

## Past reviews

- After 23: created `art-kit.js`, `game.js` and `npm run play` from the code journeys 20–23 had in common.
