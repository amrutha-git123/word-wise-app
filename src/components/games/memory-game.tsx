"use client";

import { useState, useEffect } from 'react';
import { type VocabularyWord } from '@/lib/vocabulary';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { RefreshCw } from 'lucide-react';

type CardItem = {
  id: number;
  type: 'word' | 'meaning';
  content: string;
  matchId: number;
  isFlipped: boolean;
  isMatched: boolean;
};

const shuffleArray = (array: any[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export function MemoryGame({ words }: { words: VocabularyWord[] }) {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isGameWon, setIsGameWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const createGame = () => {
    const gameCards = words.flatMap((word, index) => {
      const matchId = index;
      return [
        { id: index * 2, type: 'word', content: word.word, matchId, isFlipped: false, isMatched: false },
        { id: index * 2 + 1, type: 'meaning', content: word.meaning, matchId, isFlipped: false, isMatched: false },
      ] as CardItem[];
    });

    setCards(shuffleArray(gameCards));
    setFlippedCards([]);
    setMoves(0);
    setIsGameWon(false);
    setIsChecking(false);
  }

  useEffect(() => {
    createGame();
  }, [words]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      setIsChecking(true);
      const [firstCardIndex, secondCardIndex] = flippedCards;
      const firstCard = cards[firstCardIndex];
      const secondCard = cards[secondCardIndex];

      if (firstCard.matchId === secondCard.matchId) {
        setCards(prevCards =>
          prevCards.map(card =>
            card.matchId === firstCard.matchId ? { ...card, isMatched: true } : card
          )
        );
        setFlippedCards([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map((card, index) =>
              (index === firstCardIndex || index === secondCardIndex) ? { ...card, isFlipped: false } : card
            )
          );
          setFlippedCards([]);
          setIsChecking(false);
        }, 1200);
      }
      setMoves(prev => prev + 1);
    }
  }, [flippedCards, cards]);
  
  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.isMatched)) {
        setTimeout(() => setIsGameWon(true), 500);
    }
  }, [cards]);


  const handleCardClick = (index: number) => {
    if (isChecking || cards[index].isFlipped || cards[index].isMatched) {
      return;
    }

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    setFlippedCards(prev => [...prev, index]);
  };

  return (
    <div>
        <div className="flex justify-between items-center mb-4">
            <p className="text-lg">Moves: <span className="font-bold text-primary">{moves}</span></p>
            <Button onClick={createGame} variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Restart Game
            </Button>
        </div>
        <div className="grid grid-cols-4 gap-4">
            {cards.map((card, index) => (
                <Card
                key={card.id}
                onClick={() => handleCardClick(index)}
                className={cn(
                    "aspect-square flex items-center justify-center text-center p-2 cursor-pointer transition-all duration-300",
                    {
                        "bg-muted hover:bg-muted/80": !card.isFlipped,
                        "bg-card border-primary": card.isFlipped && !card.isMatched,
                        "bg-accent/20 border-accent": card.isMatched,
                        "opacity-50 pointer-events-none": card.isMatched
                    }
                )}
                >
                <CardContent className="p-0 text-sm md:text-base">
                    <span className={cn({ 'invisible': !card.isFlipped })}>
                        {card.content}
                    </span>
                </CardContent>
                </Card>
            ))}
        </div>
         <AlertDialog open={isGameWon} onOpenChange={setIsGameWon}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle className="font-headline text-2xl">Congratulations!</AlertDialogTitle>
                    <AlertDialogDescription>
                        You've matched all the words in {moves} moves. Great job!
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction onClick={createGame}>Play Again</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}
