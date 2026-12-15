(()=>{const root=document.getElementById('development');const panel=document.createElement('div');root.prepend(panel);panel.className='compact-evaluation';let page='';let section='';let failed=false;function read(k,d){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch{failed=true;return d}}function el(tag,t,p=panel){const e=document.createElement(tag);e.textContent=t;p.append(e);return e}function btn(t,fn){const b=el('button',t);b.className='redesign-back';b.style.width='100%';b.onclick=fn;return b}function name(id){return fitnessExercises.find(e=>e[0]===id)?.[1]||id}function unit(id){const r=Adaptive.rule(id);return (r.timed?' Sek.':' Wdh.')+(r.side?' je Seite':'')}function chart(points,label,parent=panel){const p=CleanEvaluation.geometry(points);const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 150');svg.setAttribute('class','plot');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);parent.append(svg);function shape(tag,attrs){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);return e}const max=Math.max(3,Math.ceil(Math.max(0,...p.map(item=>item.value))/3)*3);
const plotted=p.map((item,i)=>({...item,x:p.length===1?160:38+i*254/Math.max(1,p.length-1),y:120-89*item.value/max}));
for(let i=0;i<4;i++){const y=120-i*89/3;shape('line',{x1:38,y1:y,x2:292,y2:y,stroke:'#d5e0e7'});shape('text',{x:32,y:y+3,'text-anchor':'end',fill:'#495f70','font-size':10}).textContent=max*i/3;}
if(plotted.length>1)shape('polyline',{points:plotted.map(a=>a.x+','+a.y).join(' '),fill:'none',stroke:'#355973','stroke-width':3});
for(const item of plotted)shape('circle',{cx:item.x,cy:item.y,r:4,fill:'#355973'});
const formatDate=new Intl.DateTimeFormat('de-DE',{day:'numeric',month:'short'});
const edgeLabels=plotted.length>1?[plotted[0],plotted.at(-1)]:plotted;
for(const item of edgeLabels){const date=new Date(item.date);if(Number.isFinite(date.getTime()))shape('text',{x:item.x,y:141,'text-anchor':'middle',fill:'#495f70','font-size':10}).textContent=formatDate.format(date);}
if(!plotted.length)el('p','Noch keine Testwerte.',parent);
}
window.testAccess=level=>{
  const count=Challenges.count(read('fitnesslab-adaptive-v1',{}),read('runlab-history',[]),read('athletilab-fitness-history',[]));
  const threshold=Challenges.threshold(level);
  const previous=Number(read('fitnesslab-challenges-unlocked',0));
  return {allowed:Challenges.unlocked(count,previous)>=level,remaining:Math.max(0,threshold-count)};
};
function addTestAccess(parent,label,level,open){
  const access=window.testAccess(level);
  const button=el('button',label,parent);
  button.type='button';button.disabled=!access.allowed;
  if(access.allowed)button.onclick=()=>{
    document.querySelector('[data-tab="training"]').click();
    open();
  };
  else el('p',access.remaining===1?'Noch 1 abgeschlossene Einheit':'Noch '+access.remaining+' abgeschlossene Einheiten',parent);
}
function stats(parent,values){
  const grid=el('div','',parent);
  grid.className='clean-stats';
  for(const [value,label] of values){
    const tile=el('div','',grid);
    const kind=/Tage/.test(label)?'calendar':/Minuten/.test(label)?'clock':/km|kilometer/i.test(label)?'route':'activity';
    tile.setAttribute('data-metric-icon',kind);
    el('strong',value,tile);
    el('small',label,tile);
  }
}
function radar(parent,rows,performance=false,compact=false){
 const valid=rows.filter(r=>Number.isFinite(r.value));const empty=performance?!valid.length:!valid.some(r=>r.value>0);
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 420 340');svg.setAttribute('role','img');svg.setAttribute('aria-label',performance?'Persönliche Veränderung seit dem ersten Test':'Trainingsschwerpunkte nach Tagen');svg.setAttribute('class','evaluation-radar');parent.append(svg);
 const max=performance?Math.max(20,...valid.map(r=>Math.abs(r.value))):14;
 const point=(i,f)=>[210+100*f*Math.sin(i*2*Math.PI/rows.length),170-100*f*Math.cos(i*2*Math.PI/rows.length)];
 function shape(tag,attrs){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);return e;}
 for(const f of [.25,.5,.75,1])shape('polygon',{points:rows.map((r,i)=>point(i,f).join(',')).join(' '),fill:'none',stroke:performance&&f===.5?'#64748B':'#B5C9DB','stroke-dasharray':performance&&f===.5?'4 3':'none'});
 rows.forEach((r,i)=>{const [x,y]=point(i,1);shape('line',{x1:210,y1:170,x2:x,y2:y,stroke:'#B5C9DB'});const [lx,ly]=point(i,1.37);const t=shape('text',{x:lx,y:ly,'text-anchor':'middle','font-size':15,'font-weight':600,fill:'#253f54'});t.textContent=r.label;});
 const positions=rows.map((r,i)=>Number.isFinite(r.value)?point(i,performance?.5+.5*r.value/max:r.value/max):null);
 if(!empty&&positions.every(Boolean))shape('polygon',{points:positions.map(p=>p.join(',')).join(' '),fill:'#00c9cf','fill-opacity':.23,stroke:'#008b96','stroke-width':3});
 else positions.forEach((p,i)=>{const q=positions[(i+1)%positions.length];if(p&&q)shape('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:'#008b96','stroke-width':3})});
 positions.forEach(p=>{if(p&&!empty)shape('circle',{cx:p[0],cy:p[1],r:4,fill:'#008b96'})});
 if(empty)el('p',performance?'Noch keine wiederholten vergleichbaren Messungen.':'Noch keine erfassten Trainingsschwerpunkte.',parent);
 if(compact)return;
 el('small',performance?'Gestrichelte Linie = erster Test (0 % Veränderung). Außen = +'+Math.round(max)+' %, innen = −'+Math.round(max)+' %. Fehlende Werte bleiben offen.':'Außen = 14 Trainingstage. Keine Sollverteilung, keine Leistungsmessung.',parent);
 const detail=el('details','',parent);el('summary','Werte im Detail',detail);const values=el('div','',detail);values.className='evaluation-values';for(const r of rows){const tile=el('p','',values);el('span',r.label,tile);el('strong',r.value===null?'Noch kein Vergleich':performance?(r.value>0?'+':'')+r.value.toFixed(1)+' % ('+r.count+'/'+r.total+' Tests)':r.value+' Tage',tile);}
}
window.renderHomeTrainingRadar=parent=>{const localDay=v=>Number.isFinite(new Date(v).getTime())?DailyPlan.key(new Date(v)):null;radar(parent,CleanEvaluation.trainingDays(read('fitnesslab-adaptive-v1',{}),fitnessExercises,read('runlab-history',[]),read('athletilab-fitness-history',[]),DailyPlan.key(new Date()),localDay),false,true)};
window.dispatchEvent(new Event('fitness-radar-ready'));
function awardIcon(parent,id,earned){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 48 48');svg.setAttribute('class','milestone-icon');svg.setAttribute('aria-hidden','true');parent.append(svg);const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx','24');circle.setAttribute('cy','24');circle.setAttribute('r','22');circle.setAttribute('fill',earned?'#174B78':'#E7F0F6');svg.append(circle);const paths={start:'M15 13L35 24L15 35Z',regular:'M12 24L20 32L36 16',consistent:'M12 32L12 25M24 32L24 19M36 32L36 12',variety:'M12 12H20V20H12ZM28 12H36V20H28ZM12 28H20V36H12ZM28 28H36V36H28Z',both:'M10 24H38M15 16V32M33 16V32',progress:'M12 33L23 22L29 28L37 14M27 14H37V24',return:'M13 21A12 12 0 1 1 16 34M13 12V21H22'};const path=document.createElementNS(ns,'path');path.setAttribute('d',paths[id]||paths.start);path.setAttribute('fill','none');path.setAttribute('stroke',earned?'#FFFFFF':'#526779');path.setAttribute('stroke-width','2.5');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);}
function eligible(id){const r=Adaptive.rule(id);return r.eligible&&!r.fixed&&[0,1,2,5].includes(r.g)}function draw(){failed=false;const db=read('fitnesslab-adaptive-v1',{}),runs=read('runlab-history',[]),fitness=read('athletilab-fitness-history',[]);const s=CleanEvaluation.summarize(db,runs,fitness,read('fitnesslab-diagnostics-v1',[]));s.exercises=Object.fromEntries(fitnessExercises.map(e=>[e[0],Adaptive.datedHistory(e[0],db?.sessions)]).filter(([,h])=>h.length));panel.replaceChildren();if(failed)el('p','Ein Teil der lokalen Daten konnte nicht gelesen werden.');const backButton=page?btn(section?(section==='Leistungsentwicklung'?'← Mein Fortschritt':'← Mein Training'):'← Auswertungen',()=>{page=section||'';section='';draw();root.scrollIntoView?.({block:'start'})}):null;if(page)el('h2',page==='Leistungsentwicklung'?'Mein Fortschritt':['Trainingshistorie','Trainingskalender'].includes(page)?'Mein Training':page||'Meine Erfolge');const ids=Object.keys(s.exercises).sort((a,b)=>name(a).localeCompare(name(b),'de'));if(!page){
  const today=DailyPlan.key(new Date());
  const localDay=value=>{
    const timestamp=Date.parse(value);
    return Number.isFinite(timestamp)?DailyPlan.key(new Date(timestamp)):null;
  };
  const week=CleanEvaluation.weekly(db,runs,fitness,Achievements.weekStart(today),today,localDay);
  el('h3','Diese Woche');
  stats(panel,[[CleanEvaluation.activeDays(db,runs,fitness,Achievements.weekStart(today),today,localDay),'Aktive Tage'],[week.fitness+week.runs,'Einheiten'],[week.minutes,'Minuten']]);
  const strip=el('div','');strip.className='hp-week-strip';strip.setAttribute('role','group');strip.setAttribute('aria-label','Erfasste Trainingstage dieser Woche');
  const monday=new Date(Achievements.weekStart(today)+'T12:00:00Z');
  ['Mo','Di','Mi','Do','Fr','Sa','So'].forEach((label,i)=>{
    const date=new Date(monday.getTime()+i*86400000).toISOString().slice(0,10);
    const active=date<=today&&CleanEvaluation.activeDays(db,runs,fitness,date,date,localDay)>0;
    const tile=el('div','',strip);tile.className='hp-week-day'+(active?' is-active':'')+(date===today?' is-today':'');
    tile.setAttribute('aria-label',label+' · '+(date>today?'Kommender Tag':active?'Training erfasst':'Kein Training erfasst'));
    el('small',label,tile);el('strong',active?'✓':'–',tile);
  });
  strip.classList.add('evaluation-week-strip');
  const trainingProfile=el('section','');trainingProfile.className='radar-highlight';
  el('h3','Was habe ich trainiert?',trainingProfile);
  el('small','Deine Trainingsschwerpunkte der letzten 14 Tage',trainingProfile);
  radar(trainingProfile,CleanEvaluation.trainingDays(db,fitnessExercises,runs,fitness,today,localDay));
  const focus=el('details','');
  el('summary','Gezielt trainieren',focus);
  const links=el('div','',focus);links.className='library-actions';
  for(const [label,index,runGoal] of [['Beine',1],['Oberkörper',0],['Rumpf',2],['Beweglichkeit',4],['Ausdauer',null,2],['Schnelligkeit',null,7],['Koordination',3],['Prävention',5]]){
    const button=el('button',label,links);
    button.onclick=()=>{
      if(!runGoal){window.openFitnessMix?.(index);return;}
      document.querySelector('[data-tab="training"]').click();
      window.openLocalRun?.(runGoal);
    };
  }

  const menu=el('div','');menu.className='redesign-menu hp-eval-main';for(const [t,hint,icon] of [['Mein Fortschritt','Werde ich besser?','trend'],['Mein Training','Was habe ich gemacht?','calendar']]){const b=el('button','',menu);b.type='button';b.setAttribute('data-eval-icon',icon);el('strong',t,b);el('small',hint,b);b.onclick=()=>{page=t==='Mein Fortschritt'?'Leistungsentwicklung':'Trainingskalender';section='';draw();root.scrollIntoView?.({block:'start'})}}
 }else if(page==='Lauftraining'){const today=DailyPlan.key(new Date());const localDay=value=>Number.isFinite(Date.parse(value))?DailyPlan.key(new Date(value)):null;
  const running=CleanEvaluation.runningWindow(runs,today,localDay);
  const runDetails=el('section','');
  stats(runDetails,[[running.current.count,'Läufe · letzte 7 Tage'],[(running.current.meters/1000).toFixed(2),'GPS-km · letzte 7 Tage'],[running.current.minutes,'Laufprogramm-Minuten · letzte 7 Tage'],[running.current.completed,'Geführte Programme abgeschlossen']]);
  el('p','Sieben Tage davor: '+running.previous.count+' Läufe · '+(running.previous.meters/1000).toFixed(2)+' km · '+running.previous.minutes+' Min.',runDetails);
  el('small','GPS-Strecken können ungenau sein.',runDetails);
  const route=el('details','',runDetails);el('summary','Laufstrecke auf der Karte',route);const routeRuns=(Array.isArray(runs)?runs:[]).filter(r=>r&&Array.isArray(r.points)&&r.points.length&&Number.isFinite(Date.parse(r.started)));if(!routeRuns.length)el('p','Noch keine Laufstrecke mit GPS-Daten gespeichert.',route);else{const pick=el('select','',route);pick.setAttribute('aria-label','Laufstrecke auswählen');routeRuns.forEach((r,i)=>{const o=el('option',new Date(r.started).toLocaleString('de-DE'),pick);o.value=String(i)});const view=el('div','',route);const show=()=>{view.replaceChildren();if(route.open){const r=routeRuns[Number(pick.value)||0];RouteMap.mount(view,r.points,r.guided?.phasePlan);if(typeof RunPhaseAnalysis!=='undefined')RunPhaseAnalysis.mountProfile(view,r)}};route.ontoggle=show;pick.onchange=show;}
  const diagnostic=el('details','',runDetails);el('summary','Technische Details · GPS-Diagnose und Streckenvergleich',diagnostic);
  const records=(Array.isArray(runs)?runs:[]).filter(r=>r&&Number.isFinite(r.meters)&&r.meters>=0&&Number.isFinite(r.seconds)&&CleanEvaluation.validRun(r)&&Number.isFinite(Date.parse(r.started)));
  if(!records.length)el('p','Noch keine gespeicherten Läufe.',diagnostic);else{
    const picker=el('select','',diagnostic);picker.setAttribute('aria-label','Lauf auswählen');records.forEach((r,i)=>{const o=el('option',new Date(r.started).toLocaleString('de-DE')+' · '+Math.round(r.meters)+' m',picker);o.value=String(i);});
    const report=el('div','',diagnostic);const label=el('label','Bekannte Referenzstrecke in Metern',diagnostic);const reference=el('input','',label);reference.type='number';reference.min='1';reference.step='any';reference.placeholder='z. B. 400';const result=el('p','',diagnostic);
    function compare(){const r=records[Number(picker.value)||0],ref=Number(reference.value);result.textContent=Number.isFinite(ref)&&ref>0?('Abweichung: '+(r.meters-ref).toFixed(1)+' m · '+((r.meters-ref)/ref*100).toFixed(2)+' %'):'Referenzstrecke optional eingeben.';}
    function show(){const r=records[Number(picker.value)||0],d=r.gpsDiagnosis;report.replaceChildren();el('p','GPS-Strecke: '+Math.round(r.meters)+' m · '+(r.gaps??0)+' Unterbrechungen',report);if(d&&['accepted','rejected','accuracySum','goodSeconds'].every(k=>Number.isFinite(d[k])&&d[k]>=0)){stats(report,[[d.accepted,'Akzeptierte Messwerte'],[d.rejected,'Verworfene Messwerte'],[d.accepted?(d.accuracySum/d.accepted).toFixed(1)+' m':'–','Mittlere gemeldete Genauigkeit'],[Math.min(100,Math.round(d.goodSeconds/r.seconds*100))+' %','Aktive Zeit mit bestätigtem gutem Empfang']]);}else el('p','Für diesen älteren Lauf liegen keine Diagnosedaten vor.',report);compare();}
    picker.onchange=show;reference.oninput=compare;show();el('small','Guter Empfang: gemeldete Genauigkeit bis 10 m; nur bestätigte Intervalle bis 5 Sekunden. Keine tatsächliche Fehlergarantie. Referenzvergleich wird nicht gespeichert.',diagnostic);
  }
 }else if(page==='Monatsauswertung'){
 const now=new Date(),today=DailyPlan.key(now);let month=new Date(now.getFullYear(),now.getMonth(),1);const content=el('div','');
 const localDay=v=>Number.isFinite(Date.parse(v))?DailyPlan.key(new Date(v)):null;
 function render(){content.replaceChildren();const nav=el('div','',content);nav.className='calendar-nav';const prev=el('button','‹',nav);prev.setAttribute('aria-label','Vorheriger Monat');el('strong',month.toLocaleDateString('de-DE',{month:'long',year:'numeric'}),nav);const next=el('button','›',nav);next.setAttribute('aria-label','Nächster Monat');next.disabled=month.getFullYear()===now.getFullYear()&&month.getMonth()===now.getMonth();prev.onclick=()=>{month.setMonth(month.getMonth()-1);render()};next.onclick=()=>{if(!next.disabled){month.setMonth(month.getMonth()+1);render()}};
 const m=CleanEvaluation.monthly(db,runs,fitness,s.exercises,month.getFullYear(),month.getMonth(),today,localDay);stats(content,[[m.days,'Aktive Tage'],[Math.round((m.fitnessSeconds+m.runSeconds)/60),'Minuten'],[(m.meters/1000).toFixed(2),'Laufkilometer']]);el('h3','Training im Monatsverlauf',content);const max=Math.max(1,...m.weeks.map(w=>w.seconds));for(const w of m.weeks){el('p',w.label+'. Tag · '+Math.round(w.seconds/60)+' Min.',content);const bar=el('progress','',content);bar.max=max;bar.value=w.seconds;bar.setAttribute('aria-label',w.label+'. Tag: '+Math.round(w.seconds/60)+' Minuten');}el('small','Zeitabschnitte von je sieben Kalendertagen ab Monatsbeginn. Bestätigte Übungswerte sind keine gemessene Maximalleistung. Mehr Trainingszeit bedeutet nicht automatisch bessere Leistung.',content);if(!m.days)el('p','Noch keine erfassten Trainingstage in diesem Monat.',content);}
 render();
 }else if(page==='Trainingskalender'){
 const now=new Date();let month=new Date(now.getFullYear(),now.getMonth(),1), selected=DailyPlan.key(now);
 const content=el('div','');
 function render(){content.replaceChildren();const nav=el('div','',content);nav.className='calendar-nav';
 const prev=el('button','‹',nav);prev.setAttribute('aria-label','Vorheriger Monat');
 el('strong',month.toLocaleDateString('de-DE',{month:'long',year:'numeric'}),nav);
 const next=el('button','›',nav);next.setAttribute('aria-label','Nächster Monat');next.disabled=month.getFullYear()===now.getFullYear()&&month.getMonth()===now.getMonth();
 prev.onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1);selected='';render()};next.onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()+1,1);selected='';render()};
 const model=CleanEvaluation.calendar(s.rows,month.getFullYear(),month.getMonth(),v=>{const d=new Date(v);return Number.isFinite(d.getTime())?DailyPlan.key(d):null});
 const grid=el('div','',content);grid.className='training-calendar';for(const d of ['Mo','Di','Mi','Do','Fr','Sa','So'])el('small',d,grid);for(let i=0;i<model.offset;i++)el('span','',grid);
 const detail=el('section','',content);detail.className='training-day-detail';
 const today=DailyPlan.key(now);
 for(const d of model.days){const b=el('button',String(Number(d.date.slice(-2))),grid);const kinds=new Set(d.rows.map(r=>r.kind==='Lauftraining'?'L':r.kind==='Fitnesstest'?'T':'F'));const complete=d.rows.some(row=>row.kind==='Lauftraining'||row.status==='Abgeschlossen'||row.record?.status==='completed');
  const missed=!complete&&d.date<today&&db.plannedDays?.[d.date]===true;
  if(complete)b.classList.add('calendar-completed');
  if(missed)b.classList.add('calendar-missed');
  if(kinds.size)el('small',[...kinds].sort().join('·'),b);
  b.setAttribute('aria-label',d.date+' · '+d.rows.length+' Einträge'+(complete?' · Training abgeschlossen':missed?' · Geplantes Training verpasst':''));b.setAttribute('aria-pressed',String(selected===d.date));b.onclick=()=>{selected=d.date;render()};}
 el('small','F = Fitness · L = Laufen · T = Test',content);content.append(detail);
 const day=model.days.find(d=>d.date===selected);if(day){el('h3',new Intl.DateTimeFormat('de-DE',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(day.date)),detail);if(!day.rows.length)el('p','Keine gespeicherten Aktivitäten.',detail);for(const r of day.rows){const tile=el('div','',detail);tile.className='calendar-activity';const line=el('div','',tile);line.className='calendar-activity-line';el('strong',r.kind,line);el('small',r.detail,line);if(r.status)el('small',r.status,tile);const extra=el('details','',tile);el('summary','Details',extra);const rec=r.record||{};if(Number.isFinite(rec.seconds))el('p','Dauer: '+Math.floor(rec.seconds/60)+':'+String(Math.floor(rec.seconds%60)).padStart(2,'0')+' Min.',extra);for(const a of (Array.isArray(rec.answers)?rec.answers:Array.isArray(rec.steps)?rec.steps:[])){if(a&&a.id)el('p',name(a.id)+(Number.isFinite(a.value)?' · '+a.value+unit(a.id):''),extra);}if(rec.guided?.id)el('p','Laufprogramm: '+rec.guided.id,extra);if(!extra.querySelector('p'))el('p','Keine weiteren Details gespeichert.',extra);}}else el('p','Tippe auf einen Tag, um die Einträge zu sehen.',detail);
 }render();
 }else if(page==='Leistungsentwicklung'){
 const profile=el('section','');profile.className='radar-highlight';el('h3','Meine Leistungsentwicklung',profile);radar(profile,CleanEvaluation.performance(FitnessAthleticProfile.developmentAreas(s.test,'standard'),read('fitnesslab-reaction-measure-v1',[])),true);
 const running=el('section','');el('h3','Laufen',running);
 if(s.run.length){stats(running,[[(s.longest/1000).toFixed(2),'Längster Lauf (km)']]);const latest=[...s.run].sort((a,b)=>Date.parse(b.started)-Date.parse(a.started))[0];el('p','Letzter Lauf: '+(latest.meters/1000).toFixed(2)+' km',running);const link=el('button','Laufstrecken ansehen',running);link.onclick=()=>{section='Leistungsentwicklung';page='Lauftraining';draw();root.scrollIntoView?.({block:'start'})};}else el('p','Noch kein abgeschlossener Lauf.',running);
 el('h3','Meine Testergebnisse');
 const comparisons=FitnessAthleticProfile.developmentAreas(s.test,'standard').flatMap(area=>area.tests);
 const testChoice=el('select','');testChoice.setAttribute('aria-label','Leistungstest für den Verlauf');
 for(const test of comparisons){const option=el('option',test.name,testChoice);option.value=test.id;}
 const testPlot=el('div','');testPlot.className='test-plot-card';
 const drawTest=()=>{
   testPlot.replaceChildren();
   const test=comparisons.find(item=>item.id===testChoice.value);
   el('small',test.unit,testPlot).className='test-plot-unit';
   chart(test.series,test.name+' · '+test.unit,testPlot);
   if(test.last===null)el('small','Dein erster Test liefert den Startwert.',testPlot);
   else if(test.change===null)el('small','Startwert: '+test.last+' '+test.unit+' · Ein zweiter Test zeigt die Veränderung.',testPlot);
   else el('strong',(test.change>0?'+':'')+test.change+' '+test.unit+' seit dem ersten Test',testPlot);
 };
 testChoice.value=(comparisons.find(test=>test.last!==null)||comparisons[0]).id;
 testChoice.onchange=drawTest;drawTest();
 for(const variant of ['standard','leicht'])for(const area of FitnessAthleticProfile.developmentAreas(s.test,variant))for(const t of area.tests){if(t.last===null)continue;if(variant==='standard'&&comparisons.some(test=>test.id===t.id))continue;const tile=el('div','');tile.className='card';el('strong',t.name+(variant==='leicht'?' (leicht)':''),tile);el('p',t.last+' '+t.unit+(t.change===null?' · Erster Testwert':' · Veränderung seit dem ersten Test: '+(t.change>0?'+':'')+t.change+' '+t.unit),tile);if(t.last===t.max)el('small','Höchstwert dieses Tests erreicht. Deine maximale Leistung wurde nicht gemessen.',tile);}
 const testEntry=el('section','');testEntry.className='test-entry';
 addTestAccess(testEntry,'Leistungstest auswählen',1,()=>window.openLocalTests?.('progress'));
 const reaction=el('section','',testEntry);reaction.className='reaction-progress';
 el('h3','Reaktionstest',reaction);
 const samples=read('fitnesslab-reaction-measure-v1',[]);
 const tests=(Array.isArray(samples)?samples:[]).filter(row=>{
   try{return row.protocol===1&&Number.isFinite(Date.parse(row.date))&&row.value===ReactionMeasure.result(row.samples);}catch{return false;}
 }).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
 if(tests.length)el('p','Letzte Messung: '+tests.at(-1).value+' ms',reaction);
 else el('p','Noch keine Messung.',reaction);



 const measured=ids.filter(eligible);if(measured.length){const detail=el('details','');el('summary','Übungsentwicklung',detail);const pick=el('select','',detail);pick.setAttribute('aria-label','Übung auswählen');for(const id of measured){const o=el('option',name(id),pick);o.value=id;}const plot=el('div','',detail);const show=()=>{plot.replaceChildren();chart(s.exercises[pick.value],name(pick.value)+unit(pick.value),plot);};pick.onchange=show;show();el('small','Von dir bestätigt, nicht unabhängig gemessen.',detail);}else el('small','Noch keine bestätigten Trainingswerte.');
 }else if(page==='Meilensteine'){const awards=Achievements.awards(DailyPlan.key(new Date()),db.sessions,null,runs,fitness,fitnessExercises,value=>Number.isFinite(Date.parse(value))?DailyPlan.key(new Date(value)):null);el('h3','Deine Auszeichnungen');stats(panel,[[awards.filter(a=>a.earned).length+'/'+awards.length,'Erreichte Meilensteine']]);el('small','Deine Erfolge zählen langfristig. Pausen setzen sie nicht zurück. Erholung gehört zum Training. Gelöschte Trainingsdaten werden nicht berücksichtigt.');const awardGrid=el('div','');awardGrid.className='milestone-grid';for(const award of awards){const tile=el('div','',awardGrid);tile.className='card milestone-tile';awardIcon(tile,award.id,award.earned);el('strong',award.title,tile);el('p',award.description,tile);el('small',award.earned?'Erreicht':'Noch offen',tile);if(award.earned)tile.classList.add('milestone-earned')}const legacy=el('details','');el('summary','Weitere Trainingsstatistik',legacy);for(const m of Achievements.milestones(read('fitnesslab-adaptive-v1',{}).sessions||[],s.run)){el('h3',m.label,legacy);el('p','Erfasst: '+m.value.toFixed(m.label==='Laufkilometer'?1:0),legacy)}}else{
 const views=[['Trainingskalender','Trainingskalender'],['Trainingszeit und Strecke','Monatsauswertung'],['Meine Laufstrecken','Lauftraining']];
 const nav=el('div','');nav.className='compact-stat-nav';const prev=el('button','‹',nav);prev.setAttribute('aria-label','Vorherige Statistik');const open=el('button','',nav);const next=el('button','›',nav);next.setAttribute('aria-label','Nächste Statistik');let index=0;const render=()=>{open.textContent=views[index][0]+' · '+(index+1)+'/3';};const move=d=>{index=(index+d+views.length)%views.length;render();};prev.onclick=()=>move(-1);next.onclick=()=>move(1);open.onclick=()=>{section='Trainingshistorie';page=views[index][1];draw();root.scrollIntoView?.({block:'start'})};let x=null;nav.addEventListener('touchstart',e=>{x=e.touches[0].clientX},{passive:true});nav.addEventListener('touchend',e=>{if(x!==null){const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)move(dx<0?1:-1);}x=null;},{passive:true});render();el('h3','Gespeicherte Einheiten');if(!s.rows.length)el('p','Noch keine Einheiten.');const filter=el('select','');for(const t of ['Alle','Fitness','Laufen','Tests'])filter.add(new Option(t,t));const history=el('div','');history.className='history-cards';function historyDraw(){history.replaceChildren();const rows=s.rows.filter(r=>filter.value==='Alle'||(filter.value==='Laufen'?r.kind==='Lauftraining':filter.value==='Tests'?r.kind==='Fitnesstest':!['Lauftraining','Fitnesstest'].includes(r.kind)));if(!rows.length)el('p','Keine passenden Einheiten.',history);let last='';for(const r of rows){const day=new Date(r.date).toLocaleDateString('de-DE');if(day!==last){el('h3',day,history);last=day}const d=el('div','',history);d.className='card history-entry';el('strong',r.kind,d);el('p',r.detail,d);if(r.status)el('small',r.status,d);}}filter.onchange=historyDraw;historyDraw()}if(backButton)backButton.parentElement.append(backButton)}window.openFitnessTestProgress=()=>{
  document.querySelector('[data-tab="development"]').click();
  page='Leistungsentwicklung';section='';draw();root.scrollIntoView?.({block:'start'});
};
document.querySelector('[data-tab="development"]').addEventListener('click',()=>{page='';section='';draw()});window.addEventListener('focus',draw);window.addEventListener('fitness-adaptive-saved',draw);draw()})();
