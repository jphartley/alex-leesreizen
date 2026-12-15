# Proposal

## Why

Texts from `/write-text` are sometimes ungrammatical or don't flow, because word count is enforced by script while grammar, flow and logic get a single "reread once" at the end. Fact-check corrections also leak into the text as rebuttals of claims the reader never saw (see `journeys/koffie/text.md`, paragraphs 2 and 5). Separately, the glossary (green clickable words) is too sparse, at about 2 words per paragraph, and its choices are uneven: hard words are missed and easy ones included.

## What Changes

- Word count becomes a soft guide: 400–520 words passes for the default 450 target. Per-paragraph word budgets are removed. `check:draft` no longer fails a draft on total length within that band.
- Fact-check corrections are recorded in the draft notes and are never written into the text as rebuttals ("there is no evidence that…").
- New final step in `/write-text`: a separate reviewer agent running on Opus reads only the Dutch text (no brief, no research notes) and reports grammar, flow and logic problems. The writer fixes them, keeping its own voice. This runs after the multiple-choice fix pass and before the draft goes to Jeremy.
- The glossary target becomes 6–8 words per paragraph, with explicit selection rules (subject, abstract, formal or old words; names of empires, institutions and movements; words already explained in brackets count; everyday words and people's names are skipped).
- `/write-text` proposes the glossary in the draft. `/new-journey` uses the draft's glossary when one is present, and generates it itself when the draft has none or the text came from elsewhere.
- `app.js` highlights a glossary word only at its first appearance in each paragraph (applies to all journeys).
- `npm run check` enforces the new glossary count only for journeys added from now on. Published journeys keep their current glossaries and the old 5–10 total rule.

## Capabilities

### New Capabilities

- `text-drafting`: how `/write-text` produces a Dutch reading text, covering length tolerance, how corrections are handled, and the independent quality review.
- `glossary`: how glossary words are chosen, how many there are, where they come from (draft or generated), how they are checked, and how they are highlighted in the reader.

### Modified Capabilities

(none; there are no existing specs)

## Impact

- `.agents/skills/write-text/SKILL.md`: length rules, correction rule, review step, glossary section in the draft format.
- `.agents/skills/new-journey/SKILL.md`: glossary count, selection rules, use draft glossary or generate.
- New agent file `.claude/agents/text-reviewer.md` (Opus).
- `scripts/check-draft.mjs`: soft length band, drop budgets, parse and check the glossary section.
- `scripts/check-journeys.mjs`: per-paragraph glossary rule for new journeys, old rule for published ones.
- `app.js` (`inline()` / `prose()`): first appearance per paragraph only.
- `AGENTS.md`: short updates where it describes `/write-text` and the glossary.
- No change to storage, routes or published journey content.
