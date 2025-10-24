import { DictionaryClient } from "@/components/dictionary/dictionary-client";
import { vocabulary } from "@/lib/vocabulary";

export default function DictionaryPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          Dictionary
        </h1>
        <p className="text-muted-foreground text-lg">
          Search for words, learn their meanings, and see them in action.
        </p>
      </header>
      <DictionaryClient words={vocabulary} />
    </div>
  );
}
