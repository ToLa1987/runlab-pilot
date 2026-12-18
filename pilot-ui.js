(()=>{const el=id=>document.getElementById(id);let demoTimer=null,demoStep=0;let runLevel=0;let engine=null,active=false,prevTime=0,prevMeters=0,lastIndex=-1,warned=false,ctx=null,voiceSeq=0,gpsNotice=false,pace=new PilotGPS.Pace(),sampleFix=0,runCoach=null,needsAreaConfirmation=false,restoredCompletion=false,comboArea=null;
const picker=el("runProgram");for(const p of RunPrograms.list){const o=document.createElement("option");o.value=p.id;o.textContent=CleanRun.plainTitle(p.id);picker.append(o)}function preview(){const p=CleanRun.plan(RunPrograms.get(picker.value),CleanRun.level(history,picker.value));const root=el('runPreview');root.replaceChildren();const phases=p.phases||Pilot.phases;const add=(tag,text,parent=root)=>{const n=document.createElement(tag);n.textContent=text;parent.append(n);return n};add('h2',CleanRun.plainTitle(p.id));const info=CleanRun.explanation(p.id);const ov=CleanRun.overview(phases);const duration=add('p',Math.floor(ov.seconds/60)+' min '+(ov.seconds%60?ov.seconds%60+' s ':'')+(ov.meters?' + '+ov.meters+' m':''));duration.className='run-duration-summary';if(info){const context=add('p',info[2]);context.className='run-context-summary';}if(['RL-P002','RL-P003','RL-P007'].includes(p.id)){const progress=CleanRun.progression(history,p.id);add('p','Trainingsstufe '+(progress.level+1)+' · '+progress.reason);}if(info){const details=add('details','');details.className='run-knowledge';add('summary','Trainingswissen',details);['Trainingsziel','Intensität','Wann trainieren?'].forEach((label,i)=>{add('strong',label,details);add('p',Pilot.isCombo(p.id)&&i===2&&p.id==='RL-P009'?'Bei guter Erholung.':info[[0,1,3][i]],details)});}add('h3','Dein Ablauf');const bar=add('div','');bar.className='run-intensity-bar';bar.setAttribute('aria-hidden','true');for(const phase of phases){if(Pilot.isCombo(p.id)&&phase.unit==='confirm')continue;const seg=add('span','',bar);seg.dataset.tone=CleanRun.phaseGuide(phase).tone;seg.style.flex=ov.meters?1:phase.unit==='confirm'?'0 0 4px':Math.max(1,phase.value||1);seg.title=CleanRun.phaseGuide(phase).label+' · '+CleanRun.phaseTime(phase);}const legend=add('div','');legend.className='run-compact-legend';for(const [tone,label] of [['walk','Gehen'],['easy','Lockeres Laufen'],['brisk','Tempolauf'],['fast','Antritt'],['technique',/^RL-P0(09|1[0-4])$/.test(p.id)?'Körperfitness':'Lauftechnik']]){if(phases.some(p=>CleanRun.phaseGuide(p).tone===tone)){const key=add('span',label,legend);key.dataset.tone=tone;}}const note=add('p',ov.meters?'Reihenfolge, nicht maßstabsgetreu.':'Zeitanteile der Abschnitte.');note.className='run-preview-note';const steps=add('details','');steps.className='run-knowledge run-preview-details';add('summary','Alle Trainingsabschnitte ansehen',steps);const list=add('ol','',steps);list.className='run-steps';for(const block of CleanRun.blocks(phases)){const item=add('li','',list);if(block.count>1)add('strong',block.count+' × wiederholen',item);for(const phase of block.phases){if(phase.unit==='confirm')continue;const row=add('div','',item);row.className='run-step';row.dataset.tone=CleanRun.phaseGuide(phase).tone;add('span',phase.speech,row);add('b',phase.unit==='confirm'?'Prüfen':phase.unit==='meters'?phase.value+' m':phase.value>=60&&phase.value%60===0?phase.value/60+' min':phase.value+' s',row);}}}picker.onchange=preview;preview();
function showReport(){const root=el('pilotReport');root.replaceChildren();try{const r=JSON.parse(localStorage.getItem('runlab-pilot-last')||'null');if(!r?.version)return;const c=PilotReport.counts(r);const add=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;root.append(n);return n};add('p',r.id);add('h3',r.completed?'Aufgabenablauf abgeschlossen':'Aufgabenablauf unterbrochen');add('p',`${new Date(r.date).toLocaleString('de-DE')} · ${Math.floor(r.seconds/60)} min ${r.seconds%60} s · ${r.meters} m`);add('p',`${c.done} Abschnitte durchlaufen · ${c.replaced} sicherheitsbedingt ersetzt · ${c.open} offen oder unterbrochen`);add('p','Ablaufprotokoll, kein Nachweis der Bewegungsausführung oder Intensität.');const list=add('ol','');for(const s of r.segments){const li=document.createElement('li');li.textContent=`${s.task}: ${s.status}${s.target===null?'':` (${Math.round(s.actual)} / ${s.target} ${s.unit==='meters'?'m':'s'})`}`;list.append(li)}el('pilotReportExport').disabled=false;}catch{root.textContent='Protokoll nicht lesbar.';}}
el('pilotReportExport').onclick=()=>{try{const raw=localStorage.getItem('runlab-pilot-last');if(!raw)return;const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Fitness-Lab-Laufprotokoll.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch{el('pilotReport').textContent='Export fehlgeschlagen.';}};showReport();
function unlockAudio(){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{});}catch{}}
function silence(){voiceSeq++;try{(typeof window!=='undefined'&&window.SpeechCoordinator?window.SpeechCoordinator.cancel():window.speechSynthesis.cancel())}catch{}}
function say(text,signal=true){if(!el('pilotAudio').checked)return false;if(window.SpeechCoordinator?.isMuted())return false;if(!signal&&(window.speechSynthesis?.speaking||window.speechSynthesis?.pending))return false;if(!window.SpeechCoordinator)silence();else voiceSeq++;if(!el('pilotAudio').checked)return;const seq=voiceSeq;try{if(signal&&ctx?.state==='running'){let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=660;g.gain.value=.08;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.12)}}catch{}try{let u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=.95;let voices=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('de'));let v=voices.find(v=>v.localService)||voices[0];if(v)u.voice=v;window.CoachVoicePreferences?.apply(u);u.onstart=()=>{if(seq===voiceSeq)el('pilotVoiceStatus').textContent='Sprachansage läuft – Hörbarkeit selbst prüfen.'};u.onend=()=>{if(seq===voiceSeq)el('pilotVoiceStatus').textContent='Sprachansage beendet – Hörbarkeit selbst prüfen.'};u.onerror=()=>{if(seq===voiceSeq)el('pilotVoiceStatus').textContent='Sprachausgabe fehlgeschlagen. Anhalten und Anzeige prüfen.'};window.SpeechCoordinator?window.SpeechCoordinator.speak(u,signal?'high':'optional'):speechSynthesis.speak(u);el('pilotVoiceStatus').textContent='Sprachansage angefordert.'}catch{el('pilotVoiceStatus').textContent='Sprachausgabe nicht verfügbar.'}}
el('pilotVoiceTest').onclick=()=>{if(state!=='idle')return;stopDemo();unlockAudio();say('Fitness-Lab Sprachtest. Wenn du mich gut verstehst, bist du bereit.');};el('pilotAudio').onchange=()=>{if(!el('pilotAudio').checked){stopDemo();silence();}else{unlockAudio();if(active)say(PilotVoice.message(engine.phase));}};
function stopDemo(){if(demoTimer!==null){clearTimeout(demoTimer);demoTimer=null;silence();}el('voiceDemo').textContent='Sprachablauf testen (30 s)';}
const demo=[['Test beginnt. Laufe locker auf der Stelle oder bleibe stehen.',10],['Jetzt beginnt der nächste Abschnitt. Bleibe stehen oder bewege dich locker.',10],['Erholung. Atme ruhig weiter.',10],['Sprachtest abgeschlossen.',0]];
el('voiceDemo').onclick=()=>{if(demoTimer!==null){stopDemo();el('voiceDemoStatus').textContent='Test beendet.';return}if(state!=='idle'||!el('pilotAudio').checked){el('voiceDemoStatus').textContent='Bitte Sprachansagen aktivieren und Training beenden.';return}unlockAudio();demoStep=0;el('voiceDemo').textContent='Sprachtest stoppen';function next(){if(state!=='idle'||document.hidden){stopDemo();return}const [msg,seconds]=demo[demoStep++];el('voiceDemoStatus').textContent=msg;say(msg);if(seconds)demoTimer=setTimeout(next,seconds*1000);else{demoTimer=null;el('voiceDemo').textContent='Sprachablauf testen (30 s)';}}next();};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopDemo()});
function draw(){if(!engine)return;const p=engine.phase;el('pilotPhase').textContent=p?.speech||(restoredCompletion?'Ablauf abgeschlossen. Lauf speichern.':'Ablauf abgeschlossen');el('pilotLeft').textContent=p?.value?(p.unit==='meters'?Math.ceil(Math.max(0,p.value-engine.progress))+' m':(typeof TrainingMode!=='undefined'?TrainingMode.clock(p.value-engine.progress):Math.ceil(Math.max(0,p.value-engine.progress))+' s')):'';const guide=CleanRun.phaseGuide(p);el('pilotPhase').dataset.tone=guide.tone;el('pilotNow').textContent=guide.label;const next=engine.plan.slice(engine.index+1).find(x=>!Pilot.isCombo(engine.id)||x.unit!=='confirm');el('pilotNext').textContent=next?'Als Nächstes: '+next.speech+' · '+CleanRun.phaseTime(next):'';el('pilotConfirm').hidden=p?.unit!=='confirm'||(Pilot.isCombo(engine.id)&&comboArea!==null);areaAlternative.hidden=!(Pilot.isCombo(engine.id)&&comboArea===true&&engine.plan.slice(engine.index).some(x=>x.unit==='confirm'));el('pilotGPS').textContent=PilotGPS.ready(lastFix,acc)?'GPS bereit':'GPS-Signal wird gesucht';const v=currentSpeed()==null?null:currentSpeed()*3.6;el('pilotPace').textContent=v===null?'Tempo: –':'Tempo: '+v.toFixed(1)+' km/h';el('pilotCount').textContent=`Abschnitt ${Math.min(engine.index+1,engine.plan.length)} / ${engine.plan.length}`;el('pilotGroup').textContent=engine.done?'Abgeschlossen':engine.index===0?'Aufwärmen':engine.index===engine.plan.length-1?'Abschluss':'Hauptteil';const progress=el('pilotProgress');progress.value=engine.done?1:Math.min(1,(engine.index+(p?.value>0?Math.max(0,Math.min(1,engine.progress/p.value)):0))/Math.max(1,engine.plan.length));el('shieldPhase').textContent=el('pilotPhase').textContent+' · '+el('pilotLeft').textContent;}
function resolveComboArea(){if(comboArea===null||!engine.resolveArea(comboArea))return false;checkpoint();draw();lastIndex=engine.index;warned=false;gpsNotice=false;say((comboArea?'Jetzt Körperfitness. Achte auf eine freie, sichere Fläche. ':'Jetzt die sichere Alternative. ')+PilotVoice.message(engine.phase));return true;}
function announcePhase(){if(engine.index===lastIndex)return;lastIndex=engine.index;warned=false;gpsNotice=false;say(PilotVoice.message(engine.phase));}
function startGuided(area=null){stopDemo();if(state!=='idle'||engine&&!engine.done)return;unlockAudio();runLevel=CleanRun.level(history,picker.value);const p=CleanRun.plan(RunPrograms.get(picker.value),runLevel);engine=new Pilot.Engine(p.phases||Pilot.phases,p.id);comboArea=area;active=true;runCoach=RunningCoach.create(history.length,p.id,el('player').value);pace.reset();sampleFix=0;gpsNotice=false;lastIndex=-1;selected=workouts[0];syncGoal();startRun(p.id);if(state!=='running'){engine=null;active=false;return}prevTime=duration()/1000;prevMeters=meters;draw();lastIndex=engine.index;say(RunningCoach.start(history,el('player').value,p.id)+' Bleibe auf einer verkehrsfreien Strecke mit freier Auslaufzone. Keine Maximalsprints. Bei Schmerzen oder Schwindel stoppen. '+PilotVoice.message(engine.phase));picker.disabled=true;el('pilotStart').disabled=true;el('pilotVoiceTest').disabled=true;}
const areaAlternative=document.createElement('button');areaAlternative.type='button';areaAlternative.textContent='Sichere Alternative wählen';areaAlternative.hidden=true;el('pilotConfirm').after(areaAlternative);areaAlternative.onclick=()=>{if(!active||!Pilot.isCombo(engine.id))return;comboArea=false;checkpoint();draw();};
const safety=document.createElement('dialog');safety.className='combo-safety-dialog';safety.innerHTML='<h2>Vor dem Training</h2><ul class="safety-points"><li>Freie, ebene, rutschfeste und verkehrsfreie Fläche</li><li>Keine Maximalsprints</li><li>Bei Schmerzen oder Schwindel stoppen</li></ul><p>Ist eine geeignete Fläche für die Körperfitness verfügbar?</p><div class="controls safety-actions"><button type="button" data-area="back">Zurück</button><button type="button" data-area="yes">Bestätigen &amp; starten</button><button type="button" data-area="no">Alternative starten</button></div>';document.body.append(safety);safety.addEventListener('click',e=>{const choice=e.target.closest('[data-area]')?.dataset.area;if(!choice)return;safety.close();if(choice!=='back')startGuided(choice==='yes');});
const resumeSafety=document.createElement('dialog');resumeSafety.className='training-dialog';resumeSafety.innerHTML='<h2>Training fortsetzen?</h2><p class="training-dialog-copy">Prüfe kurz: Ist die Fläche weiterhin frei, eben, rutschfest und verkehrsfrei?</p><button type="button" class="training-dialog-continue" data-resume-safe="yes">Bestätigen &amp; fortsetzen</button><button type="button" class="training-dialog-end" data-resume-safe="back">Zurück</button>';document.body.append(resumeSafety);resumeSafety.addEventListener('click',e=>{const choice=e.target.closest('[data-resume-safe]')?.dataset.resumeSafe;if(!choice)return;resumeSafety.close();if(choice!=='yes')return;needsAreaConfirmation=false;el('pause').click();});
el('pilotStart').onclick=()=>{if(state!=='idle'||engine&&!engine.done)return;if(Pilot.isCombo(picker.value)){if(!safety.open)safety.showModal();}else startGuided();};
function choose(safe){if(!active||state!=='paused'||engine?.phase?.unit!=='confirm')return;engine.confirm(safe);needsAreaConfirmation=false;draw();el('pause').click();}
el('pilotYes').onclick=()=>choose(true);el('pilotNo').onclick=()=>choose(false);
const oldPause=el('pause').onclick;
el('pause').onclick=()=>{
  if(active&&state==='paused'){
    if(engine.done)return;if(engine.phase?.unit==='confirm'&&!resolveComboArea())return;
    if(needsAreaConfirmation){
      if(!resumeSafety.open)resumeSafety.showModal();
      return;
    }
  }
  oldPause();
  if(active){
    prevTime=duration()/1000;
    prevMeters=meters;
    if(state==='paused')say('Training pausiert.');
    else{unlockAudio();lastIndex=-1;announcePhase();}
  }
};
document.addEventListener('visibilitychange',()=>{if(active&&document.hidden){if(state==='running')suspend();silence();}});
const oldStop=el('stop').onclick;
const endPilot=()=>{
  if(!active)return oldStop();
  const completed=engine.done;
  const guided={id:engine.id,completed,level:runLevel,phasePlan:engine.plan.map(p=>({tone:CleanRun.phaseGuide(p).tone,unit:p.unit,value:p.value}))};
  if(state==='running')suspend();
  const combo=PilotReport.combination(engine,duration()/1000);
  if(combo)guided.combination=combo;
  const record=saveRun(guided);
  if(!record){
    silence();
    el('pilotPhase').textContent='Lauf pausiert. Speichern erneut versuchen.';
    return;
  }
  let reportSaved=true;
  try{
    localStorage.setItem('runlab-pilot-last',JSON.stringify(PilotReport.build(engine,record.seconds,record.meters)));
  }catch{reportSaved=false}
  active=false;
  guidedProgram=null;
  needsAreaConfirmation=false;
  restoredCompletion=false;
  comboArea=null;
  picker.disabled=false;
  el('pilotStart').disabled=false;
  el('pilotVoiceTest').disabled=false;
  engine=null;
  el('pilotConfirm').hidden=true;areaAlternative.hidden=true;
  if(reportSaved){try{showReport()}catch(e){console.warn('Laufprotokoll-Anzeige',e)}}
  window.dispatchEvent(new Event('clean-run-saved'));
  say(RunningCoach.finish(record));
  el('pilotPhase').textContent=(completed?'Ablauf abgeschlossen':'Training beendet')
    +(reportSaved?' – Protokoll lokal gespeichert':' – Protokoll konnte nicht gespeichert werden');
};
el('stop').onclick=()=>{if(!active)return oldStop();if(window.TrainingMode?.confirmEnd){TrainingMode.confirmEnd(endPilot);return;}endPilot();};
setInterval(()=>{if(!active||!engine)return;if(state==='idle'){active=false;return}if(state!=='running'){prevTime=duration()/1000;prevMeters=meters;return}if(document.hidden){suspend();silence();return}let now=duration()/1000,dt=now-prevTime,dm=meters-prevMeters;prevTime=now;prevMeters=meters;if(dt>2){suspend();say('Training unterbrochen. Bitte anhalten und Anzeige prüfen.');return}if(engine.phase?.unit==='confirm'){if(resolveComboArea())return;suspend();draw();announcePhase();return}const good=PilotGPS.ready(lastFix,acc);if(engine.phase?.unit==='meters'&&!good){if(!gpsNotice){gpsNotice=true;say('GPS ungenau. Bleibe im lockeren Tempo. Die Distanzaufgabe wartet.');}draw();return}if(gpsNotice){gpsNotice=false;say('GPS wieder bereit. '+PilotVoice.message(engine.phase));}const index=engine.index;engine.step(dt,good?dm:0);if(engine.index!==index)checkpoint();draw();if(engine.done){el('stop').click();return}if(engine.phase?.unit==='confirm'){if(resolveComboArea())return;suspend();}announcePhase();const p=engine.phase;if(!warned&&p?.value){let msg=PilotVoice.warning(p,p.value-engine.progress);if(msg){warned=true;say(msg,false);}}if(p?.unit!=='confirm'&&(!p?.value||p.value-engine.progress>15)&&!window.speechSynthesis?.speaking&&!window.speechSynthesis?.pending){const cue=runCoach?.cue(now,meters,good);if(cue)say(cue,false);}},250);
readFitnessPhase=()=>active&&engine?.phase?.area===true;
readRunPhase=()=>active&&engine&&!engine.done?engine.index:null;
readGuidedCheckpoint=()=>active&&engine?{level:runLevel,log:engine.log,progress:engine.progress,comboArea}:undefined;
try{if(restoredGuided?.snapshot&&RunPrograms.list.some(p=>p.id===restoredGuided.id)){
  const {id,snapshot}=restoredGuided;
  if(Number.isInteger(snapshot.level)&&snapshot.level>=0&&snapshot.level<=3){
    const program=CleanRun.plan(RunPrograms.get(id),snapshot.level);
    const restored=Pilot.restore(program.phases||Pilot.phases,id,snapshot);
    if(restored){
      engine=restored;
      comboArea=Pilot.isCombo(id)&&typeof snapshot.comboArea==='boolean'?snapshot.comboArea:null;
      guidedProgram=id;
      runLevel=snapshot.level;
      active=true;
      needsAreaConfirmation=!Pilot.isCombo(id)&&engine.safe&&engine.plan.slice(engine.index).some(phase=>phase.area);
      restoredCompletion=engine.done;
      runCoach=RunningCoach.create(history.length,id,el('player').value);
      picker.value=id;
      picker.disabled=true;
      el('pilotStart').disabled=true;
      el('pilotVoiceTest').disabled=true;
      draw();
      el('status').textContent=engine.done?'Geführter Lauf beendet. Bitte speichern.'
        :engine.phase?.unit==='confirm'?'Geführter Lauf pausiert. Bitte Fläche prüfen.'
        :'Geführter Lauf wiederhergestellt – bitte fortsetzen.';
    }
  }
}}catch(e){console.warn("Laufprogramm-Wiederherstellung",e);active=false;engine=null;guidedProgram=null;picker.disabled=false;el("pilotStart").disabled=false;el("stop").disabled=false;el("pause").disabled=false;el("status").textContent="Lauf wiederhergestellt. Du kannst ihn beenden oder frei fortsetzen.";}
})();
