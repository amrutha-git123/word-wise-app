import { MemoryGame } from "@/components/games/memory-game";
import { Button } from "@/components/ui/button";
import { vocabulary } from "@/lib/vocabulary";
import { X } from "lucide-react";
import Link from "next/link";

export default function MemoryGamePage() {
  // Use 8 beginner or intermediate words for a 4x4 grid
  const gameWords = vocabulary.filter(w => w.level !== 'advanced').slice(0, 8); 

  return (
    <div className="space-y-6">
       <header className="space-y-2 flex justify-between items-start">
        <div>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            Memory Match
          </h1>
          <p className="text-muted-foreground text-lg">
            Flip the cards and match the words with their meanings.
          </p>
        </div>
        <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </Button>
        </Link>
      </header>
      <MemoryGame words={gameWords} />
    </div>
  );
}
