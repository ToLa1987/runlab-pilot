const fs=require('fs'),vm=require('vm'),assert=require('assert');
const a=vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('const illustratedDrafts')[0]+';({fitnessExercises})');
assert.equal(a.fitnessExercises.length,120);
for(let i=61;i<=90;i++){const e=a.fitnessExercises[i-1],id='FIT-'+String(i).padStart(3,'0');assert.equal(e[0],id);assert(e[4].length>20);assert(e[5].length>10);}
for(const i of [83,84])assert.match(a.fitnessExercises[i-1][5],/Aufsicht/);
for(const i of [75,80])assert.match(a.fitnessExercises[i-1][4],/stabilen Wand/);
assert.match(a.fitnessExercises[76][4],/90 Grad/);console.log("Block 3 checked");
