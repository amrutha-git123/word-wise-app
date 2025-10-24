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
import { Button } from "../ui/button";
import { getDictionaryInfo } from "@/app/dictionary/actions";
import { Loader2, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function DictionaryClient() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<VocabularyWord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setIsLoading(true);
    setResults([]);
    const result = await getDictionaryInfo(searchTerm.trim());
    setIsLoading(false);

    if (result.success && result.data) {
      if (result.data.word.toLowerCase() !== searchTerm.trim().toLowerCase()) {
         toast({
            variant: "default",
            title: "Did you mean...",
            description: `Showing results for "${result.data.word}"`,
        });
      }
      setResults([result.data]);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
  };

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
      <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-sm">
        <Input
          type="text"
          placeholder="Search for a word..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" size="icon" disabled={isLoading || !searchTerm.trim()}>
            {isLoading ? <Loader2 className="animate-spin" /> : <Search />}
        </Button>
      </form>
      
      {isLoading && (
        <div className="flex justify-center items-center py-8">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">Looking up word...</p>
        </div>
      )}

      {results.length > 0 && (
        <Accordion type="single" collapsible className="w-full" defaultValue={results[0].word}>
          {results.map((word) => (
            <AccordionItem value={word.word} key={word.word}>
              <AccordionTrigger className="font-headline text-lg hover:no-underline">
                <div className="flex items-center gap-4">
                  <span className="capitalize">{word.word}</span>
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
      )}

      {!isLoading && results.length === 0 && searchTerm && (
         <p className="text-muted-foreground text-center py-8">
          No results found for "{searchTerm}".
        </p>
      )}
    </div>
  );
}
