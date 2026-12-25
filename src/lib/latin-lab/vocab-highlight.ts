// Membrane finding (2026-12-25, lingq.com + readlang.com): color-coding/highlighting
// known vocab inline in the reading text, with tap-to-reveal gloss, beats a separate
// vocab list the learner has to cross-reference manually. Built entirely from each
// unit's own newVocab data (already hand-curated per unit, often pre-listing inflected
// forms in parens/commas, e.g. "habitare (habitat, habitant)") — no morphological
// analysis invented, only exact-form matching against what's already there.
import type { LatinVocabItem } from "./units";

export function wordFormsFor(vocab: LatinVocabItem): string[] {
  // "in + ablative" -> only "in" is a real word form; "ablative" is a grammar term.
  const beforePlus = vocab.latin.split("+")[0];
  // "habitare (habitat, habitant)" -> ["habitare", "habitat", "habitant"]
  // "laetus, laeta" -> ["laetus", "laeta"]
  return beforePlus
    .replace(/[()]/g, ",")
    .split(",")
    .map((w) => w.trim().toLowerCase())
    .filter(Boolean);
}

export function buildVocabLookup(newVocab: LatinVocabItem[]): Map<string, LatinVocabItem> {
  const map = new Map<string, LatinVocabItem>();
  for (const v of newVocab) {
    for (const form of wordFormsFor(v)) {
      if (!map.has(form)) map.set(form, v);
    }
  }
  return map;
}

export type SentenceToken = { text: string; vocab: LatinVocabItem | null };

export function tokenizeSentence(sentence: string, lookup: Map<string, LatinVocabItem>): SentenceToken[] {
  // Split keeping whitespace/punctuation as their own tokens so the original
  // sentence renders unchanged, just with vocab words individually wrappable.
  const parts = sentence.split(/(\s+|[.,;:!?])/);
  return parts
    .filter((p) => p.length > 0)
    .map((p) => {
      const normalized = p.toLowerCase().replace(/[.,;:!?]/g, "");
      const vocab = normalized ? lookup.get(normalized) ?? null : null;
      return { text: p, vocab };
    });
}
