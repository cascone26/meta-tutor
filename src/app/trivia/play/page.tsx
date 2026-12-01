import QuizRunner from "@/components/trivia/QuizRunner";
import { generalPalette } from "@/components/trivia/palettes";
import { GENERAL_EXCLUDED_CATEGORIES } from "@/lib/trivia-questions";

export default function TriviaPlayPage() {
  return (
    <QuizRunner
      palette={generalPalette}
      title="General Trivia"
      homeHref="/trivia/general"
      excludeCategoriesForAll={GENERAL_EXCLUDED_CATEGORIES}
    />
  );
}
