import { vocabulary, type VocabularyWord } from "@/lib/vocabulary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

function getWordForDay(): VocabularyWord {
  // This ensures the same word is shown for the entire day for all users.
  const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  return vocabulary[dayOfYear % vocabulary.length];
}

export function WordOfTheDay() {
  const word = getWordForDay();

  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium font-body">Word of the Day</CardTitle>
        <Lightbulb className="h-5 w-5 text-accent" />
      </CardHeader>
      <CardContent>
        <h3 className="text-2xl font-bold font-headline text-primary">{word.word}</h3>
        <p className="text-lg text-muted-foreground">{word.meaning}</p>
        <p className="mt-2 text-sm italic">e.g., "{word.usage}"</p>
      </CardContent>
    </Card>
  );
}
