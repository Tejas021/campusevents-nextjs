'use client';

import { useActionState } from 'react';
import type { ActionResult } from '@/lib/actions/events';

// A one-button form whose Server Action returns { error } instead of throwing; the error is shown under the button.
export default function ActionForm({ action, children }: { action: () => Promise<ActionResult>; children: React.ReactNode }) {
  const [state, formAction] = useActionState(action, {});
  return (
    <form action={formAction}>
      {children}
      {state.error && <p role="alert" className="mt-1 text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
