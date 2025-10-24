"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Loader2, Bot, Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { getChatbotResponse, getImprovedResponse, getAudio } from "@/app/conversation/actions";
import { ChatMessage, type Message } from "@/components/conversation/chat-message";

const levels = [
  { value: "beginner", label: "Beginner" },
  { value: "understandable", label: "Understandable" },
  { value: "conversational", label: "Conversational" },
  { value: "pro-speaker", label: "Pro-Speaker" },
  { value: "native speaker", label: "Native Speaker" },
];

const topics = ["Ordering food", "Travel plans", "Hobbies", "Work", "Technology"];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "bot",
      content: "Hello! I'm your AI language partner. Choose your settings and send a message to begin."
    }
  ]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState(levels[0].value);
  const [topic, setTopic] = useState(topics[0]);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const recognitionRef = useRef<any>(null);


  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
    if (viewport) {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent, messageContent?: string) => {
    e.preventDefault();
    const currentInput = messageContent || input;
    if (!currentInput.trim() || isBotTyping) return;

    const userMessage: Message = { id: Date.now(), role: "user", content: currentInput };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsBotTyping(true);

    const result = await getChatbotResponse({
      language,
      languageLevel: level as any,
      topic,
      userMessage: currentInput,
    });

    setIsBotTyping(false);

    if (result.success && result.data) {
      const botMessage: Message = {
        id: Date.now() + 1,
        role: "bot",
        content: result.data.chatbotResponse,
      };
      setMessages((prev) => [...prev, botMessage]);
      handlePlayAudio(result.data.chatbotResponse);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
      setMessages((prev) => prev.filter(m => m.id !== userMessage.id));
    }
  };

  const handlePlayAudio = async (text: string) => {
    if (isAudioPlaying) {
      audioRef.current?.pause();
      audioRef.current = null;
      setIsAudioPlaying(false);
      return;
    }
  
    setIsAudioPlaying(true);
    try {
      const result = await getAudio(text);
      if (result.success && result.data?.media) {
        const newAudio = new Audio(result.data.media);
        audioRef.current = newAudio;
        newAudio.play();
        newAudio.onended = () => {
          setIsAudioPlaying(false);
          audioRef.current = null;
        };
      } else {
        toast({
          variant: 'destructive',
          title: 'Audio Error',
          description: result.error,
        });
        setIsAudioPlaying(false);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not play pronunciation.',
      });
      setIsAudioPlaying(false);
    }
  };
  
  const handleToggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      startRecognition();
    }
  };
  
  const startRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        variant: 'destructive',
        title: 'Browser not supported',
        description: 'Speech recognition is not supported in this browser.',
      });
      return;
    }
  
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-US'; // This can be made dynamic
  
    recognitionRef.current.onstart = () => {
      setIsRecording(true);
    };
  
    recognitionRef.current.onend = () => {
      setIsRecording(false);
    };
  
    recognitionRef.current.onresult = (event: any) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript) {
        // Using a form event-like structure to pass to handleSendMessage
        handleSendMessage({ preventDefault: () => {} } as React.FormEvent, finalTranscript);
      }
    };
    
    recognitionRef.current.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      toast({
        variant: 'destructive',
        title: 'Recognition Error',
        description: event.error,
      });
      setIsRecording(false);
    };
  
    recognitionRef.current.start();
  };

  const handleImprovementRequest = async (messageToImprove: string) => {
    const { dismiss } = toast({
        title: "Getting suggestion...",
        description: "Our AI is working on improving your message.",
    });

    const result = await getImprovedResponse({
        language,
        topic,
        userResponse: messageToImprove,
    });
    
    dismiss();

    if (result.success && result.data) {
        const messageIdToUpdate = messages.find(m => m.content === messageToImprove && m.role === 'user')?.id;
        if(messageIdToUpdate) {
            setMessages(prev => prev.map(m => m.id === messageIdToUpdate ? {
                ...m,
                improvement: {
                    improvedResponse: result.data!.improvedResponse,
                    feedback: result.data!.feedback,
                }
            } : m));
        }
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: result.error,
        });
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-card border rounded-lg shadow-sm">
      <div className="p-4 border-b grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select your level" />
          </SelectTrigger>
          <SelectContent>
            {levels.map((l) => (
              <SelectItem key={l.value} value={l.value}>
                {l.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={topic} onValueChange={setTopic}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a topic" />
          </SelectTrigger>
          <SelectContent>
            {topics.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input 
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          placeholder="Language (e.g., English)"
        />
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <ChatMessage 
              key={message.id} 
              message={message} 
              onImprove={handleImprovementRequest}
              onPlayAudio={handlePlayAudio}
              isAudioPlaying={isAudioPlaying}
            />
          ))}
          {isBotTyping && (
             <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Bot className="w-6 h-6" />
              </div>
              <div className="bg-muted rounded-lg p-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Typing...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message or use the mic..."
            className="flex-1 resize-none"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage(e as any);
              }
            }}
            disabled={isBotTyping}
          />
          <Button type="submit" size="icon" disabled={!input.trim() || isBotTyping}>
            <Send className="w-5 h-5" />
          </Button>
          <Button type="button" size="icon" variant={isRecording ? "destructive" : "outline"} onClick={handleToggleRecording} disabled={isBotTyping}>
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}
