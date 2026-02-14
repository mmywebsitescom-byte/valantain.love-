
"use client";

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Sparkles, Loader2, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeartBackground } from '@/components/HeartBackground';
import { MusicPlayer } from '@/components/MusicPlayer';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useFirestore, useDoc, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';

interface PageProps {
  params: Promise<{
    userId: string;
    id: string;
  }>;
}

export default function SharedProposalPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const userId = resolvedParams.userId;
  const proposalId = resolvedParams.id;
  
  const db = useFirestore();
  const [hasResponded, setHasResponded] = useState(false);
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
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
    // Client-side only interaction, Math.random is safe here
    const randomX = Math.random() * 300 - 150;
    const randomY = Math.random() * 300 - 150;
    setNoButtonStyle({
      position: 'relative',
      transform: `translate(${randomX}px, ${randomY}px)`,
      transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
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

  const isInitialLoading = !mounted || !userId || !proposalId || (!!proposalRef && isLoading);

  if (isInitialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF5F7]">
        <div className="text-center space-y-4">
          <Loader2 className="animate-spin text-primary w-12 h-12 mx-auto" />
          <p className="text-primary font-headline text-xl animate-pulse">Unlocking your romantic message...</p>
        </div>
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFF5F7] text-center p-6">
        <HeartBackground />
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md relative z-10 border border-pink-100 animate-in fade-in zoom-in">
          <Heart className="text-primary w-16 h-16 mx-auto mb-6 opacity-20" />
          <h1 className="font-headline text-4xl text-primary mb-4">Proposal Not Found</h1>
          <p className="text-muted-foreground mb-8">This magical link seems to have expired or never existed. Check the link and try again!</p>
          <div className="mt-8">
            <Link href="/">
              <Button variant="outline" className="rounded-full gap-2 border-primary text-primary hover:bg-primary/10">
                <Home size={18} /> Go to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const showSuccess = hasResponded || proposal.hasAccepted;

  // Simple mapping for music URLs based on selection
  const songUrl = proposal.song === 'Romantic Waltz' ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' :
                  proposal.song === 'Piano Serenade' ? 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' :
                  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#FFF5F7] relative overflow-x-hidden">
      <HeartBackground />
      <MusicPlayer autoPlay={true} url={songUrl} />
      
      {!showSuccess ? (
        <div className="max-w-xl w-full relative z-10 text-center animate-in fade-in zoom-in duration-1000">
          <div className="bg-white p-6 md:p-12 rounded-[2.5rem] shadow-2xl border border-pink-50 space-y-8">
            <h1 className="font-headline text-4xl md:text-5xl text-primary font-bold leading-tight">
              {proposal.recipientName}, will you be my Valentine?
            </h1>

            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-pink-50">
              <Image 
                src={proposal.photoUrl || PlaceHolderImages[0].imageUrl} 
                alt="Special Moment" 
                fill 
                className="object-cover"
                data-ai-hint="romantic moment"
              />
            </div>

            <div className="space-y-4">
              <p className="font-body text-xl md:text-2xl italic text-muted-foreground">
                "{proposal.message}"
              </p>
              <div className="font-headline text-xl text-foreground font-semibold">
                From: {proposal.creatorName}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button 
                onClick={handleYes}
                size="lg" 
                className="h-16 px-10 text-xl font-headline bg-primary text-white hover:bg-primary/90 rounded-2xl shadow-lg transition-all hover:scale-105 active:scale-95 w-full sm:w-auto"
              >
                Yes! 💕
              </Button>
              <Button 
                variant="secondary"
                size="lg"
                onMouseEnter={handleNoHover}
                style={noButtonStyle}
                className="h-16 px-10 text-xl font-headline rounded-2xl bg-muted text-muted-foreground hover:bg-muted w-full sm:w-auto"
              >
                Not Yet
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl w-full relative z-10 text-center space-y-8 animate-in fade-in zoom-in duration-1000">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center z-0">
               <div className="w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
            </div>
            <div className="relative z-10">
              <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 heartbeat">
                <Heart className="text-primary w-20 h-20 fill-primary" />
              </div>
              <h1 className="font-headline text-6xl md:text-8xl text-primary mb-6 animate-bounce">
                She said YES! 🎉
              </h1>
              <p className="font-body text-2xl md:text-3xl text-muted-foreground leading-relaxed italic px-4">
                "A beautiful journey begins today. My heart is yours forever."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 py-8 max-w-xs mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="explode-container relative h-20">
                 <Heart 
                   className="text-primary w-10 h-10 absolute left-1/2 top-1/2 explode" 
                   fill="currentColor" 
                   style={{animationDelay: `${i * 0.2}s`}} 
                 />
              </div>
            ))}
          </div>

          <div className="bg-white/60 backdrop-blur-sm p-4 rounded-full inline-flex items-center gap-3 text-primary border border-primary/10">
            <Sparkles className="animate-pulse" size={20} />
            <span className="font-headline text-xl font-medium">Forever Starts Now</span>
            <Sparkles className="animate-pulse" size={20} />
          </div>
        </div>
      )}
    </div>
  );
}
