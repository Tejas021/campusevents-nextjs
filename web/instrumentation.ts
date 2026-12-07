import type { Instrumentation } from 'next';

// Runs once when the server starts.
export function register() {
  console.log(`[instrumentation] CampusEvents web started (API_URL=${process.env.API_URL ?? 'http://localhost:4000'})`);
}

// Called for every server error: send it to your monitoring tool here.
export const onRequestError: Instrumentation.onRequestError = (error, request, context) => {
  const { digest } = error as { digest?: string };
  console.error(`[instrumentation] ${request.method} ${request.path} (${context.routeType} ${context.routePath}) digest=${digest}`);
};
