'use client';

import { useEffect, useState } from 'react';

// Starts with the count the server rendered, then listens to /events/[id]/live (Server-Sent Events).
// If the stream fails, the first number simply stays. EventSource reconnects on its own.
export default function LiveGoing({ id, initial, capacity }: { id: string; initial: number; capacity: number }) {
  const [going, setGoing] = useState(initial);

  useEffect(() => {
    const source = new EventSource(`/events/${id}/live`);
    source.onmessage = (e) => setGoing(Number(e.data));
    return () => source.close();
  }, [id]);

  return (
    <>
      {going} / {capacity} going
    </>
  );
}
