// session.ts imports Next-only modules that do not load outside Next (and `next/headers` has no ESM exports map).
// verifyToken uses none of them, so resolve them to an stub.
import { registerHooks } from 'node:module';

const stubs = new Set(['server-only', 'next/headers', 'next/navigation', 'next/server']);
registerHooks({
  resolve: (spec, ctx, next) => (stubs.has(spec) ? { url: 'data:text/javascript,export const connection=0,cookies=0,headers=0,unauthorized=0', shortCircuit: true } : next(spec, ctx)),
});
