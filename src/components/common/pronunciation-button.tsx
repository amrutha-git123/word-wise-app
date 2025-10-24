'use client';
import { Button } from '@/components/ui/button';
import { Volume2, Loader2 } from 'lucide-react';

type PronunciationButtonProps = {
  onClick: () => void;
  isPlaying: boolean;
};

export function PronunciationButton({ onClick, isPlaying }: PronunciationButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      disabled={isPlaying}
      className="h-7 w-7 text-muted-foreground"
    >
      {isPlaying ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
      <span className="sr-only">Listen to pronunciation</span>
    </Button>
  );
}
