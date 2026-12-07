const fs=require('fs'),vm=require('vm'),assert=require('assert');
const read=s=>vm.runInNewContext(s.split('(()=>')[0]+'\nfitnessExercises');
const a=read(fs.readFileSync('fitness.js','utf8'));assert.equal(a.length,120);assert(a[3][4].includes('Rückkehr'));assert(a[7][4].includes('Signal'));assert(a[25][4].includes('Die gesamte Folge zählt einmal'));assert(a[28][4].includes('Folge zählt einmal'));console.log('Reviewed instructions checked');
