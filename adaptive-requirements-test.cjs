const {history:rotationHistory}=require('./rotation-fixture.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const R = require('./adaptive-requirements.js');
const D = require('./diagnostics.js');
const A = require('./adaptive.js');
const now = Date.parse('2026-12-15T12:00Z');
const plan = A.weeklyPlan('2026-12-15',rotationHistory(1));
const row = (date, value, variant = 'standard', protocol = 2) => D.record('squat', value, variant, date, protocol);
const history = [row('2026-12-01', 8), row('2026-12-11', 9)];
const snapshot = JSON.stringify({plan, history});
const apply = (rows, p = plan) => R.apply(p, rows, now, D, A);
const result = apply(history);
assert.equal(result.targets['FIT-002'], plan.targets['FIT-002'] - 1);
assert.deepEqual(result.ids, plan.ids);
assert.equal(result.seconds, result.ids.reduce((s,id)=>s+A.estimate(A.rule(id),result.targets[id]),0));assert(result.seconds<plan.seconds);
assert.equal(JSON.stringify({plan, history}), snapshot);
for (const rows of [[], [history[0]], [history[0], row('2026-12-01T22:00Z', 9)],
  [history[0], row('2026-12-11', 9, 'leicht')], [history[0], row('2026-12-11', 9, 'standard', 1)],
  [history[0], row('2026-12-16', 9)], [history[0], row('2026-11-01', 9)],
  [...history, row('2026-12-14', 15)], [history[0], {...history[1], value: -1}]]) {
  assert.strictEqual(apply(rows), plan);
}
for (const restrictions of [{context:'footballRecovery'}, {context:'dailyRecovery'}, {regionalAdjusted:true}]) {
  const restricted = {...plan, ...restrictions};
  assert.strictEqual(apply(history, restricted), restricted);
}
assert.match(fs.readFileSync('adaptive-ui.js','utf8'), /AdaptiveRequirements\.apply\(\s*plan,readHistory\('fitnesslab-diagnostics-v1'\)/);
assert.match(fs.readFileSync('sw.js','utf8'), /'\.\/adaptive-requirements\.js'/);
