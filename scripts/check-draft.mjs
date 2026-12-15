// Checks a /write-text draft before it goes to Jeremy or into /new-journey. Run: npm run check:draft -- <slug> [--words=450] [--open=2] [--text]
// Length is a soft guide: outside the band (400–520 for 450) is a warning, never an error. Readable text comes first.
// --text checks only the title, paragraphs and word count (use it right after writing the text, before the questions).
// A "## Woordenlijst" section ("- woord: definitie") is checked for exact matches and 6–8 words per paragraph.
// It uses the same multiple-choice rules as `npm run check` (scripts/lib/quiz-rules.mjs).
import { readFile } from 'node:fs/promises';
import { checkQuizRules } from './lib/quiz-rules.mjs';
import { glossaryByParagraph, glossaryDensityWarnings } from './lib/glossary-rules.mjs';

const slug = process.argv.slice(2).find(a => !a.startsWith('--'));
const flag = (name, fallback) => Number(process.argv.find(a => a.startsWith(`--${name}=`))?.split('=')[1]) || fallback;
const targetWords = flag('words', 450), targetOpen = flag('open', 2);
if (!slug) { console.log('Usage: npm run check:draft -- <slug> [--words=450] [--open=2] [--text]'); process.exit(1); }

const errors = [], warnings = [];
const fail = m => errors.push(m), warn = m => warnings.push(m);
let source;
try { source = await readFile(new URL(`../drafts/${slug}.md`, import.meta.url), 'utf8'); }
catch { console.log(`drafts/${slug}.md not found.`); process.exit(1); }

