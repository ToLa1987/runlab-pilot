const a=require('node:assert/strict'),C=require('./challenges');for(const [n,l] of [[0,0],[5,1],[10,2],[15,3],[19,3],[20,4],[29,4],[30,5],[100,12],[1000,102]]){a.equal(C.available(n),l);a.ok(C.threshold(l+1)>n);if(l)a.ok(C.threshold(l)<=n)}a.equal(C.unlocked(0,102),102);a.equal(C.unlocked(20,3),4);console.log('Continuous milestones passed');

{
  const fs=require('node:fs');
  const source=fs.readFileSync('clean-evaluation-ui.js','utf8');
  const access=source.slice(source.indexOf('window.testAccess=level=>'),source.indexOf('function addTestAccess'));
  const storage={};
  const page={};
  new Function('window','read','Challenges',access)(page,(key,fallback)=>storage[key]??fallback,require('./challenges.js'));
  for(const [count,level,allowed,remaining] of [[4,1,false,1],[5,1,true,0],[14,3,false,1],[15,3,true,0]]){
    storage['runlab-history']=Array.from({length:count},()=>({seconds:300,meters:500}));
    require('node:assert/strict').deepEqual(page.testAccess(level),{allowed,remaining});
  }
  storage['runlab-history']=[];
  storage['fitnesslab-challenges-unlocked']=3;
  require('node:assert/strict').equal(page.testAccess(3).allowed,true);
}
