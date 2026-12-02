"use client";

import DailyChallenge from "@/components/trivia/DailyChallenge";
import { jkRowlingPalette } from "@/components/trivia/palettes";
import { getQuestionsByCategory } from "@/lib/trivia-questions";

export default function JKRowlingDaily() {
  return (
    <DailyChallenge
      palette={jkRowlingPalette}
      title="J.K. Rowling & Beyond"
      homeHref="/trivia/jk-rowling"
      playHref="/trivia/jk-rowling/play"
      pool={getQuestionsByCategory("jk-rowling")}
      storageKey="mt_trivia_daily_jkr"
      spreadAcrossCategories={false}
    />
  );
}
