"use client";

// Membrane finding (2026-12-25, clozemaster.com): fill-the-blank-in-a-real-sentence
// drilling beats isolated vocab flashcards — it tests the word in the exact context
// it was actually read in. Built entirely from the unit's own narrative + newVocab
// (same vocabLookup as UnitReader's tap-to-gloss) — no AI generation, so this works
// even when the AI backend is unavailable, and no new content was invented.
import { useMemo, useState } from "react";
import type { LatinUnit } from "@/lib/latin-lab/units";
import { buildVocabLookup, tokenizeSentence } from "@/lib/latin-lab/vocab-highlight";

type ClozeQuestion = { prompt: string; answer: string; choices: string[] };

function buildClozeQuestions(unit: LatinUnit): ClozeQuestion[] {
  const lookup = buildVocabLookup(unit.newVocab);
  const allForms = Array.from(new Set(Array.from(lookup.keys())));
  const out: ClozeQuestion[] = [];

  for (const sentence of unit.narrative) {
    const tokens = tokenizeSentence(sentence, lookup);
    const vocabTokenIndexes = tokens.map((t, i) => (t.vocab ? i : -1)).filter((i) => i >= 0);
    if (vocabTokenIndexes.length === 0) continue;
    const blankIdx = vocabTokenIndexes[Math.floor(Math.random() * vocabTokenIndexes.length)];
    const answer = tokens[blankIdx].text.toLowerCase().replace(/[.,;:!?]/g, "");
    const prompt = tokens.map((t, i) => (i === blankIdx ? "____" : t.text)).join("");

    const distractors = allForms.filter((f) => f !== answer);
    const picked: string[] = [];
    while (picked.length < Math.min(3, distractors.length)) {
      const candidate = distractors[Math.floor(Math.random() * distractors.length)];
      if (!picked.includes(candidate)) picked.push(candidate);
    }
    const choices = [answer, ...picked].sort(() => Math.random() - 0.5);
    out.push({ prompt, answer, choices });
  }
  return out;
}

export default function ClozeDrill({ unit, onDone }: { unit: LatinUnit; onDone: () => void }) {
  const questions = useMemo(() => buildClozeQuestions(unit), [unit]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  if (questions.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-sm mb-3" style={{ color: "#c17a3a" }}>
          This unit&apos;s narrative doesn&apos;t have enough vocab-matched sentences for a cloze drill yet.
        </p>
        <button onClick={onDone} className="text-sm underline" style={{ color: "#a08b73" }}>Back to reading</button>
      </div>
    );
  }

  const q = questions[index];

  function choose(choice: string) {
    if (picked) return;
    setPicked(choice);
    if (choice === q.answer) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (index + 1 >= questions.length) {
      onDone();
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs" style={{ color: "#a08b73" }}>
          {index + 1} / {questions.length} · {correctCount} correct
        </span>
      </div>
      <div className="rounded-xl p-5" style={{ background: "#221912", border: "1px solid #3a2d1f" }}>
        <p className="text-base mb-5" style={{ color: "#f0e6d8", lineHeight: 1.8 }}>{q.prompt}</p>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {q.choices.map((choice) => {
            const isPicked = picked === choice;
            const isAnswer = picked !== null && choice === q.answer;
            return (
              <button
                key={choice}
                onClick={() => choose(choice)}
                disabled={picked !== null}
                className="rounded-lg py-2 text-sm font-medium transition-colors"
                style={{
                  background: isAnswer ? "#1e2e1a" : isPicked ? "#2e1a1a" : "#1a1410",
                  color: isAnswer ? "#8fc26e" : isPicked ? "#c26e6e" : "#f0e6d8",
                  border: `1px solid ${isAnswer ? "#4a6b3a" : isPicked ? "#6b3a3a" : "#3a2d1f"}`,
                  opacity: picked !== null && !isAnswer && !isPicked ? 0.5 : 1,
                }}
              >
                {choice}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <button onClick={next} className="px-4 py-2 rounded-lg text-sm font-medium" style={{ background: "#c17a3a", color: "#1a1410" }}>
            {index + 1 >= questions.length ? "Finish" : "Next"}
          </button>
        )}
      </div>
    </div>
  );
}
