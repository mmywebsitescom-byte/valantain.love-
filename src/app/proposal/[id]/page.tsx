
"use client";

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { HeartBackground } from '@/components/HeartBackground';

/**
 * This page handles single-segment IDs. 
 * Since our data structure requires a userId, we show a helpful message or try to redirect.
 */
export default function LegacyProposalPage() {
  const router = useRouter();
  const params = useParams();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF0F0] text-center p-6">
      <HeartBackground />
      <div className="bg-white/80 p-10 rounded-3xl shadow-xl max-w-md relative z-10">
        <h1 className="font-headline text-4xl text-primary mb-4">Old Link Format</h1>
        <p className="text-muted-foreground">This proposal link uses an old format. Please use the new link generated in your dashboard.</p>
        <div className="mt-8">
          <button 
            onClick={() => router.push('/')}
            className="text-primary font-medium hover:underline"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}
