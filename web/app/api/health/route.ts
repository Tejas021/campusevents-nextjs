// A Route Handler: handy for Docker health checks.
export function GET() {
  return Response.json({ ok: true });
}
