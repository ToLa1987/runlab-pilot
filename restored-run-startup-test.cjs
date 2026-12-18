const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
for(const f of ['run-programs.js','clean-run.js'])assert(scripts.indexOf(f)>=0&&scripts.indexOf(f)<scripts.indexOf('app.js'));
const source=fs.readFileSync('app.js','utf8');const fn=source.slice(source.indexOf('function runGoalTitle(){'));
const ctx=vm.createContext({state:"idle",$:()=>null,guidedProgram:null,restoredGuided:{id:'RL-P002'},selected:['free','Freier Lauf']});vm.runInContext(fn,ctx);assert.equal(ctx.runGoalTitle(),'Freier Lauf');
for(const f of scripts.filter(f=>['run-programs.js','clean-run.js'].includes(f)))vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
assert.equal(ctx.runGoalTitle(),'Länger locker durchhalten');ctx.restoredGuided.id='unknown';assert.equal(ctx.runGoalTitle(),'Freier Lauf');ctx.restoredGuided=null;assert.equal(ctx.runGoalTitle(),'Freier Lauf');ctx.guidedProgram='RL-P003';assert.equal(ctx.runGoalTitle(),'Kurze Tempowechsel');console.log('Restored run startup dependency and title tests passed');
