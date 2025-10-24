
'use client';

import { vocabulary, type VocabularyWord } from "@/lib/vocabulary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { PronunciationButton } from "../common/pronunciation-button";
import { useEffect, useState } from "react";
import { usePronunciation } from "@/hooks/use-pronunciation";

function getWordForDay(): VocabularyWord {
  // This ensures the same word is shown for the entire day for all users.
  const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  return vocabulary[dayOfYear % vocabulary.length];
}

export function WordOfTheDay() {
  const [word, setWord] = useState<VocabularyWord | null>(null);
  const { playAudio, isAudioPlaying, playingText } = usePronunciation();

  useEffect(() => {
    // This is now safe because we are in a client component.
    const wordForDay = getWordForDay();
    setWord(wordForDay);
  }, []);
  
  if (!word) {
    return (
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium font-body">Word of the Day</CardTitle>
          <Lightbulb className="h-5 w-5 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="h-20" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium font-body">Word of the Day</CardTitle>
        <Lightbulb className="h-5 w-5 text-accent" />
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
          <h3 className="text-2xl font-bold font-headline text-primary">{word.word}</h3>
          <PronunciationButton
            onClick={() => playAudio(word.word)}
            isPlaying={isAudioPlaying && playingText === word.word}
          />
        </div>
        <p className="text-lg text-muted-foreground">{word.meaning}</p>
        <p className="mt-2 text-sm italic">e.g., "{word.usage}"</p>
      </CardContent>
    </Card>
  );
}
