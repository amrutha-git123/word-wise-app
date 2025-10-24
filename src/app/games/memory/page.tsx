import { MemoryGame } from "@/components/games/memory-game";
import { vocabulary } from "@/lib/vocabulary";

export default function MemoryGamePage() {
  // Use 8 beginner or intermediate words for a 4x4 grid
  const gameWords = vocabulary.filter(w => w.level !== 'advanced').slice(0, 8); 

  return (
    <div className="space-y-6">
       <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          Memory Match
        </h1>
        <p className="text-muted-foreground text-lg">
          Flip the cards and match the words with their meanings.
        </p>
      </header>
      <MemoryGame words={gameWords} />
    </div>
  );
}
