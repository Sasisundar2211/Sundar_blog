import assert from 'node:assert/strict';
import test from 'node:test';
import { parseLead } from './lead.ts';

test('accepts a role or website enquiry with email and message', () => {
  const a = parseLead({ intent: 'role', email: 'a@b.co', message: 'Hi', name: 'Ravi' });
  assert.ok(a.ok && a.lead.name === 'Ravi');
  const b = parseLead({ intent: 'website', email: 'a@b.co', message: 'Need a site' });
  assert.ok(b.ok && b.lead.name === '');
});

test('rejects unknown intents, bad emails and empty messages', () => {
  assert.equal(parseLead({ intent: 'audit', email: 'a@b.co', message: 'x' }).ok, false);
  assert.equal(parseLead({ intent: 'role', email: 'hello', message: 'x' }).ok, false);
  assert.equal(parseLead({ intent: 'role', email: 'a@b.co', message: '  ' }).ok, false);
  assert.equal(parseLead(null).ok, false);
});

test('flags a filled honeypot as spam', () => {
  const r = parseLead({ intent: 'role', email: 'a@b.co', message: 'x', company: 'bot' });
  assert.ok(r.ok && r.spam);
});
