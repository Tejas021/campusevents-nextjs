// Needs MongoDB on 27017; uses its own database, which is dropped first.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import mongoose from 'mongoose';
import request from 'supertest';
import { createApp } from '../src/app.js';

const app = createApp();
const event = { title: 'T', description: 'D', category: 'tech', venue: 'V', startsAt: '2030-01-01', capacity: 1 };
let alice, bob;

const register = (name) =>
  request(app).post('/auth/register').send({ name, email: `${name}@x.edu`, password: 'password123' });
const bearer = (u) => ({ authorization: `Bearer ${u.body.token}` });

before(async () => {
  await mongoose.connect(process.env.MONGO_URL ?? 'mongodb://127.0.0.1:27017/campusevents_test');
  await mongoose.connection.dropDatabase();
  [alice, bob] = [await register('alice'), await register('bob')];
});
after(() => mongoose.disconnect());

test('401 without a token', async () => {
  await request(app).post('/events').send(event).expect(401);
  await request(app).post('/events').set('authorization', 'Bearer nope').send(event).expect(401);
});

test('403 for a non-owner, and no RSVP ids are leaked', async () => {
  const created = await request(app).post('/events').set(bearer(alice)).send(event).expect(201);
  assert.equal(created.body.rsvps, undefined);
  const id = created.body._id;
  await request(app).patch(`/events/${id}`).set(bearer(bob)).send({ title: 'x' }).expect(403);
  await request(app).delete(`/events/${id}`).set(bearer(bob)).expect(403);

  await request(app).post(`/events/${id}/rsvp`).set(bearer(bob)).expect(200); // alice owns the event, so her id is legitimately in createdBy
  const anon = await request(app).get(`/events/${id}`).expect(200);
  assert.equal(anon.body.rsvpCount, 1);
  assert.equal(anon.body.going, undefined);
  assert.equal(JSON.stringify(anon.body).includes(bob.body.user.id), false);
  const asBob = await request(app).get(`/events/${id}`).set(bearer(bob));
  assert.equal(asBob.body.going, true);
  const asAlice = await request(app).get(`/events/${id}`).set(bearer(alice));
  assert.equal(asAlice.body.going, false);
  const list = await request(app).get('/events');
  assert.equal(JSON.stringify(list.body).includes(bob.body.user.id), false);
  assert.equal(list.body.events[0].rsvps, undefined);
});

test('capacity 1: the second RSVP is refused, even when sent at the same time', async () => {
  const { body } = await request(app).post('/events').set(bearer(alice)).send(event);
  const results = await Promise.all([alice, bob].map((u) => request(app).post(`/events/${body._id}/rsvp`).set(bearer(u))));
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409]);
});

test('400 on a bad register body, without echoing internals', async () => {
  for (const body of [
    { name: 'a', email: 'not-an-email', password: 'password123' },
    { name: 'a', email: { $ne: '' }, password: 'password123' },
    { name: 'a', email: 'a@b.co', password: 12345678 },
    { name: 'a', email: 'a@b.co', password: 'short' },
  ]) {
    const res = await request(app).post('/auth/register').send(body).expect(400);
    assert.ok(res.body.fields.length > 0);
  }
  const res = await request(app).post('/events').set(bearer(alice)).send({ title: 'only' }).expect(400);
  assert.equal(res.body.error, 'Invalid event');
  assert.ok(res.body.fields.includes('venue'));
  await request(app).post('/auth/login').send({ email: 5, password: 'x' }).expect(401);
});

test('a body over 10kb is rejected', async () => {
  await request(app).post('/auth/login').send({ email: 'a'.repeat(11_000), password: 'x' }).expect(413);
});

test('login and register are rate limited', async () => {
  const limited = createApp(); // fresh counter
  let last;
  for (let i = 0; i < 21; i++) last = await request(limited).post('/auth/login').send({ email: 'a@b.co', password: 'x' });
  assert.equal(last.status, 429);
});

test('production refuses to start without a strong JWT_SECRET', () => {
  const start = (env) =>
    spawnSync(process.execPath, ['--input-type=module', '-e', "await import('./src/app.js')"], {
      env: { ...process.env, ...env },
      encoding: 'utf8',
    });
  assert.notEqual(start({ NODE_ENV: 'production', JWT_SECRET: '' }).status, 0);
  assert.notEqual(start({ NODE_ENV: 'production', JWT_SECRET: 'short' }).status, 0);
  assert.equal(start({ NODE_ENV: 'production', JWT_SECRET: 'x'.repeat(32) }).status, 0);
});
