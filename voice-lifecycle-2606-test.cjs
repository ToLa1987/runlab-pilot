const assert=require('node:assert/strict'),fs=require('node:fs');
const a=fs.readFileSync('adaptive-ui.js','utf8'),r=fs.readFileSync('app.js','utf8'),p=fs.readFileSync('pilot-ui.js','utf8');
assert.match(a,/function suspendTraining\(\)[\s\S]*?else activeStop\(\);\s*coach.reset\(\)/);
assert.match(a,/if\(!resuming\)speak\("Erholungspause. Als Nächstes: "/);
assert.match(a,/speak\("Noch fünf Sekunden.","medium"\)/);
// Execute the actual suspend function with isolated browser dependencies.
const vm=require('node:vm');
const source=r.slice(r.indexOf('function suspend(){'),r.indexOf('function startRun('));
assert.ok(source.startsWith('function suspend(){'));
for(const coordinated of [true,false]){
 let central=0,native=0,cleared=0,saved=0;
 const ctx={window:{SpeechCoordinator:coordinated?{cancel(){central++}}:undefined,speechSynthesis:{cancel(){native++}}},maxSpeedWindow:[1],gpsDiagnosis:{previous:1},gpsGeneration:0,elapsed:0,duration:()=>42,state:'running',navigator:{geolocation:{clearWatch(){cleared++}}},watch:1,wake:null,last:1,fix:{gap:true},speed:1,smoothSpeed:{samples:[1]},$:()=>({classList:{remove(){}}}),checkpoint(){saved++},render(){}};
 vm.runInNewContext(source+';suspend()',ctx);
 assert.equal(central,coordinated?1:0);assert.equal(native,coordinated?0:1);
 assert.equal(ctx.state,'paused');assert.equal(ctx.elapsed,42);assert.equal(cleared,1);assert.equal(saved,1);assert.equal(ctx.maxSpeedWindow.length,0);
}
assert.match(p,/function say\(text,signal=true\)\{if\(!el\('pilotAudio'\).checked\)return false/);
console.log('Voice lifecycle integration checks passed');
