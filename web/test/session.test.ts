import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SignJWT } from 'jose';

const { verifyToken } = await import('../lib/session.ts');

const sign = (alg: string, secret: string, exp: string | number = '1h') =>
  new SignJWT({ name: 'Ann' }).setProtectedHeader({ alg }).setSubject('u1').setExpirationTime(exp).sign(new TextEncoder().encode(secret));
const env = process.env as Record<string, string | undefined>;
const withEnv = async (vars: Record<string, string | undefined>, fn: () => Promise<void>) => {
  const old = { NODE_ENV: env.NODE_ENV, JWT_SECRET: env.JWT_SECRET };
  Object.assign(env, vars);
  for (const k of Object.keys(vars)) if (vars[k] === undefined) delete env[k];
  try { await fn(); } finally { for (const [k, v] of Object.entries(old)) { if (v === undefined) delete env[k]; else env[k] = v; } }
};

test('valid HS256 token verifies (dev default secret)', () =>
  withEnv({ NODE_ENV: 'development', JWT_SECRET: undefined }, async () => {
    const s = await verifyToken(await sign('HS256', 'dev-secret-change-me'));
    assert.equal(s?.userId, 'u1');
    assert.equal(s?.name, 'Ann');
  }));

test('production without JWT_SECRET throws at request time, not on import', () =>
  withEnv({ NODE_ENV: 'production', JWT_SECRET: undefined }, async () => {
    assert.equal(await verifyToken(undefined), null); // no cookie: nothing to verify, no secret needed
    await assert.rejects(verifyToken('x.y.z'), /JWT_SECRET must be set/);
  }));

test('production does not fall back to the public dev secret', () =>
  withEnv({ NODE_ENV: 'production', JWT_SECRET: undefined }, async () => {
    await assert.rejects(verifyToken(await sign('HS256', 'dev-secret-change-me')), /JWT_SECRET/);
  }));

test('only HS256 is accepted', () =>
  withEnv({ NODE_ENV: 'development', JWT_SECRET: 's3cret' }, async () => {
    assert.ok(await verifyToken(await sign('HS256', 's3cret')));
    assert.equal(await verifyToken(await sign('HS512', 's3cret')), null);
  }));

test('garbage, expired and wrong-secret tokens are null, never thrown', () =>
  withEnv({ NODE_ENV: 'development', JWT_SECRET: 's3cret' }, async () => {
    assert.equal(await verifyToken('garbage'), null);
    assert.equal(await verifyToken(await sign('HS256', 's3cret', Math.floor(Date.now() / 1000) - 60)), null);
    assert.equal(await verifyToken(await sign('HS256', 'other')), null);
  }));
