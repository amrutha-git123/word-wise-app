import { WordPuzzleGame } from "@/components/games/word-puzzle-game";
import { vocabulary } from "@/lib/vocabulary";

export default function WordPuzzlePage() {
  // Use 10 words for the puzzle game
  const gameWords = vocabulary.slice(0, 10); 

  return (
    <div className="space-y-6">
       <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          Word Scramble
        </h1>
        <p className="text-muted-foreground text-lg">
          Unscramble the letters to form a meaningful word.
        </p>
      </header>
      <WordPuzzleGame words={gameWords} />
    </div>
  );
}
