import { DictionaryClient } from "@/components/dictionary/dictionary-client";
import { Button } from "@/components/ui/button";
import { vocabulary } from "@/lib/vocabulary";
import { X } from "lucide-react";
import Link from "next/link";

export default function DictionaryPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2 flex justify-between items-start">
        <div>
            <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            Dictionary
            </h1>
            <p className="text-muted-foreground text-lg">
            Search for words, learn their meanings, and see them in action.
            </p>
        </div>
        <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </Button>
        </Link>
      </header>
      <DictionaryClient words={vocabulary} />
    </div>
  );
}
