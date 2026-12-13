const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),K=require('./training-knowledge');
const rows=vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('(()=>')[0]+'\nfitnessExercises');
const contexts=rows.map(e=>{const actual=K.lesson(e)[2][1];assert.notEqual(actual,K.lesson(['unknown',...e.slice(1)])[2][1],e[0]);return actual;});assert.equal(contexts.length,120);assert.equal(new Set(contexts).size,120);console.log('120 distinct exercise-specific football contexts');
