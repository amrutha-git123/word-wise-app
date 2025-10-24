
"use client";

import { useState, useEffect } from "react";
import { type VocabularyWord } from "@/lib/vocabulary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { CheckCircle, XCircle, Lightbulb } from "lucide-react";
import { getAudio } from "@/app/conversation/actions";
import { useToast } from "@/hooks/use-toast";
import { PronunciationButton } from "../common/pronunciation-button";

type Puzzle = {
  scrambled: string;
  original: string;
  meaning: string;
  usage: string;
};

type CorrectState = 'correct' | 'incorrect' | 'revealed';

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
  const [isCorrect, setIsCorrect] = useState<CorrectState | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useState<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const generatePuzzles = () => {
      const newPuzzles = words.map(({ word, meaning, usage }) => ({
        scrambled: scrambleWord(word),
        original: word,
        meaning,
        usage,
      }));
      setPuzzles(shuffleArray(newPuzzles));
    };

    if (words.length > 0) {
      generatePuzzles();
    }
  }, [words]);

  const handlePlayAudio = async (text: string) => {
    if (isAudioPlaying) {
      return;
    }
    setIsAudioPlaying(true);
    try {
      const result = await getAudio(text);
      if (result.success && result.data?.media) {
        const newAudio = new Audio(result.data.media);
        audioRef.current = newAudio;
        newAudio.play();
        newAudio.onended = () => {
          setIsAudioPlaying(false);
          audioRef.current = null;
        };
      } else {
        toast({
          variant: 'destructive',
          title: 'Audio Error',
          description: result.error,
        });
        setIsAudioPlaying(false);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not play pronunciation.',
      });
      setIsAudioPlaying(false);
    }
  };

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCorrect !== null) return;

    const isMatch = guess.trim().toLowerCase() === puzzles[currentPuzzleIndex].original.toLowerCase();
    setIsCorrect(isMatch ? 'correct' : 'incorrect');
    if (isMatch) {
      setScore(s => s + 1);
    }
  };

  const handleLearn = () => {
    if (isCorrect !== null) return;
    setIsCorrect('revealed');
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

        {!isCorrect && (
          <form onSubmit={handleGuess} className="flex items-start justify-center gap-2 max-w-sm mx-auto">
            <div className="flex-1">
              <Input
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Your answer..."
                disabled={isCorrect !== null}
                className="text-center text-lg h-12"
                autoFocus
              />
            </div>
            <Button type="submit" disabled={isCorrect !== null || !guess} className="h-12">
              Check
            </Button>
            <Button type="button" variant="outline" onClick={handleLearn} disabled={isCorrect !== null} className="h-12">
              <Lightbulb className="w-4 h-4 mr-2" />
              Learn
            </Button>
          </form>
        )}
        
        {isCorrect !== null && (
          <div className="mt-6 flex flex-col items-center text-center">
            {isCorrect === 'correct' && (
              <div className="flex flex-col items-center gap-2">
                <p className="text-lg font-semibold text-primary flex items-center gap-2">
                  <CheckCircle /> Correct!
                </p>
              </div>
            )}
            {isCorrect === 'incorrect' && (
              <div className="flex flex-col items-center gap-2">
                <p className="text-lg font-semibold text-destructive flex items-center gap-2">
                  <XCircle /> Not quite.
                </p>
              </div>
            )}
            {isCorrect === 'revealed' && (
               <div className="flex flex-col items-center gap-2">
                <p className="text-lg font-semibold text-accent-foreground flex items-center gap-2">
                  <Lightbulb /> Here's the answer!
                </p>
              </div>
            )}

            <Card className="mt-4 max-w-md w-full text-left">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>{currentPuzzle.original}</span>
                   <PronunciationButton
                    onClick={() => handlePlayAudio(currentPuzzle.original)}
                    isPlaying={isAudioPlaying}
                  />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-muted-foreground">{currentPuzzle.meaning}</p>
                  <p className="italic">"{currentPuzzle.usage}"</p>
                </div>
              </CardContent>
            </Card>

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
