'use client';

import { vocabulary, type VocabularyWord } from "@/lib/vocabulary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { PronunciationButton } from "../common/pronunciation-button";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { getAudio } from "@/app/conversation/actions";

function getWordForDay(): VocabularyWord {
  // This ensures the same word is shown for the entire day for all users.
  const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  return vocabulary[dayOfYear % vocabulary.length];
}

export function WordOfTheDay() {
  const [word, setWord] = useState<VocabularyWord | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();
  const audioRef = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // This is now safe because we are in a client component.
    const wordForDay = getWordForDay();
    setWord(wordForDay);
  }, []);

  const handlePlay = async (text: string) => {
    if (isPlaying) {
      return;
    }

    setIsPlaying(true);
    try {
      const result = await getAudio(text);

      if (result.success && result.data?.media) {
        const newAudio = new Audio(result.data.media);
        audioRef.current = newAudio;
        newAudio.play();
        newAudio.onended = () => {
          setIsPlaying(false);
        };
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
        setIsPlaying(false);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not play pronunciation.',
      });
      setIsPlaying(false);
    }
  };
  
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
            onClick={() => handlePlay(word.word)}
            isPlaying={isPlaying}
          />
        </div>
        <p className="text-lg text-muted-foreground">{word.meaning}</p>
        <p className="mt-2 text-sm italic">e.g., "{word.usage}"</p>
      </CardContent>
    </Card>
  );
}
