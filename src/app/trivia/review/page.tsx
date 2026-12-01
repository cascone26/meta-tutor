"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TriviaSRSCard } from "@/lib/trivia-types";
import { isTriviaDueForReview, updateTriviaSRSCard } from "@/lib/trivia-srs";
import { TRIVIA_CATEGORIES } from "@/lib/trivia-categories";
import { generalPalette as p } from "@/components/trivia/palettes";

function BackLink() {
  return (
    <Link href="/trivia" className={`inline-block text-xs ${p.mutedText} hover:opacity-80 transition-opacity mb-6`}>
      ← Trivia
    </Link>
  );
}

export default function TriviaReviewPage() {
  const [allCards, setAllCards] = useState<TriviaSRSCard[]>([]);
  const [dueCards, setDueCards] = useState<TriviaSRSCard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    const loadCards = async () => {
      try {
        const res = await fetch("/api/trivia-progress");
        if (res.ok) {
          const data = await res.json();
          setAllCards(data.srsCards || []);
          setDueCards((data.srsCards || []).filter(isTriviaDueForReview));
        }
      } catch (e) {
        console.error("Failed to load SRS cards:", e);
      }
      setMounted(true);
    };

    loadCards();
  }, []);

  async function handleRate(quality: number) {
    const card = allCards.find((c) => c.id === dueCards[currentIndex].id);
    if (!card) return;

    const updated = updateTriviaSRSCard(card, quality);
    const newAll = allCards.map((c) => (c.id === updated.id ? updated : c));
    setAllCards(newAll);
    setReviewedCount((prev) => prev + 1);

    await fetch("/api/trivia-progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "upsertSRSCard", ...updated, easeFactor: updated.easeFactor }),
    }).catch((e) => console.error("Failed to update SRS card:", e));

    const remaining = dueCards.filter((_, i) => i > currentIndex);
    if (remaining.length > 0) {
      setCurrentIndex((prev) => prev + 1);
      setShowAnswer(false);
    } else {
      setDueCards([]);
    }
  }

  async function handleDelete(id: string) {
    const newAll = allCards.filter((c) => c.id !== id);
    setAllCards(newAll);
    const newDue = dueCards.filter((c) => c.id !== id);
    setDueCards(newDue);

    await fetch("/api/trivia-progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "deleteSRSCard", id }),
    }).catch((e) => console.error("Failed to delete SRS card:", e));

    if (currentIndex >= newDue.length && newDue.length > 0) {
      setCurrentIndex(newDue.length - 1);
    } else if (newDue.length === 0) {
      setDueCards([]);
    }
  }

  if (!mounted) {
    return <div className={`min-h-screen ${p.pageBg}`} />;
  }

  if (allCards.length === 0) {
    return (
      <div className={`min-h-screen flex flex-col justify-center ${p.pageBg}`}>
        <div className="text-center space-y-4 px-6">
          <p className="text-4xl opacity-40">♻️</p>
          <h1 className="text-xl font-bold">Review Deck Empty</h1>
          <p className={`text-sm ${p.mutedText}`}>Play quizzes to add questions to your review deck.</p>
          <Link
            href="/trivia/play"
            className={`inline-block mt-4 py-3 px-8 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${p.primaryBtn}`}
          >
            Start Playing
          </Link>
          <div>
            <BackLink />
          </div>
        </div>
      </div>
    );
  }

  if (dueCards.length === 0 && reviewedCount === 0) {
    return (
      <div className={`min-h-screen flex flex-col justify-center ${p.pageBg}`}>
        <div className="text-center space-y-4 px-6">
          <p className="text-4xl opacity-60">✓</p>
          <h1 className="text-xl font-bold">All Caught Up</h1>
          <p className={`text-sm ${p.mutedText}`}>No cards due. Come back tomorrow.</p>
          <div className={`rounded-xl p-4 max-w-xs mx-auto ${p.cardBg} ${p.cardBorder}`}>
            <p className={`text-sm ${p.mutedText}`}>
              <strong>{allCards.length}</strong> cards in your deck
            </p>
          </div>
          <Link
            href="/trivia/play"
            className={`inline-block mt-4 py-3 px-8 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${p.primaryBtn}`}
          >
            Play More
          </Link>
          <div>
            <BackLink />
          </div>
        </div>
      </div>
    );
  }

  if (currentIndex >= dueCards.length) {
    return (
      <div className={`min-h-screen flex flex-col justify-center ${p.pageBg}`}>
        <div className="text-center space-y-4 px-6">
          <p className="text-4xl">✓</p>
          <h1 className={`text-xl font-bold ${p.heading}`}>Review Complete</h1>
          <p className={`text-sm ${p.mutedText}`}>{reviewedCount} cards reviewed</p>
          <div className="flex gap-3 justify-center pt-2">
            <Link href="/trivia/play" className={`py-3 px-6 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${p.primaryBtn}`}>
              Play
            </Link>
            <Link href="/trivia" className={`py-3 px-6 rounded-xl font-bold transition-all hover:-translate-y-0.5 ${p.secondaryBtn}`}>
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const card = dueCards[currentIndex];
  const catInfo = TRIVIA_CATEGORIES[card.category];

  return (
    <div className={`min-h-screen flex flex-col ${p.pageBg}`}>
      <div className={`h-1 w-full overflow-hidden ${p.progressTrack}`}>
        <div
          className={`h-full transition-all ${p.progressFill}`}
          style={{ width: `${((currentIndex + 1) / dueCards.length) * 100}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        <div className="max-w-2xl mx-auto w-full">
          <BackLink />

          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: catInfo.color }}>
            {catInfo.icon} {catInfo.label}
          </div>

          <h2 className="text-2xl font-semibold mb-8 leading-snug">{card.question}</h2>

          {!showAnswer ? (
            <button
              onClick={() => setShowAnswer(true)}
              className={`w-full py-6 rounded-2xl font-bold transition-all hover:-translate-y-0.5 mb-6 ${p.primaryBtn}`}
            >
              Reveal Answer
            </button>
          ) : (
            <>
              <div className="rounded-2xl p-6 mb-6 bg-emerald-900/40 border-2 border-emerald-400">
                <p className="text-2xl font-bold text-center text-emerald-100">{card.answer}</p>
              </div>

              {card.explanation && (
                <div className={`rounded-xl p-4 mb-6 ${p.cardBg} ${p.cardBorder}`}>
                  <p className={`text-sm ${p.mutedText}`}>{card.explanation}</p>
                </div>
              )}

              <div className="space-y-3 mb-6">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleRate(0)}
                    className="py-3 rounded-xl font-semibold transition-all hover:-translate-y-0.5 bg-red-950/50 text-red-200 border border-red-500"
                  >
                    Forgot (0)
                  </button>
                  <button
                    onClick={() => handleRate(2)}
                    className="py-3 rounded-xl font-semibold transition-all hover:-translate-y-0.5 bg-red-950/50 text-red-200 border border-red-500"
                  >
                    Difficult (2)
                  </button>
                  <button
                    onClick={() => handleRate(4)}
                    className="py-3 rounded-xl font-semibold transition-all hover:-translate-y-0.5 bg-emerald-900/40 text-emerald-100 border border-emerald-400"
                  >
                    Good (4)
                  </button>
                  <button
                    onClick={() => handleRate(5)}
                    className="py-3 rounded-xl font-semibold transition-all hover:-translate-y-0.5 bg-emerald-900/40 text-emerald-100 border border-emerald-400"
                  >
                    Easy (5)
                  </button>
                </div>

                <button
                  onClick={() => handleDelete(card.id)}
                  className={`w-full py-2 rounded-xl font-medium text-sm transition-all ${p.cardBg} ${p.cardBorder}`}
                >
                  Delete Card
                </button>
              </div>
            </>
          )}

          <div className={`text-center text-sm ${p.mutedText}`}>
            {currentIndex + 1} of {dueCards.length}
          </div>
        </div>
      </div>
    </div>
  );
}
