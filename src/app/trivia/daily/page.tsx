"use client";

import DailyChallenge from "@/components/trivia/DailyChallenge";
import { generalPalette } from "@/components/trivia/palettes";
import { getGeneralQuestionBank } from "@/lib/trivia-questions";

export default function TriviaDaily() {
  return (
    <DailyChallenge
      palette={generalPalette}
      title="General Trivia"
      homeHref="/trivia/general"
      playHref="/trivia/play"
      pool={getGeneralQuestionBank()}
      storageKey="mt_trivia_daily"
      spreadAcrossCategories
    />
  );
}
