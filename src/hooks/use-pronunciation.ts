
'use client';

import { useState, useRef, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getAudio } from '@/app/conversation/actions';

export function usePronunciation() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [playingText, setPlayingText] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const playAudio = useCallback(async (text: string) => {
    if (isAudioPlaying && audioRef.current) {
        audioRef.current.pause();
        const wasPlayingSameText = playingText === text;
        setIsAudioPlaying(false);
        setPlayingText(null);
        audioRef.current = null;
        if (wasPlayingSameText) {
            return;
        }
    }

    setIsAudioPlaying(true);
    setPlayingText(text);

    try {
      const result = await getAudio(text);
      if (result.success && result.data?.media) {
        const newAudio = new Audio(result.data.media);
        audioRef.current = newAudio;
        newAudio.play();
        newAudio.onended = () => {
          setIsAudioPlaying(false);
          setPlayingText(null);
          audioRef.current = null;
        };
        newAudio.onerror = () => {
          toast({
            variant: 'destructive',
            title: 'Audio Error',
            description: 'Could not play the audio file.',
          });
          setIsAudioPlaying(false);
          setPlayingText(null);
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'Audio Error',
          description: result.error || 'Failed to fetch audio.',
        });
        setIsAudioPlaying(false);
        setPlayingText(null);
      }
    } catch (error) {
      console.error('Error playing audio:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not play pronunciation.',
      });
      setIsAudioPlaying(false);
      setPlayingText(null);
    }
  }, [isAudioPlaying, playingText, toast]);

  return { isAudioPlaying, playingText, playAudio };
}
