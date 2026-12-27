const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),K=require('./training-knowledge');
const rows=vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('(()=>')[0]+'\nfitnessExercises');
const lesson=id=>K.lesson(rows.find(e=>e[0]===id))[2][1];
assert.match(lesson('FIT-015'),/Ballannahme/);assert.match(lesson('FIT-081'),/Richtungswechsel/);assert.notEqual(lesson('FIT-001'),lesson('FIT-002'));assert(fs.readFileSync('adaptive-ui.js','utf8').includes('lesson?.[2]?.[1]'));console.log('Football context checks passed');
