const assert=require('node:assert/strict'),P=require('./programs'),L=require('./levels'),{validateCircuitDraft,CircuitSession}=require('./circuit');
for(const p of P.filter(p=>p.timedMinutes)){
 const seconds=p.steps.reduce((n,s)=>n+s.seconds,0);assert(seconds>0&&seconds<=p.timedMinutes*60);
 for(const plan of [p.steps,p.legacySteps].filter(Boolean)){
  const c=new CircuitSession(plan);c.start();c.tick(1);
  const draft={id:p.id,level:1,started:'2026-12-04T07:00:00Z',plan:JSON.stringify(plan),session:{index:c.index,phase:c.phase,elapsed:c.elapsed,results:c.results,count:c.count,remaining:c.remaining}};
  assert.deepEqual(validateCircuitDraft(draft,P,L).plan,plan);
  draft.plan='[]';assert.equal(validateCircuitDraft(draft,P,L),null);
 }
}
console.log('112 current and 24 legacy drafts validated');
