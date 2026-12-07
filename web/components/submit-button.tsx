'use client';

import { useFormStatus } from 'react-dom';

// useFormStatus reads the state of the <form> this button sits in: no props to pass down.
export default function SubmitButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className={`${className ?? ''} cursor-pointer disabled:cursor-wait disabled:opacity-50`}>
      {pending ? 'Please wait…' : children}
    </button>
  );
}
