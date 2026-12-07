'use client'; // useActionState is a hook, so this page is a Client Component

import { Suspense, useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import Field from '@/components/field';
import SubmitButton from '@/components/submit-button';
import { login } from '@/lib/actions/auth';

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-sm pt-4 sm:pt-10">
      <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
      <p className="mb-8 mt-2 text-sm text-muted">Demo user: alice@college.edu / password123</p>
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}

function LoginForm() {
  const next = useSearchParams().get('next') ?? ''; // set by proxy.ts: where to go after login
  const [state, formAction] = useActionState(login, {}); // state = what the action returned last time
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="next" value={next} />
      <Field label="Email" name="email" type="email" defaultValue={state.values?.email} errors={errors.email} />
      <Field label="Password" name="password" type="password" errors={errors.password} />
      {state.error && <p className="text-sm text-danger">{state.error}</p>}
      <SubmitButton className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 w-full">Log in</SubmitButton>
    </form>
  );
}
