// Glossary counting shared by check-draft.mjs and check-journeys.mjs. Matching mirrors app.js: one pass
// with Unicode-aware word boundaries and alternatives in glossary order, so a later word never matches
// inside an earlier one. A word belongs to the paragraph where it first appears.
export const GLOSSARY_PER_PARAGRAPH = [6, 8];

const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function glossaryByParagraph(paragraphs, words) {
  const introduced = paragraphs.map(() => []);
  if (!words.length) return { introduced, missing: [] };
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${words.map(escapeRegExp).join('|')})(?![\\p{L}\\p{N}])`, 'gu');
  const seen = new Set();
  paragraphs.forEach((text, i) => {
    for (const [word] of text.replace(/\*/g, '').matchAll(pattern)) {
      if (!seen.has(word)) { seen.add(word); introduced[i].push(word); }
    }
  });
  return { introduced, missing: words.filter(w => !seen.has(w)) };
}

// Warnings for paragraphs outside the 6–8 range, phrased for both checkers.
export function glossaryDensityWarnings(paragraphs, words) {
  const [min, max] = GLOSSARY_PER_PARAGRAPH;
  const { introduced } = glossaryByParagraph(paragraphs, words);
  return introduced.flatMap((list, i) => list.length < min || list.length > max
    ? [`paragraph ${i + 1} introduces ${list.length} glossary word(s); aim for ${min}–${max}`] : []);
}
