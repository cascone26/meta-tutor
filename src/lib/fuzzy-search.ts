// Shared "smart search" used anywhere in the app that needs search to still find the
// right thing when the query is slightly off (typo, partial word, a related term rather
// than the exact label) — Jacob, 2026-12-05: "when i search, i can easily access, even
// if im off in the search... idk like tags or just smart search or however." Plain
// `.includes()` matching (what Latin Lab's search used before) fails on anything but an
// exact substring. This adds: substring (fast path) -> per-word typo tolerance (bounded
// Levenshtein distance, scaled to word length) -> a small synonym table for the
// study-domain terms people actually type instead of the exact label.

// A query word matching a synonym pulls in every word in its group — lets "cases" find
// "declension" charts, "verb" find "conjugation"/amo/sum entries, etc., without having
// to hand-tag every chart/vocab/unit record with explicit tags.
const SYNONYM_GROUPS: string[][] = [
  ["case", "cases", "declension", "declensions", "noun", "nouns"],
  ["verb", "verbs", "conjugation", "conjugations", "tense", "tenses"],
  ["word", "words", "vocab", "vocabulary", "meaning", "meanings"],
  ["adjective", "adjectives", "describing"],
  ["preposition", "prepositions"],
  ["number", "numbers", "counting"],
  ["saying", "sayings", "phrase", "phrases", "quote", "quotes", "motto"],
  ["sound", "sounds", "pronunciation", "pronounce", "say", "speak"],
];
const SYNONYMS = new Map<string, Set<string>>();
for (const group of SYNONYM_GROUPS) {
  const set = new Set(group);
  for (const word of group) SYNONYMS.set(word, set);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = new Array(b.length + 1);
  const curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

// How many edits a word is allowed to be off by before we stop calling it a match —
// scales with word length so a 3-letter word needs to be near-exact but a long word
// (e.g. "declension") tolerates a couple of typos.
function distanceBudget(len: number): number {
  if (len <= 3) return 0;
  if (len <= 5) return 1;
  return 2;
}

function wordsOf(s: string): string[] {
  return s.toLowerCase().match(/[a-zā-ʒ]+/g) ?? [];
}

function wordMatches(queryWord: string, textWord: string): boolean {
  if (queryWord === textWord) return true;
  // Substring matching only kicks in once BOTH sides are long enough to mean
  // something — otherwise a short connector word ("the", "in", "et") is very
  // likely to be a coincidental substring of an arbitrary long query, which
  // was turning literally any garbage string into a hit (caught via a real
  // screenshot: "xyzqwerty" was matching real units/charts before this guard).
  if (textWord.length >= 3 && queryWord.length >= 3 && (textWord.includes(queryWord) || queryWord.includes(textWord))) return true;
  const synonyms = SYNONYMS.get(queryWord);
  if (synonyms && (synonyms.has(textWord) || (textWord.length >= 3 && [...synonyms].some((s) => textWord.includes(s))))) return true;
  if (queryWord.length >= 4 && textWord.length >= 4) {
    return levenshtein(queryWord, textWord) <= distanceBudget(Math.max(queryWord.length, textWord.length));
  }
  return false;
}

/** True if every word in `query` fuzzy-matches somewhere in `haystack`. */
export function fuzzyIncludes(haystack: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (haystack.toLowerCase().includes(q)) return true;
  const queryWords = wordsOf(q);
  if (queryWords.length === 0) return false;
  const textWords = wordsOf(haystack);
  if (textWords.length === 0) return false;
  return queryWords.every((qw) => textWords.some((tw) => wordMatches(qw, tw)));
}
