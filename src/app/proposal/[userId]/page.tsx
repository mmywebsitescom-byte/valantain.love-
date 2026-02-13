
"use client";

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { HeartBackground } from '@/components/HeartBackground';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

interface PageProps {
  params: Promise<{
    userId: string;
  }>;
}

/**
 * Handles legacy single-segment proposal links to prevent segment name conflicts.
 */
export default function LegacyProposalPage({ params }: PageProps) {
  const router = useRouter();
  // We use the segment name 'userId' to match the nested folder for NextJS compatibility
  const resolvedParams = use(params);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF0F0] text-center p-6">
      <HeartBackground />
      <div className="bg-white/80 p-10 rounded-3xl shadow-xl max-w-md relative z-10">
        <h1 className="font-headline text-4xl text-primary mb-4">Old Link Format</h1>
        <p className="text-muted-foreground">This proposal link uses an old format. Please use the new link generated in your dashboard.</p>
        <div className="mt-8">
          <Button 
            variant="outline"
            onClick={() => router.push('/')}
            className="rounded-full gap-2 border-primary text-primary hover:bg-primary/10"
          >
            <Home size={18} /> Go to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
