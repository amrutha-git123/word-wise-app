"use client";

import { useState, useEffect } from "react";
import { type VocabularyWord } from "@/lib/vocabulary";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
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

type QuizQuestion = {
  questionWord: string;
  options: string[];
  correctAnswer: string;
};

const shuffleArray = (array: any[]) => [...array].sort(() => Math.random() - 0.5);

export function QuizGame({ words }: { words: VocabularyWord[] }) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const generateQuestions = () => {
      const quizQuestions = words.map((correctWord) => {
        const otherWords = words.filter(w => w.word !== correctWord.word);
        const incorrectAnswers = shuffleArray(otherWords)
          .slice(0, 3)
          .map(w => w.meaning);
        const options = shuffleArray([correctWord.meaning, ...incorrectAnswers]);
        return {
          questionWord: correctWord.word,
          options,
          correctAnswer: correctWord.meaning,
        };
      });
      setQuestions(shuffleArray(quizQuestions));
    };

    if (words.length > 0) {
      generateQuestions();
    }
  }, [words]);
  
  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return;

    setSelectedAnswer(answer);
    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore(s => s + 1);
    }
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(i => i + 1);
        setSelectedAnswer(null);
    } else {
        setIsFinished(true);
    }
  };

  const restartGame = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsFinished(false);
    setQuestions(shuffleArray(questions));
  }

  if (questions.length === 0) {
    return <div>Loading quiz...</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;

  return (
    <Card>
      <CardContent className="p-6">
        <Progress value={progress} className="mb-4" />
        <div className="my-6 min-h-[8rem]">
          <p className="text-lg text-muted-foreground">What is the meaning of:</p>
          <h2 className="text-4xl font-bold font-headline text-primary">{currentQuestion.questionWord}</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option) => {
             const isSelected = selectedAnswer === option;
             const isCorrect = option === currentQuestion.correctAnswer;
             const isWrong = isSelected && !isCorrect;
            return (
              <Button
                key={option}
                variant="outline"
                className={cn(
                    "h-auto justify-start text-left p-4 whitespace-normal",
                    selectedAnswer && isCorrect && "bg-primary/10 border-primary text-primary",
                    isWrong && "bg-destructive/10 border-destructive text-destructive"
                )}
                onClick={() => handleAnswer(option)}
                disabled={!!selectedAnswer}
              >
                {option}
              </Button>
            );
          })}
        </div>

        {selectedAnswer && (
            <div className="mt-6 flex flex-col items-center text-center">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                    <p className="text-lg font-semibold text-primary flex items-center gap-2"><CheckCircle /> Correct!</p>
                ) : (
                    <div>
                        <p className="text-lg font-semibold text-destructive flex items-center gap-2"><XCircle /> Incorrect.</p>
                        <p className="text-muted-foreground">The correct answer was: "{currentQuestion.correctAnswer}"</p>
                    </div>
                )}
                <Button onClick={handleNext} className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                    {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
                </Button>
            </div>
        )}

        <AlertDialog open={isFinished} onOpenChange={setIsFinished}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle className="font-headline text-2xl">Quiz Complete!</AlertDialogTitle>
                    <AlertDialogDescription>
                        You scored {score} out of {questions.length}.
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
