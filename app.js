const $=id=>document.getElementById(id);let state='idle',watch=null,wake=null,meters=0,elapsed=0,since=0,last=null,lastFix=0,speed=null,acc=null,points=[],gaps=0,started='',hold,guidedProgram=null,restoredGuided=null,readGuidedCheckpoint=null,readRunPhase=null,readFitnessPhase=null;let plan=[],phaseIndex=-1,audioCtx=null;let footballAnalysisContext=null;let selected=workouts[0],target=0;let history=[];try{history=JSON.parse(localStorage.getItem('runlab-history')||'[]')}catch{};if(!Array.isArray(history))history=[];history=history.filter(r=>r&&typeof r.started==='string'&&Number.isFinite(r.meters)&&r.meters>=0&&Number.isFinite(r.seconds)&&r.seconds>=0);const duration=()=>elapsed+(state==='running'?Math.max(0,performance.now()-since):0);const fmt=s=>{s=Math.floor(s);return `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`};function liveRunMetrics(sec,meters){return {dist:(meters/1000).toFixed(2).replace('.',',')+' km',time:fmt(sec)+' Min.',pace:meters>20&&sec>0?fmt(sec/(meters/1000))+' min/km':'–',speed:meters>20&&sec>0?(meters/sec*3.6).toFixed(1).replace('.',',')+' km/h':'–'}}let maxSpeedKmh=0,maxSpeedWindow=[];
function resetMaxSpeed(){maxSpeedKmh=0;maxSpeedWindow=[]}
function trackMaxSpeed(q){
  if(!q||!Number.isFinite(q.t)||!Number.isFinite(q.m)||q.estimated||!Number.isFinite(q.accuracy)||q.accuracy<=0||q.accuracy>15){maxSpeedWindow=[];return;}
  const prev=maxSpeedWindow.at(-1);
  if(prev&&(q.t<=prev.t||q.m<prev.m||q.segment!==prev.segment))maxSpeedWindow=[];
  maxSpeedWindow.push({t:q.t,m:q.m,accuracy:q.accuracy,segment:q.segment});
  maxSpeedWindow=maxSpeedWindow.filter(x=>q.t-x.t<=8000).slice(-12);
  if(maxSpeedWindow.length<3)return;
  let best=null;
  for(const first of maxSpeedWindow){
    const dt=(q.t-first.t)/1000,dm=q.m-first.m;
    if(dt<1.5||dm<12||dm>80)continue;
    const kmh=dm/dt*3.6;
    if(kmh>=2&&kmh<=43.2&&(best===null||kmh>best))best=kmh;
  }
  if(best!==null)maxSpeedKmh=Math.max(maxSpeedKmh,best);
}
function formatMaxSpeed(value){return Number.isFinite(value)&&value>0?value.toFixed(1).replace('.',',')+' km/h':'–'}function runDataSnapshot(seconds,meters,points,maxSpeed,gps){
  const validSeconds=Number.isFinite(seconds)&&seconds>=0?seconds:0;
  const validMeters=Number.isFinite(meters)&&meters>=0?meters:0;
  const avgSpeedKmh=validMeters>20&&validSeconds>0?validMeters/validSeconds*3.6:null;
  const paceSecondsPerKm=validMeters>20&&validSeconds>0?validSeconds/(validMeters/1000):null;
  const route=Array.isArray(points)?points.filter(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Number.isFinite(p.t)&&Number.isFinite(p.m)).map(p=>({lat:p.lat,lon:p.lon,t:p.t,m:p.m,active:Number.isFinite(p.active)?p.active:null,accuracy:Number.isFinite(p.accuracy)?p.accuracy:null,segment:Number.isInteger(p.segment)?p.segment:0,runPhase:p.runPhase??null,estimated:p.estimated===true})): [];
  const accepted=Number.isInteger(gps?.accepted)?gps.accepted:0,rejected=Number.isInteger(gps?.rejected)?gps.rejected:0,total=accepted+rejected;
  const football=globalThis.FitnessGpsAnalysis?.analyze?.(route,validSeconds,validMeters)||null;
  return {schema:2,seconds:validSeconds,meters:validMeters,avgSpeedKmh,paceSecondsPerKm,maxSpeedKmh:Number.isFinite(maxSpeed)&&maxSpeed>0?maxSpeed:null,route,gpsQuality:{accepted,rejected,acceptedRatio:total?accepted/total:null,goodSeconds:Number.isFinite(gps?.goodSeconds)?gps.goodSeconds:0},football};
}function render(){document.getElementById('training')?.classList?.toggle?.('run-in-progress',state!=='idle');let sec=duration()/1000;renderGoal(sec);renderPhase(sec);const live=liveRunMetrics(sec,meters);for(const [id,value] of Object.entries(live))$(id).textContent=value.split(' ')[0];const faLive=typeof footballAnalysisContext!=='undefined'&&footballAnalysisContext;if(faLive){const mpm=sec>0?meters/(sec/60):0;$('pace').textContent=meters>0&&sec>0?Math.round(mpm):'–';const paceTile=$('pace')?.closest?.('.tile');if(paceTile){const lab=paceTile.querySelector('.fl-metric-label'),unit=paceTile.querySelector('.fl-metric-unit');if(lab)lab.textContent='Laufleistung/min';if(unit)unit.textContent='m/min';}}else{const paceTile=$('pace')?.closest?.('.tile');if(paceTile){const lab=paceTile.querySelector('.fl-metric-label'),unit=paceTile.querySelector('.fl-metric-unit');if(lab)lab.textContent='Ø Tempo';if(unit)unit.textContent='min/km';}}$('acc').textContent=acc==null?'–':Math.round(acc)+' m';$('shieldDist').textContent=live.dist;$('shieldTime').textContent=live.time;$('shieldPace').textContent=live.pace;if(faLive)$('shieldPace').textContent=sec>0&&meters>0?Math.round(meters/(sec/60))+' m/min':'–';$('shieldSpeed').textContent=live.speed;$('shieldGps').textContent=$('acc').textContent==='–'?'GPS wartet':'GPS ± '+$('acc').textContent;$('start').disabled=state!=='idle';$('pause').disabled=state==='idle';$('pause').textContent=state==='paused'?'Fortsetzen':'Pause';$('pause').setAttribute?.('data-run-paused',String(state==='paused'));$('stop').disabled=state==='idle';$('lock').disabled=state!=='running';if(state==='running'&&Date.now()-lastFix>15000){if(lastFix)gpsLost();$('status').textContent='GPS wartet / unterbrochen';}}function distance(a,b){let r=Math.PI/180,d=(b.lat-a.lat)*r,l=(b.lon-a.lon)*r;let h=Math.sin(d/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(l/2)**2;return 6371000*2*Math.asin(Math.sqrt(Math.min(1,h)))}function smoothSpeed(raw,t){if(!Number.isFinite(raw)||raw<0||raw>12){smoothSpeed.samples=[];return null}let a=(smoothSpeed.samples||[]).filter(x=>t>x.t&&t-x.t<=4000);a.push({v:raw,t});a=a.slice(-3);smoothSpeed.samples=a;if(raw===0)return 0;const v=a.map(x=>x.v).sort((a,b)=>a-b);return v.length===3?v[1]:raw}function currentSpeed(now=Date.now()){return state==='running'&&lastFix>0&&now>=lastFix&&now-lastFix<=5000?speed:null}let gpsFitnessPhase=false;
function fix(p){if(state!=='running')return;const c=p?.coords;if(!c)return;const now=Date.now(),t=p.timestamp;if(!Number.isFinite(t)||t<=0||t>now||now-t>10000||lastFix&&t<=lastFix)return;acc=c.accuracy;const q={lat:c.latitude,lon:c.longitude,t,accuracy:acc};if(!Number.isFinite(acc)||acc<=0||acc>20||!Number.isFinite(q.lat)||Math.abs(q.lat)>90||!Number.isFinite(q.lon)||Math.abs(q.lon)>180){maxSpeedWindow=[];if(last)fix.gap=true;lastFix=0;speed=null;smoothSpeed.samples=[];$('status').textContent='GPS zu ungenau';return}const fitnessPhase=typeof guidedProgram!=='undefined'&&/^RL-P0(09|1[0-4])$/.test(guidedProgram||'')&&readFitnessPhase?.()===true;if(fitnessPhase!==gpsFitnessPhase){maxSpeedWindow=[];last=null;fix.gap=false;speed=null;smoothSpeed.samples=[];gpsFitnessPhase=fitnessPhase;if(!fitnessPhase)gaps++;}if(fitnessPhase){last=null;lastFix=t;speed=null;return;}if(last){const dt=(q.t-last.t)/1000,d=distance(last,q);if(dt<=0)return;if(dt>15||fix.gap){if(d/dt>12)return;gaps++;q.estimated=true;meters+=d;fix.gap=false;speed=null;smoothSpeed.samples=[]}else if(d/dt>12){maxSpeedWindow=[];speed=null;smoothSpeed.samples=[];return}else{const reported=Number.isFinite(c.speed)&&c.speed>=0&&c.speed<=12?c.speed:null;const uncertainty=Math.max(acc,last.accuracy||acc);const threshold=reported!==null&&reported>=0.7?Math.max(1,uncertainty*.18):Math.max(3,uncertainty*.65);if(reported!==null&&reported<0.35&&d<Math.max(5,uncertainty*1.5)){last=q;lastFix=t;speed=smoothSpeed(0,t);return}if(d<threshold){lastFix=t;speed=smoothSpeed(reported,t);return}meters+=d;speed=smoothSpeed(reported??d/dt,t)}}last=q;lastFix=t;const routePoint={...q,m:meters,active:duration()/1000,segment:gaps,runPhase:typeof readRunPhase==='function'?readRunPhase():null};points.push(routePoint);trackMaxSpeed(routePoint);$('status').textContent='GPS aktiv';render()}let wakePending=false,wakeAttempt=-Infinity;async function keepAwake(){if(wakePending||wake&&!wake.released||state!=='running'||document.hidden||Date.now()-wakeAttempt<10000)return;wakeAttempt=Date.now();wakePending=true;try{if(!navigator.wakeLock)throw Error('unsupported');const w=await navigator.wakeLock.request('screen');if(state!=='running'||document.hidden){await w.release();return}wake=w;$('warning').textContent='Bildschirm bleibt eingeschaltet.';w.addEventListener('release',()=>{if(wake===w){wake=null;$('warning').textContent='Bildschirm kann sich ausschalten.';if(state==='running'&&!document.hidden)setTimeout(()=>keepAwake(),1200)}})}catch{$('warning').textContent='Bildschirm bitte eingeschaltet lassen.'}finally{wakePending=false}}let gpsGeneration=0;
function newGpsDiagnosis(){return {accepted:0,rejected:0,accuracySum:0,goodSeconds:0,previous:null};}
let gpsDiagnosis=newGpsDiagnosis();
function observeGps(p){const before=lastFix;fix(p);const t=p?.timestamp,a=p?.coords?.accuracy,active=duration()/1000;const d=gpsDiagnosis;if(lastFix>0&&lastFix!==before&&lastFix===t){d.accepted++;d.accuracySum+=a;if(a<=10&&d.previous!==null){const dt=active-d.previous;if(dt>=0&&dt<=5)d.goodSeconds+=dt;}d.previous=a<=10?active:null;}else{d.rejected++;d.previous=null;}}
function gpsReport(){const {accepted,rejected,accuracySum,goodSeconds}=gpsDiagnosis;return {accepted,rejected,accuracySum,goodSeconds};}
function restoreGpsDiagnosis(d){const keys=['accepted','rejected','accuracySum','goodSeconds'];return d&&keys.every(k=>Number.isFinite(d[k])&&d[k]>=0)&&Number.isInteger(d.accepted)&&Number.isInteger(d.rejected)?{...Object.fromEntries(keys.map(k=>[k,d[k]])),previous:null}:newGpsDiagnosis();}

function gpsLost(){maxSpeedWindow=[];gpsDiagnosis.previous=null;if(last)fix.gap=true;lastFix=0;acc=null;speed=null;smoothSpeed.samples=[];checkpoint()}
function begin(){maxSpeedWindow=[];const generation=++gpsGeneration;wakeAttempt=-Infinity;smoothSpeed.samples=[];state='running';fix.gap=false;since=performance.now();lastFix=0;acc=null;last=null;speed=null;smoothSpeed.samples=[];try{watch=navigator.geolocation?.watchPosition(p=>{if(generation===gpsGeneration)observeGps(p)},e=>{if(generation!==gpsGeneration||state!=='running')return;gpsLost();$('status').textContent='GPS: '+e.message},{enableHighAccuracy:true,maximumAge:0,timeout:15000})}catch(e){$('status').textContent='GPS nicht verfügbar – Training ohne Strecke möglich.'}keepAwake();checkpoint();render()}function suspend(){maxSpeedWindow=[];try{(typeof window!=='undefined'&&window.SpeechCoordinator?window.SpeechCoordinator.cancel():window.speechSynthesis?.cancel())}catch{}gpsDiagnosis.previous=null;++gpsGeneration;elapsed=duration();state='paused';try{navigator.geolocation?.clearWatch(watch)}catch{}watch=null;wake?.release().catch(()=>{});wake=null;last=null;fix.gap=false;speed=null;smoothSpeed.samples=[];$('shield').classList.remove('on');$('status').textContent='Pausiert';checkpoint();render()}function startRun(programId=null){document.getElementById('run-session-feedback')?.remove?.();document.getElementById('run-finish-card')?.remove?.();if(state!=='idle'||window.fitnessBusy?.())return;if(!navigator.geolocation||!isSecureContext){$('status').textContent='GPS benötigt HTTPS oder localhost.';return}if(!readGoal())return;phaseIndex=-1;initAudio();meters=elapsed=gaps=0;gpsFitnessPhase=false;gpsDiagnosis=newGpsDiagnosis();points=[];acc=null;resetMaxSpeed();guidedProgram=programId;started=new Date().toISOString();begin()}
window.startFootballAnalysisRun=context=>{footballAnalysisContext=context&&typeof context==='object'?{kind:String(context.kind||'training'),position:String(context.position||''),source:'smartphone'}:null;startRun();};$('start').onclick=()=>{footballAnalysisContext=null;startRun();};
$('pause').onclick=()=>{if(state==='running')suspend();else{gaps++;begin()}};function saveRun(guidedRun){
  if(state==='idle')return null;
  if(state==='running')suspend();
  const gps=gpsReport(),seconds=elapsed/1000;
  const record={
    started,meters,seconds,gaps,points,maxSpeedKmh,gpsDiagnosis:gps,workout:selected[0],
    target,targetType:selected[4],plan,
    runData:runDataSnapshot(seconds,meters,points,maxSpeedKmh,gps)
  };
  const analysisContext=typeof footballAnalysisContext==='undefined'?null:footballAnalysisContext;if(analysisContext)record.footballAnalysis={...analysisContext,mode:'football-analysis'};
  if(guidedRun)record.guided=guidedRun;
  try{
    localStorage.setItem('runlab-history',JSON.stringify([record,...history]));
  }catch{
    checkpoint();
    $('status').textContent='Speichern fehlgeschlagen – Lauf bleibt pausiert. Bitte erneut speichern.';
    render();
    return null;
  }
  history.unshift(record);
  state='idle';
  footballAnalysisContext=null;
  try{localStorage.removeItem('runlab-draft')}catch{}
  $('status').textContent='Lauf gespeichert';
  try{showHistory();}catch(e){console.warn("Laufhistorie",e)}
  try{render();}catch(e){console.warn("Laufansicht",e)}
  try{showRunFinish(record);}catch(e){console.warn('Laufabschluss-Anzeige',e);}
  return record;
}
function showRunFinish(record){
  document.getElementById('run-finish-card')?.remove();
  const card=document.createElement('dialog');card.id='run-finish-card';card.className='card';
  const add=(tag,text,parent=card)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e;};
  const name=String($('player').value||'').trim().split(/\s+/)[0].slice(0,40);
  const completed=record.guided?.completed===true;
  const reached=!record.guided&&record.target>0&&(record.targetType==='time'?record.seconds>=record.target*60:record.targetType==='distance'&&record.meters>=record.target*1000);
  const summary=add('section','');summary.className='daily-result';
  const football=!!record.footballAnalysis;const finishTitle=football?'Aufzeichnung beendet':record.guided&&!completed?(record.guided.combination?'Training vorzeitig beendet':'Lauf vorzeitig beendet'):completed||reached||(!record.guided&&record.target<=0&&record.seconds>=60&&record.meters>20)?'Training geschafft!':'Lauf beendet';const heading=FitnessResultUI.header(add,summary,finishTitle,'Ergebnis gespeichert.',football?true:(record.guided?completed:reached||(record.target<=0&&record.seconds>=60&&record.meters>20)));
  if(record.guided&&!completed&&record.seconds<60)summary.querySelector('.result-motivation')?.remove();
  const combo=record.guided?.combination;const paceSeconds=combo?combo.runSeconds:record.seconds;
  const finalMetrics=liveRunMetrics(paceSeconds,record.meters);const distance=['Distanz',finalMetrics.dist];
  const pace=['Ø Lauftempo',finalMetrics.pace];
  FitnessResultUI.metrics(add,summary,combo?[['Trainingszeit',fmt(record.seconds)+' Min.'],distance,pace,['Übungen',combo.exercises+' / '+combo.totalExercises]]:football?(window.FootballPerformance?.headline(record)||[['Aufzeichnungszeit',fmt(record.seconds)],distance]):[['Laufzeit',fmt(record.seconds)],distance,pace,['Ø Geschwindigkeit',finalMetrics.speed],['Max. Geschwindigkeit',formatMaxSpeed(record.maxSpeedKmh)]],{showUnavailable:true});
  if(record.footballAnalysis&&window.FootballPerformance){const perf=add('section','',summary);FootballPerformance.mount(perf,record);}if(record.footballAnalysis&&window.FootballSpatial){const spatial=add('section','',summary);spatial.className='football-spatial-result';FootballSpatial.mount(spatial,record);}
  if(record.guided?.ift3015){const x=record.guided.ift3015;const box=add('section','',summary);box.className='daily-result-option ift-result-summary';add('h3','30-15 IFT',box);add('p',x.vift?('VIFT: '+x.vift.toFixed(1).replace('.',',')+' km/h · '+x.completedStages+' Stufen abgeschlossen'):'Keine vollständige Stufe abgeschlossen',box);add('small','Ergebnis aus dem geführten Signalprotokoll; GPS bestätigt das Erreichen der Linien nicht.',box);}
  if(record.guided?.sprintTraining){const st=record.guided.sprintTraining;const box=add('section','',summary);box.className='daily-result-option sprint-result-summary';add('h3','Sprinttraining',box);add('p',st.completedReps+' / '+st.plannedReps+' Sprints · '+st.distanceMeters+' m',box);add('small','Die App steuert Wiederholungen und Erholung. Sprintzeiten werden nicht per GPS gemessen.',box);}
  if(combo){const split=add('p','Laufzeit: '+fmt(combo.runSeconds)+' · Fitnesszeit inkl. Übungspausen: '+fmt(combo.fitnessSeconds),summary);split.className='result-time-split';FitnessResultUI.comboDistribution(add,summary,combo);}
  if(!football&&!record.guided?.sprintTraining&&typeof RouteMap!=='undefined'&&RouteMap.project(record.points).some(q=>q.join&&q.velocity>0)){
    const details=add('section','',summary);details.className='daily-result-option run-result-route';
    add('h3','Deine Strecke',details);
    const map=add('div','',details);
    try{if(typeof RouteMap!=='undefined')RouteMap.mount(map,record.points,record.guided?.phasePlan,{colors:true,onlineDefault:true});else map.textContent='Strecke im Fortschritt ansehen.';}
    catch{map.textContent='Strecke derzeit nicht verfügbar.';}const legend=add('div','',details);legend.className='fl-live-pace-legend';legend.innerHTML='<span>Langsam</span><span>Mittel</span><span>Schnell</span><span>Sehr schnell</span>'; 

  }else if(!football){
    const details=add('section','',summary);details.className='daily-result-option run-result-route';
    add('h3','Deine Strecke',details);
    const note=add('p','Keine gültige GPS-Strecke aufgezeichnet.',details);note.className='run-result-no-route';
  }
  const goHome=()=>{
    card.close?.();
    card.remove();
    const home=document.querySelector('[data-tab=home]');
    if(home)home.disabled=false;
    home?.click();
  };
  FitnessResultUI.action(add,card,()=>{
    if((record.guided?.combination?(completed||record.guided.combination.exercises>0||record.seconds>=60):record.seconds>0)&&typeof SessionFeedback!=='undefined'){
      SessionFeedback.prompt(record,()=>{localStorage.setItem('runlab-history',JSON.stringify(history));return true;},goHome,card);
    }else goHome();
  });
  card.addEventListener('cancel',e=>e.preventDefault());
  document.body.append(card);card.showModal();
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
    heading.focus({preventScroll:true});
    return;
  }
  const parts=[...card.children];
  for(const part of parts)part.hidden=true;
  FitnessResultUI.celebrate(add,card,()=>{for(const part of parts)part.hidden=false;heading.focus({preventScroll:true});});
}
$('stop').onclick=()=>{if(state==='idle')return;const end=()=>saveRun();if(window.TrainingMode?.confirmEnd){TrainingMode.confirmEnd(end);return;}end();};
$('lock').onclick=()=>$('shield').classList.add('on');(()=>{const button=$('unlock'),shield=$('shield');let active=null,frame=0,start=0;function reset(){const pointer=active;active=null;cancelAnimationFrame(frame);frame=0;if(typeof pointer==='number'){try{if(button.hasPointerCapture(pointer))button.releasePointerCapture(pointer)}catch{}}button.style.setProperty('--hold-progress','0%')}function closePocket(){reset();shield.classList.remove('on');button.blur?.();$('lock').focus?.({preventScroll:true})}window.closePocket=closePocket;function tick(now){if(active===null||!shield.classList.contains('on')){reset();return}const progress=Math.min(1,(now-start)/3000);button.style.setProperty('--hold-progress',`${progress*100}%`);if(progress>=1){closePocket();return}frame=requestAnimationFrame(tick)}button.addEventListener('pointerdown',e=>{if(active!==null||(e.pointerType==='mouse'&&e.button!==0)||!shield.classList.contains('on'))return;e.preventDefault();active=e.pointerId;start=performance.now();try{button.setPointerCapture(e.pointerId)}catch{}frame=requestAnimationFrame(tick)});for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,e=>{if(e.pointerId===active)reset()});shield.addEventListener('contextmenu',e=>e.preventDefault());window.addEventListener('blur',reset);document.addEventListener('visibilitychange',reset);button.addEventListener('keydown',e=>{if(![' ','Enter'].includes(e.key))return;e.preventDefault();if(active!==null)return;active='keyboard';start=performance.now();frame=requestAnimationFrame(tick)});button.addEventListener('keyup',e=>{if(active==='keyboard')reset()});button.addEventListener('blur',reset)})();function pauseForBackground(){
  if(state!=='running')return;
  gaps++;
  suspend();
  $('status').textContent='Bildschirm unterbrochen – bitte bewusst fortsetzen.';
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)pauseForBackground();
  else if(state==='running')keepAwake();
});
window.addEventListener('pagehide',pauseForBackground);
window.addEventListener('pageshow',()=>{if(state==='running'){keepAwake();render();return;}if(state==='paused'&&started){$('status').textContent='Training unterbrochen – tippe auf Fortsetzen.';checkpoint();render();}});
document.addEventListener('freeze',pauseForBackground);
function showHistory(){$('history').replaceChildren();for(let r of history){let li=document.createElement('li');li.textContent=`${new Date(r.started).toLocaleString('de-DE')} · ${(r.meters/1000).toFixed(2)} km · ${fmt(r.seconds)} · ${r.gaps} Unterbrechungen`;$('history').append(li)}}$('export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(history,null,2)],{type:'application/json'}));a.download='runlab-testdaten.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};function tab(id){if(!['home','training','development','profile'].includes(id)||((state!=='idle'||window.fitnessBusy?.())&&document.querySelector('[data-tab][aria-selected="true"]')?.dataset.tab!==id))return;for(const p of document.querySelectorAll('.panel'))p.hidden=p.id!==id;for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-selected',String(b.dataset.tab===id));}for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>tab(b.dataset.tab);$('goRun').onclick=()=>tab('training');function dashboard(){let total=history.reduce((a,r)=>a+r.meters,0);$('totalKm').textContent=(total/1000).toFixed(2)+' km';$('totalRuns').textContent=history.length;$('recent').textContent=history.length?`${(history[0].meters/1000).toFixed(2)} km · ${fmt(history[0].seconds)}`:'Noch kein Lauf.';let rows=history.slice(0,10).reverse(),max=Math.max(1,...rows.map(r=>r.meters));$('chart').replaceChildren();for(const r of rows){let label=document.createElement('p');label.textContent=new Date(r.started).toLocaleDateString('de-DE')+' · '+(r.meters/1000).toFixed(2)+' km';let bar=document.createElement('div');bar.className='bar';bar.style.width=(100*r.meters/max)+'%';$('chart').append(label,bar)}if(!rows.length)$('chart').textContent='Noch keine Daten.'}const oldShow=showHistory;showHistory=()=>{oldShow();dashboard();renderAnalysis(history);renderProgress(history)};try{$('player').value=localStorage.getItem('runlab-player')||''}catch{}$('savePlayer').onclick=()=>{try{if(!$('weekGoal').checkValidity()){$('weekGoal').reportValidity();return}localStorage.setItem('runlab-weekgoal',$('weekGoal').value);localStorage.setItem('runlab-player',$('player').value.trim());renderProgress(history);$('savePlayer').textContent='Gespeichert'}catch{$('savePlayer').textContent='Speichern fehlgeschlagen'}};function checkpoint(){if(state==='idle')return;try{localStorage.setItem('runlab-draft',JSON.stringify({started,meters,elapsed:duration(),points,gaps,maxSpeedKmh,gpsDiagnosis:gpsReport(),workout:selected[0],target,plan,guidedProgram,guided:readGuidedCheckpoint?.(),footballAnalysisContext}))}catch{$('warning').textContent='Zwischenspeicherung fehlgeschlagen'}}setInterval(checkpoint,3000);try{let d=JSON.parse(localStorage.getItem('runlab-draft')||'null');if(d&&typeof d.started==='string'&&Number.isFinite(Date.parse(d.started))&&Number.isFinite(d.meters)&&d.meters>=0&&Number.isFinite(d.elapsed)&&d.elapsed>=0&&Number.isInteger(d.gaps)&&d.gaps>=0&&Array.isArray(d.points)&&d.points.every(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180)&&!history.some(r=>r.started===d.started)){({started,meters,elapsed,points,gaps}=d);maxSpeedKmh=Number.isFinite(d.maxSpeedKmh)&&d.maxSpeedKmh>=0?d.maxSpeedKmh:0;maxSpeedWindow=[];gpsDiagnosis=restoreGpsDiagnosis(d.gpsDiagnosis);selected=workouts.find(w=>w[0]===d.workout)||workouts[0];target=Number(d.target)||0;plan=Array.isArray(d.plan)?d.plan.filter(p=>p&&typeof p.name==='string'&&Number.isFinite(p.seconds)&&p.seconds>0):[];gaps++;restoredGuided=d.guidedProgram?{id:d.guidedProgram,snapshot:d.guided}:null;footballAnalysisContext=d.footballAnalysisContext&&typeof d.footballAnalysisContext==='object'?d.footballAnalysisContext:null;tab('training');state='paused';$('status').textContent=d.guidedProgram?'GPS-Aufzeichnung wiederhergestellt. Das Laufprogramm kann nach einem Neustart nur als freier Lauf fortgesetzt werden.':'Unterbrochener Lauf wiederhergestellt – bitte fortsetzen.'}}catch{}try{$('weekGoal').value=localStorage.getItem('runlab-weekgoal')||0}catch{$('weekGoal').value=0};initProgress();initWorkouts();setInterval(()=>{if(state==='running'&&!document.hidden)render()},500);try{showHistory()}catch(e){console.warn('Laufhistorie',e)}try{render()}catch(e){console.warn('Laufwiederherstellung',e);$('pause').disabled=state==='idle';$('stop').disabled=state==='idle';$('status').textContent='Laufansicht unvollständig. Du kannst den Lauf beenden.'}

function initWorkouts(){for(const w of workouts){let b=document.createElement('button');b.type='button';b.dataset.workout=w[0];b.textContent=w[1];let d=document.createElement('small');d.textContent=w[2];b.append(d);b.onclick=()=>{if(state!=='idle')return;selected=w;target=w[3];syncGoal();render()};$('workouts').append(b)}syncGoal()}
function syncGoal(){syncIntervals();$('goal').value=target;$('goal').min=selected[0]==='free'?0:selected[4]==='time'?1:0.1;$('goal').max=selected[4]==='time'?120:30;$('goal').step=selected[4]==='time'?1:0.1;$('goalHint').textContent=selected[4]==='time'?'Dauer in Minuten (0 = frei)':'Distanz in Kilometern';$('goalSettings').hidden=selected[0]==='free'||guided();for(const b of $('workouts').children)b.setAttribute('aria-pressed',String(b.dataset.workout===selected[0]))}
function readGoal(){if(guided()){if(!buildPlan())return false;target=plan.reduce((a,p)=>a+p.seconds,0)/60;return true}plan=[];if(selected[0]==='free'){target=0;return true}if(!$('goal').checkValidity()||$('goal').value===''){$('goal').reportValidity();$('status').textContent='Bitte ein gültiges Trainingsziel eingeben.';return false}target=Number($('goal').value);return true}
function renderGoal(sec){for(const b of $('workouts').children)b.disabled=state!=='idle';$('goal').disabled=state!=='idle';let p=state==='idle'?null:goalProgress(selected,target,sec,meters);$('goalProgress').hidden=p===null;$('goalProgress').value=p??0;$('activeGoal').textContent=runGoalTitle()+(p===null?'':p>=100?' · Ziel erreicht – locker auslaufen oder beenden.':' · '+Math.floor(p)+' % des Ziels');}

function guided(){return ['interval','football'].includes(selected[0])}
function buildPlan(){let inputs=[...$('intervalInputs').querySelectorAll('input')];for(let el of inputs){if(!el.value||!el.checkValidity()){el.reportValidity();return false}}let [w,b,r,n,c]=inputs.map(el=>Number(el.value));plan=makePlan(w*60,b,r,n,c*60);return true}
function syncIntervals(){$('intervalSettings').hidden=!guided();if(state==='idle'&&guided()){if(selected[0]==='football'){$('work').value=15;$('rest').value=45}else{$('work').value=20;$('rest').value=60}previewPlan()}}
function previewPlan(){if(state==='idle'&&guided()&&buildPlan()){$('planPreview').textContent=plan.map(p=>p.name+' '+fmt(p.seconds)).join(' · ');drawPlan(plan)}}
for(let el of $('intervalInputs').querySelectorAll('input'))el.addEventListener('change',previewPlan);
function initAudio(){if(!$('audio').checked)return;if(window.SpeechCoordinator?.isMuted())return false;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume().catch(()=>{})}catch{}}
function announce(msg){if(!$('audio').checked)return;try{if(audioCtx){let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=660;g.gain.value=.12;o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.18)}}catch{}try{(typeof window!=='undefined'&&window.SpeechCoordinator?window.SpeechCoordinator.cancel():speechSynthesis.cancel());let u=new SpeechSynthesisUtterance(msg);u.lang='de-DE';if(!window.SpeechCoordinator)window.CoachVoicePreferences?.apply(u);window.SpeechCoordinator?window.SpeechCoordinator.speak(u):speechSynthesis.speak(u)}catch{}}
function renderPhase(sec){let active=state!=='idle'&&plan.length>0&&guided();$('phaseBox').hidden=!active;for(let el of $('intervalInputs').querySelectorAll('input'))el.disabled=state!=='idle';if(!active){return}let p=phaseAt(plan,sec);$('phaseName').textContent=p.name;$('phaseLeft').textContent=fmt(p.left);$('phaseNext').textContent=plan[p.index+1]?'Danach: '+plan[p.index+1].name:'';$('shieldPhase').textContent=p.name+' · '+fmt(p.left);if(state==='running'&&p.index!==phaseIndex){phaseIndex=p.index;announce(p.name)}}

function runGoalTitle(){const faContext=typeof footballAnalysisContext!=='undefined'?footballAnalysisContext:null;if(faContext){return ({match:'Spiel',training:'Mannschaftstraining','small-sided':'Spielform',other:'Fußballtraining'})[faContext.kind]||'Fußballtraining';}const id=guidedProgram||restoredGuided?.id||(state==='idle'&&$('training')?.classList?.contains?.('clean-guided-preview')?$('runProgram').value:null);const program=id&&typeof RunPrograms!=="undefined"?RunPrograms.get(id):null;try{return program&&typeof CleanRun!=="undefined"?CleanRun.plainTitle(program.id):program?.name||selected[1]}catch{return program?.name||selected[1]}}
