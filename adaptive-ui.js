(()=>{const formatTrainingClock=seconds=>typeof TrainingMode!=='undefined'?TrainingMode.clock(seconds):Math.floor(Math.round(seconds)/60)+':'+String(Math.round(seconds)%60).padStart(2,'0');const confirmTrainingEnd=fn=>typeof TrainingMode!=='undefined'?TrainingMode.confirmEnd(fn):confirm('Training jetzt beenden?')&&fn();const home=document.getElementById('home'),root=document.createElement('div');root.id='adaptive-home';home.prepend(root);const key='fitnesslab-adaptive-v1';let db={levels:{},sessions:[]};try{const x=JSON.parse(localStorage.getItem(key));if(x&&x.levels&&Array.isArray(x.sessions))db=x}catch{}let session=Adaptive.revisedDraft(db.draft)||null;let ticker=null;let activeSince=null;let lastCheckpoint=0;let captureTimer=null;let pauseTimer=null;let pauseReps=null;function activeStart(){if(activeSince===null)activeSince=performance.now()}function checkpoint(){if(!session)return;const now=performance.now();if(now-lastCheckpoint<5000)return;lastCheckpoint=now;if(activeSince!==null){activeStop();activeStart()}save()}function activeStop(){if(activeSince!==null&&session){session.activeMs=(session.activeMs||0)+Math.max(0,performance.now()-activeSince)}activeSince=null}let motivation=PersonalMotivation.create(Date.now());const clock=guidedTimer(()=>performance.now());const coach=SmartVoice.create(window.FitnessVoice,()=>{try{return localStorage.getItem("fitnesslab-coach-mode")||"full"}catch{return "full"}});function stopTimer(){captureTimer=null;pauseTimer=null;pauseReps=null;activeStop();clearInterval(ticker);ticker=null;clock.reset();coach.reset()}function coachMode(){try{return localStorage.getItem("fitnesslab-coach-mode")||"full"}catch{return "full"}}function speak(t,priority="high"){return coach.say(t,priority)}function timerState(seconds,side){
  const stored=session.timer;
  if(stored?.phase!==session.phase||!Number.isFinite(stored.remainingMs)
    ||stored.remainingMs<0||stored.remainingMs>seconds*1000)return null;
  if(side!==undefined&&(stored.index!==session.index||stored.side!==side))return null;
  return stored;
}

function timerUI(seconds,done,cues=[],parent=root,{side,startLabel="Timer starten",silentStart=false}={}){
  const stored=timerState(seconds,side);
  if(stored)clock.restore(stored.remainingMs);
  const display=el("h2",formatTrainingClock(stored?clock.remaining():seconds),parent);
  display.setAttribute("role","timer");
  display.className="training-clock";
  let started=stored!==null;
  const timerIdentity=side===undefined?{phase:session.phase}:{phase:session.phase,index:session.index,side};
  const complete=()=>{
    stopTimer();
    control.disabled=true;
    done();
  };
  captureTimer=()=>{
    if(started)session.timer={...timerIdentity,remainingMs:clock.remainingMs()};
  };
  const control=btn(stored&&(side===undefined||stored.remainingMs<seconds*1000)?"Fortsetzen":startLabel,()=>{
    if(clock.running){
      pauseTimer();
      save();
      return;
    }
    if(started&&clock.remaining()===0){complete();return}
    if(started)clock.resume();
    else{clock.start(seconds);started=true}
    activeStart();
    if(session.phase==='exercise'){session.exchangeStarted=session.index;const exchange=root.querySelector?.('.exercise-alternatives');if(exchange)exchange.hidden=true;}
    save();
    control.textContent="Pause";control.dataset.action="pause";
    coach.reset();
    if(!silentStart)speak("Los geht’s.");
  },parent);
  control.className="phase-pause";control.dataset.action=stored?"resume":"start";
  pauseTimer=()=>{
    clock.pause();
    display.textContent=formatTrainingClock(clock.remaining());
    activeStop();
    control.textContent="Fortsetzen";control.dataset.action="resume";control.onTrainingPause?.();
    coach.reset();
  };
  let previous=stored?clock.remaining():seconds;
  ticker=setInterval(()=>{
    if(!clock.running)return;
    const remaining=clock.remaining();
    display.textContent=formatTrainingClock(remaining);
    if(session.phase!=='warmup'&&previous>5&&remaining===5)speak("Noch fünf Sekunden.","medium");
    for(const [at,message,priority] of cues){
      if(previous>at&&remaining<=at&&remaining>6){
        if(typeof message==="function")message();
        else speak(message,priority);
      }
    }
    previous=remaining;
    if(remaining===0)complete();
    else checkpoint();
  },200);
  return control;
}
const previous=window.fitnessBusy;window.fitnessBusy=()=>!!session||!!previous?.();const date=()=>DailyPlan.key(new Date());const names=['Oberkörper','Beine','Rumpf','Koordination','Mobilität','Stabilität','Regeneration','Explosivität','Laufen'];function el(tag,t,parent=root){const e=document.createElement(tag);e.textContent=t;parent.append(e);return e}function btn(t,fn,parent=root){const b=el('button',t,parent);b.type='button';b.onclick=fn;if(t==='Training beenden')b.dataset.action='end';if(t==='Training unterbrechen')b.dataset.action='pause';return b}function save(){try{captureTimer?.();db.draft=session;localStorage.setItem(key,JSON.stringify(db));return true}catch{return false}}function show(){root.dailyCoachAutomatic=null;root.dataset.screen='home';root.replaceChildren();if(session){
  const card=el('section','');
  card.className='today-plan';
  el('h2','Unterbrochenes Training',card);
  const title=session.focus||(session.kind==='daily'?'Körperfitness':session.kind==='single'?'Einzelübung':'Eigenes Fitnesstraining');
  const step=session.phase==='warmup'?'Aufwärmen':session.index>=session.ids.length?'Abschluss':'Übung '+(session.index+1)+' von '+session.ids.length;
  el('p',title+' · '+step,card);
  btn('Training fortsetzen',()=>{
    if(session.phase==='warmup')warmup(true);
    else if(session.phase==='rest'&&session.index<session.ids.length)rest(session.restSeconds??20,true);
    else if(session.index>=session.ids.length){
      if(session.extra||session.cooldown===0)finish();
      else cooldown(true);
    }else draw();
  },card).className='local-primary';
  showProgress(date());
  const options=el('details','');
  el('summary','Weitere Optionen',options);
  btn('Training beenden',()=>confirmTrainingEnd(finish),options).className='local-quiet';
  const backupStatus=el('p','',options);
  backupStatus.setAttribute('role','status');
  btn('Datensicherung herunterladen',()=>{
    try{
      if(!save())throw Error('Trainingsstand konnte nicht gesichert werden. Bitte Speicher prüfen und erneut versuchen.');
      backupStatus.textContent=window.downloadFitnessBackup();
    }catch(error){backupStatus.textContent=error.message;}
  },options).className='local-quiet';
  return;}
  const today=date();
  const dailyRecords=db.sessions.filter(record=>record.date===today&&record.kind==='daily');
  const completedDaily=dailyRecords.some(Achievements.basisComplete);
  const processedDaily=dailyRecords.some(record=>record.finishedPlan===true&&record.done>0);
  const plan=coachPlan(today);
  const planned=plan.ids.length>0;
  if((db.plannedDays?.[today]===true)!==planned){
    db.plannedDays={...db.plannedDays};
    if(planned)db.plannedDays[today]=true;
    else delete db.plannedDays[today];
    save();
  }
  const card=el('section','');
  card.className='today-plan';
  el('h2','Körperfitness',card);
  const overview=el('div','',card);overview.className='fl-preview-overview';
  const planTitle=el('p',plan.focus,overview);
  planTitle.className='plan-subtitle';
  const minutes=Math.round((plan.warmup+plan.seconds+plan.cooldown)/60);
  const description=el('p',minutes+' Min.',overview);
  description.className='daily-focus';
  let previewActions=null,directStart=null,coachSummary=null,coachAction=null,coachWhy=null,activePlan=plan;
  if(processedDaily||completedDaily){
    el('p',completedDaily?'Tagestraining abgeschlossen.':'Training vorzeitig beendet.',card).className='today-complete';
    const optional=el('details','',card);
    el('summary','Freiwilliges eigenes Training',optional);
    offerExtension(today,optional);
  }else if(plan.ids.length){
    let duration=15, space=false, quiet=false, form="fit";
    try{const saved=JSON.parse(localStorage.getItem("fitnesslab-day-form"));if(saved?.date===today&&["fit","tired","exhausted"].includes(saved.form))form=saved.form;}catch{}
    let selected=Adaptive.select(plan);
    const notice=el('p','',card);notice.setAttribute('role','status');notice.hidden=true;
    previewActions=el('div','',card);previewActions.className='fitness-preview-actions';
    btn('Zurück',()=>{show();window.scrollTo?.(0,0)},previewActions).className='local-quiet';
    const start=btn('Training starten',()=>{
      if(selected.environmentUnavailable||!selected.ids.length)return;
      if(selected.readiness==='exhausted'){
        if(window.TrainingMode?.confirmSafety)window.TrainingMode.confirmSafety('Du fühlst dich sehr erschöpft. Heute ist Erholung sinnvoller. Bei Beschwerden nicht trainieren.',()=>practicalBegin(selected,'daily'));
        return;
      }
      practicalBegin(selected,'daily');
    },previewActions);start.className='local-primary';directStart=start;
    const breakdown=el('div','',card);breakdown.className='daily-breakdown';
    let phases=appendTimeline(selected,breakdown);
    const options=el('details','',card);el('summary','Trainingsoptionen',options);options.open=false;options.className='daily-training-options';
    {
      const label=el('div','Trainingsdauer',options);
      const choices=el('div','',options);choices.className='daily-duration-choices';choices.setAttribute('role','group');choices.setAttribute('aria-label','Trainingsdauer');
      for(const m of [5,10,15]){const choice=btn(m+' Min.',()=>{duration=m;for(const c of choices.children)c.setAttribute('aria-pressed',String(c===choice));refresh();},choices);choice.type='button';choice.setAttribute('aria-pressed',String(m===duration));}

    }
    for(const [name,set] of [['Wenig Platz',v=>space=v],['Leises Training',v=>quiet=v]]){
      const label=el('label','',options), input=el('input','',label);input.type='checkbox';input.setAttribute('role','switch');label.className='daily-option-switch';el('span',' '+name,label);input.onchange=()=>{set(input.checked);refresh();};
    }
    const formLabel=el('label','Tagesform (freiwillig)',options), formSelect=el('select','',formLabel);
    for(const [value,name] of [['fit','Fit und erholt'],['tired','Etwas müde'],['exhausted','Sehr erschöpft']]){const option=el('option',name,formSelect);option.value=value;}
    formSelect.value=form;
    formSelect.onchange=()=>{form=formSelect.value;try{localStorage.setItem("fitnesslab-day-form",JSON.stringify({date:today,form}));}catch{}window.dispatchEvent(new Event("day-form-change"));refresh();};
    const status=notice;
    function refresh(){
      selected=Adaptive.select(plan,{form,minutes:duration,space,quiet});
      activePlan=selected;
      if(coachWhy)coachWhy.textContent=coachExplanation(activePlan);
      if(root.querySelector('.personal-coach-advice'))root.querySelector('.personal-coach-advice').textContent=message();
      start.disabled=!!selected.environmentUnavailable||!selected.ids.length;
      status.textContent=selected.environmentUnavailable?'Trainingsoptionen anpassen.':selected.readiness==='exhausted'?'Heute ist Erholung sinnvoller.':'';
      planTitle.textContent=selected.ids.length?selected.focus:'Heute Erholung';
      description.textContent=selected.ids.length?Math.round((selected.warmup+selected.seconds+selected.cooldown)/60)+' Min.':'';
      notice.hidden=!status.textContent.trim();
      if(coachSummary)coachSummary.textContent=description.textContent;
      if(coachAction)coachAction.disabled=false;
      const openPhases=new Set(Object.keys(phases).filter(kind=>phases[kind].open));
      breakdown.replaceChildren();
      phases=appendTimeline(selected,breakdown);
      for(const kind of openPhases)if(phases[kind])phases[kind].open=true;
      breakdown.hidden=start.disabled;
    }
    if(form!=='fit'||selected!==plan)refresh();

  }
  // Training benefits are conveyed by the existing voice coach.
  showProgress(today);
  const progress=root.children[root.children.length-1];
  
  const choices=el('section',''); choices.className='start-choices';
  const coach=el('section','',choices);coach.className='coach-home';
  el('h2','Was trainierst du heute?',coach);
  coachSummary=el('p',completedDaily?'Tagestraining geschafft':processedDaily?'Training beendet':!plan.ids.length?'Heute Erholung':plan.focus+' · '+description.textContent,coach);
  if(directStart?.disabled)coachSummary.textContent=description.textContent;
  coachSummary.hidden=true;
  coachWhy=el('p',coachExplanation(activePlan,completedDaily,processedDaily),coach);coachWhy.className='coach-why';coachWhy.hidden=true;
  const advice=el('p','',coach);advice.className='personal-coach-advice';advice.setAttribute('role','status');
  const message=()=>{const localDay=v=>Number.isFinite(new Date(v).getTime())?DailyPlan.key(new Date(v)):null;const runs=readHistory('runlab-history'),circuits=readHistory('athletilab-fitness-history');let name='',form=null;try{name=localStorage.getItem('runlab-player')||'';form=JSON.parse(localStorage.getItem('fitnesslab-day-form'))}catch{}const recent=CleanEvaluation.trainingDays(db,fitnessExercises,runs,circuits,today,localDay,5);const run=CleanRun.contextualRecommendation(runs.filter(r=>r?.guided?r.guided.completed===true&&r.seconds>=60:r?.seconds>=300&&r.meters>=200),Date.now(),[],db.sessions,localDay,form,circuits);return PersonalDailyCoach.message({name,recent,plan:activePlan,completed:completedDaily||processedDaily,run});};
  advice.textContent=message();
  advice.hidden=true;
  const openPlan=()=>{choices.hidden=true;progress.hidden=true;card.hidden=false;window.scrollTo?.(0,0);};
  const primaryActions=el('div','',coach);primaryActions.className='coach-primary-actions';
  coachAction=btn('Körperfitness',()=>{openPlan();if(coachMode()!=='signals')window.FitnessVoice?.say(message(),true);},primaryActions);coachAction.className='coach-start';coachAction.disabled=false;coachAction.replaceChildren();el('span','Körperfitness',coachAction).className='home-choice-title';el('small','Dein Tagestraining',coachAction);
  const primaryRun=btn('Laufen',()=>{document.querySelector('[data-tab="training"]').click();window.openLocalRun?.();if(coachMode()!=='signals')window.FitnessVoice?.say(runMessage(),true);},primaryActions);primaryRun.className='coach-run';primaryRun.replaceChildren();el('span','Laufen',primaryRun).className='home-choice-title';el('small','Freier Lauf & Laufprogramme',primaryRun);
  function runMessage(){const localDay=v=>Number.isFinite(new Date(v).getTime())?DailyPlan.key(new Date(v)):null;let form=null;try{form=JSON.parse(localStorage.getItem('fitnesslab-day-form'))}catch{}const rec=CleanRun.contextualRecommendation(readHistory('runlab-history').filter(CleanEvaluation.validRun),Date.now(),[],db.sessions,localDay,form,readHistory('athletilab-fitness-history'));return PersonalDailyCoach.greeting(localStorage.getItem('runlab-player'))+(rec.id?'Meine Empfehlung: '+CleanRun.plainTitle(rec.id)+'. ':'')+(rec.reason||'Wähle heute ein Lauftraining passend zu deiner Erholung.');}
  choices.prepend(progress);
  const additional=el('details','',choices);additional.className='additional-training';
  el('summary','Weitere Trainings',additional);
  const trainingTiles=el('div','',additional);trainingTiles.className='home-tiles';
  const extraHome=btn('Eigenes Fitnesstraining',()=>{document.querySelector('[data-tab="training"]').click();window.openLocalExtra?.();},trainingTiles);extraHome.className='area-extra';el('small','Bereiche & Dauer wählen',extraHome);
  const combo=btn('Kombitraining',()=>{document.querySelector('[data-tab="training"]').click();window.openLocalCombo?.();},trainingTiles);combo.className='area-combo';const comboHint=document.createElement('small');comboHint.textContent='Laufen & Körperfitness';combo.append(comboHint);
  const reactionHome=btn('Kickplatz-Training',()=>{document.querySelector('[data-tab="training"]').click();window.openLocalReaction?.('additional');},trainingTiles);reactionHome.className='area-reaction';el('small','Fußballtechnik & Reaktion',reactionHome);
  const analysisHome=btn('Spiel & Analyse',()=>{window.openFootballAnalysis?.();},trainingTiles);analysisHome.className='area-football-analysis';el('small','Aufzeichnung mit GPS',analysisHome);
  const challengeBox=el('details','',choices);challengeBox.className='challenge-box';
  el('summary','Challenges',challengeBox);
  const count=Challenges.count(db,readHistory('runlab-history'),readHistory('athletilab-fitness-history'));
  let previous=0;try{previous=Number(localStorage.getItem('fitnesslab-challenges-unlocked')||0)}catch{}
  const unlocked=Challenges.unlocked(count,previous);try{localStorage.setItem('fitnesslab-challenges-unlocked',String(unlocked))}catch{}
  const next=Challenges.threshold(unlocked+1);
  const challengeProgress=el('div','',challengeBox);challengeProgress.className='challenge-progress';
  el('p',`Trainingsfortschritt: ${Math.min(count,next)} / ${next}`,challengeProgress);
  const progressBar=el('progress','',challengeProgress);progressBar.max=next;progressBar.value=Math.min(count,next);progressBar.setAttribute('aria-label','Trainingsfortschritt');
  if(unlocked<1)el('small','Freischaltung nach 5 Trainingseinheiten',challengeProgress);
  const testButton=btn('Leistungstests',()=>{document.querySelector('[data-tab="training"]').click();window.openLocalTests?.('challenge');},challengeBox);testButton.className='local-quiet';testButton.disabled=unlocked<1;
  if(unlocked>=4)el('p',`Meilenstein: ${Challenges.threshold(unlocked)} Einheiten`,challengeBox);
  if(unlocked>=12)el('small','100 Trainingseinheiten geschafft!',challengeBox);


  root.append(card);card.hidden=true;if(previewActions)card.append(previewActions);else{const back=btn('← Startseite',()=>{show();window.scrollTo?.(0,0)},card);back.className='redesign-back';}
}
function coachExplanation(plan,completed=false,processed=false){
  if(completed)return 'Dein Basisprogramm ist geschafft. Erholung gehört zu deiner Entwicklung.';
  if(processed)return 'Dein Training ist beendet. Nicht bestätigte Übungen zählen nicht als Leistung.';
  if(plan.readiness==='exhausted')return 'Du fühlst dich sehr erschöpft. Heute ist Erholung sinnvoller als Training.';
  if(plan.environmentUnavailable)return 'Für deine Einstellungen ist kein passender Plan verfügbar. Passe die Einstellungen an oder erhole dich.';
  if(!plan.ids.length)return 'Heute ist Erholung vorgesehen.';
  const reasons={dailyRecovery:'Ein kürzlich als anstrengend bewertetes Tagestraining spricht heute für lockere Beweglichkeit.',extraRecovery:'Dein kürzlich erfasstes Zusatz- oder Lauftraining spricht heute für lockere Beweglichkeit.',light:'Deine erfasste Trainingsbelastung spricht heute für eine leichtere Einheit.',cycleRecovery:'Dein Trainingsplan sieht heute eine leichtere Einheit vor.'};
  let reason=plan.readiness==='tired'?'Du fühlst dich etwas müde. Deshalb trainierst du heute locker.':((plan.regionalAdjusted||plan.footballAdjusted)?plan.reason:reasons[plan.context])||'Heute steht '+plan.focus+' in deinem Wochenplan. So trainierst du verschiedene Fähigkeiten im Wechsel.';
  if(plan.profileAdjusted&&!plan.readiness)reason+=' Zwei aktuelle Tests lagen unter der geplanten Vorgabe. Diese Übung fällt heute etwas leichter aus.';
  if(plan.requestedMinutes)reason+=' Die Einheit wurde auf deine verfügbare Zeit angepasst.';
  if(plan.changes?.length)reason+=' Übungen wurden an deinen verfügbaren Platz angepasst.';
  return reason;
}
function formSummary(plan,today,minutes){
  let form='fit';try{const saved=JSON.parse(localStorage.getItem('fitnesslab-day-form'));if(saved?.date===today)form=saved.form;}catch{}
  if(form==='exhausted')return 'Heute: Erholung';
  if(form==='tired')return 'Heute: lockere Beweglichkeit';
  return 'Heute: '+plan.focus+' · ca. '+minutes+' Min.';
}
function activityDayStatus(date,today,days,planned={}){
  return date>today?'future':days.includes(date)?'done':date===today?'today':planned[date]===true?'missed':'open';
}
function showProgress(today){
  const fitness=db.sessions.filter(record=>record?.done>0&&typeof record.date==='string');
  const localDay=value=>{
    const timestamp=Date.parse(value);
    return Number.isFinite(timestamp)?DailyPlan.key(new Date(timestamp)):null;
  };
  const days=[
    ...readHistory('athletilab-fitness-history').filter(record=>record?.status==='completed').map(record=>localDay(record.started)),
    ...readHistory('runlab-history').filter(record=>CleanEvaluation.validRun(record)).map(record=>localDay(record.started))
  ].filter(Boolean);
  const completedDays=[...days,...fitness.filter(record=>record.finishedPlan===true&&record.done===record.total).map(record=>record.date)];
  const progress=el('section','');
  progress.className='today-progress';
  const weekHeading=el('div','',progress);weekHeading.className='week-heading';
  el('h3','Deine Trainingswoche',weekHeading);
  
  const basis=Achievements.plannedWeek(today,fitness,null);
  const weekDate=new Intl.DateTimeFormat('de-DE',{day:'numeric',month:'short',timeZone:'UTC'});
  const dateRange=el('small',weekDate.formatRange?.(new Date(basis.days[0].date),new Date(basis.days[6].date))??basis.days.map(d=>weekDate.format(new Date(d.date))).filter((_,i)=>i===0||i===6).join(' – '),weekHeading);
  dateRange.className='week-date-range';
  
  
  const week=el('div','',progress);week.className='week-dots';
  const labels={done:'Aktivität erfasst',open:'Keine Aktivität',today:'Heute noch keine Aktivität',future:'Zukünftiger Tag',missed:'Geplantes Training verpasst'};
  basis.days.forEach((day,i)=>{const status=activityDayStatus(day.date,today,completedDays,db.plannedDays);const item=el('div','',week);el('small',DailyPlan.names[i].slice(0,2),item);const date=el('b',String(Number(day.date.slice(-2))),item);if(day.date===today)item.setAttribute('aria-current','date');if(status==='done')item.className='has-training';if(status==='missed')item.className='missed-training';date.setAttribute('aria-label',DailyPlan.names[i]+' '+date.textContent+': '+labels[status]);});
  
  const count=Achievements.weekCount(today,[...days,...fitness.map(record=>record.date)]);
  const totals=CleanEvaluation.weekly(db,readHistory('runlab-history'),readHistory('athletilab-fitness-history'),Achievements.weekStart(today),today,localDay);
  el('p',`${count} ${count===1?'aktiver Tag':'aktive Tage'} · ${totals.runs} ${totals.runs===1?'Lauf':'Läufe'}`,progress);
}
function recordEligible(id){const r=Adaptive.rule(id);return r.eligible&&!r.fixed&&[0,1,2,5].includes(r.g)}
function readHistory(key){try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a:[]}catch{return []}}

function targetsFor(plan){
  return Object.fromEntries(plan.ids.map(id=>[id,Adaptive.value(Adaptive.rule(id),db.levels)]));
}
function appendTimeline(plan,parent){
  const sections={};
  if(!plan.ids.length)return sections;
  const phases=[['Aufwärmen',plan.warmup,'warm'],['Hauptteil',plan.seconds,'work'],['Abschluss',plan.cooldown,'cool']]
    .filter(([,seconds])=>Number.isFinite(seconds)&&seconds>0);
  if(!phases.length)return sections;
  const timeline=el('div','',parent);timeline.className='plan-visual daily-timeline';
  el('h3','Dein Trainingsablauf',timeline).className='plan-phase-heading';
  const bar=el('div','',timeline);bar.className='plan-visual-bar';bar.setAttribute('aria-hidden','true');
  const legend=el('div','',timeline);legend.className='plan-visual-legend';
  for(const [label,seconds,kind] of phases){
    const segment=el('span','',bar);segment.className='phase-'+kind;segment.style.flexGrow=String(seconds);
    const section=el('details','',legend);
    sections[kind]=section;
    const item=el('summary','',section);item.className='phase-label phase-'+kind;
    el('span',label,item);
    el('small',(seconds%60?'ca. ':'')+Math.max(1,Math.round(seconds/60))+' Min.',item);
    if(kind==='work'){
      appendExerciseList(plan,section);
    }else{
      el('p',kind==='warm'?'Locker auf der Stelle gehen und Arme, Schultern und Hüfte bewegen.':'Ruhig bewegen, Schultern und Beine lockern.',section);
    }
  }
  return sections;
}
function appendPlan(plan,parent=root,duringWarmup=false){
  const preview=el('details','',parent);
  preview.open=false;
  el('summary',duringWarmup?'Das steht heute an':'Trainingsablauf ansehen',preview);
  appendExerciseList(plan,preview);
  return preview;
}
function appendExerciseList(plan,parent){
  const list=el('ol','',parent);
  list.className='training-preview';
  const targets=plan.targets??targetsFor(plan);
  for(const id of plan.ids){
    const rule=Adaptive.rule(id),exercise=fitnessExercises.find(e=>e[0]===id);
    const row=el('li','',list);
    row.className='plan-exercise-row';
    if(!session){
      const open=btn('',()=>showPlanExercise(exercise,open),row);
      el('span',exercise[1],open).className='plan-name-copy';
      open.className='plan-exercise-link';
      if(typeof mountFitnessPlanThumb==='function')mountFitnessPlanThumb(open,exercise);
    }else el('span',exercise[1],row);
    el('span',targets[id]+(rule.timed?' Sek.':' Wdh.')+(rule.side?' je Seite':''),row).className='plan-dose';
  }
}
function showPlanExercise(exercise,trigger){
  const dialog=el('dialog','');
  dialog.className='plan-preview-dialog';
  const heading=el('h2',exercise[1],dialog);
  dialog.setAttribute('aria-label',heading.textContent);
  const close=btn('Zurück zum Trainingsplan',()=>dialog.close(),dialog);
  close.className='redesign-back';
  const visual=el('div','',dialog);visual.className='exercise-visual';
  const image=el('img','',visual);
  setFitnessImage(image,exercise);
  const zoom=btn('Vollbild',()=>image.click(),visual);zoom.className='exercise-zoom';
  if(typeof ExerciseMedia!=='undefined')ExerciseMedia.mount(visual,exercise[0],image,zoom);
  const guide=ExerciseCoaching.profile(exercise);
  if(typeof mountFitnessQuickGuide==='function')mountFitnessQuickGuide(dialog,exercise);
  const full=el('details','',dialog);el('summary','Genaue Anleitung & Hinweise',full);el('p',guide.execution||guide.technique,full);el('p',guide.technique,full);el('p',guide.mistakes,full);dialog.append(close);
  dialog.addEventListener('close',()=>{dialog.remove();trigger.focus();},{once:true});
  dialog.showModal();
}
window.openFitnessPlanExercise=showPlanExercise;
function startBar(parent,back,start){const bar=el("div","",parent);bar.className="fitness-preview-actions";btn("Zurück",back,bar).className="local-quiet";btn("Starten",start,bar).className="local-primary";return bar;}

function practicalBegin(plan,kind){
  const gentle=/mobil|regeneration|beweglichkeit/i.test(plan.focus||'');
  if(kind==='single'||gentle)return begin({...plan,warmup:0,cooldown:0},kind);
  if(document.querySelector('dialog.training-dialog[open]')?.open)return;
  const d=el('dialog','');d.className='training-dialog warmup-choice-dialog';
  el('h2','Bist du bereits aufgewärmt?',d);
  el('p','Schon warm? Dann kannst du starten.',d).className='training-dialog-copy';
  const actions=el('div','',d);actions.className='warmup-main-actions';
  btn('Ja\nDirekt starten',()=>{d.close();begin({...plan,warmup:0,cooldown:0},kind)},actions);
  const no=btn('Nein',()=>{lengths.hidden=false},actions);
  const lengths=el('div','',d);lengths.className='warmup-lengths';lengths.hidden=true;
  el('p','Wie lange möchtest du dich vorbereiten?',lengths);
  for(const [label,seconds] of [['Kurz · 1 Min.',60],['Mittel · 2 Min.',120],['Ordentlich · 3 Min.',180]])btn(label,()=>{d.close();begin({...plan,warmup:seconds,cooldown:0},kind)},lengths);
  btn('Zurück',()=>d.close(),d).className='training-dialog-end';
  d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
}
function begin(plan,kind){
  if(state!=='idle'||previous?.()||session||!plan.ids.length)return;
  motivation=PersonalMotivation.create(Date.now());
  session={
    ...plan,targets:plan.targets??targetsFor(plan),id:crypto.randomUUID(),date:date(),kind,extra:kind!=='daily',
    index:0,done:0,answers:[],movementRevision:1,started:Date.now(),activeMs:0,phase:plan.warmup?'warmup':'exercise'
  };
  if(!save()){
    session=null;
    alert('Speicherung fehlgeschlagen. Bitte Speicher prüfen.');
    return;
  }
  if(plan.warmup)warmup();
  else draw(kind==='single');
}
function coachPlan(day){
  const base=Adaptive.weeklyPlan(day,db.sessions,db.levels);
  if(typeof SmartCoach2==='undefined')return base;
  const plan=SmartCoach2.adapt(base,day,db.sessions,[],Adaptive,
    readHistory('runlab-history').filter(CleanEvaluation.validRun),value=>{
      const d=new Date(value);
      return Number.isFinite(d.getTime())?DailyPlan.key(d):null;
    },[...readHistory('athletilab-fitness-history'),...readHistory('fitnesslab-football-reaction-v1').filter(r=>r.seconds>=60||r.status==='completed')]);
  const now=day===date()?Date.now():new Date(day+'T23:59:59').getTime();
  return typeof AdaptiveRequirements==='undefined'?plan:AdaptiveRequirements.apply(
    plan,readHistory('fitnesslab-diagnostics-v1'),now,window.FitnessDiagnostics,Adaptive);
}
function offerExtension(day,parent=root){
  if(day!==date())return;
  const context=coachPlan(day).context;
  const latest=db.sessions.find(record=>record.date===day);
  const plan=Adaptive.extension(db.sessions,day,db.levels,Math.random,5);
  if(!plan.ids.length){el('p','Heute sind keine weiteren passenden Zusatzübungen verfügbar.',parent);return;}
  el('h3','Hast du noch Lust weiterzutrainieren?',parent);
  for(const minutes of [5,10,15])btn('Weitere '+minutes+' Minuten',()=>{
    
    const plan=Adaptive.extension(db.sessions,day,db.levels,Math.random,minutes);
    if(!plan.ids.length){el('p','Keine weiteren passenden Übungen verfügbar.',parent);return;}
    root.dataset.screen='preview';
    root.replaceChildren();
    el('h2','Deine Zusatzübungen');
    el('p','Ca. '+Math.ceil(plan.seconds/60)+' Min. · '+plan.ids.length+' Übungen');
    btn('Zusatzübungen starten',()=>practicalBegin(plan,'extension')).className='local-primary';
    appendPlan(plan);
    btn('Zurück',show).className='local-quiet';
  },parent).className='local-quiet';
}
const mixAreas=['Oberkörper','Beine','Rumpf & Rücken','Koordination','Mobilität','Stabilität','Regeneration','Schnelligkeit','Prävention'];
window.openFitnessMix=(focus=null,from='progress')=>{
  if(session||previous?.()||state!=='idle')return;
  tab('home');root.dataset.screen='preview';root.replaceChildren();
  el('h2','Eigenes Fitnesstraining');
  const field=el('section','');field.className='own-selection';
  el('h3','Was möchtest du trainieren?',field);
  el('p','Mehrere Bereiche möglich. Erneut antippen zum Abwählen.',field).className='own-hint';
  const options=el('div','',field);options.className='own-options';options.setAttribute('role','group');options.setAttribute('aria-label','Trainingsbereiche');
  const selected=new Set(focus===null||focus<0||focus>8?[-1]:[focus]);
  let minutes=15;
  const choices=[[-1,'Ganzkörper'],...mixAreas.map((name,i)=>[i,name])];
  const buttons=choices.map(([i,name])=>{const b=btn(name,()=>{if(i===-1){selected.clear();selected.add(-1)}else{selected.delete(-1);if(selected.has(i))selected.delete(i);else selected.add(i);if(!selected.size)selected.add(-1)}reset()},options);return [i,b]});
  el('h3','Wie lange möchtest du trainieren?',field);
  const times=el('div','',field);times.className='own-times';times.setAttribute('role','group');times.setAttribute('aria-label','Trainingsdauer');
  const timeButtons=[5,10,15,20,25].map(m=>[m,btn(m+' Min.',()=>{minutes=m;reset()},times)]);
  const selectionSummary=el('p','',field);selectionSummary.className='own-hint';selectionSummary.setAttribute('aria-live','polite');
  btn('Auswahl zurücksetzen',()=>{selected.clear();selected.add(-1);reset();},field).className='local-quiet';
  const choose=btn('Training zusammenstellen',prepare,field);choose.className='local-primary';
  const result=el('section','');let selectionBack;
  function reset(){selectionSummary.textContent='Ausgewählt: '+choices.filter(([i])=>selected.has(i)).map(([,name])=>name).join(' · ');result.replaceChildren();if(selectionBack)selectionBack.hidden=false;for(const [i,b] of buttons)b.setAttribute('aria-pressed',String(selected.has(i)));for(const [m,b] of timeButtons)b.setAttribute('aria-pressed',String(m===minutes));}
  function prepare(){
    result.replaceChildren();
    const goals=['Oberkörper','Beine','Rumpf','Koordination','Beweglichkeit','Rumpf',null,'Schnelligkeit','Prävention'];
    const mapped=[...selected].map(i=>i===-1?'Ganzkörper':goals[i]);
    const key=ProgramFilter.goalKey(mapped.filter(Boolean));
    const exact=minutes<=20&&mapped.every(Boolean)&&!selected.has(5)&&!selected.has(6)&&mapped.length<=3?ProgramFilter.recommend(FitnessPrograms,key,minutes):null;
    const special=selected.has(7)||selected.has(8);
    const duration=exact?ProgramFilter.duration(exact):null;
    if(exact&&Number.isFinite(duration)&&duration>0&&(duration===minutes*60||(special&&duration<=minutes*60))){
      // Preserve the established circuit engine and its own preview/start controls.
      window.openPreparedOwnTraining?.(mapped,minutes,()=>{tab('home');choose.focus();window.scrollTo(0,0)});return;
    }
    if(special){const names=[selected.has(7)?'Schnelligkeit':'',selected.has(8)?'Prävention':''].filter(Boolean).join(' und ');el('p',names+' ausgewählt. '+(minutes>20?'Wähle höchstens 20 Minuten.':selected.has(5)||selected.has(6)?'Wähle Stabilität und Regeneration ab oder trainiere sie separat.':mapped.length>3?'Wähle höchstens drei Bereiche.':'Für diese Kombination gibt es keinen sicheren vorbereiteten Plan. Wähle weniger oder andere Bereiche.'),result);return;}
    const groups=selected.has(-1)?[0,1,2,4,5]:[...selected];
    const pools=groups.map(group=>fitnessExercises.filter(exercise=>{const rule=Adaptive.rule(exercise[0]);return rule.g===group&&rule.eligible}).map(exercise=>exercise[0]));
    const targets={},ids=[];const warmup=0,reserve=0;let seconds=0;
    for(let i=0;pools.some(pool=>pool.length>i);i++)for(const pool of pools){const id=pool[i];if(!id)continue;const rule=Adaptive.rule(id),target=Adaptive.value(rule,db.levels),cost=Adaptive.estimate(rule,target);if(seconds+cost>minutes*60-warmup-reserve)continue;targets[id]=target;ids.push(id);seconds+=cost;}
    const plan={group:-1,ids,targets,seconds,warmup,cooldown:reserve,focus:'Eigenes Fitnesstraining'};
    if(!ids.length){el('p','Wähle mehr Zeit oder andere Bereiche.',result);return;}
    const overview=el('div','',result);overview.className='fl-preview-overview';el('p',choices.filter(([i])=>selected.has(i)).map(([,name])=>name).join(' · '),overview).className='plan-subtitle';el('p','Bis zu '+minutes+' Min.',overview).className='daily-focus';appendTimeline(plan,result);selectionBack.hidden=true;startBar(result,()=>{reset();choose.focus();},()=>practicalBegin(plan,'extra'));
  }
  reset();selectionBack=btn('‹ Zurück',()=>{if(from==='progress')document.querySelector('[data-tab="development"]').click();else {document.querySelector('[data-tab="home"]').click();const d=document.querySelector('#adaptive-home .additional-training');if(d)d.open=true;}});selectionBack.className='redesign-back';window.scrollTo(0,0);
};
let singleExerciseReturn=null;
window.openFitnessExercise=(id,returnToLibrary=false)=>{
  const rule=Adaptive.rule(id);
  if(!rule.eligible||session||previous?.()||state!=='idle')return;
  const exercise=fitnessExercises.find(e=>e[0]===id);if(!exercise)return;
  tab('home');root.dataset.screen='preview';root.replaceChildren();
  el('h2',exercise[1]);const visual=el('div','');visual.className='exercise-visual';const image=el('img','',visual);image.className='exercise-illustration';setFitnessImage(image,exercise);const zoom=btn('Vollbild',()=>image.click(),visual);zoom.className='exercise-zoom';if(typeof ExerciseMedia!=='undefined')ExerciseMedia.mount(visual,id,image,zoom);if(typeof mountFitnessQuickGuide==='function')mountFitnessQuickGuide(root,exercise);
  const overview=el('div','');overview.className='fl-preview-overview';el('p',Adaptive.value(rule,db.levels)+(rule.timed?' Sekunden':' Wiederholungen')+(rule.side?' je Seite':''),overview).className='daily-focus';
  if(rule.g===7)el('p','Nur aufgewärmt, auf freier, rutschfester Fläche und unter Aufsicht starten.');
  startBar(root,()=>{show();if(returnToLibrary)tab('training');},()=>{singleExerciseReturn=returnToLibrary?()=>tab('training'):null;begin({group:rule.g,ids:[id],warmup:0,cooldown:0},'single');});
};
function addInterruptButton(parent=root){
  btn('Später fortsetzen',()=>{
    if(!suspendTraining()){
      alert('Speicherung fehlgeschlagen. Bitte Speicher prüfen und erneut versuchen.');
      return;
    }
    stopTimer();
    show();
  },parent).className='local-quiet';
}
function phase(name){
  stopTimer();
  if(session.phase!==name)delete session.timer;
  session.phase=name;
  save();
}
function trainingTimeline(s,parent=root){
  const panel=el('section','',parent);panel.className='session-timeline';
  const phases=[...(s.warmup?[{label:'Aufwärmen',state:s.phase==='warmup'?'current':'done'}]:[]),...s.ids.map((id,i)=>({label:fitnessExercises.find(e=>e[0]===id)?.[1]||id,state:i<s.index?(s.answers[i]?.confirmed?'done':'skipped'):i===s.index&&s.phase==='exercise'?'current':'pending'})),...(s.cooldown?[{label:'Lockerer Abschluss',state:s.phase==='cooldown'?'current':'pending'}]:[])];
  el('strong',s.done+' von '+s.ids.length+' Übungen geschafft',panel);
  const bar=el('div','',panel);bar.className='session-segments';bar.setAttribute('role','list');
  for(const item of phases){const segment=el('span','',bar);segment.dataset.state=item.state;segment.setAttribute('role','listitem');segment.setAttribute('aria-label',item.label+' – '+({done:'abgeschlossen',current:'aktuell',pending:'offen',skipped:'nicht bestätigt'}[item.state]));}
  const nextIndex=s.index+(s.phase==='exercise'?1:0);
  const next=s.phase==='cooldown'?'Training abschließen':fitnessExercises.find(e=>e[0]===s.ids[nextIndex])?.[1]||(s.cooldown?'Lockerer Abschluss':'Training abschließen');
  const nextLine=el('p','Als Nächstes: '+next,panel);nextLine.className='session-next';
  return panel;
}
function warmup(resuming=false){
  phase('warmup');
  root.dataset.screen='warmup';
  root.replaceChildren();
  trainingTimeline(session);
  el('h2','Aufwärmen');
  el('p','Geh locker auf der Stelle und bewege Arme, Schultern und Hüfte.');
  const valid=db.sessions.filter(s=>s.done>0);
  const cue=(at,text)=>[at,text,"normal"];
  const cues=[
    cue(160,PersonalMotivation.start(valid,document.getElementById("player")?.value,date())),
    cue(100,CleanContent.knowledge(date())),
    cue(30,motivation.pick("team"))
  ];
  const control=timerUI(session.warmup??180,draw,cues);
  if(!resuming){control.click();const name=PersonalDailyCoach.greeting((()=>{try{return localStorage.getItem('runlab-player')||''}catch{return ''}})());if(coachMode()!=='signals')speak(name+(session.warmup?'wir starten mit einer kurzen Vorbereitung. Danach kommen ':'wir starten direkt. Es folgen ')+session.ids.length+' Übungen'+(session.cooldown?' und ein lockerer Abschluss.':'.'));}
  const controls=el('div','');controls.className='session-controls';controls.append(control);const next=btn('Überspringen',draw,controls);next.dataset.action='skip';control.classList?.add('phase-pause');const end=btn('Training beenden',()=>confirmTrainingEnd(finish),controls);end.textContent='Beenden';end.dataset.action='end';
  appendPlan(session,root,true).open=false;
}

function draw(autoStart=false){
  phase('exercise');
  root.dataset.screen='exercise';
  root.replaceChildren();
  const s=session;
  const renderedIndex=s.index;
  const id=s.ids[renderedIndex];
  const e=fitnessExercises.find(exercise=>exercise[0]===id);
  const r=Adaptive.rule(id);
  const v=s.targets?.[id]??Adaptive.value(r,db.levels);
  trainingTimeline(s);

  const past=db.sessions.slice().reverse().flatMap(record=>record.answers||[])
    .filter(answer=>answer.id===id&&Adaptive.current(id,answer)&&answer.feedback!=='skip'&&answer.confirmed===true&&Number.isFinite(answer.value));
  const profile=ExerciseCoaching.profile(e);
  const focus=ExerciseCoaching.technique(e,past.length);
  const pilot=typeof ExercisePilot!=='undefined'?ExercisePilot.get(id):null;
  const hint=profile.execution||profile.technique;
  const target=v+(r.timed?' Sekunden':' Wiederholungen')+(r.side?' je Seite':'');
  const exerciseNumber=(renderedIndex+1)+'/'+s.ids.length;
  const compactTarget=()=>exerciseNumber+' · '+v+(r.timed?' Sek.':' Wdh.')+(r.side?' je Seite':'');
  const targetDisplay=el('p',compactTarget());
  targetDisplay.className='exercise-target';
  const actions=el('div','');
  actions.className='exercise-actions';
  const confirmArea=el('div','');
  confirmArea.hidden=true;
  const confirmed=Adaptive.confirmedHistory(id,db.sessions);
  const visual=el('div','');
  visual.className='exercise-visual';
  const img=el('img','',visual);
  setFitnessImage(img,e);
  const zoom=btn('Vollbild',()=>img.click(),visual);
  zoom.className='exercise-zoom';
  if(typeof ExerciseMedia!=='undefined')ExerciseMedia.mount(visual,id,img,zoom,false);
  root.append(actions,confirmArea);
  const technique=pilot?.cue||focus;
  if(technique)el('p',technique).className='exercise-cue visible-exercise-cue';
  const more=el('details','');
  el('summary','Anleitung',more);
  if(!pilot)el('p',Adaptive.counting(r),more).className='exercise-cue';
  if(pilot){
    const guide=el('section','',more);guide.className='pilot-guide';
    el('h3',"So geht’s",guide);
    const steps=el('ol','',guide);for(const step of pilot.steps)el('li',step,steps);
    el('p',pilot.count,guide);if(pilot.cue!==technique)el('p',pilot.cue,guide);
    const explain=btn('Übung erklären lassen',()=>{coach.reset();speak(ExercisePilot.narration(pilot,v));},guide);explain.className='local-quiet';
  }
  if(!pilot){
    const guide=el('section','',more);guide.className='movement-guide';
    el('h3','So geht’s',guide);
    const compactPoints=(text,parent)=>{
      const points=String(text||'').split(/(?:[.;]\s+|;\s*)/).map(x=>x.trim()).filter(Boolean);
      if(points.length<2){el('p',text,parent);return;}
      const list=el('ul','',parent);list.className='compact-coaching-points';for(const point of points)el('li',point.replace(/[.;]+$/,''),list);
    };
    if(typeof mountFitnessQuickGuide==='function')mountFitnessQuickGuide(guide,e);
    const full=el('details','',guide);el('summary','Vollständige Ausführung',full);el('p',hint,full);el('p',profile.technique,full);
    el('strong','Vermeide diese Fehler',guide);
    compactPoints(profile.mistakes,guide);
  }
  const instructions=el('details','',more);
  instructions.className='exercise-technique';
  el('summary','Muskeln & Trainingsnutzen',instructions);
  const compactInfo=(title,text)=>{
    if(!text)return;
    el('strong',title,instructions);
    const list=el('ul','',instructions);list.className='compact-coaching-points';
    const points=String(text).split(/(?:[.;]\s+|;\s*)/).map(x=>x.trim()).filter(Boolean).slice(0,3);
    for(const point of (points.length?points:[String(text).trim()]))el('li',point.replace(/[.;]+$/,''),list);
  };
  compactInfo('Beanspruchte Muskeln',profile.muscles);
  const lesson=TrainingKnowledge.lesson(e);
  compactInfo('Trainingsnutzen',lesson?.[2]?.[1]||pilot?.benefit||profile.benefit);
  if(confirmed.length){
    const history=el('details','',more);
    el('summary','Bisherige Werte',history);
    const unit=(r.timed?' Sek.':' Wdh.')+(r.side?' je Seite':'');
    const values=[['Start',confirmed[0].value],['Zuletzt',confirmed.at(-1).value],
      ['Höchster bestätigter Wert',Math.max(...confirmed.map(answer=>answer.value))]];
    for(const [label,value] of values)el('p',label+' · '+value+unit,history);
  }

  const mode=coachMode();
  const instruction=mode==='signals'?'':pilot?ExercisePilot.narration(pilot,v):ExerciseCoaching.spokenIntro(e,mode);
  const comparison=mode==='signals'?'':PersonalMotivation.exercise(past,v,r.timed,r.side);
  speak(PersonalDailyCoach.exerciseBrief({name:e[1],target,mode,instruction,comparison}));
  const cues=SmartVoice.cues(v,focus,motivation.pick("effort"));
  let completed=false;
  let confirmation;
  function enableConfirmation(){
    completed=true;
    confirmArea.hidden=false;
    if(confirmation){
      confirmation.hidden=false;
      confirmation.disabled=false;
    }
  }
  let repPause, timedControl, timedPause, repStart;
  const syncTimedPause=()=>{if(!timedPause||!timedControl)return;const running=timedControl.dataset.action==='pause';const resumable=timedControl.textContent==='Fortsetzen';timedPause.disabled=false;timedPause.textContent=running?'Pause':(resumable?'Fortsetzen':'Starten');timedPause.dataset.action=running?'pause':'resume';timedControl.hidden=true;};
  if(!r.timed){
    const count=targetDisplay;
    const savedRep=s.repProgress?.index===s.index?s.repProgress:null;
    let rep=savedRep?.rep||0,side=savedRep?.side||1,last=0,pausedAt=null;
    const storeRep=()=>{s.repProgress={index:s.index,rep,side};};
    const startReps=()=>{
      if(completed||ticker!==null)return;
      activeStart();
      session.exchangeStarted=session.index;
      const exchange=root.querySelector?.('.exercise-alternatives');if(exchange)exchange.hidden=true;
      repPause.textContent='Pause';repPause.dataset.action='pause';
      count.textContent=rep+' / '+v+' Wdh.'+(r.side?' · Seite '+side:'');storeRep();save();coach.reset();
      speak('Los geht’s. '+focus);last=performance.now();
      ticker=setInterval(()=>{
        if(pausedAt!==null||performance.now()-last<4000)return;
        last=performance.now();rep++;
        count.textContent=rep+' / '+v+' Wdh.'+(r.side?' · Seite '+side:'');
        speak(String(rep));storeRep();save();
        if(rep>=v){
          if(r.side&&side===1){side=2;rep=0;count.textContent=rep+' / '+v+' Wdh. · Seite '+side;storeRep();save();last=performance.now();speak('Seitenwechsel!');return;}
          clearInterval(ticker);ticker=null;repPause.disabled=true;enableConfirmation();
        }
      },200);
    };
    repPause=btn(savedRep?'Fortsetzen':'Starten',()=>{
      if(completed)return;
      if(ticker===null){startReps();return;}
      if(pausedAt===null){pausedAt=performance.now();activeStop();coach.reset();repPause.textContent='Fortsetzen';repPause.dataset.action='resume';save();}
      else{last+=performance.now()-pausedAt;pausedAt=null;activeStart();repPause.textContent='Pause';repPause.dataset.action='pause';save();}
    },actions);
    repPause.className='local-primary';repPause.dataset.action='resume';
    repStart=repPause;
    if(savedRep){
      count.textContent=rep+' / '+v+' Wdh.'+(r.side?' · Seite '+side:'');
      if(rep>=v&&(!r.side||side===2)){repPause.disabled=true;enableConfirmation();}
    }
    pauseReps=()=>{if(ticker!==null&&pausedAt===null)repPause.click();};
  }else{
    const lastSide=r.side?2:1;
    let side=lastSide===2&&timerState(v,2)?2:1;
    const label=r.side?el('p','Erste Seite',actions):null;
    const area=el('div','',actions);
    function showSide(automatic=false){
      if(r.side)label.textContent=side===1?'Erste Seite':'Zweite Seite';
      area.replaceChildren();
      if(timerState(v,side)?.remainingMs===0){
        completeSide();
        return;
      }
      timedControl=timerUI(v,completeSide,cues,area,{
        side,silentStart:automatic,startLabel:side===1?'Übung starten':'Zweite Seite starten'
      });timedControl.className='local-primary';timedControl.onTrainingPause=syncTimedPause;const original=timedControl.onclick;timedControl.onclick=()=>{original();syncTimedPause();};syncTimedPause();if(automatic)timedControl.click();
    }
    function completeSide(){
      if(side<lastSide){
        side++;
        s.timer={phase:'exercise',index:s.index,side,remainingMs:v*1000};
        save();
        showSide(true);
        speak('Seitenwechsel!');
        return;
      }
      s.timer={phase:'exercise',index:s.index,side,remainingMs:0};
      save();
      enableConfirmation();
      area.replaceChildren();if(timedPause)timedPause.disabled=true;
      el('p','Zeit abgelaufen. Bestätige deinen Abschluss.',area);
      speak('Übung beendet. Bestätige deinen Abschluss.');
    }
    showSide();
}
  function record(feedback){
    if(feedback==='right'&&!completed)return;
    if(s!==session||s.index!==renderedIndex||s.ids[s.index]!==id)return;
    if(!s.answers.some(answer=>answer.id===id&&Adaptive.current(id,answer)&&answer.confirmed===true)){
      db.levels[id]=Adaptive.next(r,db.levels[id],feedback);
    }
    s.answers.push({id,value:v,feedback,confirmed:feedback==='right',...(feedback==='right'&&!r.timed&&s.repProgress?.index===s.index&&s.repProgress.rep>=v?{guidedRepetitions:s.repProgress.rep+(r.side&&s.repProgress.side===2?v:0)}:{}),...(!Adaptive.current(id)?{movementRevision:1}:{})});
    if(feedback==='right')s.done++;
    stopTimer();
    delete s.timer;delete s.repProgress;
    s.index++;
    if(!save())alert('Speicherung fehlgeschlagen. Bitte Speicher prüfen.');
    if(s.index===s.ids.length){
      if(s.extra||s.cooldown===0)finish();
      else cooldown();
    }else if(feedback==='skip')draw();
    else rest(r.rest);
  }
  confirmation=btn('Übung geschafft',()=>record('right'),confirmArea);
  confirmation.dataset.feedback='right';
  confirmation.hidden=confirmation.disabled=!completed;

  const alternatives=typeof Adaptive.alternatives==='function'?Adaptive.alternatives(s,id):[];
  if(alternatives.length){
    const options=el('details','',actions);options.className='exercise-alternatives';
    el('summary','Einfachere Übung wählen',options);
    for(const choice of alternatives){
      const name=fitnessExercises.find(e=>e[0]===choice.id)?.[1];if(!name)continue;
      btn(name,()=>{
        if(s!==session||s.index!==renderedIndex||s.ids[s.index]!==id||completed||activeSince!==null||s.timer||s.exchangeStarted===renderedIndex)return;
        if(!Adaptive.alternatives(s,id).some(a=>a.id===choice.id&&a.target===choice.target))return;
        const oldIds=s.ids,oldTargets=s.targets;
        s.ids=oldIds.slice();s.ids[s.index]=choice.id;s.targets={...oldTargets,[choice.id]:choice.target};delete s.targets[id];
        if(!save()){s.ids=oldIds;s.targets=oldTargets;alert('Austausch konnte nicht gespeichert werden.');return;}
        draw();
      },options).className='local-quiet';
    }
  }
  const sessionControls=el('div','',actions);sessionControls.className='session-controls';
  if(!r.timed)sessionControls.append(repPause);
  else {timedPause=btn('Starten',()=>timedControl?.click(),sessionControls);timedPause.className='local-primary';timedPause.dataset.action='resume';syncTimedPause();if(timedControl){timedPause.textContent=timedControl.dataset.action==='pause'?'Pause':(timedControl.textContent==='Fortsetzen'?'Fortsetzen':'Starten');timedPause.dataset.action=timedPause.textContent==='Pause'?'pause':'resume';timedControl.hidden=true;}}
  const skip=btn('Überspringen',()=>record('skip'),sessionControls);skip.dataset.feedback='skip';skip.dataset.action='skip';skip.className='local-quiet session-skip';
  const end=btn('Training beenden',()=>confirmTrainingEnd(finish),sessionControls);end.textContent='Beenden';end.dataset.action='end';end.className='local-quiet';
  if(autoStart===true){if(r.timed)timedControl?.click();else repStart?.click();}
  actions.append(sessionControls);root.append(sessionControls);root.style.setProperty?.("--rc12-controls","1");
  const alternativesPanel=actions.querySelector?.('.exercise-alternatives');if(alternativesPanel)actions.append(alternativesPanel);

}
function rest(seconds,resuming=false){session.restSeconds=seconds;phase('rest');root.dataset.screen='rest';stopTimer();root.replaceChildren();trainingTimeline(session);el('h2','Erholungspause');const upcoming=fitnessExercises.find(x=>x[0]===session.ids[session.index]);if(upcoming){const preview=el('section','');preview.className='rest-preview';el('h3','Als Nächstes: '+upcoming[1],preview);const image=el('img','',preview);setFitnessImage(image,upcoming);}const previousExercise=fitnessExercises.find(x=>x[0]===session.ids[session.index-1]);const knowledge=!resuming&&previousExercise?TrainingKnowledge.nextCue(previousExercise,ExerciseCoaching.profile(previousExercise),seconds,coachMode(),localStorage,{feedback:session.answers.at(-1)?.feedback,improved:Achievements.improvements(db.sessions,session.answers.slice(-1),recordEligible).length>0}):null;const restSession=session,restIndex=session.index;const advanceRest=()=>{if(session!==restSession||session.phase!=='rest'||session.index!==restIndex)return;stopTimer();draw()};const c=timerUI(seconds,advanceRest,knowledge?[[knowledge.at,()=>{if(speak(knowledge.text,"normal"))knowledge.commit()},"normal"]]:[]);const controls=el('div','');controls.className='session-controls';controls.append(c);btn('Überspringen',advanceRest,controls).dataset.action='skip';if(!resuming)c.click();if(!resuming)speak("Erholungspause. Als Nächstes: "+fitnessExercises.find(x=>x[0]===session.ids[session.index])[1]+".");const end=btn('Training beenden',()=>confirmTrainingEnd(finish),controls);end.textContent='Beenden';end.dataset.action='end';}
function cooldown(resuming=false){phase('cooldown');root.dataset.screen='cooldown';stopTimer();root.replaceChildren();trainingTimeline(session);el('h2','Lockerer Abschluss');el('p','Ruhig bewegen, Schultern und Beine lockern.');const c=timerUI(session.cooldown??120,finish);if(!resuming){c.click();speak('Bewege dich zum Abschluss locker.')}const controls=el('div','');controls.className='session-controls';controls.append(c);btn('Training abschließen',finish,controls).dataset.action='end';}
function finish(){if(!session)return;root.dataset.screen='finish';const goHome=()=>{
 const returnToSource=singleExerciseReturn;
 singleExerciseReturn=null;
 show();
 if(returnToSource)returnToSource();
 else{document.querySelector('[data-tab=home]')?.click();window.scrollTo?.(0,0);}
};stopTimer();const s=session;if(s.done===0){session=null;if(!save()){session=s;db.draft=s;root.replaceChildren();el('h2','Speicherung fehlgeschlagen');btn('Erneut versuchen',finish);return}root.replaceChildren();const reveal=()=>{const card=el('section','');card.className='daily-result';FitnessResultUI.header(el,card,'Training beendet','Training vorzeitig beendet.');FitnessResultUI.metrics(el,card,[['Übungen geschafft','0 / '+s.ids.length],['Aktive Trainingszeit',formatTrainingClock(Math.round((s.activeMs||0)/1000))]]);FitnessResultUI.action(el,root,goHome);root.scrollTop=0;};FitnessResultUI.celebrate(el,root,reveal);return}const gains=Achievements.improvements(db.sessions,s.answers,recordEligible);const readRows=key=>{try{const rows=JSON.parse(localStorage.getItem(key));return Array.isArray(rows)?rows:[]}catch{return []}};const runs=readRows("runlab-history"),circuits=readRows("athletilab-fitness-history");const awards=()=>Achievements.awards(date(),db.sessions,null,runs,circuits,fitnessExercises,v=>Number.isFinite(Date.parse(v))?DailyPlan.key(new Date(v)):null);const before=new Set(awards().filter(a=>a.earned).map(a=>a.id));session=null;db.sessions.unshift({id:s.id,date:s.date,group:s.group,extra:s.extra,kind:s.kind,requestedMinutes:s.requestedMinutes,environment:s.environment,readiness:s.readiness,finishedPlan:s.index===s.ids.length&&s.done>0,done:s.done,total:s.ids.length,answers:s.answers,seconds:Math.round((s.activeMs||0)/1000),timeBasis:"active"});const ok=save();if(!ok){db.sessions.shift();session=s;db.draft=s;root.replaceChildren();el("h2","Speicherung fehlgeschlagen");el("p","Dein Training ist noch nicht gespeichert. Lass die App geöffnet, gib Speicherplatz frei und versuche es erneut.");btn("Erneut speichern",finish);return}if(ok)window.dispatchEvent(new Event("fitness-adaptive-saved"));const record=db.sessions[0];
  const complete=s.done===s.ids.length;
  const single=s.kind==='single';
  const showResult=()=>{
    if(root.dataset.screen!=='finish')return;
    root.replaceChildren();
    const card=el('section','');card.className='daily-result';
    const heading=FitnessResultUI.header(el,card,complete?'Training geschafft!':'Teiltraining gespeichert','Ergebnis gespeichert.',complete);
    FitnessResultUI.metrics(el,card,FitnessResultUI.adaptiveRows(record,single,formatTrainingClock));
    FitnessResultUI.distribution(el,card,record.answers,id=>Adaptive.rule(id).g,names);

    let extension=null;
    function refreshExtension(){
      if(!extension)return;
      extension.replaceChildren();
      el('summary','Weitertrainieren',extension);
      offerExtension(s.date,extension);
    }
    if(complete&&s.kind==='daily'&&s.date===date()){
      extension=el('details','');extension.className='daily-result-option';refreshExtension();
    }
    const earned=awards().filter(a=>a.earned&&!before.has(a.id));
    if(earned.length||gains.length){
      const details=el('details','');details.className='daily-result-option';
      el('summary','Deine Fortschritte',details);
      if(earned.length){
        el('h3','Neue Meilensteine',details);
        for(const award of earned)el('p',award.title+' – '+award.description,details);
      }
      if(gains.length){
        el('h3','Neue bestätigte Trainingswerte',details);
        for(const gain of gains){
          const name=fitnessExercises.find(e=>e[0]===gain.id)?.[1]||gain.id;
          const unit=Adaptive.rule(gain.id).timed?' Sekunden':' Wiederholungen';
          el('p',name+': '+gain.before+' → '+gain.value+unit,details);
        }
      }
    }
    FitnessResultUI.action(el,root,()=>SessionFeedback.prompt(record,()=>{const saved=save();if(saved)window.dispatchEvent(new Event('fitness-adaptive-saved'));return saved;},goHome));
    heading.focus({preventScroll:true});
    root.scrollTop=0;
    let name='';try{name=localStorage.getItem('runlab-player')||''}catch{}
    speak(PersonalDailyCoach.greeting(name)+PersonalMotivation.finish(s.done,s.ids.length),'medium');
  };
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    showResult();
    return;
  }
  root.replaceChildren();
  FitnessResultUI.celebrate(el,root,showResult);
}

setInterval(()=>{if(session&&activeSince!==null&&!document.hidden)checkpoint()},1000);function suspendTraining(){
  if(!session)return;
  if(clock.running)pauseTimer();
  else if(pauseReps)pauseReps();
  else activeStop();
  coach.reset();
  return save();
}
window.addEventListener("pagehide",suspendTraining);
document.addEventListener("visibilitychange",()=>{
  if(document.hidden)suspendTraining();

});
for(const x of [...home.children])if(x!==root)x.hidden=true;root.style.cssText='display:grid;gap:12px';document.querySelector('[data-tab="home"]').addEventListener('click',()=>{if(!session){show();root.dailyCoachAutomatic?.()}});show();})();
