'use client';

import { useActionState } from 'react';
import Field from '@/components/field';
import SubmitButton from '@/components/submit-button';
import { register } from '@/lib/actions/auth';

export default function RegisterPage() {
  const [state, formAction] = useActionState(register, {});
  const errors = state.fieldErrors ?? {};

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Create an account</h1>
      <form action={formAction} className="max-w-sm space-y-4">
        <Field label="Name" name="name" errors={errors.name} />
        <Field label="Email" name="email" type="email" errors={errors.email} />
        <Field label="Password" name="password" type="password" errors={errors.password} />
        {state.error && <p className="text-red-600">{state.error}</p>}
        <SubmitButton className="rounded bg-indigo-600 px-4 py-2 text-white">Create account</SubmitButton>
      </form>
    </>
  );
}
