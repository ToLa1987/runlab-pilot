const a=require('node:assert/strict'),M=require('./personal-motivation'),E=require('./clean-evaluation');
a.match(M.start([null,undefined,{done:1,date:'2026-12-01'}]),/einem Tag/);a.equal(M.activeDays(null),0);a.equal(M.exercise([null],10,false),'');a.equal(M.exercise({},10,false),'');
const result=E.summarize({sessions:[null,[],42,{date:['2026-12-01'],done:1},{date:'2026-12-01',done:1,answers:[null,[],42]}]},[null,42],[],[]);a.equal(result.fitness,1);a.equal(result.rows.length,1);a.equal(result.runs,0);
console.log('Malformed motivation and evaluation records handled');
