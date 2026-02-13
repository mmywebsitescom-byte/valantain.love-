
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const MusicPlayer = ({ autoPlay = false }: { autoPlay?: boolean }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      // Browsers often block autoplay without user interaction, 
      // but we'll try or let the first interaction trigger it.
      const handleFirstClick = () => {
        if (audioRef.current && !isPlaying) {
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
        window.removeEventListener('click', handleFirstClick);
      };
      window.addEventListener('click', handleFirstClick);
      return () => window.removeEventListener('click', handleFirstClick);
    }
  }, [autoPlay, isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio
        ref={audioRef}
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" // Romantic placeholder
      />
      <Button
        onClick={togglePlay}
        variant="outline"
        size="icon"
        className="rounded-full w-12 h-12 bg-white/80 backdrop-blur-sm border-primary shadow-lg hover:scale-110 transition-transform"
      >
        {isPlaying ? (
          <Volume2 className="text-primary animate-pulse" />
        ) : (
          <VolumeX className="text-muted-foreground" />
        )}
      </Button>
      {isPlaying && (
        <div className="absolute -top-12 right-0 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-primary text-xs font-medium text-primary shadow-sm whitespace-nowrap">
          <Music className="inline w-3 h-3 mr-1" /> Playing Romantic Melody
        </div>
      )}
    </div>
  );
};
