"use client";

import { User, Bot, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PronunciationButton } from "../common/pronunciation-button";

export type Message = {
  id: number;
  role: "user" | "bot";
  content: string;
  improvement?: {
    improvedResponse: string;
    feedback: string;
  };
};

type ChatMessageProps = {
  message: Message;
  onImprove: (content: string) => void;
  onPlayAudio: (text: string) => void;
  isAudioPlaying: boolean;
};

export function ChatMessage({ message, onImprove, onPlayAudio, isAudioPlaying }: ChatMessageProps) {
  const { role, content, improvement } = message;
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {!isUser && (
        <div className="p-2 rounded-full bg-primary/10 text-primary self-start">
          <Bot className="w-6 h-6" />
        </div>
      )}
      <div
        className={cn(
          "max-w-xl rounded-lg p-3 space-y-2",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-foreground"
        )}
      >
        <div className="flex items-center gap-1">
            <p className="whitespace-pre-wrap">{content}</p>
            {!isUser && (
              <PronunciationButton
                onClick={() => onPlayAudio(content)}
                isPlaying={isAudioPlaying}
              />
            )}
        </div>
        {isUser && (
            <div className="flex justify-end -mb-1 -mr-1">
                {improvement ? (
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-auto px-2 py-1 text-xs bg-primary/20 text-primary-foreground hover:bg-primary/40">
                                <Sparkles className="w-3 h-3 mr-1" />
                                View Suggestion
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle className="flex items-center gap-2"><Sparkles className="text-accent" /> AI Suggestion</DialogTitle>
                                <DialogDescription>Here's how you can sound more like a native speaker.</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div>
                                    <h4 className="font-semibold text-sm mb-1">Improved Response:</h4>
                                    <blockquote className="p-3 bg-muted rounded-md text-sm italic border-l-4 border-accent">"{improvement.improvedResponse}"</blockquote>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm mb-1">Feedback:</h4>
                                    <p className="text-muted-foreground text-sm">{improvement.feedback}</p>
                                </div>
                            </div>
                        </DialogContent>
                    </Dialog>
                ) : (
                    <Button variant="ghost" size="sm" onClick={() => onImprove(content)} className="h-auto px-2 py-1 text-xs hover:bg-primary/80">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Improve
                    </Button>
                )}
            </div>
        )}
      </div>
      {isUser && (
        <div className="p-2 rounded-full bg-accent/20 text-accent-foreground self-start">
          <User className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}
