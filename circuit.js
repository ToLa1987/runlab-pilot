const CircuitPlan=[{name:'Aufwärmen: locker auf der Stelle gehen',seconds:120}, {name:'Kniebeugen',id:'FIT-002',reps:5},{name:'Liegestütze',id:'FIT-001',reps:5},{name:'Unterarmstütz',id:'FIT-003',seconds:20},{name:'Bird Dog – abwechselnd',id:'FIT-004',reps:6},{name:'Beckenheben',id:'FIT-005',reps:6},{name:'Seitstütz links',id:'FIT-006',seconds:15},{name:'Seitstütz rechts',id:'FIT-006',seconds:15},{name:'Erholung',seconds:60}];
class CircuitSession{constructor(plan=CircuitPlan){this.plan=plan;this.index=0;this.results=[];this.phase='ready';this.elapsed=0;this.count=0;this.lastHit=-Infinity;} get step(){return this.plan[this.index]} start(){if(this.phase!=='ready')return false;this.phase='work';this.remaining=this.step.seconds||0;this.count=0;this.lastHit=-Infinity;return true} advance(){this.results.push({name:this.step.name,id:this.step.id||null,repetitions:this.step.reps?this.count:null,seconds:this.step.seconds||null});this.index++;this.phase=this.index===this.plan.length?'done':'ready';} skip(){const warmup=this.index===0&&!this.step?.id&&/aufwärm|warm/i.test(this.step?.name||'');if((!this.step?.id&&!warmup)||!(['ready','work'].includes(this.phase)))return false;this.results.push({name:this.step.name,id:this.step.id||null,skipped:true,repetitions:null,seconds:null});this.index++;this.phase=this.index===this.plan.length?'done':'ready';return true} tick(dt){if(this.phase!=='work'||!Number.isFinite(dt)||dt<=0||dt>2)return false;this.elapsed+=dt;if(this.step.seconds){this.remaining=Math.max(0,this.remaining-dt);if(this.remaining===0){this.advance();return true}}return false} hit(now){if(this.phase!=='work'||!this.step.reps||!Number.isFinite(now)||now-this.lastHit<900)return false;this.lastHit=now;this.count++;if(this.count===this.step.reps)this.advance();return true}}
function restoreCircuit(plan, data){
  if(!data||!Number.isInteger(data.index)||data.index<0||data.index>plan.length
    ||!['ready','work','done'].includes(data.phase)
    ||(data.phase==='done')!==(data.index===plan.length)
    ||!Number.isFinite(data.elapsed)||data.elapsed<0
    ||!Array.isArray(data.results)||data.results.length!==data.index)return null;
  const session=new CircuitSession(plan);
  for(const [i,result] of data.results.entries()){
    const step=plan[i];
    if(!result||result.name!==step.name||result.id!==(step.id||null))return null;
    if(result.skipped){
      if(!step.id||result.repetitions!==null||result.seconds!==null)return null;
    }else if(result.seconds!==(step.seconds||null)||result.repetitions!==(step.reps||null))return null;
  }
  if(data.phase==='work'){
    const step=plan[data.index];
    if(!Number.isFinite(data.remaining)||data.remaining<0||data.remaining>(step.seconds||0)
      ||!Number.isInteger(data.count)||data.count<0||data.count>= (step.reps||1))return null;
  }
  session.index=data.index;
  session.phase=data.phase;
  session.elapsed=data.elapsed;
  session.results=data.results;
  session.remaining=data.phase==='work'?data.remaining:0;
  session.count=data.phase==='work'?data.count:0;
  return session;
}
function validateCircuitDraft(stored,programs,levels){
  const base=programs.find(program=>program.id===stored?.id);
  if(!base||!Number.isFinite(Date.parse(stored.started))
    ||!levels.available(base).includes(stored.level))return null;
  const program=levels.build(base,stored.level);
  const plan=JSON.stringify(program.steps)===stored.plan?program.steps:stored.level===1&&base.legacySteps&&JSON.stringify(base.legacySteps)===stored.plan?base.legacySteps:null;
  if(!plan)return null;
  const session=restoreCircuit(plan,stored.session);
  if(!session||(stored.status===undefined?session.phase==='done'
    :!Number.isFinite(Date.parse(stored.ended))||!['completed','aborted'].includes(stored.status)
      ||(stored.status==='completed')!==(session.phase==='done')))return null;
  return session;
}
// A left/right pair has different station names and remains two distinct stations.
function circuitSetNumbers(plan){
  const key=step=>JSON.stringify([step.id,step.name,step.seconds,step.reps]);
  const totals=new Map(), seen=new Map();
  for(const step of plan)if(step.id)totals.set(key(step),(totals.get(key(step))||0)+1);
  return plan.map(step=>{
    if(!step.id||totals.get(key(step))<2)return null;
    const id=key(step), number=(seen.get(id)||0)+1;
    seen.set(id,number);
    return {number,total:totals.get(id)};
  });
}
if(typeof module!=='undefined')module.exports={CircuitPlan,CircuitSession,restoreCircuit,validateCircuitDraft,circuitSetNumbers};
