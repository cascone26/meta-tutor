import QuizRunner from "@/components/trivia/QuizRunner";
import { cursedChildPalette } from "@/components/trivia/palettes";

export default function CursedChildPlayPage() {
  return (
    <QuizRunner
      palette={cursedChildPalette}
      title="Cursed Child"
      homeHref="/trivia/cursed-child"
      lockedCategory="cursed-child"
    />
  );
}
