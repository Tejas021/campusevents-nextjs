'use client';

import { Archivo, Big_Shoulders } from 'next/font/google';
import './globals.css'; // this replaces the root layout, so it loads the styles itself

const poster = Big_Shoulders({ subsets: ['latin'], weight: '800', variable: '--font-poster', adjustFontFallback: false });
const text = Archivo({ subsets: ['latin'], variable: '--font-text' });

// Catches errors in the root layout itself, so it must render its own <html> and <body>.
export default function GlobalError({ retry }: { error: Error; retry: () => void }) {
  return (
    <html lang="en" className={`${poster.variable} ${text.variable}`}>
      <body className="grid min-h-screen place-items-center p-8">
        <div className="text-center">
          <h1 className="headline text-7xl">Something went badly wrong</h1>
          <button onClick={() => retry()} className="btn-ink mt-8">
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
