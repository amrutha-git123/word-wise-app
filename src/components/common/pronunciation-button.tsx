'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getAudio } from '@/app/conversation/actions';

export function PronunciationButton({ text }: { text: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const handlePlay = async () => {
    if (isPlaying) return;

    setIsPlaying(true);
    try {
      if (audio) {
        audio.play();
        return;
      }

      const result = await getAudio(text);

      if (result.success && result.data?.media) {
        const newAudio = new Audio(result.data.media);
        setAudio(newAudio);
        newAudio.play();
        newAudio.onended = () => {
          setIsPlaying(false);
        };
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
        setIsPlaying(false);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not play pronunciation.',
      });
      setIsPlaying(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handlePlay}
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
