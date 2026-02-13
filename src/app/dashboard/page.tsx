
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Plus, ExternalLink, Trash2, Share2, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartBackground } from '@/components/HeartBackground';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const { toast } = useToast();
  // Mock proposals
  const [proposals, setProposals] = useState([
    { id: 'prop-1', to: 'Emma', status: 'Accepted', date: '2025-02-14', views: 42 },
    { id: 'prop-2', to: 'Alex', status: 'Pending', date: '2025-02-13', views: 12 },
  ]);

  const copyLink = (id: string) => {
    const link = `${window.location.origin}/proposal/${id}`;
    navigator.clipboard.writeText(link);
    toast({
      title: "Link Copied!",
      description: "You can now share this magical link.",
    });
  };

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
          <Link href="/create">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg rounded-full h-12 px-6 gap-2">
              <Plus size={18} /> New Proposal
            </Button>
          </Link>
        </header>

        {proposals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {proposals.map((proposal) => (
              <Card key={proposal.id} className="bg-white/80 backdrop-blur-sm border-primary/10 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant={proposal.status === 'Accepted' ? 'default' : 'secondary'} className={proposal.status === 'Accepted' ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-rose-100 text-rose-700'}>
                      {proposal.status}
                    </Badge>
                    <div className="text-xs text-muted-foreground">{proposal.date}</div>
                  </div>
                  <CardTitle className="font-headline text-2xl pt-2">To: {proposal.to}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <ExternalLink size={14} /> {proposal.views} views
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-primary/5 p-4 flex gap-2">
                  <Link href={`/proposal/${proposal.id}`} target="_blank" className="flex-1">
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
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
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
