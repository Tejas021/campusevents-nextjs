import Link from 'next/link';

// Rendered (HTTP status is still 200: it renders inside <Suspense>, after PPR sent the shell) when requireUser() calls unauthorized().
export default function Unauthorized() {
  return (
    <div className="py-6 sm:py-12">
      <h1 className="headline border-b-[3px] border-foreground pb-5 text-7xl sm:text-9xl">Please log in</h1>
      <Link href="/login" className="btn mt-8">
        Go to login
      </Link>
    </div>
  );
}
