
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Image as ImageIcon, Music, Heart, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartBackground } from '@/components/HeartBackground';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { collection, doc, serverTimestamp } from 'firebase/firestore';

export default function CreateProposalPage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    to: '',
    from: '',
    message: '',
    photoUrl: '',
    song: 'Romantic Waltz'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSubmitting(true);
    const proposalsRef = collection(db, 'users', user.uid, 'proposals');
    const newProposalRef = doc(proposalsRef); // Generate a new document reference with a unique ID
    
    const proposalData = {
      id: newProposalRef.id,
      userId: user.uid,
      creatorName: formData.from,
      recipientName: formData.to,
      message: formData.message,
      photoUrl: formData.photoUrl,
      song: formData.song,
      hasAccepted: false,
      status: 'SHARED', // Automatically shared for prototyping ease
      uniqueShareLink: `${window.location.origin}/v/${user.uid}/${newProposalRef.id}`,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    setDocumentNonBlocking(newProposalRef, proposalData, { merge: true });

    toast({
      title: "Proposal Created! ✨",
      description: "Taking you to your dashboard to see your masterpiece.",
    });

    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  };

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary w-12 h-12" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-12 relative flex justify-center">
      <HeartBackground />
      
      <div className="w-full max-w-3xl relative z-10">
        <div className="mb-8">
          <Link href="/dashboard">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-primary">
              <ArrowLeft size={16} /> Back to Dashboard
            </Button>
          </Link>
        </div>

        <Card className="shadow-2xl border-primary/20 bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center pb-2">
            <CardTitle className="font-headline text-4xl mb-2">Create Your <span className="text-primary italic">Proposal</span></CardTitle>
            <CardDescription>Fill in the details to make it truly special.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="to">Their Name (The Recipient)</Label>
                  <Input 
                    id="to" 
                    placeholder="E.g. Emma" 
                    value={formData.to}
                    onChange={(e) => setFormData({...formData, to: e.target.value})}
                    required
                    className="bg-white/50 h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="from">Your Name</Label>
                  <Input 
                    id="from" 
                    placeholder="E.g. Alex" 
                    value={formData.from}
                    onChange={(e) => setFormData({...formData, from: e.target.value})}
                    required
                    className="bg-white/50 h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Your Heartfelt Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Write your beautiful love letter here..." 
                  className="bg-white/50 min-h-[150px] text-lg italic"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="photo" className="flex items-center gap-2">
                    <ImageIcon size={16} className="text-primary" /> Special Photo URL
                  </Label>
                  <Input 
                    id="photo" 
                    placeholder="Paste a photo link (or leave empty)" 
                    className="bg-white/50 h-12"
                    value={formData.photoUrl}
                    onChange={(e) => setFormData({...formData, photoUrl: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="music" className="flex items-center gap-2">
                    <Music size={16} className="text-primary" /> Background Music
                  </Label>
                  <select 
                    id="music" 
                    className="w-full h-12 rounded-md border border-input bg-white/50 px-3 py-2 text-sm"
                    value={formData.song}
                    onChange={(e) => setFormData({...formData, song: e.target.value})}
                  >
                    <option>Romantic Waltz</option>
                    <option>Summer Breeze</option>
                    <option>Piano Serenade</option>
                    <option>Acoustic Love</option>
                  </select>
                </div>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 font-headline text-xl shadow-xl flex items-center justify-center gap-3 rounded-full"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : <><Sparkles size={20} /> Generate Magical Proposal</>}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
