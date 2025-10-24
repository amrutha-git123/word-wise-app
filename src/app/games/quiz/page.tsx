import { QuizGame } from "@/components/games/quiz-game";
import { vocabulary } from "@/lib/vocabulary";

export default function QuizGamePage() {
  const gameWords = vocabulary.slice(0, 10); // Take 10 words for the quiz

  return (
    <div className="space-y-6">
       <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          Vocabulary Quiz
        </h1>
        <p className="text-muted-foreground text-lg">
          Select the correct meaning for each word. Good luck!
        </p>
      </header>
      <QuizGame words={gameWords} />
    </div>
  );
}
