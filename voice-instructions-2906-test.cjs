const assert=require('node:assert/strict'),fs=require('node:fs'),C=require('./exercise-coaching');
const e=['FIT-001','Test','','Nutzen','Bewegung ausführen.','Ruhig atmen.'];
assert.equal(C.spokenIntro(e,'full'),'Bewegung ausführen. Ruhig atmen.');
assert.equal(C.spokenIntro(e,'compact'),'Ruhig atmen.');
assert.equal(C.spokenIntro(e,'signals'),'');
assert.match(fs.readFileSync('adaptive-ui.js','utf8'),/ExerciseCoaching\.spokenIntro\(e,coachMode\(\)\)/);
console.log('Voice instructions OK');
