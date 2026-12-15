# Tasks

## 1. Soft length in the draft check

- [x] 1.1 In `scripts/check-draft.mjs`, replace the ±10% failure with a 0.888×–1.155× warning band (400–520 for 450) and remove `--budget` and its per-paragraph warnings (update the usage line). Verify with a scratch draft: 410 words gives no length message, 540 gives a warning with exit code 0, and a 3–6 paragraph violation still fails.
- [x] 1.2 In `.agents/skills/write-text/SKILL.md`, update steps 2, 3 and 6: no word budgets, length as a soft guide where quality wins, and the `check:draft` command lines without `--budget`. Verify with `grep -n "budget\|10%" .agents/skills/write-text/SKILL.md`, which returns nothing stale.

## 2. Corrections rule and reviewer

- [x] 2.1 Create `.claude/agents/text-reviewer.md` (`model: opus`, tools `Read`) with the checklist: grammar and spelling, flow, logic (including "argues with a claim the text never made"). It reads only the given file and returns a numbered list with quote, kind, explanation and suggested fix, or "no problems". Verify by running it once on a copy of `journeys/koffie/text.md`: it flags the two rebuttal sentences in paragraphs 2 and 5.
- [x] 2.2 In the write-text skill, add the corrections rule to step 4.5 (accurate version only, difference in the notes) and add the review step after the multiple-choice fix pass: write title and text to `drafts/<slug>.review.md`, call `text-reviewer`, apply the fixes in the same voice, update affected questions, rerun `check:draft`, delete the review file. Include the Cursor fallback (self-review with the same checklist). Verify by reading the skill top to bottom: the step order is write → verify → questions → MC fix → review → present.
- [x] 2.3 In step 7 of the write-text skill, add a one-line review summary to the reply to Jeremy. Verify that the step 7 list includes it.

## 3. Glossary rules and draft section

- [x] 3.1 Add the shared helper `scripts/lib/glossary-rules.mjs`: given paragraphs and glossary words, return the words introduced per paragraph (first appearance, same Unicode word boundaries as `app.js`) plus words missing from the text. Verify with a quick `node -e` run on `koffie` that the counts per paragraph match a manual read.
- [x] 3.2 In `check-draft.mjs`, parse a `## Woordenlijst` section (`- woord: definitie`): fail on missing words or empty definitions, and warn on paragraphs outside 6–8. A missing section warns only in full mode. Verify with a scratch draft containing a misspelt glossary word (fails) and a sparse paragraph (warns).
- [x] 3.3 In the write-text skill, add the `## Woordenlijst` section to the draft format (before `## Bronnen en controle`) with the selection rules and the 6–8 per paragraph target, and show the glossary in the step 7 reply. Verify that the draft template in the skill contains the section in that position.
- [x] 3.4 In `.agents/skills/new-journey/SKILL.md`, replace the 5–10 glossary rule: take the draft's `## Woordenlijst` when it has entries (fix only words that no longer match), otherwise generate 6–8 per paragraph with the same selection rules. Verify that the skill's glossary bullet covers both paths.

## 4. Glossary check for journeys

- [x] 4.1 In `scripts/check-journeys.mjs`, add the fixed list of the 32 current slugs (including archived `kowloon`). Listed slugs keep the 5–10 total warning; others use the per-paragraph 6–8 warning through `glossary-rules.mjs`. Verify that `npm run check` output is unchanged for all current journeys, and that copying a journey under a new slug in a scratch check triggers per-paragraph warnings.

## 5. First appearance highlighting

- [x] 5.1 In `app.js`, have `prose()` create a per-paragraph `Set` and pass it to `inline()`, which highlights a word only if it isn't already in the set. Run `node --check app.js`, then verify with a one-off script on `scripts/lib/browser.mjs` that a paragraph with a repeated glossary word has one `.vocab` button for it, and that the next paragraph highlights it again.
- [x] 5.2 Run `npm run check` and `npm run check:browser` and verify that both pass for all journeys (glossary clicks still show definitions).

## 6. Documentation

- [x] 6.1 Update `AGENTS.md`: the `/write-text` bullet (soft length, Opus `text-reviewer`, glossary in the draft), the main files list (`.claude/agents/text-reviewer.md`, `scripts/lib/glossary-rules.mjs`), and the journey layout note on the glossary. Verify with `grep -n "text-reviewer\|Woordenlijst\|glossary" AGENTS.md`.

## Workflow follow-up

- Commit and push to `main` when Jeremy asks.
- Archive the change after implementation is verified.
