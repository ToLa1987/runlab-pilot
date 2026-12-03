const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),K=require('./training-knowledge');
const rows=vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('(()=>')[0]+'\nfitnessExercises');
for(const [id,words] of [['FIT-033',['ohne Bewegung','auf dem Platz']],['FIT-003',['ohne Ball','Schusstechnik']],['FIT-046',['ohne Gegner','Zeitdruck']]]){const text=K.lesson(rows.find(e=>e[0]===id))[2][1];for(const word of words)assert(text.includes(word),id+': '+word);}
console.log('Three football transfer explanations distinguish physical preparation from game practice');
