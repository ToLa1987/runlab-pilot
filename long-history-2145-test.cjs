const a=require('node:assert/strict'),M=require('./personal-motivation'),E=require('./clean-evaluation');
const sessions=Array.from({length:150000},(_,i)=>({date:i%2?'2026-12-01':'2026-12-02',done:1}));
a.match(M.start(sessions,'','2026-12-03'),/2 verschiedenen Tagen/);
const runs=Array.from({length:150000},(_,i)=>({started:'2026-12-01T10:00:00Z',meters:i,seconds:60,guided:{completed:true}}));
const result=E.summarize({},runs,[],[]);a.equal(result.longest,149999);a.equal(result.runs,150000);a.equal(result.seconds,9000000);a.equal(result.rows.length,150000);a.equal(E.summarize({},[],[],[]).longest,0);
console.log('150000 sessions and 150000 runs tested independently');
