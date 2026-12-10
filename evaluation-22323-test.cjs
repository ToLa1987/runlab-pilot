const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync('clean-evaluation-ui.js','utf8');
assert.ok(s.indexOf("el('h3','Diese Woche')")<s.indexOf("['Training',['Monatsauswertung','Trainingskalender'"));
assert.ok(s.indexOf("['Training',['Monatsauswertung','Trainingskalender'")<s.indexOf('const consistency='));
assert.ok(s.includes('balancePanel.open=true'));
assert.ok(s.includes("el('details','',runDetails);el('summary','GPS-Diagnose"));
assert.ok(s.includes('CleanEvaluation.performance(areas,'));
assert.ok(s.includes('Keine Messung deiner Fähigkeiten.'));
