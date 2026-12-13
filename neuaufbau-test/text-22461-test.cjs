const assert = require('node:assert/strict');
const fs = require('node:fs');
const src = fs.readFileSync('adaptive-ui.js','utf8');
const preview = src.slice(src.indexOf('function appendTimeline('),src.indexOf('function begin('));
for (const label of ['Aufwärmen','Hauptteil','Abschluss']) {
  assert.equal(preview.split("'"+label+"'").length,2,label);
}
assert.match(preview,/Wdh\./);
assert.match(preview,/je Seite/);
assert.doesNotMatch(src,/Weitere Trainingsmöglichkeiten|Weitere geplante Zeit/);
assert.doesNotMatch(fs.readFileSync('index.html','utf8'),/Trainingsziel werden/);
