---
name: write-text
description: Write the Dutch reading text, open questions and multiple-choice questions for a new journey from an idea, a URL or a research topic. Use when Jeremy sends /write-text or asks for a new story text to be written. Drafts from knowledge, then verifies and enriches the facts with targeted lookups. Stops for review by default; continues into /new-journey only when he approves or asks to build it all in one go.
---

# Write the text for a journey

Jeremy supplies a story idea (sometimes detailed, sometimes a single line), a URL (sometimes from Alex's school) or a research topic. You write the Dutch reading text, two open questions with model answers, seven multiple-choice questions and a glossary, verify and enrich the facts, and save everything as a draft. By default you then **stop** so Jeremy can read it; `/new-journey` turns the approved draft into a journey.

**Project instructions.** Work from the repository root and follow `AGENTS.md`. All output for Alex is Dutch; this file, notes to Jeremy and commit messages are English. Speed and cost matter: a run should take a couple of minutes, not ten. Don't read files you don't need, don't fetch whole pages, and run independent lookups in parallel. Send a one-line status message before each long step (research, writing the draft) so Jeremy sees progress.

## 1. Read the input

- **Idea or topic:** the subject, plus any angle, facts or structure Jeremy gave. Treat his claims as leads to verify, not as facts. A reference to the backlog (“the first one in the backlog”, `@story-backlog.md`) means the first item under “Next up” in `story-backlog.md`.
- **URL:** read it with `node scripts/research.mjs page <url>` (or `WebFetch`) as source material. If it can't be fetched (login, PDF), ask Jeremy to paste the text.
- **Length, level, open questions:** whatever Jeremy specifies. The defaults are **Begrijpend Lezen VWO 1**, **450 words** and **2 open questions** (2 or 3 are possible). The quiz is always seven multiple-choice questions; the app is built around that number.
- **Research depth:** the default is **quick**: draft from your own knowledge, then verify (step 4). If Jeremy asks for a wide search (“deep”, “search widely”, “do thorough research”), use **deep** mode: research first (step 4b).
- **One-go mode:** if Jeremy says “build the whole thing”, “go ahead and build it”, “all in one go” or similar, skip the review stop in step 7 and continue straight into `/new-journey`. Without such a request, always stop.

If there is neither an idea, a topic nor a URL, ask for one and nothing else.

**Always write a fresh draft.** An existing file in `drafts/` is not an input: don't read it, reuse it or verify it instead of writing. If one looks related to this idea (similar slug), say so in one line in the review note (“an older draft `<file>` exists, ignored”) so Jeremy can delete one. Only if Jeremy says to continue with or revise an existing draft, work on that file. If the suggested slug is already taken, use another (for example with `-2`) rather than overwriting.

## 2. Plan the shape

Decide the number of paragraphs (about one per 90 words: 450 words is 5, never fewer than 3 or more than 6, none over about 150 words) and give each one a clear idea. Don't plan word budgets per paragraph; paragraphs may differ in length. Each paragraph becomes a chapter with its own illustration and quiz questions. Keep the plan to a few lines in your head or notes; don't show it. Check the other journeys for overlap: `grep -il "<key name>" journeys/*/text.md` for the two or three central names (for example Toriyama), and for any hit read only the matching sentences (`grep -h`). Stay consistent with them and don't repeat a fact word for word; a short, accurate nod to an earlier journey is fine.

## 3. Write the text from your knowledge

- **Title:** `Titel: Ondertitel`, like the existing journeys.
- **Length:** a soft guide. For the default 450, anything from 400 to 520 words is fine (the same proportions for other targets). A text that reads well, flows and is grammatically correct always matters more than the word count: never cut a connecting sentence or cram facts together to hit a number. No subheadings.
- **Voice:** match the existing journeys (read one, such as `journeys/rishikesh/text.md`): factual and engaging, third person, never addressing the reader. A strong hook in the first paragraph, a clear line through the middle, an ending that says why it matters. Hard words are explained in the sentence or in brackets, like “ashram (een soort klooster)”. Use `*word*` sparingly. A paragraph may end in a list of `- ` lines if the content really is a list.
- **Default level (Begrijpend Lezen VWO 1):** mostly sentences of 10–20 words with some longer ones using a clause or two, everyday vocabulary with a handful of harder or subject words (explained), concrete examples and names instead of abstractions, and a text that can be understood on a first read but rewards a second. If Jeremy names another level, shift the sentence length, vocabulary and abstraction to fit it.
- Warm and curious, suitable for a young reader. No cliffhangers or pressure, and no references to other journeys unless they are real and accurate.
- Where memory is vague, write the sentence so that it stays true (or mark it to check in step 4), never guess a date, a number or a name.
- **Save the text first and check it now.** You can't count words in your head, and the questions depend on the text, so big changes later mean rewriting them. Write only the title and paragraphs to `drafts/<slug>.md` (suggest a slug; see `journeys/index.js` for the ones in use) and run `npm run check:draft -- <slug> --text --words=<target>`. Fix any error. A length warning means the text is well outside the soft guide: shorten or extend it only where that keeps the text flowing. Rerun it after any later change to the text.

## 4. Verify and enrich (quick mode, the default)

Accuracy matters more than anything else here; Alex learns from this text.

1. **List the claims** in the draft. Mark the **risky** ones: dates, numbers, quantities, names and titles, “the first / biggest / oldest”, who said or did what, cause-and-effect, anything disputed, and anything the story hangs on. Plain common knowledge needs no lookup.
2. **Look them up** with `node scripts/research.mjs` (run it with no arguments for the commands), about 8 successful lookups in total. Issue them as **separate parallel tool calls**, never chained with `&` in one shell command (one apostrophe breaks the whole batch), and quote every argument that has spaces or apostrophes, including the whole `--grep=...` (`"--grep=Wu Cheng'en,Hu Shih"`):
   - `find "<query>"` and `wiki "<Title>" --grep=term,term` (or `--section=Name`) for quick, capped answers. `--lang=nl` for Dutch topics.
   - `wiki "<Title>" --refs` lists the pages Wikipedia cites; open the best with `page <url> --grep=term`. This is how you get a source that is not Wikipedia.
   - `papers "<query>"` for scholarly work, especially when something is disputed.
   - `web "<query>"` for a general search, then `page <url>` on the useful results. (The `WebSearch` tool often fails in this setup; don't rely on it.)
   - Britannica, World History Encyclopedia, Smithsonian, Encyclopedia.com, Historiek and the Library of Congress answer 403, and `page` skips PDFs: don't try them. `web` is often rate-limited (429); one failure means don't use it again this run.
   - A source that fails, times out or returns nothing is dropped, never retried. Move to the next one. A disambiguation page (`wiki` lists the candidates) needs a second call with the exact title.
3. **Apply the source rule.** Every risky claim needs a source **outside Wikipedia** (a cited page, a paper, a museum, university, government or established news site). If you only find Wikipedia, keep the claim only if it is settled and widely documented, say “Wikipedia only” in the notes, and never write “confirmed” for it. Settled facts with one reliable source are fine.
4. **Don't chase.** Make at most two attempts per claim to find a source outside Wikipedia. For pop-culture and mythology details outside sources are often unreachable from here; “Wikipedia only” is then the expected, honest outcome for settled facts. Spend the effort on the claims that are numeric, superlative or disputed. When a page gives both a duration and dates, check that they agree, and leave out a number that contradicts itself.
5. **Fix and attribute.** Correct what is wrong. Attribute myths, legends and disputed origins (“volgens de legende”, “volgens sommige onderzoekers”) and never present a disputed link as settled. Include superlatives only when a source states them. If Jeremy's idea contains a doubtful claim, write it the accurate way and note the difference. **Corrections stay out of the text:** state only what is true, and never argue with a claim the reader hasn't seen (no “er is geen bewijs dat…”, “dat betekent niet dat…”, or an “inderdaad” that agrees with nothing in the text). The difference goes in `## Bronnen en controle`.
6. **Enrich.** While looking things up, keep an eye out for one to three verified details that would delight a young reader (a number, a name, an odd fact, a short quote) and work them into the text, swapping out weaker sentences so the length stays roughly within the soft guide.

A school URL is source material too: check its facts like any other source. Don't copy sentences from any source.

**Privacy.** The repository is public. Never put a school's name, a school URL, or personal details about Alex beyond his first name into the draft, the notes or any committed file. List a school page in the notes only as “school source”.

### 4b. Deep mode

When Jeremy asks for a wide search, do the research before writing: spawn the `fact-researcher` agent (Claude Code: it is pinned to Haiku in `.claude/agents/fact-researcher.md`) with the topic, the idea and any URL, and ask for its fact sheet. If your tool can't spawn it, run the same lookups yourself with `scripts/research.mjs`, about 15 in parallel. Write the text from the fact sheet plus your knowledge (step 3), then do the verification in step 4 for anything the sheet marks as contested or `independent: no`. The judgment about what is disputed stays with you, not the researcher.

## 5. Write the questions

All questions are answerable from the text alone and refer to paragraphs by number.

**Open questions (default 2):**

- One about a specific paragraph, naming it in the question (“In de tweede alinea…”). One that asks the reader to explain, compare or link cause and effect, possibly across paragraphs.
- Ask for something specific (“Noem twee redenen…”) so the answer can be compared with the model.
- Each has `label` (`TEKSTBEGRIP & ANALYSE`, or `WOORDENSCHAT` only if Jeremy asked for a vocabulary question), the paragraph(s) to reread, and a `model` answer: an example in simple sentences, taken from the text.

**Seven multiple-choice questions:** follow the rules in `.agents/skills/new-journey/SKILL.md`, step 3, in the bullet “7 multiple-choice questions” (read just that bullet): four options, one answer from the text, a spread of A–D, every paragraph covered, a cause-and-effect and a word-in-context question, a final main-message question, and above all the **option-length rules**. That file is the source of truth. Give each question its paragraph number, the correct letter and a one- or two-sentence explanation that points back to the text.

Keep the multiple-choice questions from giving away the open questions' answers, and the other way round.

**Glossary (Woordenlijst):** 6–8 words introduced per paragraph, the green words Alex can click for a definition. Follow the rules in `.agents/skills/new-journey/SKILL.md`, step 3, bullet “Glossary” (read just that bullet). List them in text order, each exactly as written in the text, with one short, child-friendly Dutch definition.

## 6. Save the draft and check it

Complete `drafts/<slug>.md` (the folder is gitignored; the text is already in it from step 3) in exactly this layout, so `/new-journey` can read it:

```markdown
# Titel: Ondertitel

Alinea 1…

Alinea 2…

## Open vragen

1. TEKSTBEGRIP & ANALYSE · alinea 2
Vraag…
Modelantwoord: …

2. TEKSTBEGRIP & ANALYSE · alinea 2, 4
Vraag… (several paragraphs may be listed; /new-journey uses the first)
Modelantwoord: …

## Meerkeuzevragen

1. alinea 1
Vraag…
A. …
B. …
C. …
D. …
Antwoord: C
Uitleg: …

(… 7 in total)

## Woordenlijst

- hooglanden: Gebieden die veel hoger liggen dan het land eromheen.
- Ottomaanse Rijk: Een groot rijk dat eeuwenlang vanuit Istanbul werd bestuurd.

(… 6–8 per paragraph, in text order)

## Bronnen en controle

(Write this section in English; the text, questions and answers stay Dutch.)

- Each risky claim: confirmed by <source URL>, or “Wikipedia only”
- Uncertain or disputed claims and how the text words them
- Where the text differs from Jeremy's idea, and why
- A school page only as “school source”
```

The text is everything between the `# Title` line and `## Open vragen`. Then run

```
npm run check:draft -- <slug> --words=<target> --open=<number of open questions>
```

straight after writing, and expect one fix pass: the first draft usually breaks the option-length rule even when written with it in mind. The check names the questions that break a rule; fix those by shortening the correct option or giving the wrong options the same kind of concrete detail, then rerun it. Fix every error before going on. It checks the word count (a warning only, outside the soft guide), the paragraph and question counts, the draft layout, the glossary (every word exactly in the text, 6–8 per paragraph), and the same multiple-choice rules as `npm run check` (option lengths, answer-letter spread, paragraph coverage).

### 6b. Fresh-eyes review

The last step before Jeremy sees the draft, after all other fixes. You have seen the brief and the sources, so you can't tell what a first-time reader misses; a reviewer that sees only the text can.

1. Write the title and paragraphs only (everything above `## Open vragen`) to `drafts/<slug>.review.md`.
2. Spawn the `text-reviewer` agent (Claude Code: it is pinned to Opus in `.claude/agents/text-reviewer.md`) with just that path. Give it nothing else: no idea, no notes, no questions. If your tool can't spawn it, read that file's checklist and review the text yourself as strictly as you can, reading only the review file.
3. Apply every point it reports, in the text's own voice, or note in the review summary why you didn't. Prefer its suggested fix; reword it if it doesn't fit. One round only; there is no second review unless Jeremy asks.
4. If a fix changed a sentence that a question, an option, an explanation or a model answer relies on, update those too. Rerun `npm run check:draft` (full mode) and fix any error.
5. Delete `drafts/<slug>.review.md`. Keep a one-line summary of what the review found and changed for step 7.

## 7. Stop for review (default)

Show Jeremy the result in the reply, so he doesn't need to open the file:

1. The path of the draft and the check line (words, paragraphs, questions).
2. The full text.
3. The open questions with model answers.
4. The seven multiple-choice questions with the key (letter plus the correct text), compact, then the glossary as one line per paragraph (`alinea 1: hooglanden, reconstrueren, …`), without definitions.
5. A short note: facts that were corrected, enriched or uncertain, claims that rest on Wikipedia only, and anything that differs from his idea. Sources are in the draft file.
6. One line on the fresh-eyes review: what it found and what changed (for example “review: 2 grammar fixes, 1 sentence that referred to nothing removed”).

End with one line: he can edit the file or tell you what to change, and say “go” (or send `/new-journey`) when he's happy. Apply requested changes to the draft file, rerun `check:draft`, and show only what changed.

## 8. Continue into the journey

When Jeremy approves, or immediately in one-go mode: read `.agents/skills/new-journey/SKILL.md` and follow it, with `drafts/<slug>.md` as the input. **Re-read the file from disk first**, in case Jeremy edited it. In one-go mode, finish with the usual final reply from `/new-journey` plus the note from step 7.5.
