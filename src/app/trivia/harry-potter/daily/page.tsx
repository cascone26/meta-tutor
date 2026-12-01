"use client";

import DailyChallenge from "@/components/trivia/DailyChallenge";
import { hpPalette } from "@/components/trivia/palettes";
import { getQuestionsByCategory } from "@/lib/trivia-questions";

export default function HarryPotterDaily() {
  return (
    <DailyChallenge
      palette={hpPalette}
      title="Harry Potter"
      homeHref="/trivia/harry-potter"
      playHref="/trivia/harry-potter/play"
      pool={getQuestionsByCategory("harry-potter")}
      storageKey="mt_trivia_daily_hp"
      spreadAcrossCategories={false}
    />
  );
}
