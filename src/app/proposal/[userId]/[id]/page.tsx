
"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Heart, Sparkles, Loader2, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeartBackground } from '@/components/HeartBackground';
import { MusicPlayer } from '@/components/MusicPlayer';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useFirestore, useDoc, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';

export default function SharedProposalPage() {
  const params = useParams();
  const userId = params?.userId as string;
  const proposalId = params?.id as string;
  const db = useFirestore();

  const [hasResponded, setHasResponded] = useState(false);
  const [noButtonStyle, setNoButtonStyle] = useState({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const proposalRef = useMemoFirebase(() => {
    if (!db || !userId || !proposalId) return null;
    return doc(db, 'users', userId, 'proposals', proposalId);
  }, [db, userId, proposalId]);

  const { data: proposal, isLoading } = useDoc(proposalRef);

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoButtonStyle({
      transform: `translate(${randomX}px, ${randomY}px)`,
      transition: 'all 0.2s ease-out'
    });
  };

  const handleYes = () => {
    if (proposalRef) {
      updateDocumentNonBlocking(proposalRef, {
        hasAccepted: true,
        acceptedAt: serverTimestamp()
      });
    }
    setHasResponded(true);
  };

  // Improved loading logic: Wait for mounting and either the document loading state OR the parameters themselves
  const isInitialLoading = !mounted || (!!proposalRef && isLoading) || !userId || !proposalId;

  if (isInitialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF0F0]">
        <Loader2 className="animate-spin text-primary w-12 h-12" />
      </div>
    );
  }

  // Only show "Not Found" if we are mounted, finished loading, and the document actually doesn't exist
  if (!proposal) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF0F0] text-center p-6">
        <HeartBackground />
        <div className="bg-white/80 p-10 rounded-3xl shadow-xl max-w-md relative z-10">
          <Heart className="text-primary w-16 h-16 mx-auto mb-6 opacity-20" />
          <h1 className="font-headline text-4xl text-primary mb-4">Proposal Not Found</h1>
          <p className="text-muted-foreground">This magical link seems to have expired or never existed. Please check with your special someone!</p>
          <div className="mt-8">
            <Button variant="outline" onClick={() => window.location.href = '/'}>Go to Home</Button>
          </div>
        </div>
      </div>
    );
  }

  const showSuccess = hasResponded || proposal.hasAccepted;

  const songUrl = proposal.song === 'Romantic Waltz' ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' :
                  proposal.song === 'Piano Serenade' ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' :
                  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAF0F0] relative overflow-x-hidden">
      <HeartBackground />
      <MusicPlayer autoPlay={true} url={songUrl} />
      
      {!showSuccess ? (
        <div className="max-w-2xl w-full relative z-10 text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-8 group bg-white/20">
            <Image 
              src={proposal.photoUrl || PlaceHolderImages[0].imageUrl} 
              alt="Our Moments" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
              data-ai-hint="romantic photo"
            />
          </div>

          <div className="bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-xl border border-white/40 space-y-6">
            <h1 className="font-headline text-5xl md:text-7xl text-foreground mb-4">
              {proposal.recipientName},
            </h1>
            <p className="font-body text-xl md:text-2xl italic leading-relaxed text-muted-foreground whitespace-pre-line">
              "{proposal.message}"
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
          <div className="text-sm text-muted-foreground italic bg-white/40 inline-block px-4 py-1 rounded-full">
            From: {proposal.creatorName}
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
                They said YES! 🎉
              </h1>
              <p className="font-body text-2xl md:text-3xl text-muted-foreground leading-relaxed italic px-4">
                "I am the luckiest person in the world to have you. Our journey together officially begins here, filled with endless love and joy."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 py-8 max-w-xs mx-auto">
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
            <span className="font-headline text-xl">A beautiful chapter begins...</span>
            <Sparkles className="animate-spin" />
          </div>
        </div>
      )}
    </div>
  );
}
