'use client'; // useActionState is a hook, so this page is a Client Component

import { Suspense, useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import Field from '@/components/field';
import SubmitButton from '@/components/submit-button';
import { login } from '@/lib/actions/auth';

export default function LoginPage() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
      <div className="border-b-[3px] border-foreground pb-6 lg:border-b-0 lg:border-r lg:border-r-border lg:pb-0">
        <h1 className="headline text-7xl sm:text-9xl">Log in</h1>
        <p className="mt-4 text-sm text-muted">Demo user: alice@college.edu / password123</p>
      </div>
      <div className="lg:pt-4">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}

function LoginForm() {
  const next = useSearchParams().get('next') ?? ''; // set by proxy.ts: where to go after login
  const [state, formAction] = useActionState(login, {}); // state = what the action returned last time
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-7">
      <input type="hidden" name="next" value={next} />
      <Field label="Email" name="email" type="email" defaultValue={state.values?.email} errors={errors.email} />
      <Field label="Password" name="password" type="password" errors={errors.password} />
      {state.error && <p className="text-sm font-medium text-danger">{state.error}</p>}
      <SubmitButton className="btn w-full">Log in</SubmitButton>
    </form>
  );
}
