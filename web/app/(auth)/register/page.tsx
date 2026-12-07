'use client';

import { useActionState } from 'react';
import Field from '@/components/field';
import SubmitButton from '@/components/submit-button';
import { register } from '@/lib/actions/auth';

export default function RegisterPage() {
  const [state, formAction] = useActionState(register, {});
  const errors = state.fieldErrors ?? {};

  return (
    <div className="mx-auto max-w-sm pt-4 sm:pt-10">
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">Create an account</h1>
      <form action={formAction} className="space-y-5">
        <Field label="Name" name="name" defaultValue={state.values?.name} errors={errors.name} />
        <Field label="Email" name="email" type="email" defaultValue={state.values?.email} errors={errors.email} />
        <Field label="Password" name="password" type="password" errors={errors.password} />
        {state.error && <p className="text-sm text-danger">{state.error}</p>}
        <SubmitButton className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 w-full">Create account</SubmitButton>
      </form>
    </div>
  );
}
