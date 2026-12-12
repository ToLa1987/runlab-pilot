const assert=require('assert'),C=require('./personal-daily-coach'),E=require('./clean-evaluation');
const plan={ids:['FIT-001'],focus:'Rumpf'};
assert(C.message({name:'Max',plan,recent:[{label:'Beine',value:3}],run:{id:'RL-P002'}}).includes('3 der letzten fünf Tage'));
assert(!C.message({plan:{...plan,readiness:'exhausted'},run:{id:'RL-P002'}}).includes('laufen'));
assert(!C.message({plan,run:{id:null}}).includes('laufen'));
assert.equal(C.greeting(''),'');assert.equal(C.greeting('Max Muster'),'Max, ');
const db={sessions:[{date:'2026-12-01',done:1,answers:[{id:'FIT-001',confirmed:true,feedback:'right',value:1}]}]};
assert.equal(E.trainingDays(db,[['FIT-001','Test','Beine']],[],[],'2026-12-11',x=>x,5)[0].value,0);
assert.equal(E.trainingDays(db,[['FIT-001','Test','Beine']],[],[],'2026-12-11',x=>x)[0].value,1);
