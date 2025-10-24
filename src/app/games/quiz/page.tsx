import { QuizGame } from "@/components/games/quiz-game";
import { Button } from "@/components/ui/button";
import { vocabulary } from "@/lib/vocabulary";
import { X } from "lucide-react";
import Link from "next/link";

export default function QuizGamePage() {
  const gameWords = vocabulary.slice(0, 10); // Take 10 words for the quiz

  return (
    <div className="space-y-6">
       <header className="space-y-2 flex justify-between items-start">
        <div>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            Vocabulary Quiz
          </h1>
          <p className="text-muted-foreground text-lg">
            Select the correct meaning for each word. Good luck!
          </p>
        </div>
         <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </Button>
        </Link>
      </header>
      <QuizGame words={gameWords} />
    </div>
  );
}
