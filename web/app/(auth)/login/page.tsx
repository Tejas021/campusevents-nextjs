'use client'; // useActionState is a hook, so this page is a Client Component

import { Suspense, useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import Field from '@/components/field';
import SubmitButton from '@/components/submit-button';
import { login } from '@/lib/actions/auth';

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Log in</h1>
      <p className="mb-4 text-sm text-zinc-600">Demo user: alice@college.edu / password123</p>
      <Suspense>
        <LoginForm />
      </Suspense>
    </>
  );
}

function LoginForm() {
  const next = useSearchParams().get('next') ?? ''; // set by proxy.ts: where to go after login
  const [state, formAction] = useActionState(login, {}); // state = what the action returned last time
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="max-w-sm space-y-4">
      <input type="hidden" name="next" value={next} />
      <Field label="Email" name="email" type="email" errors={errors.email} />
      <Field label="Password" name="password" type="password" errors={errors.password} />
      {state.error && <p className="text-red-600">{state.error}</p>}
      <SubmitButton className="rounded bg-indigo-600 px-4 py-2 text-white">Log in</SubmitButton>
    </form>
  );
}
