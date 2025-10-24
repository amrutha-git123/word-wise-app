"use client";

import { useState } from "react";
import { type VocabularyWord } from "@/lib/vocabulary";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function DictionaryClient({ words }: { words: VocabularyWord[] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredWords = words.filter((word) =>
    word.word.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a,b) => a.word.localeCompare(b.word));

  const getBadgeVariant = (level: VocabularyWord['level']) => {
    switch (level) {
      case 'beginner':
        return 'secondary';
      case 'intermediate':
        return 'default';
      case 'advanced':
        return 'destructive';
      default:
        return 'outline';
    }
  }

  return (
    <div className="space-y-4">
      <Input
        type="text"
        placeholder="Search for a word..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="max-w-sm"
      />
      {filteredWords.length > 0 ? (
        <Accordion type="single" collapsible className="w-full">
          {filteredWords.map((word) => (
            <AccordionItem value={word.word} key={word.word}>
              <AccordionTrigger className="font-headline text-lg hover:no-underline">
                <div className="flex items-center gap-4">
                  <span>{word.word}</span>
                   <p className="text-base text-muted-foreground font-light">{word.phonetic}</p>
                  <Badge variant={getBadgeVariant(word.level)} className="capitalize">
                    {word.level}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-2 text-base">
                <p className="text-muted-foreground">{word.meaning}</p>
                <p className="italic">"{word.usage}"</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <p className="text-muted-foreground text-center py-8">
          No words found. Try a different search term.
        </p>
      )}
    </div>
  );
}
