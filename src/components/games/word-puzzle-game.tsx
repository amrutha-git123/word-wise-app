"use client";

import { useState, useEffect } from "react";
import { type VocabularyWord } from "@/lib/vocabulary";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CheckCircle, XCircle } from "lucide-react";

type Puzzle = {
  scrambled: string;
  original: string;
  meaning: string;
};

const shuffleArray = (array: any[]) => [...array].sort(() => Math.random() - 0.5);

const scrambleWord = (word: string): string => {
  let scrambled = shuffleArray(word.split('')).join('');
  // Make sure the scrambled word is not the same as the original
  while (scrambled === word && word.length > 1) {
    scrambled = shuffleArray(word.split('')).join('');
  }
  return scrambled;
};

export function WordPuzzleGame({ words }: { words: VocabularyWord[] }) {
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const generatePuzzles = () => {
      const newPuzzles = words.map(({ word, meaning }) => ({
        scrambled: scrambleWord(word),
        original: word,
        meaning,
      }));
      setPuzzles(shuffleArray(newPuzzles));
    };

    if (words.length > 0) {
      generatePuzzles();
    }
  }, [words]);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCorrect !== null) return;

    const isMatch = guess.trim().toLowerCase() === puzzles[currentPuzzleIndex].original.toLowerCase();
    setIsCorrect(isMatch);
    if (isMatch) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentPuzzleIndex < puzzles.length - 1) {
      setCurrentPuzzleIndex(i => i + 1);
      setGuess("");
      setIsCorrect(null);
    } else {
      setIsFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentPuzzleIndex(0);
    setScore(0);
    setGuess("");
    setIsCorrect(null);
    setIsFinished(false);
    setPuzzles(shuffleArray(puzzles));
  };

  if (puzzles.length === 0) {
    return <div>Loading puzzle...</div>;
  }

  const currentPuzzle = puzzles[currentPuzzleIndex];
  const progress = ((currentPuzzleIndex) / puzzles.length) * 100;

  return (
    <Card>
      <CardContent className="p-6">
        <Progress value={progress} className="mb-4" />
        <div className="my-6 text-center">
          <p className="text-lg text-muted-foreground">Unscramble this word:</p>
          <p className="text-4xl font-bold font-headline tracking-widest my-4 text-primary">
            {currentPuzzle.scrambled.toUpperCase()}
          </p>
          <p className="text-muted-foreground italic">Hint: {currentPuzzle.meaning}</p>
        </div>

        <form onSubmit={handleGuess} className="flex items-center gap-2 max-w-sm mx-auto">
          <Input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Your answer..."
            disabled={isCorrect !== null}
            className="text-center text-lg h-12"
            autoFocus
          />
          <Button type="submit" disabled={isCorrect !== null || !guess}>
            Check
          </Button>
        </form>
        
        {isCorrect !== null && (
          <div className="mt-6 flex flex-col items-center text-center">
            {isCorrect ? (
              <div className="flex flex-col items-center gap-2">
                <p className="text-lg font-semibold text-primary flex items-center gap-2">
                  <CheckCircle /> Correct!
                </p>
                <p className="text-muted-foreground">The word was "{currentPuzzle.original}".</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <p className="text-lg font-semibold text-destructive flex items-center gap-2">
                  <XCircle /> Not quite.
                </p>
                <p className="text-muted-foreground">The correct word was "{currentPuzzle.original}".</p>
              </div>
            )}
            <Button onClick={handleNext} className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
              {currentPuzzleIndex < puzzles.length - 1 ? "Next Word" : "Finish Game"}
            </Button>
          </div>
        )}

        <AlertDialog open={isFinished} onOpenChange={setIsFinished}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="font-headline text-2xl">Game Over!</AlertDialogTitle>
              <AlertDialogDescription>
                You unscrambled {score} out of {puzzles.length} words correctly.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction onClick={restartGame}>Play Again</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}
