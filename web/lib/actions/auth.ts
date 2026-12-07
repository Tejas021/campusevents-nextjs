'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { api, ApiError } from '@/lib/api';
import { clearSession, setSession } from '@/lib/session';
import { safeNext } from '@/lib/validate';

export type FormState = { error?: string; fieldErrors?: Record<string, string[] | undefined>; values?: Record<string, string> }; // values: what was submitted, so a failed submit keeps the input

const loginSchema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
});
const registerSchema = loginSchema.extend({
  name: z.string().min(1, 'Enter your name'),
  password: z.string().min(8, 'At least 8 characters'),
});

// Shared by login and register: validate, call the API, store the JWT in an httpOnly cookie.
async function authenticate(path: string, schema: z.ZodType, formData: FormData): Promise<FormState> {
  const values = Object.fromEntries(formData) as Record<string, string>;
  delete values.password; // never echo the password
  delete values.next;
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };

  try {
    const { token } = await api<{ token: string }>(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(parsed.data),
    });
    await setSession(token);
    revalidatePath('/', 'layout'); // the nav shows the user, so refresh it
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : 'Could not reach the API', values };
  }

  const next = String(formData.get('next') ?? '');
  redirect(safeNext(next)); // redirect() throws, so it stays outside try/catch
}

export async function login(_prev: FormState, formData: FormData) {
  return authenticate('/auth/login', loginSchema, formData);
}

export async function register(_prev: FormState, formData: FormData) {
  return authenticate('/auth/register', registerSchema, formData);
}

export async function logout() {
  await clearSession();
  revalidatePath('/', 'layout');
  redirect('/');
}
