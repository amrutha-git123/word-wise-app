
'use client';
import { phrases, type Phrase } from "@/lib/phrases";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";
import { PronunciationButton } from "../common/pronunciation-button";
import { useEffect, useState } from "react";
import { usePronunciation } from "@/hooks/use-pronunciation";

function getPhraseForDay(): Phrase {
  // This ensures the same phrase is shown for the entire day for all users.
  const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  return phrases[dayOfYear % phrases.length];
}

export function PhraseOfTheDay() {
  const [phrase, setPhrase] = useState<Phrase | null>(null);
  const { playAudio, isAudioPlaying, playingText } = usePronunciation();

  useEffect(() => {
    setPhrase(getPhraseForDay());
  }, []);

  if (!phrase) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium font-body">{phrase.type.charAt(0).toUpperCase() + phrase.type.slice(1)} of the Day</CardTitle>
        <Star className="h-5 w-5 text-yellow-500" />
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2">
          <h3 className="text-2xl font-bold font-headline text-primary">{phrase.phrase}</h3>
          <PronunciationButton
            onClick={() => playAudio(phrase.phrase)}
            isPlaying={isAudioPlaying && playingText === phrase.phrase}
          />
        </div>
        <p className="text-lg text-muted-foreground">{phrase.meaning}</p>
      </CardContent>
    </Card>
  );
}
