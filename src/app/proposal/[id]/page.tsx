
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Heart, Sparkles, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeartBackground } from '@/components/HeartBackground';
import { MusicPlayer } from '@/components/MusicPlayer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProposalViewPage() {
  const [hasResponded, setHasResponded] = useState(false);
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoButtonStyle({
      transform: `translate(${randomX}px, ${randomY}px)`,
      transition: 'all 0.2s ease-out'
    });
  };

  const handleYes = () => {
    setHasResponded(true);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAF0F0] relative">
      <HeartBackground />
      <MusicPlayer autoPlay={true} />
      
      {!hasResponded ? (
        <div className="max-w-2xl w-full relative z-10 text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-8 group">
            <Image 
              src={PlaceHolderImages[0].imageUrl} 
              alt="Our Moments" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
              data-ai-hint="romantic couple"
            />
          </div>

          <div className="bg-white/60 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-white/40 space-y-6">
            <h1 className="font-headline text-5xl md:text-7xl text-foreground mb-4">
              Emma,
            </h1>
            <p className="font-body text-2xl italic leading-relaxed text-muted-foreground whitespace-pre-line">
              "From the moment we met, my life has been filled with a brightness I never knew existed. You are my best friend, my soulmate, and my entire world. I want to wake up next to you every morning for the rest of my life."
            </p>
            <div className="pt-10 flex flex-col items-center gap-6">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center heartbeat mb-4">
                <Heart className="text-primary w-10 h-10 fill-primary" />
              </div>
              <h2 className="font-headline text-3xl md:text-5xl text-primary font-bold">
                Will you be my Valentine forever?
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button 
                onClick={handleYes}
                size="lg" 
                className="h-16 px-12 text-2xl font-headline bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center gap-3"
              >
                <Heart size={24} className="fill-current" /> YES!
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onMouseEnter={handleNoHover}
                style={noButtonStyle}
                className="h-16 px-10 text-xl font-headline rounded-full border-muted-foreground/30 text-muted-foreground hover:bg-transparent cursor-default sm:cursor-pointer"
              >
                Maybe...
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl w-full relative z-10 text-center space-y-8 animate-in fade-in zoom-in duration-1000">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center z-0">
               <div className="w-64 h-64 bg-primary/40 rounded-full blur-3xl animate-pulse" />
            </div>
            <div className="relative z-10">
              <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 heartbeat">
                <Heart className="text-primary w-20 h-20 fill-primary" />
              </div>
              <h1 className="font-headline text-6xl md:text-8xl text-primary mb-6 animate-bounce">
                She said YES! 🎉
              </h1>
              <p className="font-body text-3xl text-muted-foreground leading-relaxed italic px-4">
                "I am the luckiest person in the world to have you. Our journey together officially begins here, filled with endless love and joy."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 py-8">
            <div className="explode-container relative h-20">
               <Heart className="text-primary w-10 h-10 absolute left-1/2 top-1/2 explode" fill="currentColor" />
            </div>
            <div className="explode-container relative h-20">
               <Heart className="text-accent w-10 h-10 absolute left-1/2 top-1/2 explode" fill="currentColor" style={{animationDelay: '0.2s'}} />
            </div>
            <div className="explode-container relative h-20">
               <Heart className="text-pink-300 w-10 h-10 absolute left-1/2 top-1/2 explode" fill="currentColor" style={{animationDelay: '0.4s'}} />
            </div>
          </div>

          <div className="bg-white/40 backdrop-blur-sm p-6 rounded-2xl inline-flex items-center gap-2 text-primary">
            <Sparkles className="animate-spin" />
            <span className="font-headline text-xl">A new chapter starts today...</span>
            <Sparkles className="animate-spin" />
          </div>
        </div>
      )}
    </div>
  );
}
