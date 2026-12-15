const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync('clean-evaluation-ui.js','utf8');
assert.ok(s.indexOf("el('h3','Diese Woche')")<s.indexOf("el('h3','Was habe ich trainiert?',trainingProfile)"));
assert.ok(s.indexOf("el('h3','Was habe ich trainiert?',trainingProfile)")<s.indexOf("['Mein Fortschritt','Werde ich besser?','trend']"));
assert.ok(s.includes('radar(trainingProfile,CleanEvaluation.trainingDays('));
assert.ok(s.includes("el('details','',runDetails);el('summary','Technische Details · GPS-Diagnose"));
assert.ok(s.includes('FitnessAthleticProfile.developmentAreas(s.test,variant)')); 
assert.ok(s.includes('keine Leistungsmessung.'));
