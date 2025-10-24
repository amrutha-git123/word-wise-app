import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Puzzle, Blocks, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const games = [
    {
        title: "Memory Match",
        description: "Match words with their meanings. A classic game to boost your memory.",
        href: "/games/memory",
        icon: BrainCircuit,
    },
    {
        title: "Vocabulary Quiz",
        description: "Test your knowledge with multiple-choice questions.",
        href: "/games/quiz",
        icon: Puzzle,
    },
    {
        title: "Word Scramble",
        description: "Unscramble the letters to find the hidden word.",
        href: "/games/puzzle",
        icon: Blocks,
    }
]

export default function GamesPage() {
    return (
        <div className="space-y-6">
            <header className="space-y-2 flex justify-between items-start">
                <div>
                    <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
                        Learning Games
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Have fun while you learn! Choose a game to start.
                    </p>
                </div>
                 <Link href="/" passHref>
                  <Button variant="ghost" size="icon">
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close</span>
                  </Button>
                </Link>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {games.map(game => (
                    <Link href={game.href} key={game.title} className="group">
                        <Card className="h-full transition-all duration-300 hover:shadow-xl hover:border-primary">
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className="p-3 bg-primary/10 rounded-lg">
                                    <game.icon className="w-8 h-8 text-primary" />
                                </div>
                                <CardTitle className="text-2xl font-headline">{game.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{game.description}</p>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
