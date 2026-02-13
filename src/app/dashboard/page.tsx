
"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Plus, Trash2, Share2, Loader2, LogOut } from 'lucide-react';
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

  const copyLink = (proposalId: string) => {
    if (!user) return;
    // Updated route path to match the new robust routing structure
    const link = `${window.location.origin}/v/${user.uid}/${proposalId}`;
    navigator.clipboard.writeText(link);
    toast({
      title: "Link Copied!",
      description: "You can now share this magical link.",
    });
  };

  const handleDelete = (proposalId: string) => {
    if (!user) return;
    const docRef = doc(db, 'users', user.uid, 'proposals', proposalId);
    deleteDocumentNonBlocking(docRef);
    toast({
      title: "Proposal Deleted",
      variant: "destructive"
    });
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary w-12 h-12" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-12 relative">
      <HeartBackground />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="font-headline text-4xl mb-2 flex items-center gap-3">
              My <span className="text-primary italic">Proposals</span>
            </h1>
            <p className="text-muted-foreground">Spread love and manage your romantic creations.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleLogout} className="rounded-full h-12 px-6 gap-2">
              <LogOut size={18} /> Logout
            </Button>
            <Link href="/create">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg rounded-full h-12 px-6 gap-2">
                <Plus size={18} /> New Proposal
              </Button>
            </Link>
          </div>
        </header>

        {isFetching ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-primary w-12 h-12" />
          </div>
        ) : proposals && proposals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {proposals.map((proposal) => (
              <Card key={proposal.id} className="bg-white/80 backdrop-blur-sm border-primary/10 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant={proposal.hasAccepted ? 'default' : 'secondary'} className={proposal.hasAccepted ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-rose-100 text-rose-700'}>
                      {proposal.hasAccepted ? 'Accepted' : 'Pending'}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      {proposal.createdAt?.toDate ? proposal.createdAt.toDate().toLocaleDateString() : 'Just now'}
                    </div>
                  </div>
                  <CardTitle className="font-headline text-2xl pt-2">To: {proposal.recipientName}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2 italic">
                    "{proposal.message}"
                  </p>
                </CardContent>
                <CardFooter className="bg-primary/5 p-4 flex gap-2">
                  <Link href={`/v/${user.uid}/${proposal.id}`} target="_blank" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full bg-white gap-2">
                      <Heart size={14} className="text-primary" /> Preview
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 bg-white gap-2"
                    onClick={() => copyLink(proposal.id)}
                  >
                    <Share2 size={14} /> Copy Link
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => handleDelete(proposal.id)}
                  >
                    <Trash2 size={18} />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white/40 rounded-3xl border-2 border-dashed border-primary/20">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="text-primary/50 w-10 h-10" />
            </div>
            <h3 className="font-headline text-2xl mb-2 text-muted-foreground">No proposals yet</h3>
            <p className="text-muted-foreground mb-8">Start your journey by creating your first magical proposal!</p>
            <Link href="/create">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Create Now</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
