import QuizRunner from "@/components/trivia/QuizRunner";
import { jkRowlingPalette } from "@/components/trivia/palettes";

export default function JKRowlingPlayPage() {
  return (
    <QuizRunner
      palette={jkRowlingPalette}
      title="J.K. Rowling & Beyond"
      homeHref="/trivia/jk-rowling"
      lockedCategory="jk-rowling"
    />
  );
}
