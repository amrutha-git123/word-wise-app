import { BookOpen, Bot, Gamepad2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { StreakTracker } from "@/components/dashboard/streak-tracker";
import { WordOfTheDay } from "@/components/dashboard/word-of-the-day";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { placeholderImages } from "@/lib/placeholder-images";
import { PhraseOfTheDay } from "@/components/dashboard/phrase-of-the-day";

const features = [
  {
    title: "AI Conversation",
    description: "Practice your speaking skills with our intelligent chatbot.",
    href: "/conversation",
    icon: Bot,
    image: placeholderImages.find(p => p.id === "feature-conversation")!,
  },
  {
    title: "Vocabulary Games",
    description: "Learn new words in a fun and interactive way.",
    href: "/games",
    icon: Gamepad2,
    image: placeholderImages.find(p => p.id === "feature-games")!,
  },
  {
    title: "Dictionary",
    description: "Explore our dictionary and enrich your vocabulary.",
    href: "/dictionary",
    icon: BookOpen,
    image: placeholderImages.find(p => p.id === "feature-dictionary")!,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          Welcome to LinguaBoost!
        </h1>
        <p className="text-muted-foreground text-lg">
          Your journey to language mastery starts here. Let's get started!
        </p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StreakTracker />
        <WordOfTheDay />
      </div>

      <div className="grid grid-cols-1">
        <PhraseOfTheDay />
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-headline font-semibold">Explore Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title} className="group">
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="relative h-40 w-full">
                  <Image
                    src={feature.image.imageUrl}
                    alt={feature.image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={feature.image.imageHint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl font-headline">
                    <feature.icon className="w-6 h-6 text-primary" />
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
