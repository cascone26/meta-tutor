import QuizRunner from "@/components/trivia/QuizRunner";
import { hpBehindScenesPalette } from "@/components/trivia/palettes";

export default function HPBehindScenesPlayPage() {
  return (
    <QuizRunner
      palette={hpBehindScenesPalette}
      title="Behind the Scenes"
      homeHref="/trivia/hp-behind-scenes"
      lockedCategory="hp-behind-scenes"
    />
  );
}
