
"use client";

import { use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { HeartBackground } from '@/components/HeartBackground';
import { Button } from '@/components/ui/button';
import { Home, Loader2 } from 'lucide-react';

interface PageProps {
  params: Promise<{
    userId: string;
  }>;
}

/**
 * Handles legacy proposal links. Standardized to use 'userId' as the slug name
 * to prevent Next.js server crashes due to conflicting dynamic parameters.
 */
export default function LegacyProposalPage({ params }: PageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const userId = resolvedParams?.userId;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF0F0] text-center p-6">
      <HeartBackground />
      <div className="bg-white/80 p-10 rounded-3xl shadow-xl max-w-md relative z-10 border border-pink-100 animate-in fade-in zoom-in">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Home className="text-primary w-8 h-8" />
        </div>
        <h1 className="font-headline text-4xl text-primary mb-4">Old Link Format</h1>
        <p className="text-muted-foreground mb-8">This proposal link uses an old format. Please use the new link generated in your dashboard.</p>
        <div className="flex flex-col gap-4">
          <Button 
            variant="default"
            onClick={() => router.push('/')}
            className="rounded-full gap-2 bg-primary hover:bg-primary/90 text-white h-12"
          >
             Go to Home
          </Button>
          {userId && (
             <p className="text-xs text-muted-foreground italic mt-4 opacity-50">Reference ID: {userId}</p>
          )}
        </div>
      </div>
    </div>
  );
}
