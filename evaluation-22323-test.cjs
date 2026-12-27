const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync('clean-evaluation-ui.js','utf8');
assert.ok(s.indexOf("el('h3','Diese Woche')")<s.indexOf("'Was habe ich trainiert?'"));
assert.ok(s.indexOf("'Was habe ich trainiert?'")<s.indexOf("['Meine Testwerte','Tests und Laufentwicklung','trend']"));
assert.ok(s.includes('radar(body,CleanEvaluation.trainingDays('));
assert.ok(s.includes("el('details','',runDetails);el('summary','Technische Details · GPS-Diagnose"));
assert.ok(s.includes('FitnessAthleticProfile.developmentAreas(s.test,variant)')); 
assert.ok(s.includes('Deine Trainingstage je Bereich.')&&s.includes('Deine Veränderung zwischen vergleichbaren Leistungstests.'));
