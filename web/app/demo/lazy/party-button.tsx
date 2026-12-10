'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

// next/dynamic: the confetti code is split into its own file and only downloaded when <Confetti /> first renders,
// that is, after the click. Open DevTools > Network > JS and watch a new file arrive when you press the button.
const Confetti = dynamic(() => import('@/components/confetti'), {
  loading: () => <p className="label text-accent">Downloading the confetti code…</p>,
});

export default function PartyButton() {
  const [party, setParty] = useState(0);
  return (
    <div className="space-y-4">
      <button className="btn" onClick={() => setParty((n) => n + 1)}>
        Party!
      </button>
      {party > 0 && <Confetti key={party} />}
    </div>
  );
}
