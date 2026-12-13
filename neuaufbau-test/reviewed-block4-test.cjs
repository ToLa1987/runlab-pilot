const fs=require('fs'),vm=require('vm'),assert=require('assert');
const a=vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('const illustratedDrafts')[0]+';({fitnessExercises})');
assert.equal(a.fitnessExercises.length,120);
for(let i=91;i<=120;i++){const e=a.fitnessExercises[i-1],id='FIT-'+String(i).padStart(3,'0');assert.equal(e[0],id);assert(e[4].length>20);assert(e[5].length>10);}
for(let i=91;i<=95;i++)assert(a.fitnessExercises[i-1][5].includes("mit Aufsicht"));console.log("Block 4 checked");
