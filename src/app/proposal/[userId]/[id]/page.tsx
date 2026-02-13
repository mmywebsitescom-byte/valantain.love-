
"use client";

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function RedirectToNewPath() {
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    if (params?.userId && params?.id) {
      router.replace(`/v/${params.userId}/${params.id}`);
    } else {
      router.replace('/');
    }
  }, [params, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF5F7]">
      <Loader2 className="animate-spin text-primary w-12 h-12" />
    </div>
  );
}
