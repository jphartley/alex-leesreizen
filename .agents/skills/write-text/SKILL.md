---
name: write-text
description: Write the Dutch reading text, open questions and multiple-choice questions for a new journey from an idea, a URL or a research topic. Use when Jeremy sends /write-text or asks for a new story text to be written. Stops for review by default; continues into /new-journey only when he approves or asks to build it all in one go.
---

# Write the text for a journey

Jeremy supplies a story idea (sometimes detailed, sometimes a single line), a URL (sometimes from Alex's school) or a research topic. You research it, write the Dutch reading text, two open questions with model answers and seven multiple-choice questions, check the facts, and save everything as a draft. By default you then **stop** so Jeremy can read it; `/new-journey` turns the approved draft into a journey.

**Project instructions.** Work from the repository root and follow `AGENTS.md`. All output for Alex is Dutch; this file, notes to Jeremy and commit messages are English. This workflow uses standard file, search and fetch tools and works with Claude Code, Cursor and OpenAI Codex.

## 1. Read the input and the settings

Parse what came with the command:

- **Idea or topic:** the subject, plus any angle, facts or structure Jeremy gave. Treat his claims as leads to verify, not as facts.
- **URL:** fetch it and read it as source material. If it can't be fetched (login, PDF, blocked), ask Jeremy to paste the text.
- **Length:** a number of words ("350 words", "500"). Default below.
- **Level:** a reading level ("groep 7", "havo 3", …). Default below.
- **Open questions:** 2 (default) or 3. Vocabulary questions only when asked.
- **One-go mode:** if Jeremy says "build the whole thing", "go ahead and build it", "all in one go" or similar, skip the review stop in step 6 and continue straight into `/new-journey`. Without such a request, always stop.

**Defaults** (used for anything Jeremy doesn't specify):

- **Level:** Begrijpend Lezen VWO 1
- **Length:** 450 words
- **Open questions:** 2

The multiple-choice quiz is always seven questions; the app is built around that number.

If there is neither an idea, a topic nor a URL, ask for one and nothing else.

## 2. Research and verify the facts

Accuracy matters more than anything else here; Alex learns from this text.

- Search the web (and fetch pages) before writing. Don't write from memory or from the idea alone.
- For every date, number, name, place and cause-and-effect claim in the text, find confirmation in a reliable source (encyclopedia, museum, university, government or established news organisation). Prefer two independent sources for the key claims.
- Be careful with superlatives and firsts ("de eerste", "de grootste", "de oudste"): include them only when a source states them.
- Myths, legends and disputed origins are attributed ("volgens de legende", "volgens sommige onderzoekers"). Never present a disputed link as settled. If Jeremy's idea contains a doubtful claim, don't silently keep or drop it: write it the accurate way and mention the difference in the notes.
- A school URL is source material too: check its facts like any other source.
- Don't copy sentences from any source. Write fresh text in your own words.
- **Privacy.** The repository is public. Never put a school's name, a school URL, or personal details about Alex beyond his first name into the draft, the notes or any committed file. List a school page in the notes only as "bron van school" without the address.

## 3. Write the text

- **Title:** `Titel: Ondertitel`, like the existing journeys.
- **Length:** the requested number of words, give or take 10%. Count with the command in step 5. The title does not count.
- **Paragraphs:** at the default length, 4–6 paragraphs; scale with the length, never fewer than 3, never more than 6, and none over about 150 words. Each paragraph carries one clear idea or step in the story, because each becomes a chapter with its own illustration and quiz questions. No subheadings.
- **Voice:** match the existing journeys (read one or two of `journeys/*/text.md` first, for example `journeys/rishikesh/text.md`): factual and engaging, third person, never addressing the reader. A strong hook in the first paragraph, a clear line through the middle, and an ending that says why it matters. Hard words are explained in the sentence or in brackets, like "ashram (een soort klooster)". Use `*word*` sparingly for emphasis. A paragraph may end in a list of `- ` lines if the content really is a list.
- **Default level (Begrijpend Lezen VWO 1):** mostly sentences of 10–20 words with some longer ones using a clause or two, everyday vocabulary with a handful of harder or subject words (explained), concrete examples and names instead of abstractions, and a text that can be understood on a first read but rewards a second. If Jeremy names another level, shift the sentence length, vocabulary and abstraction to fit it.
- Warm and curious, suitable for a young reader. No cliffhangers or pressure, and no references to other journeys unless they are real and accurate.

## 4. Write the questions

All questions are answerable from the text alone and refer to paragraphs by number (alinea 1 is chapter 0 in the app).

**Open questions (default 2):**

- One about a specific paragraph, naming it in the question ("In de tweede alinea…"). One that asks the reader to explain, compare or link cause and effect, possibly across paragraphs.
- Ask for something specific ("Noem twee redenen…") so the answer can be compared with the model.
- Each has `label` (`TEKSTBEGRIP & ANALYSE`, or `WOORDENSCHAT` only if Jeremy asked for a vocabulary question), the paragraph to reread, and a `model` answer: an example in simple sentences, taken from the text.

**Seven multiple-choice questions:** follow the rules in `.agents/skills/new-journey/SKILL.md`, step 3, under "7 multiple-choice questions" (four options, one answer from the text, spread of A–D, every paragraph covered, a cause-and-effect and a word-in-context question, a final main-message question, and above all the **option-length rules**). Don't repeat them here; that file is the source of truth. Give each question its paragraph number, the correct letter and a one- or two-sentence explanation that points back to the text.

Keep the multiple-choice questions from giving away the open questions' answers, and the other way round.

## 5. Save the draft and check it

Suggest a slug (lowercase, dashes; see `journeys/index.js` for the ones in use) and write `drafts/<slug>.md` (the folder is gitignored). Use exactly this layout so `/new-journey` can read it:

```markdown
# Titel: Ondertitel

Alinea 1…

Alinea 2…

## Open vragen

1. TEKSTBEGRIP & ANALYSE · alinea 2
Vraag…
Modelantwoord: …

2. TEKSTBEGRIP & ANALYSE · alinea 4
Vraag…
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

(… up to 7)

## Bronnen en controle

- Sources (URLs; a school page only as "bron van school")
- Claims that are uncertain or disputed, and how the text words them
- Where the text differs from Jeremy's idea, and why
```

The text is everything between the `# Title` line and `## Open vragen`.

Then check:

- Word count: `awk '/^## /{exit} NR>1' drafts/<slug>.md | wc -w` (target ±10%).
- Option lengths: for each multiple-choice question, count the characters of the four options. Across the seven, the correct option must be the longest in 1 or 2 and the shortest in 1 or 2, and in none more than 25% and 8 characters longer than every wrong option. Adjust before saving; `npm run check` repeats this check later.
- Answer letters: no letter more than three times; every paragraph has at least one question.
- Reread the text once for Dutch grammar and spelling, and against the sources for facts.

## 6. Stop for review (default)

Show Jeremy the result in the reply, so he doesn't need to open the file:

1. The path of the draft.
2. The full text, with its word count and paragraph count.
3. The open questions with model answers.
4. The seven multiple-choice questions with the key (letter plus the correct text), compact.
5. A short note: facts that were corrected or are uncertain, and anything that differs from his idea. Sources are in the draft file.

End with one line: he can edit the file or tell you what to change, and say "go" (or send `/new-journey`) when he's happy. Apply requested changes to the draft file, keeping the multiple-choice rules intact, and show only what changed.

## 7. Continue into the journey

When Jeremy approves, or immediately in one-go mode: read `.agents/skills/new-journey/SKILL.md` and follow it, with `drafts/<slug>.md` as the input. **Re-read the file from disk first**, in case Jeremy edited it. In one-go mode, finish with the usual final reply from `/new-journey` plus the note from step 6.5.
