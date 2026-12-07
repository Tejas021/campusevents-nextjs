'use client';

import { useActionState } from 'react';
import Field from '@/components/field';
import SubmitButton from '@/components/submit-button';
import { register } from '@/lib/actions/auth';

export default function RegisterPage() {
  const [state, formAction] = useActionState(register, {});
  const errors = state.fieldErrors ?? {};

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
      <div className="border-b-[3px] border-foreground pb-6 lg:border-b-0 lg:border-r lg:border-r-border lg:pb-0">
        <h1 className="headline text-7xl sm:text-9xl">Create an account</h1>
      </div>
      <form action={formAction} className="space-y-7 lg:pt-4">
        <Field label="Name" name="name" defaultValue={state.values?.name} errors={errors.name} />
        <Field label="Email" name="email" type="email" defaultValue={state.values?.email} errors={errors.email} />
        <Field label="Password" name="password" type="password" errors={errors.password} />
        {state.error && <p className="text-sm font-medium text-danger">{state.error}</p>}
        <SubmitButton className="btn w-full">Create account</SubmitButton>
      </form>
    </div>
  );
}
