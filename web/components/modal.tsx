'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { CloseIcon } from './icons';

// A native <dialog> opened with showModal(): the browser keeps keyboard focus inside it,
// closes it on Esc and hides the page behind it from screen readers. Closing it goes back.
export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="quick-view-title"
      onClose={() => router.back()}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} // a click on the backdrop
      className="m-auto w-[calc(100%-2rem)] max-w-xl border-2 border-foreground bg-background p-0 text-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] backdrop:bg-[#141311]/70 motion-safe:animate-enter"
    >
      <div className="relative p-6 sm:p-8">
        <button
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="absolute right-3 top-3 grid size-9 cursor-pointer place-items-center text-muted transition-colors hover:bg-foreground hover:text-background"
        >
          <CloseIcon className="size-4" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
