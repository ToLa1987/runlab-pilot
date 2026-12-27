(()=>{const $=id=>document.getElementById('ci-'+id),previous=window.fitnessBusy;let selected=FitnessPrograms[0],c,active=false,paused=false,timer,last,started,lock,epoch=0,finishedRecord=null,context,draft=null,lastSaved=0,knowledge=null,setNumbers=[];
const draftKey='fitnesslab-circuit-draft-v1';
const historyKey='athletilab-fitness-history';
window.fitnessBusy=()=>active||!!previous?.();function say(t){FitnessVoice.say(t)}function release(){epoch++;if(lock){lock.release().catch(()=>{});lock=null}}async function keep(){const id=++epoch;try{const w=await navigator.wakeLock.request('screen');if(id!==epoch||!active||paused)await w.release();else lock=w}catch{}}function readHistory(){
  return JSON.parse(localStorage.getItem(historyKey)||'[]');
}
function savedRecord(history,id,date){
  return history.some(record=>record.id===id&&record.started===date);
}
function getDraft(){
  try{
    const stored=JSON.parse(localStorage.getItem(draftKey));
    if(!validateCircuitDraft(stored,FitnessPrograms,FitnessLevels)
      ||savedRecord(readHistory(),stored.id,stored.started))return null;
    return stored;
  }catch{return null}
}
function checkpoint(status,ended){
  const {index,phase,elapsed,results,count,remaining}=c;
  draft={
    id:selected.id,level:selected.level||1,started,context,status,ended,
    plan:JSON.stringify(c.plan),session:{index,phase,elapsed,results,count,remaining}
  };
  lastSaved=performance.now();
  try{
    localStorage.setItem(draftKey,JSON.stringify(draft));
    $('saved').textContent='';
    return true;
  }catch{$('saved').textContent='Zwischenspeicherung fehlgeschlagen.';return false;}
}
function startTicker(){
  last=performance.now();
  timer=setInterval(()=>{
    const now=performance.now(),dt=(now-last)/1000;
    last=now;
    if(paused)return;
    if(dt>2){pause();return}
    const before=c.remaining;
    if(c.tick(dt)){changed();return}
    if(c.phase==='work'){
      if(knowledge&&before>knowledge.at&&c.remaining<=knowledge.at){const cue=knowledge;knowledge=null;if(FitnessVoice.say(cue.text,true))cue.commit();}
      const warning=fitnessWarning(before,c.remaining,c.step.seconds);
      if(warning)FitnessVoice.say(warning,true);
      if(now-lastSaved>=5000)checkpoint();
    }
    draw();
  },100);
}
function saveCompletion(){
  try{
    const history=readHistory();
    if(!savedRecord(history,finishedRecord.id,finishedRecord.started)){
      history.unshift(finishedRecord);
      localStorage.setItem(historyKey,JSON.stringify(history));
    }
  }catch{
    $('completion-status').textContent='Speicherung fehlgeschlagen. Bitte erneut versuchen.';
    $('completion-retry').hidden=false;
    return;
  }
  draft=null;
  try{localStorage.removeItem(draftKey)}catch{}
  $('completion-status').textContent='';
  $('completion-retry').hidden=true;
}
let circuitMediaId=null,circuitMediaHost=null;function drawCircuitMedia(e){const original=$('image');const id=e?.[0]||null;if(id===circuitMediaId)return;circuitMediaId=id;if(circuitMediaHost){circuitMediaHost.querySelector('video')?.pause();circuitMediaHost.remove();circuitMediaHost=null;}if(!e){setFitnessImage(original,null);return;}setFitnessImage(original,null);const host=document.createElement('div');host.className='exercise-visual ci-exercise-visual';const img=document.createElement('img');host.append(img);original.after(host);setFitnessImage(img,e);window.ExerciseMedia?.mount(host,id,img,null);circuitMediaHost=host;}
function draw(){document.body.classList.toggle('circuit-active',active);const s=c?.step;$('start').disabled=active||!!draft;$('restore').hidden=active||!draft;
$('restore').textContent=draft?.status?'Zirkelabschluss erneut speichern':'Unterbrochenen Zirkel öffnen';$('program').disabled=active;$('level').disabled=active;$('ready').hidden=!active||paused||c.phase!=='ready';$('hit').hidden=!active||paused||c.phase!=='work'||!s?.reps;$('pause').hidden=!active||paused;$('resume').hidden=!active||!paused;$('backup').hidden=!active||!paused;$('stop').hidden=!active;const warmupSkippable=active&&c.index===0&&!s?.id&&/aufwärm|warm/i.test(s?.name||'');$('skip').hidden=!active||paused||(!s?.id&&!warmupSkippable);$('skip').textContent=warmupSkippable?'Aufwärmen verkürzen':'Überspringen';$('setup').hidden=active;$('stage').hidden=!c;if(!c)return;$('title').textContent=selected.title;$('progress').max=c.plan.length;$('progress').value=c.index;$('phase').textContent=!active?'Training beendet':paused?'Unterbrochen':c.phase==='ready'?'Position einnehmen':'Aktuelle Station';$('next').textContent=active&&c.plan[c.index+1]?'Als Nächstes: '+c.plan[c.index+1].name:'';const set=setNumbers[c.index];
$('step').textContent=set?'Satz '+set.number+' / '+set.total:Math.min(c.index+1,c.plan.length)+' / '+c.plan.length;$('name').textContent=s?.name||'Zirkel abgeschlossen';$('count').textContent=c.phase==='ready'?'Bereit?':c.phase==='done'?'Fertig':s.reps?c.count+' / '+s.reps:Math.floor(Math.ceil(c.remaining)/60)+':'+String(Math.ceil(c.remaining)%60).padStart(2,'0');const e=fitnessExercises.find(x=>x[0]===s?.id);drawCircuitMedia(active?e:null);if(paused)circuitMediaHost?.querySelector('video')?.pause();if($('cue'))$('cue').textContent=e?e[4]:s?.name||'';$('hint').textContent=e?e[4]+' '+e[5]:s?.name||'';if(e&&c.phase==='ready'){const profile=ExerciseCoaching.profile(e);$('hint').textContent+=' Muskeln: '+profile.muscles+' Häufige Fehler vermeiden: '+profile.mistakes;}}function finish(status,ended=new Date().toISOString()){if(!active)return;FitnessVoice.cancel();checkpoint(status,ended);active=false;paused=false;clearInterval(timer);release();draw();$('stage').hidden=true;const record={...context,id:selected.id,level:selected.level||1,started,ended,seconds:Math.round(c.elapsed),status,method:'mixed-manual-timed',steps:c.results};finishedRecord=record;const m=FitnessCompletion.summary(record,c.plan.length);$('completion-title').textContent=m.completed?'Training geschafft!':'Training vorzeitig beendet';$('completion-motivation').textContent=m.completed?(window.FitnessResultUI?.motivation?.(true)??""):"";$('completion-program').textContent=selected.title;$('completion-goal').textContent='Trainingsbereich: '+selected.category;$('completion-metrics').replaceChildren();window.FitnessResultUI?.metrics((tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;},$('completion-metrics'),FitnessCompletion.resultRows(record,c.plan));$('completion').querySelector('.result-distribution')?.remove();const distribution=window.FitnessResultUI?.circuitDistribution((tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;},$('completion'),record.steps,id=>Adaptive.rule(id).g);if(distribution)$('completion-metrics').after(distribution);$('completion-list').replaceChildren();for(const step of record.steps.filter(s=>s.id&&!s.skipped)){const li=document.createElement('li');li.textContent=step.name;$('completion-list').append(li)}$('effort').value='';$('effort-wrap').hidden=true;saveCompletion();$('completion').hidden=false;$('setup').hidden=true;$('completion-title').focus();$('completion').scrollIntoView({block:'start'});const add=(tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};$('completion').classList.add('shared-result-surface');$('completion').querySelector('.result-trophy')?.remove();if($('completion-retry').hidden)window.FitnessResultUI?.celebrate(add,$('completion'),()=>{});say(m.completed?'Training geschafft!':'Training beendet.')} $('effort-save').onclick=()=>{try{const h=JSON.parse(localStorage.getItem('athletilab-fitness-history')||'[]');if(!FitnessCompletion.update(h,finishedRecord,Number($('effort').value)))throw Error();localStorage.setItem('athletilab-fitness-history',JSON.stringify(h));$('completion-status').textContent='Belastung lokal gespeichert.'}catch{$('completion-status').textContent='Keine gültige Angabe oder Speicherung fehlgeschlagen.'}};$('completion-retry').onclick=()=>saveCompletion();const closeResult=()=>{if(!$('completion-retry').hidden)return;const record=finishedRecord;const goHome=()=>{finishedRecord=null;$('completion').hidden=true;c=null;draw();document.querySelector('[data-tab=home]')?.click();window.scrollTo?.(0,0)};if(record?.status==='completed'&&record.steps.some(s=>s.id&&!s.skipped)&&typeof SessionFeedback!=='undefined')SessionFeedback.prompt(record,()=>{const h=readHistory();if(!FitnessCompletion.update(h,record,record.sessionEffort))return false;localStorage.setItem(historyKey,JSON.stringify(h));return true;},goHome);else goHome()};if(window.FitnessResultUI)window.FitnessResultUI.action(null,$('completion'),closeResult,$('completion-close'));else $('completion-close').onclick=closeResult;function changed(){knowledge=null;$('stage').scrollTop=0;if(c.phase==='done')finish('completed');else{checkpoint();const e=fitnessExercises.find(x=>x[0]===c.step.id);say('Als Nächstes: '+c.step.name+'. '+(e?ExerciseCoaching.intro(e,0)+' ':'')+'Starte, wenn du bereit bist.');draw()}}function pause(){if(!active||paused)return;paused=true;release();try{(typeof window!=='undefined'&&window.SpeechCoordinator?window.SpeechCoordinator.cancel():speechSynthesis.cancel())}catch{}checkpoint();draw()}$('start').onclick=(coachWarning)=>{if(active||draft||previous?.()||state!=='idle')return;$('completion').hidden=true;finishedRecord=null;const begin=()=>{c=new CircuitSession(selected.steps);setNumbers=circuitSetNumbers(c.plan);active=true;paused=false;$('stage').scrollTop=0;started=new Date().toISOString();context=TrainingContext.consume(selected.id,DailyPlan.key(new Date(started)));$('saved').textContent='';startTicker();keep();changed();$('ready').onclick()};const safety=(typeof coachWarning==='string'&&coachWarning?coachWarning+' ':'')+'Nur auf freier, ebener, rutschfester und verkehrsfreier Fläche trainieren. Kein Maximaltempo. Bei Schmerzen abbrechen. Für Übungen mit Wandstütz brauchst du eine stabile Wand.';if(selected.outdoor||selected.supervised||(typeof coachWarning==='string'&&coachWarning)){if(window.TrainingMode?.confirmSafety){TrainingMode.confirmSafety(safety,begin);return;}return;}begin()};$('ready').onclick=()=>{if(!active||paused||!c.start())return;last=performance.now();knowledge=null;if(!c.step.id&&c.step.seconds){const prev=c.results.at(-1);const e=prev&&!prev.skipped&&fitnessExercises.find(x=>x[0]===prev.id);if(e){let mode='full';try{mode=localStorage.getItem('fitnesslab-coach-mode')||'full'}catch{}knowledge=TrainingKnowledge.nextCue(e,ExerciseCoaching.profile(e),c.step.seconds,mode,localStorage);}}checkpoint();say(c.step.name+'. '+(c.step.reps?c.step.reps+' Wiederholungen':c.step.seconds+' Sekunden'));draw()};$('hit').onclick=()=>{if(!active||paused)return;const i=c.index;if(c.hit(performance.now())){if(i!==c.index)changed();else{checkpoint();say(String(c.count));draw()}}};$('skip').onclick=()=>{if(active&&!paused&&c.skip())changed()};$('pause').onclick=pause;$('resume').onclick=()=>{if(!active||!paused||document.hidden)return;paused=false;last=performance.now();keep();say(c.step.name);draw()};$('stop').onclick=()=>{if(!active)return;const wasPaused=paused;pause();const endTraining=()=>finish('aborted');if(window.TrainingMode?.confirmEnd){TrainingMode.confirmEnd(endTraining);return;}if(!wasPaused)$('resume').onclick()};;for(const p of FitnessPrograms)$('program').append(new Option(p.title+' · '+p.category+(p.optional?' · Optional':''),p.id));function preview(reset=true){TrainingContext.clear();$('completion').hidden=true;finishedRecord=null;const base=FitnessPrograms.find(p=>p.id===$('program').value)||FitnessPrograms[0];if(reset){$('level').replaceChildren();for(const l of FitnessLevels.available(base))$('level').append(new Option(['Grundlagen','Aufbau','Fortgeschritten'][l-1],l));
let history=[];
try{history=readHistory();}catch{}
$('level').value=String(FitnessLevels.recommended(base,history));}selected=FitnessLevels.build(base,Number($('level').value)||1);$('preview').replaceChildren();
const sets=circuitSetNumbers(selected.steps);
for(const [index,step] of selected.steps.entries()){
  const set=sets[index], li=document.createElement('li');
  li.textContent=step.name+' · '+(step.seconds?step.seconds+' Sek.':step.reps+' Wdh.')+
    (set?' · Satz '+set.number+'/'+set.total:'');
  li.dataset.exerciseId=step.id||'';li.dataset.stepName=step.name;li.dataset.seconds=String(step.seconds||0);li.dataset.reps=String(step.reps||0);
  $('preview').append(li);
};c=null;for(const k of ['step','name','count','hint','saved'])$(k).textContent='';$('image').hidden=true;draw()}$('backup').onclick=()=>{
  if(!active||!paused||!checkpoint())return;
  try{$('saved').textContent=window.downloadFitnessBackup();}
  catch(error){$('saved').textContent=error.message;}
};
$('restore').onclick=()=>{
  if(active||!draft||previous?.()||state!=='idle')return;
  const {id,level,status,ended,session}=draft;
  $('program').value=id;
  preview();
  $('level').value=String(level);
  preview(false);
  c=validateCircuitDraft(draft,FitnessPrograms,FitnessLevels);
  if(!c)return;
  setNumbers=circuitSetNumbers(c.plan);
  ({started,context}=draft);
  active=true;
  paused=true;
  if(status){finish(status,ended);return}
  startTicker();
  draw();
};
$('program').onchange=()=>preview();$('level').onchange=()=>preview(false);draft=getDraft();preview();window.addEventListener('pagehide',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});draw()})();
