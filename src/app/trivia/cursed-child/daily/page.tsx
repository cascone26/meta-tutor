"use client";

import DailyChallenge from "@/components/trivia/DailyChallenge";
import { cursedChildPalette } from "@/components/trivia/palettes";
import { getQuestionsByCategory } from "@/lib/trivia-questions";

export default function CursedChildDaily() {
  return (
    <DailyChallenge
      palette={cursedChildPalette}
      title="Cursed Child"
      homeHref="/trivia/cursed-child"
      playHref="/trivia/cursed-child/play"
      pool={getQuestionsByCategory("cursed-child")}
      storageKey="mt_trivia_daily_cc"
      spreadAcrossCategories={false}
    />
  );
}
