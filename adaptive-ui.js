(()=>{const formatTrainingClock=seconds=>typeof TrainingMode!=='undefined'?TrainingMode.clock(seconds):Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');const confirmTrainingEnd=fn=>typeof TrainingMode!=='undefined'?TrainingMode.confirmEnd(fn):confirm('Training jetzt beenden?')&&fn();const home=document.getElementById('home'),root=document.createElement('div');root.id='adaptive-home';home.prepend(root);const key='fitnesslab-adaptive-v1';let db={levels:{},sessions:[]};try{const x=JSON.parse(localStorage.getItem(key));if(x&&x.levels&&Array.isArray(x.sessions))db=x}catch{}let session=db.draft||null;let ticker=null;let activeSince=null;let lastCheckpoint=0;let captureTimer=null;let pauseTimer=null;function activeStart(){if(activeSince===null)activeSince=performance.now()}function checkpoint(){if(!session)return;const now=performance.now();if(now-lastCheckpoint<5000)return;lastCheckpoint=now;if(activeSince!==null){activeStop();activeStart()}save()}function activeStop(){if(activeSince!==null&&session){session.activeMs=(session.activeMs||0)+Math.max(0,performance.now()-activeSince)}activeSince=null}let motivation=PersonalMotivation.create(Date.now());const clock=guidedTimer(()=>performance.now());const coach=SmartVoice.create(window.FitnessVoice,()=>{try{return localStorage.getItem("fitnesslab-coach-mode")||"full"}catch{return "full"}});function stopTimer(){captureTimer=null;pauseTimer=null;activeStop();clearInterval(ticker);ticker=null;clock.reset();coach.reset()}function coachMode(){try{return localStorage.getItem("fitnesslab-coach-mode")||"full"}catch{return "full"}}function speak(t,priority="high"){coach.say(t,priority)}function timerState(seconds,side){
  const stored=session.timer;
  if(stored?.phase!==session.phase||!Number.isFinite(stored.remainingMs)
    ||stored.remainingMs<0||stored.remainingMs>seconds*1000)return null;
  if(side!==undefined&&(stored.index!==session.index||stored.side!==side))return null;
  return stored;
}

function timerUI(seconds,done,cues=[],parent=root,{side,startLabel="Timer starten"}={}){
  const stored=timerState(seconds,side);
  if(stored)clock.restore(stored.remainingMs);
  const display=el("h2",formatTrainingClock(stored?clock.remaining():seconds),parent);
  display.setAttribute("role","timer");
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
    save();
    control.textContent="Pause";
    coach.reset();
    speak("Los geht’s.");
  },parent);
  pauseTimer=()=>{
    clock.pause();
    display.textContent=formatTrainingClock(clock.remaining());
    activeStop();
    control.textContent="Fortsetzen";
    coach.reset();
  };
  let previous=stored?clock.remaining():seconds;
  ticker=setInterval(()=>{
    if(!clock.running)return;
    const remaining=clock.remaining();
    display.textContent=formatTrainingClock(remaining);
    if(session.phase!=='warmup'&&previous>5&&remaining<=5&&remaining>0)speak("Noch fünf Sekunden.");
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
const previous=window.fitnessBusy;window.fitnessBusy=()=>!!session||!!previous?.();const date=()=>DailyPlan.key(new Date());const names=['Oberkörper','Beine','Rumpf','Koordination','Mobilität','Stabilität','Regeneration','Explosivität','Laufen'];function el(tag,t,parent=root){const e=document.createElement(tag);e.textContent=t;parent.append(e);return e}function btn(t,fn,parent=root){const b=el('button',t,parent);b.onclick=fn;return b}function save(){try{captureTimer?.();db.draft=session;localStorage.setItem(key,JSON.stringify(db));return true}catch{return false}}function show(){root.dataset.screen='home';root.replaceChildren();if(session){
  const card=el('section','');
  card.className='today-plan';
  el('h2','Unterbrochenes Training',card);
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
  btn('Training beenden',finish,options).className='local-quiet';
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
  const plan=Adaptive.weeklyPlan(today,db.sessions,db.levels);
  const card=el('section','');
  card.className='today-plan';
  el('h2','Dein Tagestraining',card);
  const minutes=Math.round((plan.warmup+plan.seconds+plan.cooldown)/60);
  el('p','Ca. '+minutes+' Min. · '+plan.focus,card);
  el('p',plan.ids.length+' Übungen · ohne Lauftraining',card).className='today-meta';
  if(processedDaily||completedDaily){
    el('p',completedDaily?'Tagestraining abgeschlossen.':'Tagestraining beendet – nicht alle Übungen bestätigt.',card).className='today-complete';
    const optional=el('details','',card);
    el('summary','Freiwilliges Zusatztraining',optional);
    offerExtension(today,optional);
  }else{
    btn('Training starten',()=>begin(plan,'daily'),card).className='local-primary';
    appendPlan(plan,card);
  }
  const week=el('details','',card);
  el('summary','7-Tage-Plan',week);
  const list=el('ol','',week);
  list.className='training-preview';
  DailyPlan.names.forEach((name,index)=>{
    const day=el('li',name+' · '+Adaptive.weekFocus[index],list);
    if(index===plan.weekday)day.setAttribute('aria-current','date');
  });
  showProgress(today);
  const progress=root.children[root.children.length-1];
  root.prepend(progress);
  const choices=el('section',''); choices.className='start-choices';
  el('h2','Was möchtest du trainieren?',choices);
  const fitness=btn('Körperfitness',()=>{choices.hidden=true;progress.hidden=true;card.hidden=false;fitnessPage.hidden=false;window.scrollTo(0,0);},choices);
  fitness.className='area-fitness';el('small','Kraft · Stabilität · Beweglichkeit',fitness);
  const run=btn('Lauftraining',()=>{document.querySelector('[data-tab="training"]').click();window.openLocalRun?.();},choices);
  run.className='area-run';el('small','Antritt · Tempo · Ausdauer',run);
  const fitnessPage=el('section','');fitnessPage.hidden=true;btn('← Startseite',()=>show(),fitnessPage).className='redesign-back';el('h2','Körperfitness',fitnessPage);root.append(fitnessPage,card);card.hidden=true;for(const [label,index] of [['Zusatztraining',1],['Übungsbibliothek',2]])btn(label,()=>{document.querySelector('[data-tab=training]').click();document.querySelectorAll('.redesign-menu [data-training-entry]')[index]?.click()},card).className='local-primary';
}
function showProgress(today){
  const fitness=db.sessions.filter(record=>record?.done>0&&typeof record.date==='string');
  const localDay=value=>{
    const timestamp=Date.parse(value);
    return Number.isFinite(timestamp)?DailyPlan.key(new Date(timestamp)):null;
  };
  const days=[
    ...fitness.filter(record=>record.finishedPlan!==false).map(record=>record.date),
    ...readHistory('athletilab-fitness-history').filter(record=>record?.status==='completed').map(record=>localDay(record.started)),
    ...readHistory('runlab-history').filter(record=>record?.seconds>0).map(record=>localDay(record.started))
  ].filter(Boolean);
  const progress=el('section','');
  progress.className='today-progress';
  el('h3','Dein Fortschritt',progress);
  const basis=Achievements.weeklyBasis(today,fitness);
  el('p',`Basisprogramm: ${basis.done} von ${basis.due} Tagen bis heute abgeschlossen.`,progress);const bar=el('progress','',progress);bar.max=7;bar.value=basis.done;bar.setAttribute('aria-label','Wochenziel: '+basis.done+' von 7');const week=el('div','',progress);week.className='week-dots';const start=Date.parse(Achievements.weekStart(today));DailyPlan.names.forEach((name,i)=>{const day=new Date(start+i*86400000).toISOString().slice(0,10);const done=fitness.some(s=>s.date===day&&Achievements.basisComplete(s));const item=el('div','',week);el('small',name.slice(0,2),item);const dot=el('span',done?'✓':day===today?'●':'–',item);dot.className=done?'done':day===today?'current':'';dot.setAttribute('aria-label',name+': '+(done?'abgeschlossen':day===today?'heute':'offen'))});
  if(!days.length&&!fitness.length){
    el('p','Starte deine erste Einheit.',progress);
    return;
  }
  const count=Achievements.weekCount(today,days);
  el('p',`Diese Woche: ${count} ${count===1?'aktiver Tag':'aktive Tage'}.`,progress);
  const latest=Achievements.latestImprovement(fitness,recordEligible);
  if(latest){
    const exercise=fitnessExercises.find(e=>e[0]===latest.id)?.[1]||latest.id;
    const unit=Adaptive.rule(latest.id).timed?' Sek.':' Wdh.';
    el('p',exercise+': '+latest.before+' → '+latest.value+unit,progress);
  }
}
function recordEligible(id){const r=Adaptive.rule(id);return r.eligible&&!r.fixed&&[0,1,2,5].includes(r.g)}
function readHistory(key){try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a:[]}catch{return []}}

function targetsFor(plan){
  return Object.fromEntries(plan.ids.map(id=>[id,Adaptive.value(Adaptive.rule(id),db.levels)]));
}
function appendPlan(plan,parent=root,duringWarmup=false){
  const preview=el('details','',parent);
  preview.open=duringWarmup;
  el('summary',duringWarmup?'Das steht heute an':'Übungen im Plan',preview);
  const list=el('ol','',preview);
  list.className='training-preview';
  const targets=plan.targets??targetsFor(plan);
  if(plan.warmup&&!duringWarmup)el('li','Aufwärmen ohne Laufprogramm',list);
  for(const id of plan.ids){
    const rule=Adaptive.rule(id),exercise=fitnessExercises.find(e=>e[0]===id);
    el('li',exercise[1]+' · '+targets[id]+(rule.timed?' Sek.':' Wdh.')+(rule.side?' je Seite':''),list);
  }
  if(plan.cooldown&&!duringWarmup)el('li','Lockerer Abschluss',list);
}
function begin(plan,kind){
  if(state!=='idle'||previous?.()||session||!plan.ids.length)return;
  motivation=PersonalMotivation.create(Date.now());
  session={
    ...plan,targets:plan.targets??targetsFor(plan),id:crypto.randomUUID(),date:date(),kind,extra:kind!=='daily',
    index:0,done:0,answers:[],started:Date.now(),activeMs:0,phase:plan.warmup?'warmup':'exercise'
  };
  if(!save()){
    session=null;
    alert('Speicherung fehlgeschlagen. Bitte Speicher prüfen.');
    return;
  }
  if(plan.warmup)warmup();
  else draw();
}
function offerExtension(day,parent=root){
  if(day!==date()||db.sessions.some(record=>record.date===day&&record.kind==='extension'&&record.finishedPlan))return;
  btn('Training verlängern',()=>{
    const plan=Adaptive.extension(db.sessions,day,db.levels);
    if(!plan.ids.length)return;
    root.dataset.screen='preview';
    root.replaceChildren();
    el('h2','Deine Zusatzübungen');
    el('p','Ca. '+Math.ceil(plan.seconds/60)+' Min. · '+plan.ids.length+' Übungen');
    btn('Zusatzübungen starten',()=>begin(plan,'extension')).className='local-primary';
    appendPlan(plan);
    btn('Zurück',show).className='local-quiet';
  },parent).className='local-quiet';
}
window.openFitnessExercise=id=>{
  const rule=Adaptive.rule(id);
  if(!rule.eligible||session||previous?.()||state!=='idle')return;
  if(rule.g===7&&!window.confirm('Bist du aufgewärmt und trainierst du auf freier, rutschfester Fläche unter Aufsicht?'))return;
  tab('home');
  begin({group:rule.g,ids:[id],warmup:0,cooldown:0},'single');
};
function addInterruptButton(){
  btn('Training unterbrechen',()=>{
    if(!suspendTraining()){
      alert('Speicherung fehlgeschlagen. Bitte Speicher prüfen und erneut versuchen.');
      return;
    }
    stopTimer();
    show();
  }).className='local-quiet';
}
function phase(name){
  stopTimer();
  if(session.phase!==name)delete session.timer;
  session.phase=name;
  save();
}
function warmup(resuming=false){
  phase('warmup');
  root.dataset.screen='warmup';
  root.replaceChildren();
  el('h2','Aufwärmen');
  el('p','Geh locker auf der Stelle und bewege Arme, Schultern und Hüfte.');
  const message=el('p','');
  const valid=db.sessions.filter(s=>s.done>0);
  const cue=(at,text)=>[at,()=>{message.textContent=text;speak(text,"normal")}];
  const cues=[
    cue(160,PersonalMotivation.start(valid,document.getElementById("player")?.value,date())),
    cue(100,CleanContent.knowledge(date())),
    cue(30,motivation.pick("team"))
  ];
  const control=timerUI(session.warmup??180,draw,cues);
  if(!resuming){control.click();speak('Wärme dich mit lockeren Bewegungen auf.')}
  btn('Weiter zur ersten Übung',draw);
  appendPlan(session,root,true);
  btn('Training beenden',()=>confirmTrainingEnd(finish));
  addInterruptButton();
}
function draw(){
  phase('exercise');
  root.dataset.screen='exercise';
  root.replaceChildren();
  const s=session;
  const renderedIndex=s.index;
  const id=s.ids[renderedIndex];
  const e=fitnessExercises.find(exercise=>exercise[0]===id);
  const r=Adaptive.rule(id);
  const v=s.targets?.[id]??Adaptive.value(r,db.levels);
  el('p',`Übung ${s.index+1} von ${s.ids.length}`);
  const progress=el('progress','');
  progress.max=s.ids.length;
  progress.value=s.index;
  progress.setAttribute('aria-label','Trainingsfortschritt');
  el('h2',e[1]);

  const past=db.sessions.slice().reverse().flatMap(record=>record.answers||[])
    .filter(answer=>answer.id===id&&answer.feedback!=='skip'&&answer.confirmed===true&&Number.isFinite(answer.value));
  const profile=ExerciseCoaching.profile(e);
  const focus=ExerciseCoaching.technique(e,past.length);
  const pilot=typeof ExercisePilot!=='undefined'?ExercisePilot.get(id):null;
  const hint=profile.execution||profile.technique;
  if(hint&&!pilot)el('p',hint).className='exercise-cue';

  const target=v+(r.timed?' Sekunden':' Wiederholungen')+(r.side?' je Seite':'');
  if(!r.timed)el('p',target).className='exercise-target';
  const actions=el('div','');
  actions.className='exercise-actions';
  const confirmArea=el('div','');
  confirmArea.hidden=true;
  const visual=el('div','');
  visual.className='exercise-visual';
  const img=el('img','',visual);
  setFitnessImage(img,e);
  const zoom=btn('Bild vergrößern',()=>img.click(),visual);
  zoom.className='exercise-zoom';
  const hasAnimation=typeof ExerciseMedia!=='undefined'&&ExerciseMedia.mount(visual,id,img,zoom);
  if(pilot){
    const guide=el('section','');guide.className='pilot-guide';
    el('h3',"So geht’s",guide);
    const steps=el('ol','',guide);for(const step of pilot.steps)el('li',step,steps);
    el('p',pilot.count,guide);el('p',pilot.cue,guide);
    const explain=btn('Übung erklären lassen',()=>{coach.reset();speak(ExercisePilot.narration(pilot,v));},guide);explain.className='local-quiet';
    if(!hasAnimation)el('p','Bewegungsanimation noch nicht verfügbar – vorläufiges Übungsbild.',guide).className='pilot-media-note';
  }
  const more=el('div','');
  const instructions=el('details','',more);
  el('summary',pilot?'Muskeln und Trainingsnutzen':'Ausführung und Technik',instructions);
  if(profile.technique&&profile.technique!==hint)el('p',profile.technique,instructions);
  el('strong','Häufige Fehler vermeiden',instructions);
  el('p',profile.mistakes,instructions);
  if(focus&&focus!==hint){
    el('strong','Darauf achten',instructions);
    el('p',focus,instructions);
  }
  el('strong','Beanspruchte Muskeln',instructions);
  el('p',profile.muscles,instructions);
  el('strong','Trainingsnutzen',instructions);
  el('p',pilot?pilot.benefit:profile.benefit,instructions);
  if(past.length){
    const history=el('details','',more);
    el('summary','Bisherige Werte',history);
    const unit=r.timed?' Sek.':' Wdh.';
    const values=[['Start',past[0].value],['Zuletzt',past.at(-1).value],
      ['Bestleistung',Math.max(...past.map(answer=>answer.value))]];
    for(const [label,value] of values)el('p',label+' · '+value+unit,history);
  }

  speak(e[1]+'. '+target+'.'+(coachMode()!=="signals"?" "+(pilot?ExercisePilot.narration(pilot,v):ExerciseCoaching.intro(e,past.length)):""));
  const personal=PersonalMotivation.exercise(past,v,r.timed,r.side);
  if(personal)speak(personal,"normal");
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
  if(!r.timed){
    const begin=btn('Übung starten',()=>{
      if(completed)return;
      activeStart();
      enableConfirmation();
      begin.disabled=true;
      begin.textContent='Übung läuft';
      coach.reset();
      speak('Los geht’s. '+focus);
    },actions);
    begin.className='local-primary';
  }else{
    const lastSide=r.side?2:1;
    let side=lastSide===2&&timerState(v,2)?2:1;
    const label=r.side?el('p','Erste Seite',actions):null;
    const area=el('div','',actions);
    function showSide(){
      if(r.side)label.textContent=side===1?'Erste Seite':'Zweite Seite';
      area.replaceChildren();
      if(timerState(v,side)?.remainingMs===0){
        completeSide();
        return;
      }
      timerUI(v,completeSide,cues,area,{
        side,startLabel:side===1?'Übung starten':'Zweite Seite starten'
      }).className='local-primary';
    }
    function completeSide(){
      if(side<lastSide){
        side++;
        s.timer={phase:'exercise',index:s.index,side,remainingMs:v*1000};
        save();
        speak('Seite wechseln.');
        showSide();
        return;
      }
      s.timer={phase:'exercise',index:s.index,side,remainingMs:0};
      save();
      enableConfirmation();
      area.replaceChildren();
      el('p','Zeit abgelaufen. Bestätige deinen Abschluss.',area);
      speak('Übung beendet. Bestätige deinen Abschluss.');
    }
    showSide();
}
  function record(feedback){
    if(feedback==='right'&&!completed)return;
    if(s!==session||s.index!==renderedIndex||s.ids[s.index]!==id)return;
    if(!s.answers.some(answer=>answer.id===id&&answer.confirmed===true)){
      db.levels[id]=Adaptive.next(r,db.levels[id],feedback);
    }
    s.answers.push({id,value:v,feedback,confirmed:feedback==='right'});
    if(feedback==='right')s.done++;
    stopTimer();
    delete s.timer;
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
  if(s.kind==='daily'&&!r.fixed){
    btn('Vorgabe zu schwer',()=>record('hard')).className='local-quiet';
  }
  btn('Übung überspringen',()=>record('skip')).dataset.feedback='skip';
  btn('Training beenden',()=>confirmTrainingEnd(finish)).className='local-quiet';
  addInterruptButton();
}
function rest(seconds,resuming=false){session.restSeconds=seconds;phase('rest');root.dataset.screen='rest';stopTimer();root.replaceChildren();el('h2','Erholungspause');el('p','Als Nächstes: '+fitnessExercises.find(x=>x[0]===session.ids[session.index])[1]);const c=timerUI(seconds,draw);if(!resuming)c.click();if(!resuming&&seconds>=20)speak("Atme ruhig weiter. Bereite dich auf die nächste Übung vor.","medium");btn('Training beenden',()=>confirmTrainingEnd(finish));addInterruptButton()}
function cooldown(resuming=false){phase('cooldown');root.dataset.screen='cooldown';stopTimer();root.replaceChildren();el('h2','Lockerer Abschluss');el('p','Ruhig bewegen, Schultern und Beine lockern.');const c=timerUI(session.cooldown??120,finish);if(!resuming){c.click();speak('Bewege dich zum Abschluss locker.')}btn('Training abschließen',finish);addInterruptButton()}
function finish(){if(!session)return;root.dataset.screen='finish';stopTimer();const s=session;const gains=Achievements.improvements(db.sessions,s.answers,recordEligible);const before=db.sessions.filter(x=>x.done>0).length;session=null;db.sessions.unshift({id:s.id,date:s.date,group:s.group,extra:s.extra,kind:s.kind,finishedPlan:s.index===s.ids.length&&s.done>0,done:s.done,total:s.ids.length,answers:s.answers,seconds:Math.round((s.activeMs||0)/1000),timeBasis:"active"});const ok=save();if(!ok){db.sessions.shift();session=s;db.draft=s;root.replaceChildren();el("h2","Speicherung fehlgeschlagen");el("p","Dein Training bleibt im Arbeitsspeicher. Bitte Speicher freigeben und erneut speichern.");btn("Erneut speichern",finish);return}if(ok)window.dispatchEvent(new Event("fitness-adaptive-saved"));root.replaceChildren();el('h2',s.done===s.ids.length?'Training geschafft!':'Training beendet');el('p',s.done+' von '+s.ids.length+' Übungen · '+(ok?'Lokal gespeichert':'Speicherung fehlgeschlagen'));speak(PersonalMotivation.finish(s.done,s.ids.length),"medium");if(ok&&s.done>0){const milestone=PersonalMotivation.milestone(before,before+1);if(milestone){el("p",milestone);speak(milestone,"medium")}}if(ok&&gains.length){el('h3','Neue persönliche Bestleistungen');for(const g of gains){const name=fitnessExercises.find(e=>e[0]===g.id)?.[1]||g.id;const unit=Adaptive.rule(g.id).timed?' Sekunden':' Wiederholungen';el('p',name+': '+g.before+' → '+g.value+unit);speak(name+'. Neue persönliche Bestleistung: '+g.value+unit+'.','medium')}}btn('Für heute fertig',show).className='local-primary';if(!s.extra&&s.index===s.ids.length&&s.done>0)offerExtension(s.date)}
setInterval(()=>{if(session&&activeSince!==null&&!document.hidden)checkpoint()},1000);function suspendTraining(){
  if(!session)return;
  if(clock.running)pauseTimer();
  else activeStop();
  return save();
}
window.addEventListener("pagehide",suspendTraining);
document.addEventListener("visibilitychange",()=>{
  if(document.hidden)suspendTraining();
  else if(session&&root.dataset.screen==="exercise"&&root.querySelector("button:disabled")?.textContent==="Übung läuft")activeStart();
});
for(const x of [...home.children])if(x!==root)x.hidden=true;root.style.cssText='display:grid;gap:12px';document.querySelector('[data-tab="home"]').addEventListener('click',()=>{if(!session)show()});show();})();
