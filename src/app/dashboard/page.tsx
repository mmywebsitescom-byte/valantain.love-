
"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Plus, Trash2, Share2, Loader2, LogOut, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartBackground } from '@/components/HeartBackground';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { useUser, useFirestore, useCollection, useMemoFirebase, useAuth, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc, query, orderBy } from 'firebase/firestore';
import { signOut } from 'firebase/auth';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const proposalsQuery = useMemoFirebase(() => {
    if (!user || !db) return null;
    return query(
      collection(db, 'users', user.uid, 'proposals'),
      orderBy('createdAt', 'desc')
    );
  }, [user, db]);

  const { data: proposals, isLoading: isFetching } = useCollection(proposalsQuery);

  const getProposalLink = (proposalId: string) => {
    if (!user) return '';
    // Stable route for sharing using the /v/ path
    return `${window.location.origin}/v/${user.uid}/${proposalId}`;
  };

  const copyLink = (proposalId: string) => {
    const link = getProposalLink(proposalId);
    navigator.clipboard.writeText(link);
    toast({
      title: "Link Copied! 📋",
      description: "Send this to your special someone.",
    });
  };

  const handleDelete = (proposalId: string) => {
    if (!user) return;
    const docRef = doc(db, 'users', user.uid, 'proposals', proposalId);
    deleteDocumentNonBlocking(docRef);
    toast({
      title: "Proposal removed",
      variant: "destructive"
    });
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF5F7]">
        <Loader2 className="animate-spin text-primary w-12 h-12 mx-auto" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-12 relative bg-[#FFF5F7]">
      <HeartBackground />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="font-headline text-5xl flex items-center gap-3 text-foreground">
              My <span className="text-primary italic">Proposals</span>
            </h1>
            <p className="text-muted-foreground text-lg">Manage your digital romantic gestures.</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={handleLogout} className="rounded-full h-12 px-6 hover:bg-primary/5 text-muted-foreground hover:text-primary transition-colors">
              <LogOut size={18} /> Logout
            </Button>
            <Link href="/create">
              <Button className="bg-primary text-white hover:bg-primary/90 shadow-xl rounded-full h-14 px-8 gap-2 font-headline text-xl transition-all hover:scale-105 active:scale-95">
                <Plus size={20} /> New Proposal
              </Button>
            </Link>
          </div>
        </header>

        {isFetching ? (
          <div className="flex justify-center py-24">
            <Loader2 className="animate-spin text-primary w-16 h-16" />
          </div>
        ) : proposals && proposals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {proposals.map((proposal) => (
              <Card key={proposal.id} className="bg-white/90 backdrop-blur-md border-pink-100 overflow-hidden hover:shadow-2xl transition-all duration-300 rounded-[2rem] group">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-center mb-2">
                    <Badge className={proposal.hasAccepted ? 'bg-green-500 hover:bg-green-600' : 'bg-pink-400 hover:bg-pink-500'}>
                      {proposal.hasAccepted ? 'Accepted! 💞' : 'Waiting...'}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {proposal.createdAt?.toDate ? proposal.createdAt.toDate().toLocaleDateString() : 'Today'}
                    </span>
                  </div>
                  <CardTitle className="font-headline text-3xl text-foreground">For: {proposal.recipientName}</CardTitle>
                </CardHeader>
                <CardContent className="pb-6">
                  <p className="text-muted-foreground line-clamp-3 italic text-lg leading-relaxed">
                    "{proposal.message}"
                  </p>
                </CardContent>
                <CardFooter className="bg-pink-50/50 p-4 flex gap-3">
                  <Link href={`/v/${user.uid}/${proposal.id}`} target="_blank" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full bg-white rounded-xl gap-2 hover:bg-primary hover:text-white transition-colors">
                      <ExternalLink size={16} /> Preview
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 bg-white rounded-xl gap-2 hover:bg-primary hover:text-white transition-colors"
                    onClick={() => copyLink(proposal.id)}
                  >
                    <Share2 size={16} /> Share
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="rounded-xl text-destructive hover:bg-destructive/10"
                    onClick={() => handleDelete(proposal.id)}
                  >
                    <Trash2 size={20} />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white/50 backdrop-blur-sm rounded-[3rem] border-2 border-dashed border-pink-200">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
              <Heart className="text-primary w-12 h-12 fill-primary" />
            </div>
            <h3 className="font-headline text-4xl mb-4 text-foreground">No proposals created yet</h3>
            <p className="text-muted-foreground mb-10 text-lg max-w-md mx-auto italic">The world needs more romance. Create your first digital proposal today!</p>
            <Link href="/create">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-full h-16 px-10 text-2xl font-headline shadow-2xl transition-all hover:scale-110 active:scale-95">
                Start Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
