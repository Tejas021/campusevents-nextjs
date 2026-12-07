import Link from 'next/link';

// Rendered (HTTP status is still 200: it renders inside <Suspense>, after PPR sent the shell) when requireUser() calls unauthorized().
export default function Unauthorized() {
  return (
    <div className="py-10 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Please log in</h1>
      <Link href="/login" className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-white transition-opacity hover:opacity-90">
        Go to login
      </Link>
    </div>
  );
}
