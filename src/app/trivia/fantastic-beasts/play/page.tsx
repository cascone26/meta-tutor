import QuizRunner from "@/components/trivia/QuizRunner";
import { fantasticBeastsPalette } from "@/components/trivia/palettes";

export default function FantasticBeastsPlayPage() {
  return (
    <QuizRunner
      palette={fantasticBeastsPalette}
      title="Fantastic Beasts"
      homeHref="/trivia/fantastic-beasts"
      lockedCategory="fantastic-beasts"
    />
  );
}
