import { ChatInterface } from "@/components/conversation/chat-interface";

export default function ConversationPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <header className="space-y-2 mb-6">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary">
          AI Conversation Practice
        </h1>
        <p className="text-muted-foreground text-lg">
          Select your level, a topic, and start practicing your speaking skills!
        </p>
      </header>
      <ChatInterface />
    </div>
  );
}
