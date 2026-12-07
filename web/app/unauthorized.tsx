import Link from 'next/link';

// Rendered (with a 401) when requireUser() calls unauthorized().
export default function Unauthorized() {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Please log in</h1>
      <Link href="/login" className="underline">
        Go to login
      </Link>
    </div>
  );
}
