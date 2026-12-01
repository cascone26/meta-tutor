import QuizRunner from "@/components/trivia/QuizRunner";
import { hpPalette } from "@/components/trivia/palettes";

export default function HarryPotterPlayPage() {
  return (
    <QuizRunner
      palette={hpPalette}
      title="Harry Potter"
      homeHref="/trivia/harry-potter"
      lockedCategory="harry-potter"
    />
  );
}
