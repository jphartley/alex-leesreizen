# glossary Specification

## Purpose

Defines the glossary of a journey: the green, clickable words that explain hard vocabulary. It covers how words are chosen, how many there are, where they come from, how they are checked and how they appear in the reader.

## Requirements

### Requirement: Glossary density for new journeys
Each paragraph of a new journey SHALL introduce 6–8 glossary words. A word counts towards the paragraph where it first appears in the text. A paragraph outside 6–8 SHALL produce a warning. Published journeys (all journeys that exist when this change lands, including archived ones) SHALL keep the previous rule of 5–10 words per journey.

#### Scenario: New journey with a sparse paragraph
- **WHEN** a new journey's paragraph 3 introduces only 4 glossary words
- **THEN** `npm run check` warns about paragraph 3

#### Scenario: Published journey unchanged
- **WHEN** `npm run check` runs on `koffie` with its 6 glossary words
- **THEN** no glossary warning is raised for it

#### Scenario: Word in two paragraphs
- **WHEN** a glossary word appears in paragraphs 1 and 4
- **THEN** it counts only towards paragraph 1

### Requirement: Glossary selection rules
Glossary words SHALL be words a VWO 1 reader would likely have to guess: subject or technical words, abstract words, formal or old-fashioned words, and names of empires, institutions and movements. Words already explained in the sentence or in brackets SHALL still be eligible. Everyday words, even long ones, and people's names SHALL NOT be chosen. Each word SHALL be written exactly as it appears in the text, and each definition SHALL be one short, child-friendly Dutch sentence.

#### Scenario: Explained word
- **WHEN** the text says "soefi's (moslims die extra aandacht besteden aan hun geloof)"
- **THEN** "soefi's" may still be a glossary word

#### Scenario: Everyday word
- **WHEN** choosing between "gastvrijheid" and "Ottomaanse Rijk"
- **THEN** "Ottomaanse Rijk" is preferred and "gastvrijheid" is chosen only if the paragraph lacks harder candidates

### Requirement: Glossary proposed in the draft
`/write-text` SHALL include a glossary section in the draft, following the density and selection rules, so Jeremy reviews it together with the text. The draft check SHALL verify that every glossary word appears exactly in the text and has a definition, and SHALL warn about paragraphs outside 6–8.

#### Scenario: Glossary word missing from text
- **WHEN** Jeremy edits the text so a glossary word no longer appears
- **THEN** the draft check fails and names the word

### Requirement: Glossary source in new-journey
`/new-journey` SHALL use the draft's glossary when the draft has one, correcting only words that no longer match the text. When there is no draft, or the draft has no glossary entries, it SHALL generate the glossary itself using the same rules.

#### Scenario: Draft with glossary
- **WHEN** `/new-journey` runs on a draft that has a glossary section
- **THEN** the journey's glossary is taken from it

#### Scenario: Text from elsewhere
- **WHEN** Jeremy supplies a text with no glossary
- **THEN** `/new-journey` generates 6–8 glossary words per paragraph

### Requirement: First appearance highlighted
In the reader, a glossary word SHALL be highlighted and clickable only at its first appearance in each paragraph, including any list lines belonging to that paragraph. Later appearances in the same paragraph SHALL be plain text. This SHALL apply to every journey, wherever glossary words are shown (currently the chapter view only).

#### Scenario: Repeated word
- **WHEN** "koffiehuizen" is a glossary word and appears three times in one paragraph
- **THEN** only the first is a green button

#### Scenario: Word in a later paragraph
- **WHEN** the same word also appears in the next paragraph
- **THEN** its first appearance there is highlighted too
