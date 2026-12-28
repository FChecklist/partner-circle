// The Devanagari mark (owner rule of 2 Dec 2026): first element of the page, top centre, 6px bold, and at the top of every mail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resendMailer } from '../src/adapters.js';

const D = '\u0967\u0969\u096f';
const MARK = '<div class="mark139 notranslate" lang="hi" translate="no" aria-hidden="true">' + D + '</div>';
const firstInBody = (html) => html.slice(html.indexOf('>', html.indexOf('<body')) + 1).trimStart().startsWith(MARK);
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('the mark is the first element of body, once, in Devanagari, top centre 6px bold', () => {
  const html = read('public/index.html');
  assert(firstInBody(html));
  assert.equal(html.split('mark139').length - 1, 1);
  const rule = /\.mark139\{[^}]*\}/.exec(read('public/css/app.css'));
  for (const p of ['text-align:center', 'font-size:6px', 'font-weight:700']) assert(rule[0].includes(p));
  assert(!read('public/js/app.js').includes(D));
});

test('sent mail starts with the mark, in the text part and the HTML part', async () => {
  let sent;
  const m = resendMailer({ apiKey: 'x', from: 'a@sample.example', fetchImpl: async (u, o) => { sent = JSON.parse(o.body); return { ok: true }; } });
  await m.send({ to: 'b@sample.example', subject: 's', text: 'a <b> & c' });
  assert(sent.text.startsWith(D + '\n\n'));
  assert(/<body><div [^>]*translate="no"[^>]*text-align:center;font-size:6px;font-weight:700[^>]*>\u0967\u0969\u096f<\/div>/.test(sent.html));
  assert(sent.html.includes('a &lt;b&gt; &amp; c'));
});
