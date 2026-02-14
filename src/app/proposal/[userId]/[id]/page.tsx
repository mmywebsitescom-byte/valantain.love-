
"use client";

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

interface PageProps {
  params: Promise<{
    userId: string;
    id: string;
  }>;
}

/**
 * Redirects legacy /proposal/[userId]/[id] links to the new /v/[userId]/[id] structure.
 * Standardized path ensures no conflicts with other dynamic segments.
 */
export default function RedirectToNewPath({ params }: PageProps) {
  const router = useRouter();
  const resolvedParams = use(params);

  useEffect(() => {
    if (resolvedParams?.userId && resolvedParams?.id) {
      router.replace(`/v/${resolvedParams.userId}/${resolvedParams.id}`);
    } else {
      router.replace('/');
    }
  }, [resolvedParams, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF5F7]">
      <div className="text-center space-y-4">
        <Loader2 className="animate-spin text-primary w-12 h-12 mx-auto" />
        <p className="text-primary font-headline text-xl animate-pulse">Redirecting to your magical proposal...</p>
      </div>
    </div>
  );
}