const sections = source.split(/^## /m);
const textPart = sections[0];
const section = name => sections.find(s => s.startsWith(name))?.slice(name.length).trim() ?? null;
const words = s => s.replace(/\*/g, '').split(/\s+/).filter(Boolean).length;

// Text: title plus paragraphs.
const blocks = textPart.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
const title = blocks.find(b => b.startsWith('# '));
const paragraphs = blocks.filter(b => !b.startsWith('#'));
if (!title) fail('missing "# Titel: Ondertitel" line');
else if (!/^# .+: .+/.test(title)) warn('title is not in the form "Titel: Ondertitel"');
if (paragraphs.length < 3 || paragraphs.length > 6) fail(`needs 3–6 paragraphs, has ${paragraphs.length}`);
const perParagraph = paragraphs.map(words), total = perParagraph.reduce((a, b) => a + b, 0);
const low = Math.round(targetWords * 0.888), high = Math.round(targetWords * 1.155);
if (total < low || total > high) warn(`${total} words; the soft guide for ${targetWords} is ${low}–${high} (fine to stay outside it if the text reads better)`);
perParagraph.forEach((n, i) => {
  if (n > 150) fail(`paragraph ${i + 1} has ${n} words (max about 150)`);
  if (n < 40) warn(`paragraph ${i + 1} has only ${n} words`);
});

const textOnly = process.argv.includes('--text');
if (textOnly) {
  console.log(`${slug}: ${total} words in ${paragraphs.length} paragraphs (${perParagraph.join(' + ')}); target ${targetWords} (${low}–${high}).`);
  for (const w of warnings) console.log(`warning  ${w}`);
  for (const e of errors) console.log(`error    ${e}`);
  console.log(errors.length ? `${errors.length} error(s).` : 'Text OK.');
  process.exit(errors.length ? 1 : 0);
}

// Open questions: "1. TEKSTBEGRIP & ANALYSE · alinea 2[, 4]", the question, then "Modelantwoord:".
const parseAlinea = text => [...String(text).matchAll(/\d+/g)].map(m => Number(m[0]));
const openText = section('Open vragen');
const open = (openText ?? '').split(/^\d+\.\s+/m).slice(1).map(block => {
  const [header, ...lines] = block.trim().split('\n');
  const body = lines.join('\n'), at = body.search(/^Modelantwoord:/m);
  return { header, label: header.split(/\s*[·•]\s*/)[0].trim(), alinea: parseAlinea(header.split(/alinea/i)[1] ?? ''),
    q: (at < 0 ? body : body.slice(0, at)).trim(), model: at < 0 ? '' : body.slice(at).replace(/^Modelantwoord:\s*/, '').trim() };
});
if (openText === null) fail('missing "## Open vragen" section');
if (open.length !== targetOpen) fail(`has ${open.length} open questions; expected ${targetOpen}`);
open.forEach((o, i) => {
  const at = `open question ${i + 1}`;
  if (!['TEKSTBEGRIP & ANALYSE', 'WOORDENSCHAT'].includes(o.label)) fail(`${at}: label must be TEKSTBEGRIP & ANALYSE or WOORDENSCHAT`);
  if (!o.alinea.length || o.alinea.some(n => n < 1 || n > paragraphs.length)) fail(`${at}: needs "alinea N" (1–${paragraphs.length}); several may be listed as "alinea 2, 4"`);
  if (!o.q) fail(`${at}: no question text`);
  if (!o.model) fail(`${at}: no Modelantwoord`);
});

// Multiple choice: "1. alinea 3", question, A–D, "Antwoord: C", "Uitleg:".
const mcText = section('Meerkeuzevragen');
if (mcText === null) fail('missing "## Meerkeuzevragen" section');
const questions = (mcText ?? '').split(/^\d+\.\s+/m).slice(1).map((block, i) => {
  const lines = block.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const alinea = parseAlinea(lines[0].replace(/^alinea/i, ''))[0];
  const optionAt = lines.findIndex(l => /^A\.\s/.test(l));
  const options = ['A', 'B', 'C', 'D'].map(L => lines.find(l => l.startsWith(`${L}. `))?.slice(3).trim());
  const answerLetter = lines.find(l => /^Antwoord:/.test(l))?.replace(/^Antwoord:\s*/, '').trim().toUpperCase();
  const explanation = lines.find(l => /^Uitleg:/.test(l))?.replace(/^Uitleg:\s*/, '').trim();
  const q = { n: i + 1, alinea, q: lines.slice(1, optionAt < 0 ? 1 : optionAt).join(' '), options, answer: 'ABCD'.indexOf(answerLetter), chapter: alinea - 1, explanation };
  const at = `question ${i + 1}`;
  if (!alinea || alinea > paragraphs.length) fail(`${at}: needs "alinea N" (1–${paragraphs.length})`);
  if (!q.q) fail(`${at}: no question text`);
  if (options.some(o => !o)) fail(`${at}: needs four options A–D`);
  if (q.answer < 0) fail(`${at}: "Antwoord:" must be A, B, C or D`);
  if (!explanation) fail(`${at}: no Uitleg`);
  return q;
});
if (mcText !== null && questions.length !== 7) fail(`has ${questions.length} multiple-choice questions; needs 7`);
if (questions.length && questions.every(q => q.options.every(Boolean) && q.answer >= 0)) {
  const rules = checkQuizRules(questions, paragraphs.length);
  rules.errors.forEach(fail);
  rules.warnings.forEach(w => warn(w.replace('chapter', 'paragraph')));
}
// Glossary: "- woord: definitie" lines, each word exactly as in the text.
const glossaryText = section('Woordenlijst');
const glossary = (glossaryText ?? '').split('\n').map(l => l.trim()).filter(l => l.startsWith('- ')).map(l => {
  const at = l.indexOf(':');
  return at < 0 ? { word: l.slice(2).trim(), definition: '' } : { word: l.slice(2, at).trim(), definition: l.slice(at + 1).trim() };
});
if (glossaryText === null) warn('missing "## Woordenlijst" section');
else if (!glossary.length) warn('"## Woordenlijst" has no "- woord: definitie" lines');
glossary.forEach(({ word, definition }) => { if (!definition) fail(`glossary word "${word}" has no definition`); });
const glossaryWords = glossary.map(g => g.word).filter(Boolean);
if (new Set(glossaryWords).size !== glossaryWords.length) fail('glossary lists a word twice');
glossaryByParagraph(paragraphs, glossaryWords).missing.forEach(w => fail(`glossary word "${w}" does not appear in the text exactly`));
if (glossaryWords.length) glossaryDensityWarnings(paragraphs, glossaryWords).forEach(warn);
if (section('Bronnen en controle') === null) warn('missing "## Bronnen en controle" section');

console.log(`${slug}: ${total} words in ${paragraphs.length} paragraphs (${perParagraph.join(' + ')}), ${open.length} open and ${questions.length} multiple-choice questions, ${glossaryWords.length} glossary words.`);
for (const w of warnings) console.log(`warning  ${w}`);
for (const e of errors) console.log(`error    ${e}`);
console.log(errors.length ? `${errors.length} error(s).` : `Draft OK${warnings.length ? ` with ${warnings.length} warning(s)` : ''}.`);
process.exit(errors.length ? 1 : 0);
