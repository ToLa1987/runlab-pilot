const $=id=>document.getElementById(id);let state='idle',watch=null,wake=null,meters=0,elapsed=0,since=0,last=null,lastFix=0,speed=null,acc=null,points=[],gaps=0,started='',hold,guidedProgram=null,restoredGuided=null,readGuidedCheckpoint=null,readRunPhase=null;let plan=[],phaseIndex=-1,audioCtx=null;let selected=workouts[0],target=0;let history=[];try{history=JSON.parse(localStorage.getItem('runlab-history')||'[]')}catch{};if(!Array.isArray(history))history=[];history=history.filter(r=>r&&typeof r.started==='string'&&Number.isFinite(r.meters)&&r.meters>=0&&Number.isFinite(r.seconds)&&r.seconds>=0);const duration=()=>elapsed+(state==='running'?Math.max(0,performance.now()-since):0);const fmt=s=>{s=Math.floor(s);return `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`};function render(){document.getElementById('training')?.classList?.toggle?.('run-in-progress',state!=='idle');let sec=duration()/1000;renderGoal(sec);renderPhase(sec);$('dist').textContent=(meters/1000).toFixed(2);$('time').textContent=fmt(sec);$('pace').textContent=meters>20?fmt(sec/(meters/1000)):'–';$('speed').textContent=currentSpeed()==null?'–':(currentSpeed()*3.6).toFixed(1);$('acc').textContent=acc==null?'–':Math.round(acc)+' m';$('shieldDist').textContent=$('dist').textContent+' km';$('shieldTime').textContent=$('time').textContent;$('shieldPace').textContent=$('pace').textContent+' Min./km';$('shieldSpeed').textContent=$('speed').textContent+' km/h';$('shieldGps').textContent=$('acc').textContent==='–'?'GPS wartet':'GPS ± '+$('acc').textContent;$('start').disabled=state!=='idle';$('pause').disabled=state==='idle';$('pause').textContent=state==='paused'?'Fortsetzen':'Pause';$('stop').disabled=state==='idle';$('lock').disabled=state!=='running';if(state==='running'&&Date.now()-lastFix>15000){if(lastFix)gpsLost();$('status').textContent='GPS wartet / unterbrochen';}}function distance(a,b){let r=Math.PI/180,d=(b.lat-a.lat)*r,l=(b.lon-a.lon)*r;let h=Math.sin(d/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(l/2)**2;return 6371000*2*Math.asin(Math.sqrt(Math.min(1,h)))}function smoothSpeed(raw,t){if(!Number.isFinite(raw)||raw<0||raw>12){smoothSpeed.samples=[];return null}let a=(smoothSpeed.samples||[]).filter(x=>t>x.t&&t-x.t<=4000);a.push({v:raw,t});a=a.slice(-3);smoothSpeed.samples=a;if(raw===0)return 0;const v=a.map(x=>x.v).sort((a,b)=>a-b);return v.length===3?v[1]:raw}function currentSpeed(now=Date.now()){return state==='running'&&lastFix>0&&now>=lastFix&&now-lastFix<=5000?speed:null}function fix(p){if(state!=='running')return;const c=p?.coords;if(!c)return;const now=Date.now(),t=p.timestamp;if(!Number.isFinite(t)||t<=0||t>now||now-t>10000||lastFix&&t<=lastFix)return;acc=c.accuracy;const q={lat:c.latitude,lon:c.longitude,t,accuracy:acc};if(!Number.isFinite(acc)||acc<=0||acc>20||!Number.isFinite(q.lat)||Math.abs(q.lat)>90||!Number.isFinite(q.lon)||Math.abs(q.lon)>180){if(last)gaps++;last=null;lastFix=0;speed=null;smoothSpeed.samples=[];$('status').textContent='GPS zu ungenau';return}if(last){const dt=(q.t-last.t)/1000,d=distance(last,q);if(dt<=0)return;if(dt>15){gaps++;last=null;speed=null;smoothSpeed.samples=[]}else if(d/dt>12){speed=null;smoothSpeed.samples=[];return}else{const reported=Number.isFinite(c.speed)&&c.speed>=0&&c.speed<=12?c.speed:null;const uncertainty=Math.max(acc,last.accuracy||acc);const threshold=reported!==null&&reported>=0.7?Math.max(1,uncertainty*.18):Math.max(3,uncertainty*.65);if(reported!==null&&reported<0.35&&d<Math.max(5,uncertainty*1.5)){last=q;lastFix=t;speed=smoothSpeed(0,t);return}if(d<threshold){lastFix=t;speed=smoothSpeed(reported,t);return}meters+=d;speed=smoothSpeed(reported??d/dt,t)}}last=q;lastFix=t;points.push({...q,m:meters,active:duration()/1000,segment:gaps,runPhase:typeof readRunPhase==='function'?readRunPhase():null});$('status').textContent='GPS aktiv';render()}let wakePending=false,wakeAttempt=-Infinity;async function keepAwake(){if(wakePending||wake&&!wake.released||state!=='running'||document.hidden||Date.now()-wakeAttempt<10000)return;wakeAttempt=Date.now();wakePending=true;try{if(!navigator.wakeLock)throw Error('unsupported');const w=await navigator.wakeLock.request('screen');if(state!=='running'||document.hidden){await w.release();return}wake=w;$('warning').textContent='Bildschirm bleibt eingeschaltet.';w.addEventListener('release',()=>{if(wake===w){wake=null;$('warning').textContent='Bildschirm kann sich ausschalten.'}})}catch{$('warning').textContent='Bildschirm bitte eingeschaltet lassen.'}finally{wakePending=false}}let gpsGeneration=0;
function newGpsDiagnosis(){return {accepted:0,rejected:0,accuracySum:0,goodSeconds:0,previous:null};}
let gpsDiagnosis=newGpsDiagnosis();
function observeGps(p){const before=lastFix;fix(p);const t=p?.timestamp,a=p?.coords?.accuracy,active=duration()/1000;const d=gpsDiagnosis;if(lastFix>0&&lastFix!==before&&lastFix===t){d.accepted++;d.accuracySum+=a;if(a<=10&&d.previous!==null){const dt=active-d.previous;if(dt>=0&&dt<=5)d.goodSeconds+=dt;}d.previous=a<=10?active:null;}else{d.rejected++;d.previous=null;}}
function gpsReport(){const {accepted,rejected,accuracySum,goodSeconds}=gpsDiagnosis;return {accepted,rejected,accuracySum,goodSeconds};}
function restoreGpsDiagnosis(d){const keys=['accepted','rejected','accuracySum','goodSeconds'];return d&&keys.every(k=>Number.isFinite(d[k])&&d[k]>=0)&&Number.isInteger(d.accepted)&&Number.isInteger(d.rejected)?{...Object.fromEntries(keys.map(k=>[k,d[k]])),previous:null}:newGpsDiagnosis();}

function gpsLost(){gpsDiagnosis.previous=null;if(last)gaps++;last=null;lastFix=0;acc=null;speed=null;smoothSpeed.samples=[];checkpoint()}
function begin(){const generation=++gpsGeneration;wakeAttempt=-Infinity;smoothSpeed.samples=[];state='running';since=performance.now();lastFix=0;acc=null;last=null;speed=null;smoothSpeed.samples=[];watch=navigator.geolocation.watchPosition(p=>{if(generation===gpsGeneration)observeGps(p)},e=>{if(generation!==gpsGeneration||state!=='running')return;gpsLost();$('status').textContent='GPS: '+e.message},{enableHighAccuracy:true,maximumAge:0,timeout:15000});keepAwake();checkpoint();render()}function suspend(){try{(typeof window!=='undefined'&&window.SpeechCoordinator?window.SpeechCoordinator.cancel():window.speechSynthesis?.cancel())}catch{}gpsDiagnosis.previous=null;++gpsGeneration;elapsed=duration();state='paused';navigator.geolocation.clearWatch(watch);watch=null;wake?.release().catch(()=>{});wake=null;last=null;speed=null;smoothSpeed.samples=[];$('shield').classList.remove('on');$('status').textContent='Pausiert';checkpoint();render()}function startRun(programId=null){document.getElementById('run-session-feedback')?.remove?.();document.getElementById('run-finish-card')?.remove?.();if(state!=='idle'||window.fitnessBusy?.())return;if(!navigator.geolocation||!isSecureContext){$('status').textContent='GPS benötigt HTTPS oder localhost.';return}if(!readGoal())return;phaseIndex=-1;initAudio();meters=elapsed=gaps=0;gpsDiagnosis=newGpsDiagnosis();points=[];acc=null;guidedProgram=programId;started=new Date().toISOString();begin()}
$('start').onclick=()=>startRun();
$('pause').onclick=()=>{if(state==='running')suspend();else{gaps++;begin()}};function saveRun(guidedRun){
  if(state==='idle')return null;
  if(state==='running')suspend();
  const record={
    started,meters,seconds:elapsed/1000,gaps,points,gpsDiagnosis:gpsReport(),workout:selected[0],
    target,targetType:selected[4],plan
  };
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
  const mark=add('img','',summary);mark.className='result-crest';mark.src='tvk-wappen.png';mark.alt='';
  const heading=add('h2',record.guided&&!completed?'Lauf vorzeitig beendet':completed||reached?'Trainingsziel erreicht!':record.seconds>0?'Gut gelaufen'+(name?', '+name:'')+'!':'Lauf beendet',summary);
  heading.tabIndex=-1;
  add('p','Ergebnis gespeichert.',summary);
  const metrics=add('div','',summary);metrics.className='run-result-values';
  const distance=add('div','',metrics);distance.className='run-result-distance';
  const value=add('strong',(record.meters/1000).toFixed(2).replace('.',',')+' km',distance);
  value.className='daily-result-time';
  add('small','Distanz',distance);
  for(const [label,text] of [['Dauer',fmt(record.seconds)],['Ø Tempo',record.meters>20&&record.seconds>0?fmt(record.seconds/(record.meters/1000))+' min/km':'–']]){
    const cell=add('div','',metrics);add('strong',text,cell);add('small',label,cell);
  }
  if(record.points?.length>1){
    const details=add('section','');details.className='daily-result-option run-result-route';
    add('h3','Deine Strecke',details);
    const map=add('div','',details);
    try{if(typeof RouteMap!=='undefined')RouteMap.mount(map,record.points,record.guided?.phasePlan,{colors:true});else map.textContent='Strecke im Fortschritt ansehen.';}
    catch{map.textContent='Strecke derzeit nicht verfügbar.';}

  }
  const goHome=()=>{
    card.close?.();
    card.remove();
    const home=document.querySelector('[data-tab=home]');
    if(home)home.disabled=false;
    home?.click();
  };
  const done=add('button','Zur Startseite');done.type='button';
  done.onclick=()=>{
    if(record.seconds<=0||(record.guided&&!completed)||typeof SessionFeedback==='undefined'){
      goHome();
      return;
    }
    card.replaceChildren();
    const feedback=SessionFeedback.mount(card,record,()=>{
      localStorage.setItem('runlab-history',JSON.stringify(history));
      return true;
    },goHome);
    const question=feedback.querySelector('h3');
    question.tabIndex=-1;
    const skip=add('button','Überspringen');skip.type='button';
    skip.onclick=goHome;
    card.scrollTop=0;
    question.focus();
  };
  card.addEventListener('cancel',e=>e.preventDefault());
  document.body.append(card);card.showModal();
  if(record.seconds<=0||(record.guided&&!completed)||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
    heading.focus({preventScroll:true});
    return;
  }
  const parts=[...card.children];
  for(const part of parts)part.hidden=true;
  const overlay=add('div','');overlay.className='daily-celebration';overlay.setAttribute('role','status');overlay.setAttribute('aria-label','Ergebnis wird angezeigt');
  const crest=add('img','',overlay);crest.src='tvk-wappen.png';crest.alt='';
  const reveal=()=>{
    if(!overlay.isConnected)return;
    overlay.remove();
    for(const part of parts)part.hidden=false;
    heading.focus({preventScroll:true});
  };
  crest.addEventListener('animationend',reveal,{once:true});
  setTimeout(reveal,980);
}
$('stop').onclick=()=>saveRun();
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
document.addEventListener('freeze',pauseForBackground);
function showHistory(){$('history').replaceChildren();for(let r of history){let li=document.createElement('li');li.textContent=`${new Date(r.started).toLocaleString('de-DE')} · ${(r.meters/1000).toFixed(2)} km · ${fmt(r.seconds)} · ${r.gaps} Unterbrechungen`;$('history').append(li)}}$('export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(history,null,2)],{type:'application/json'}));a.download='runlab-testdaten.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};function tab(id){if(!['home','training','development','profile'].includes(id)||((state!=='idle'||window.fitnessBusy?.())&&document.querySelector('[data-tab][aria-selected="true"]')?.dataset.tab!==id))return;for(const p of document.querySelectorAll('.panel'))p.hidden=p.id!==id;for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-selected',String(b.dataset.tab===id));}for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>tab(b.dataset.tab);$('goRun').onclick=()=>tab('training');function dashboard(){let total=history.reduce((a,r)=>a+r.meters,0);$('totalKm').textContent=(total/1000).toFixed(2)+' km';$('totalRuns').textContent=history.length;$('recent').textContent=history.length?`${(history[0].meters/1000).toFixed(2)} km · ${fmt(history[0].seconds)}`:'Noch kein Lauf.';let rows=history.slice(0,10).reverse(),max=Math.max(1,...rows.map(r=>r.meters));$('chart').replaceChildren();for(const r of rows){let label=document.createElement('p');label.textContent=new Date(r.started).toLocaleDateString('de-DE')+' · '+(r.meters/1000).toFixed(2)+' km';let bar=document.createElement('div');bar.className='bar';bar.style.width=(100*r.meters/max)+'%';$('chart').append(label,bar)}if(!rows.length)$('chart').textContent='Noch keine Daten.'}const oldShow=showHistory;showHistory=()=>{oldShow();dashboard();renderAnalysis(history);renderProgress(history)};try{$('player').value=localStorage.getItem('runlab-player')||''}catch{}$('savePlayer').onclick=()=>{try{if(!$('weekGoal').checkValidity()){$('weekGoal').reportValidity();return}localStorage.setItem('runlab-weekgoal',$('weekGoal').value);localStorage.setItem('runlab-player',$('player').value.trim());renderProgress(history);$('savePlayer').textContent='Gespeichert'}catch{$('savePlayer').textContent='Speichern fehlgeschlagen'}};function checkpoint(){if(state==='idle')return;try{localStorage.setItem('runlab-draft',JSON.stringify({started,meters,elapsed:duration(),points,gaps,gpsDiagnosis:gpsReport(),workout:selected[0],target,plan,guidedProgram,guided:readGuidedCheckpoint?.()}))}catch{$('warning').textContent='Zwischenspeicherung fehlgeschlagen'}}setInterval(checkpoint,3000);try{let d=JSON.parse(localStorage.getItem('runlab-draft')||'null');if(d&&typeof d.started==='string'&&Number.isFinite(Date.parse(d.started))&&Number.isFinite(d.meters)&&d.meters>=0&&Number.isFinite(d.elapsed)&&d.elapsed>=0&&Number.isInteger(d.gaps)&&d.gaps>=0&&Array.isArray(d.points)&&d.points.every(p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180)&&!history.some(r=>r.started===d.started)){({started,meters,elapsed,points,gaps}=d);gpsDiagnosis=restoreGpsDiagnosis(d.gpsDiagnosis);selected=workouts.find(w=>w[0]===d.workout)||workouts[0];target=Number(d.target)||0;plan=Array.isArray(d.plan)?d.plan:[];gaps++;restoredGuided=d.guidedProgram?{id:d.guidedProgram,snapshot:d.guided}:null;tab('training');state='paused';$('status').textContent=d.guidedProgram?'GPS-Aufzeichnung wiederhergestellt. Das Laufprogramm kann nach einem Neustart nur als freier Lauf fortgesetzt werden.':'Unterbrochener Lauf wiederhergestellt – bitte fortsetzen.'}}catch{}try{$('weekGoal').value=localStorage.getItem('runlab-weekgoal')||0}catch{$('weekGoal').value=0};initProgress();initWorkouts();setInterval(()=>{if(state==='running'&&!document.hidden)render()},500);showHistory();render();

function initWorkouts(){for(const w of workouts){let b=document.createElement('button');b.type='button';b.dataset.workout=w[0];b.textContent=w[1];let d=document.createElement('small');d.textContent=w[2];b.append(d);b.onclick=()=>{if(state!=='idle')return;selected=w;target=w[3];syncGoal();render()};$('workouts').append(b)}syncGoal()}
function syncGoal(){syncIntervals();$('goal').value=target;$('goal').min=selected[0]==='free'?0:selected[4]==='time'?1:0.1;$('goal').max=selected[4]==='time'?120:30;$('goal').step=selected[4]==='time'?1:0.1;$('goalHint').textContent=selected[4]==='time'?'Dauer in Minuten (0 = frei)':'Distanz in Kilometern';$('goalSettings').hidden=selected[0]==='free'||guided();for(const b of $('workouts').children)b.setAttribute('aria-pressed',String(b.dataset.workout===selected[0]))}
function readGoal(){if(guided()){if(!buildPlan())return false;target=plan.reduce((a,p)=>a+p.seconds,0)/60;return true}plan=[];if(selected[0]==='free'){target=0;return true}if(!$('goal').checkValidity()||$('goal').value===''){$('goal').reportValidity();$('status').textContent='Bitte ein gültiges Trainingsziel eingeben.';return false}target=Number($('goal').value);return true}
function renderGoal(sec){for(const b of $('workouts').children)b.disabled=state!=='idle';$('goal').disabled=state!=='idle';let p=state==='idle'?null:goalProgress(selected,target,sec,meters);$('goalProgress').hidden=p===null;$('goalProgress').value=p??0;$('activeGoal').textContent=(guidedProgram||restoredGuided?.id?CleanRun.title(RunPrograms.get(guidedProgram||restoredGuided.id)):selected[1])+(p===null?'':p>=100?' · Ziel erreicht – locker auslaufen oder beenden.':' · '+Math.floor(p)+' % des Ziels');}

function guided(){return ['interval','football'].includes(selected[0])}
function buildPlan(){let inputs=[...$('intervalInputs').querySelectorAll('input')];for(let el of inputs){if(!el.value||!el.checkValidity()){el.reportValidity();return false}}let [w,b,r,n,c]=inputs.map(el=>Number(el.value));plan=makePlan(w*60,b,r,n,c*60);return true}
function syncIntervals(){$('intervalSettings').hidden=!guided();if(state==='idle'&&guided()){if(selected[0]==='football'){$('work').value=15;$('rest').value=45}else{$('work').value=20;$('rest').value=60}previewPlan()}}
function previewPlan(){if(state==='idle'&&guided()&&buildPlan()){$('planPreview').textContent=plan.map(p=>p.name+' '+fmt(p.seconds)).join(' · ');drawPlan(plan)}}
for(let el of $('intervalInputs').querySelectorAll('input'))el.addEventListener('change',previewPlan);
function initAudio(){if(!$('audio').checked)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume().catch(()=>{})}catch{}}
function announce(msg){if(!$('audio').checked)return;try{if(audioCtx){let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=660;g.gain.value=.12;o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.18)}}catch{}try{(typeof window!=='undefined'&&window.SpeechCoordinator?window.SpeechCoordinator.cancel():speechSynthesis.cancel());let u=new SpeechSynthesisUtterance(msg);u.lang='de-DE';window.CoachVoicePreferences?.apply(u);window.SpeechCoordinator?window.SpeechCoordinator.speak(u):speechSynthesis.speak(u)}catch{}}
function renderPhase(sec){let active=state!=='idle'&&plan.length>0&&guided();$('phaseBox').hidden=!active;for(let el of $('intervalInputs').querySelectorAll('input'))el.disabled=state!=='idle';if(!active){return}let p=phaseAt(plan,sec);$('phaseName').textContent=p.name;$('phaseLeft').textContent=fmt(p.left);$('phaseNext').textContent=plan[p.index+1]?'Danach: '+plan[p.index+1].name:'';$('shieldPhase').textContent=p.name+' · '+fmt(p.left);if(state==='running'&&p.index!==phaseIndex){phaseIndex=p.index;announce(p.name)}}
