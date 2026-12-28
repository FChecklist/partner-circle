// The Devanagari mark (owner rule of 2 Dec 2026) is on the page and on every mail sent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resendMailer } from '../src/adapters.js';

const MARK = '\u0967\u0969\u096f';

test('page carries the mark', () => {
  assert.ok(readFileSync(new URL('../public/index.html', import.meta.url), 'utf8').includes('translate="no" aria-hidden="true">' + MARK + '</span>'));
});

test('sent mail ends with the mark', async () => {
  let sent;
  const m = resendMailer({ apiKey: 'x', from: 'a@sample.example', fetchImpl: async (u, o) => { sent = JSON.parse(o.body); return { ok: true }; } });
  await m.send({ to: 'b@sample.example', subject: 's', text: 'hello' });
  assert.equal(sent.text, 'hello\n\n' + MARK);
});
