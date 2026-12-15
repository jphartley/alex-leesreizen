# text-drafting Specification

## Purpose

Defines how `/write-text` produces a Dutch reading text for a new journey: how strictly length is held, how fact-check corrections appear, and how grammar, flow and logic are checked before Jeremy reviews the draft.

## Requirements

### Requirement: Length is a soft guide
A draft's total word count SHALL pass when it is within a soft band around the target: 400–520 words for the default target of 450, and the same proportions (about −11% to +15%) for other targets. A total outside the band SHALL produce a warning, not a failure. Readable, correct text takes priority over hitting the band.

#### Scenario: Draft inside the band
- **WHEN** a draft for the default target has 410 words
- **THEN** the draft check reports no length problem

#### Scenario: Draft outside the band
- **WHEN** a draft for the default target has 540 words
- **THEN** the draft check shows a length warning and does not fail

#### Scenario: Non-default target
- **WHEN** Jeremy asks for 300 words
- **THEN** the band is scaled to about 267–345 words

### Requirement: No per-paragraph word budgets
The workflow SHALL NOT plan or check per-paragraph word budgets. The paragraph count rules (3–6 paragraphs) and the guideline of about 150 words maximum per paragraph remain.

#### Scenario: Uneven paragraphs
- **WHEN** one paragraph has 70 words and another 120
- **THEN** the draft check raises no budget warning for either

### Requirement: Corrections stay out of the text
When a fact check contradicts Jeremy's idea or a common belief, the text SHALL state only the accurate version. It SHALL NOT argue against a claim the reader has not seen (for example "there is no evidence that…" or "that does not mean that…"). The difference SHALL be recorded in the draft's notes section.

#### Scenario: Idea contains a myth
- **WHEN** Jeremy's idea says people drank coffee although it tasted bad, and sources do not support this
- **THEN** the text describes what is known without mentioning the bad-taste claim, and the notes say the claim was left out and why

### Requirement: Independent quality review
Before the draft is shown to Jeremy, a separate reviewer running on Opus SHALL read the final Dutch text and report problems with grammar and spelling, flow (sentences and paragraphs connect naturally) and logic (each statement follows, nothing refers to something the reader hasn't read, nothing contradicts itself). The reviewer SHALL receive only the title and text: no brief, no research notes, no questions.

#### Scenario: Review runs last
- **WHEN** the text, questions and multiple-choice fixes are complete
- **THEN** the reviewer reads the text before the draft is presented

#### Scenario: Reviewer catches a non sequitur
- **WHEN** a sentence answers a claim that appears nowhere in the text
- **THEN** the reviewer reports it as a logic problem with the sentence quoted

### Requirement: Writer applies the review
The writer SHALL fix every problem the reviewer reports, keeping the existing voice, or note in the review summary why a point was not applied. If the fixes change the text, the draft check SHALL be rerun, and questions that depended on changed sentences SHALL be updated. The reply to Jeremy SHALL include a one-line summary of what the review changed.

#### Scenario: Fix changes a quoted sentence
- **WHEN** a review fix rewrites a sentence that a multiple-choice question relies on
- **THEN** the question is updated to match and the draft check passes again

#### Scenario: Reported to Jeremy
- **WHEN** the draft is presented
- **THEN** the reply says briefly what the review found and changed
