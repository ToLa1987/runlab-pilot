const fs = require('node:fs');
const assert = require('node:assert/strict');
const runMenu = fs.readFileSync('clean-run-ui.js','utf8');
const guidedRun = fs.readFileSync('pilot-ui.js','utf8');
const circuit = fs.readFileSync('circuit-ui.js','utf8');
assert.doesNotMatch(runMenu,/run-muted-warning/);
assert.match(guidedRun,/Keine Maximalsprints\. Bei Schmerzen oder Schwindel stoppen\./);
assert.match(circuit,/selected\.outdoor\|\|selected\.supervised/);
assert.doesNotMatch(circuit,/Pausen sind jederzeit erlaubt/);
