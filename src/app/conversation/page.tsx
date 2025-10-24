import { ChatInterface } from "@/components/conversation/chat-interface";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Link from "next/link";

export default function ConversationPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <header className="space-y-2 mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            AI Conversation Practice
          </h1>
          <p className="text-muted-foreground text-lg">
            Select your level, a topic, and start practicing your speaking skills!
          </p>
        </div>
        <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </Button>
        </Link>
      </header>
      <ChatInterface />
    </div>
  );
}
