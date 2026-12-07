import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isId, safeNext } from '../lib/validate.ts';

test('safeNext keeps same-site paths and queries', () => {
  assert.equal(safeNext('/events/new'), '/events/new');
  assert.equal(safeNext('/events?q=a&page=2'), '/events?q=a&page=2');
});

test('safeNext rejects anything that leaves the site', () => {
  for (const bad of ['/\\evil.example', '//evil.example', 'https://evil.example', 'http://evil.example/x', '\\\\evil.example', '', '/\t/evil.example'])
    assert.equal(safeNext(bad), '/events', JSON.stringify(bad));
});

test('isId accepts a 24-hex ObjectId only', () => {
  assert.ok(isId('6b1700d55ad63848a3947dbc'));
  for (const bad of ['notanid', '', '6b1700d55ad63848a3947db', '6b1700d55ad63848a3947dbcc', '../events', '6b1700d55ad63848a3947dbg'])
    assert.ok(!isId(bad), bad);
});
