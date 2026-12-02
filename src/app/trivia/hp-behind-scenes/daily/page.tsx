"use client";

import DailyChallenge from "@/components/trivia/DailyChallenge";
import { hpBehindScenesPalette } from "@/components/trivia/palettes";
import { getQuestionsByCategory } from "@/lib/trivia-questions";

export default function HPBehindScenesDaily() {
  return (
    <DailyChallenge
      palette={hpBehindScenesPalette}
      title="Behind the Scenes"
      homeHref="/trivia/hp-behind-scenes"
      playHref="/trivia/hp-behind-scenes/play"
      pool={getQuestionsByCategory("hp-behind-scenes")}
      storageKey="mt_trivia_daily_bts"
      spreadAcrossCategories={false}
    />
  );
}
