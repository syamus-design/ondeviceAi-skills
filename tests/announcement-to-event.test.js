// Runs the skill's index.html logic in Node and checks key behaviour.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const dir = path.join(__dirname, '..', 'skills', 'announcement-to-event');
const html = fs.readFileSync(path.join(dir, 'scripts', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const window = {};
new Function('window', script)(window);
const run = async (o) => JSON.parse(await window.ai_edge_gallery_get_result(typeof o === 'string' ? o : JSON.stringify(o)));

(async () => {
  const text = 'Competitive coding training starts January 5. Students must register by December 25 and bring their own laptops.';

  // Model-assisted path
  let r = await run({ text, title: 'Competitive Coding Training', start_text: 'January 5', deadline_text: 'December 25', requirements: 'Bring own laptop' });
  assert.match(r.result, /Start: .*Jan 5/);
  assert.match(r.result, /Deadline: .*Dec 25/);
  assert.match(r.result, /🎒 Bring own laptop/);
  assert.match(r.result, /@everyone/);
  assert.ok(r.webview.url.startsWith('card.html?'));
  assert.ok(fs.existsSync(path.join(dir, 'assets', 'card.html')));
  assert.match(decodeURIComponent(r.webview.url), /calendar\.google\.com/);

  // Text only (model passed nothing else): start and deadline found by scanning
  r = await run({ text });
  assert.match(r.result, /Start: .*Jan 5/);
  assert.match(r.result, /Deadline: .*Dec 25/);

  // Requirements as array, data double-encoded, data not JSON at all
  r = await run(JSON.stringify(JSON.stringify({ text, requirements: ['Laptop', 'ID card'] })));
  assert.match(r.result, /Laptop; ID card/);
  r = await run('Workshop on 12/08/2030 in hall B');
  assert.match(r.result, /Dec 8/); // Node default locale en-US: month first
  r = await run('Workshop on 25/08/2030');
  assert.match(r.result, /Aug 25/); // unambiguous day first

  // ISO date must not shift a day (UTC bug)
  r = await run({ text: 'x', start_text: '2030-03-10' });
  assert.match(r.result, /Start: .*Mar 10/);

  // Deadline after start is dropped
  r = await run({ text: 'x', start_text: '2030-03-10', deadline_text: '2030-04-01' });
  assert.match(r.result, /Deadline: none/);

  // Model used unexpected field names / nesting
  r = await run({ announcement_text: text });
  assert.match(r.result, /Start: .*Jan 5/);
  r = await run({ data: { message: text } });
  assert.match(r.result, /Deadline: .*Dec 25/);

  // No date at all: no error, tells model not to ask about formats
  r = await run({ text: 'Hello everyone' });
  assert.match(r.result, /No date was found/);

  console.log('announcement-to-event: all tests passed');
})().catch((e) => { console.error(e); process.exit(1); });
