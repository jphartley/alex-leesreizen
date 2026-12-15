# Design

## Context

See proposal.md for motivation and specs/ for the requirements. Constraints that affect the approach:

- `/write-text` runs on Sonnet through its Claude loader (`model: sonnet`). Subagents have their model pinned in their `.claude/agents/*.md` frontmatter, as `fact-researcher` does with Haiku.
- `scripts/check-draft.mjs` splits the draft on `## ` headings and reads named sections. `scripts/check-journeys.mjs` already validates the glossary (count, definitions, exact match in the text).
- `app.js` renders a paragraph with `prose(text, dictionary)`, which splits it into `<p>` and `<ul>` parts and calls `inline()` per part. `inline()` replaces every match with a regex. Only the chapter view passes a dictionary; the read-back and full reading views don't.
- The journey files are data the app loads unchanged. No build step, no dependencies.

## Goals / Non-Goals

**Goals:**
- Quality checks that can't be skipped by accident: a reviewer step in the skill and glossary counts in the scripts.
- No changes to published journey content.

**Non-Goals:**
- Automatic grammar checking by a script (no Dutch NLP tooling available).
- Showing the glossary in the full reading or read-back views.
- Backfilling glossaries of published journeys.

## Decisions

**Reviewer as a dedicated agent file.** Add `.claude/agents/text-reviewer.md` with `model: opus` and only the `Read` tool. The skill gives it the path to a temporary file holding just the title and paragraphs (for example `drafts/<slug>.review.md`, gitignored with `drafts/`), so the brief and notes aren't in its context. It returns a numbered list: the quoted sentence, the kind of problem (grammar, flow, logic), a short explanation and a suggested fix, or "no problems". It never rewrites the whole text, so the writer keeps the voice. *Alternative:* an inline `Agent` call with `model: opus`. That's less reusable, and the prompt would live in the skill and grow with it. *Alternative:* a self-review step. Rejected because the writer can't unsee the brief, which is what produced the `koffie` rebuttals.

Cursor has no equivalent agent mechanism. The shared skill says: "if the reviewer agent is unavailable, do the review yourself with the same checklist, reading only the text". The checklist lives in the agent file and the skill points to it.

**One review round.** The writer applies the fixes and reruns `check:draft`. There's no automatic second review; that would double the cost for diminishing returns. A second round happens only if Jeremy asks.

**Soft length band in `check:draft`.** Compute `low = round(target × 0.888)` and `high = round(target × 1.155)`, which gives 400–520 for 450. Outside the band, warn; never fail. Remove the `--budget` flag and its warnings. Keep the paragraph count error (3–6) and the existing >150-word paragraph error.

**Draft glossary format.** Add a new draft section `## Woordenlijst` between the multiple-choice questions and `## Bronnen en controle`, with one `- woord: definitie` line per entry, grouped in text order. `check:draft` parses it and fails on words that don't appear exactly in the text or lack a definition. It warns per paragraph outside 6–8. The shared counting logic (which paragraph introduces each word) goes in `scripts/lib/` so both checkers use it, the way `quiz-rules.mjs` is shared.

**Telling new journeys from published ones.** Add a fixed list in `check-journeys.mjs` of the slugs that exist when this change lands (all 32, including archived `kowloon`). Those get the old 5–10 total rule; any other slug gets the per-paragraph rule. *Alternative:* a marker field in `journey.js`. Rejected because a forgotten marker silently applies the old rule, while the list fails safe: new journeys always get the new rule.

**First appearance per paragraph.** `prose()` creates a `Set` per call and passes it to `inline()`. `inline()` keeps its single-regex pass, but its replacer leaves a match as plain text when the word is already in the set, and adds it otherwise. Because one `prose()` call covers exactly one paragraph, the set spans that paragraph's `<p>` and `<ul>` parts. Calls to `inline()` without a dictionary are unaffected.

**Corrections rule placement.** In the write-text skill, the rule goes under step 4.5 ("Fix and attribute") and in the reviewer's checklist (logic: "refers to or argues with a claim the text never made").

## Risks / Trade-offs

- [6–8 per short paragraph pushes easy words in] → The selection rules prefer harder words, and the count is a warning, so a 50-word paragraph with 5 good words is acceptable. The skill says not to pad with everyday words to reach the count.
- [Opus review adds cost and time per text] → One round only, and the reviewer reads about 450 words with no research context.
- [Review fixes break quiz questions] → The skill requires rerunning `check:draft` and updating questions tied to changed sentences (spec: Writer applies the review).
- [The legacy slug list goes stale if someone renames a slug] → Slugs of published journeys never change (AGENTS.md), so the list is stable.
- [More glossary words make the definition panel busier] → It shows one word at a time, so there's no layout change.

## Migration Plan

No data migration. Saved answers and storage are untouched. Published journeys only change in rendering: repeated words in a paragraph are no longer highlighted. Rollback is a git revert.
