'use client';

import { useRouter } from 'next/navigation';

export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4" onClick={() => router.back()}>
      <div role="dialog" aria-modal className="relative w-full max-w-lg rounded-lg bg-white p-6 text-zinc-900" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => router.back()} aria-label="Close" className="absolute right-3 top-3">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
