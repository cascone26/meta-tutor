"use client";

import DailyChallenge from "@/components/trivia/DailyChallenge";
import { fantasticBeastsPalette } from "@/components/trivia/palettes";
import { getQuestionsByCategory } from "@/lib/trivia-questions";

export default function FantasticBeastsDaily() {
  return (
    <DailyChallenge
      palette={fantasticBeastsPalette}
      title="Fantastic Beasts"
      homeHref="/trivia/fantastic-beasts"
      playHref="/trivia/fantastic-beasts/play"
      pool={getQuestionsByCategory("fantastic-beasts")}
      storageKey="mt_trivia_daily_fb"
      spreadAcrossCategories={false}
    />
  );
}
