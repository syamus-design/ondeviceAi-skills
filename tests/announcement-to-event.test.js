// Runs the skill's index.html logic in Node and checks key behaviour.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const html = fs.readFileSync(path.join(__dirname, '..', 'skills', 'announcement-to-event', 'scripts', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const window = {};
new Function('window', script)(window);
const run = async (o) => JSON.parse(await window.ai_edge_gallery_get_result(JSON.stringify(o)));

(async () => {
  const text = 'Competitive coding training starts January 5. Students must register by December 25 and bring their own laptops.';

  // Model-assisted path
  let r = await run({ text, title: 'Competitive Coding Training', start_text: 'January 5', deadline_text: 'December 25', requirements: ['Bring own laptop'] });
  let out = JSON.parse(r.result);
  assert.match(out.start, /Jan 5/);
  assert.match(out.deadline, /Dec 25/);
  assert.ok(out.reminder_message.includes('@everyone'));
  assert.ok(r.webview && r.webview.url.startsWith('data:text/html'));

  // ISO date must not shift a day (UTC bug)
  r = await run({ text: 'x', title: 'Exam', start_text: '2030-03-10' });
  assert.match(JSON.parse(r.result).start, /Mar 10/);

  // Deadline after start is dropped
  r = await run({ text: 'x', title: 'T', start_text: '2030-03-10', deadline_text: '2030-04-01' });
  assert.strictEqual(JSON.parse(r.result).deadline, null);

  // No model: falls back to scanning text
  r = await run({ text: 'Workshop on 12/08/2030 in hall B' });
  assert.match(JSON.parse(r.result).start, /Aug 12/);

  // No date at all
  r = await run({ text: 'Hello everyone' });
  assert.ok(r.error);

  console.log('announcement-to-event: all tests passed');
})().catch((e) => { console.error(e); process.exit(1); });
