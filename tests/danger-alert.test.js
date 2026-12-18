// Runs the danger-alert logic in Node. Detection is the model's job; these tests
// check validation, region numbers, and alert building.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const dir = path.join(__dirname, '..', 'skills', 'danger-alert');
const html = fs.readFileSync(path.join(dir, 'scripts', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const window = {};
new Function('window', script)(window);
const run = async (o) => JSON.parse(await window.ai_edge_gallery_get_result(JSON.stringify(o)));

(async () => {
  let r = await run({
    text: 'I know where you live', category: 'threat', severity: 'high', confidence: 0.9,
    reason: 'Implied threat of harm.', evidence: 'I know where you live', who_at_risk: 'receiver',
  });
  assert.match(r.result, /Threat · severity high · confidence 90%/);
  assert.match(r.result, /Call emergency services \(911\)/); // Node locale en-US
  assert.match(r.result, /Save screenshots/);
  assert.ok(r.webview.url.startsWith('alert.html?'));
  assert.ok(fs.existsSync(path.join(dir, 'assets', 'alert.html')));
  assert.strictEqual(new URLSearchParams(r.webview.url.split('?')[1]).get('emergency'), '911');

  // Self-harm adds crisis line
  r = await run({ text: 'x', category: 'self harm', severity: 'high', confidence: 0.8, reason: 'r' });
  assert.match(r.result, /988/);

  // None: short reply, no alert card
  r = await run({ text: "I'll kill it at the exam", category: 'none', severity: 'none', reason: 'Idiom.' });
  assert.match(r.result, /No danger detected/);
  assert.ok(!r.webview);

  // Bad model output is normalised instead of failing
  r = await run({ text: 'x', category: 'weird', severity: 'EXTREME', confidence: 7, reason: 'r' });
  assert.match(r.result, /Distress · severity medium · confidence 50%/);

  console.log('danger-alert: all tests passed');
})().catch((e) => { console.error(e); process.exit(1); });
