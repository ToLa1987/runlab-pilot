const assert = require('node:assert/strict');
const coach = require('./personal-daily-coach.js');
const input = {name:'Kniebeugen', target:'10 Wiederholungen', instruction:'Fersen am Boden lassen.', comparison:'Heute ist dein Ziel etwas höher.'};
assert.equal(coach.exerciseBrief({...input, mode:'signals'}), 'Kniebeugen. 10 Wiederholungen.');
assert.equal(coach.exerciseBrief(input), 'Kniebeugen. 10 Wiederholungen. Fersen am Boden lassen. Heute ist dein Ziel etwas höher.');
assert.match(coach.message({plan:{ids:['FIT-002'],focus:'Beine',profileAdjusted:true}}),/leichtere Vorgabe/);
assert.match(coach.message({plan:{ids:['FIT-002'],focus:'Beine',profileAdjusted:true,readiness:'tired'}}),/lockere Einheit/);
