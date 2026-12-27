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
function radar(parent,rows,performance=false,compact=false,windowDays=14){
 const valid=rows.filter(r=>Number.isFinite(r.value));const empty=performance?!valid.length:!valid.some(r=>r.value>0);
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 420 340');svg.setAttribute('role','img');svg.setAttribute('aria-label',performance?'Persönliche Veränderung seit dem ersten Test':'Trainingsschwerpunkte nach Tagen');svg.setAttribute('class','evaluation-radar');parent.append(svg);
 const max=performance?Math.max(20,...valid.map(r=>Math.abs(r.value))):Math.max(1,...valid.map(r=>r.value));
 const point=(i,f)=>[210+100*f*Math.sin(i*2*Math.PI/rows.length),170-100*f*Math.cos(i*2*Math.PI/rows.length)];
 function shape(tag,attrs){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);return e;}
 for(const f of [.25,.5,.75,1])shape('polygon',{points:rows.map((r,i)=>point(i,f).join(',')).join(' '),fill:'none',stroke:performance&&f===.5?'#64748B':'#B5C9DB','stroke-dasharray':performance&&f===.5?'4 3':'none'});
 rows.forEach((r,i)=>{const [x,y]=point(i,1);shape('line',{x1:210,y1:170,x2:x,y2:y,stroke:'#B5C9DB'});const [lx,ly]=point(i,1.52);const t=shape('text',{x:lx,y:ly,'text-anchor':'middle','font-size':15,'font-weight':600,fill:'#253f54'});t.textContent=r.label;});
 const positions=rows.map((r,i)=>Number.isFinite(r.value)?point(i,performance?.5+.5*r.value/max:r.value/max):null);
 if(!empty&&positions.every(Boolean))shape('polygon',{points:positions.map(p=>p.join(',')).join(' '),fill:performance?'#2468b5':'#00c9cf','fill-opacity':.23,stroke:performance?'#2468b5':'#008b96','stroke-width':3});
 else positions.forEach((p,i)=>{const q=positions[(i+1)%positions.length];if(p&&q)shape('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:performance?'#2468b5':'#008b96','stroke-width':3})});
 positions.forEach(p=>{if(p&&!empty)shape('circle',{cx:p[0],cy:p[1],r:4,fill:performance?'#2468b5':'#008b96'})});
 if(empty)el('p',performance?'Noch keine wiederholten vergleichbaren Messungen.':'Mit deinen Trainingseinheiten entwickelt sich dein persönliches Trainingsprofil.',parent);
 if(compact)return;
 const hint=el('p',performance?'Außerhalb der gestrichelten Linie: verbessert. Innerhalb: schwächer als zuvor.':'Je weiter außen, desto häufiger hast du diesen Bereich trainiert.',parent);hint.className='rc23-radar-hint';
 const valueText=r=>r.value===null?'Noch kein Vergleich':performance?(r.value>0?'+':'')+r.value.toFixed(1)+' %':r.value+' Trainingstage';
 const selected=el('p','Tippe auf einen Bereich, um seinen Wert zu sehen.',parent);selected.className='rc23-radar-value';selected.setAttribute('aria-live','polite');
 rows.forEach((r,i)=>{const [x,y]=point(i,1.52);const hit=shape('rect',{x:x-49,y:y-19,width:98,height:36,fill:'transparent',tabindex:0,role:'button','aria-label':r.label+': '+valueText(r)});const show=()=>{selected.textContent=r.label+': '+valueText(r)};hit.addEventListener('click',show);hit.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}});});
 svg.setAttribute('role','group');

}
window.renderHomeTrainingRadar=parent=>{const localDay=v=>Number.isFinite(new Date(v).getTime())?DailyPlan.key(new Date(v)):null;radar(parent,CleanEvaluation.trainingDays(read('fitnesslab-adaptive-v1',{}),fitnessExercises,read('runlab-history',[]),read('athletilab-fitness-history',[]),DailyPlan.key(new Date()),localDay),false,true)};
window.dispatchEvent(new Event('fitness-radar-ready'));
function awardIcon(parent,id,earned){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 48 48');svg.setAttribute('class','milestone-icon');svg.setAttribute('aria-hidden','true');parent.append(svg);const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx','24');circle.setAttribute('cy','24');circle.setAttribute('r','22');circle.setAttribute('fill',earned?'#174B78':'#E7F0F6');svg.append(circle);const paths={start:'M15 13L35 24L15 35Z',regular:'M12 24L20 32L36 16',consistent:'M12 32L12 25M24 32L24 19M36 32L36 12',variety:'M12 12H20V20H12ZM28 12H36V20H28ZM12 28H20V36H12ZM28 28H36V36H28Z',both:'M10 24H38M15 16V32M33 16V32',progress:'M12 33L23 22L29 28L37 14M27 14H37V24',return:'M13 21A12 12 0 1 1 16 34M13 12V21H22'};const path=document.createElementNS(ns,'path');path.setAttribute('d',paths[id]||paths.start);path.setAttribute('fill','none');path.setAttribute('stroke',earned?'#FFFFFF':'#526779');path.setAttribute('stroke-width','2.5');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);}
function eligible(id){const r=Adaptive.rule(id);return r.eligible&&!r.fixed&&[0,1,2,5].includes(r.g)}function draw(){failed=false;const db=read('fitnesslab-adaptive-v1',{}),runs=read('runlab-history',[]),fitness=read('athletilab-fitness-history',[]);const s=CleanEvaluation.summarize(db,runs,fitness,read('fitnesslab-diagnostics-v1',[]));s.exercises=Object.fromEntries(fitnessExercises.map(e=>[e[0],Adaptive.datedHistory(e[0],db?.sessions)]).filter(([,h])=>h.length));panel.replaceChildren();if(failed)el('p','Ein Teil der lokalen Daten konnte nicht gelesen werden.');const backButton=page?btn('← Zurück',()=>{page=section||'';section='';draw();root.scrollIntoView?.({block:'start'})}):null;if(page)el('h2',page==='Leistungsentwicklung'?'Mein Fortschritt':['Trainingshistorie','Trainingskalender'].includes(page)?'Trainingskalender':page||'Meine Erfolge');const ids=Object.keys(s.exercises).sort((a,b)=>name(a).localeCompare(name(b),'de'));if(!page){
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
  const reaction=read('fitnesslab-football-reaction-v1',[]);
  const allFitness=[...fitness,...reaction];
  const periods=[['Heute',1],['7 Tage',7],['14 Tage',14],['30 Tage',30],['3 Monate',90],['6 Monate',180],['1 Jahr',365],['Gesamt',365000]];
  const dates=[...(db.sessions||[]).filter(r=>r.done>0).map(r=>r.date),...runs.filter(CleanEvaluation.validRun).map(r=>localDay(r.started)),...allFitness.filter(r=>r.seconds>0).map(r=>localDay(r.started)),...s.test.map(r=>localDay(r.date))].filter(d=>d&&d<=today).sort();
  const age=dates.length?1+Math.round((Date.parse(today)-Date.parse(dates[0]))/86400000):1;
  let period=read('fitnesslab-eval-period',null);if(!periods.some(p=>p[1]===period))period=age<=1?1:age<=7?7:age<=14?14:30;
  let mode='training';
  const switches=el('div','',trainingProfile);switches.className='rc16-switches';
  const buttons=['Was habe ich trainiert?','Bin ich besser geworden?'].map((label,i)=>{const b=el('button','',switches);b.type='button';b.dataset.profileMode=i?'performance':'training';const ns='http://www.w3.org/2000/svg';const icon=document.createElementNS(ns,'svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');const path=document.createElementNS(ns,'path');path.setAttribute('d',i?'M3 17l6-6 4 4 8-8M15 7h6v6':'M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12');path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','2');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');icon.append(path);b.append(icon);el('span',label,b);b.onclick=()=>{mode=i?'performance':'training';renderProfile()};return b});
  const explanation=el('p','',trainingProfile);explanation.className='rc21-profile-explanation';
  const label=el('label','Zeitraum ',trainingProfile);const select=el('select','',label);for(const [text,value] of periods){const o=el('option',text,select);o.value=value;}select.value=period;select.onchange=()=>{period=Number(select.value);try{localStorage.setItem('fitnesslab-eval-period',JSON.stringify(period))}catch{}renderProfile()};
  const body=el('div','',trainingProfile);body.className='rc22-profile-body';
  const groups=[['Beine',['squat','heel-l','heel-r']],['Oberkörper',['push']],['Rumpf',['plank','side-l','side-r','bridge']],['Beweglichkeit',[]],['Ausdauer',[]],['Schnelligkeit',[]],['Koordination',['cross','balance-l','balance-r']],['Prävention',[]]];
  function renderProfile(){body.replaceChildren();explanation.textContent=mode==='training'?'Deine Trainingstage je Bereich.':'Deine Veränderung zwischen vergleichbaren Leistungstests.';buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String((mode==='performance')===!!i)));
    body.dataset.profileMode=mode;el('h3',mode==='training'?'Deine Trainingsbereiche':'Deine Leistungsentwicklung',body);
    if(mode==='training'){radar(body,CleanEvaluation.trainingDays(db,fitnessExercises,runs,allFitness,today,localDay,period),false,false,period);const start=new Date(Date.parse(today+'T12:00:00Z')-(period-1)*86400000).toISOString().slice(0,10);const totals=CleanEvaluation.weekly(db,runs,allFitness,start,today,localDay);stats(body,[[totals.fitness+totals.runs,'Einheiten'],[totals.minutes,'Minuten'],[CleanEvaluation.activeDays(db,runs,allFitness,start,today,localDay),'Aktive Tage']]);}
    else{const start=new Date(Date.parse(today+'T12:00:00Z')-(period-1)*86400000).toISOString().slice(0,10);const tests=FitnessAthleticProfile.profile(s.test.filter(r=>localDay(r.date)>=start&&localDay(r.date)<=today),'standard');const areas=groups.map(([label,ids])=>({label,tests:tests.filter(t=>ids.includes(t.id))}));radar(body,CleanEvaluation.performance(areas,[]).filter(r=>r.label!=='Reaktion'),true);if(tests.some(t=>t.last!==null)&&!tests.some(t=>t.change!==null))el('p','Dein Startwert steht! Der nächste vergleichbare Test zeigt deine Entwicklung.',body);}
  }renderProfile();
  const coach=el('section','',trainingProfile);coach.className='rc16-coach rc23-coach';el('h3','Dein SmartCoach',coach);el('p','Was solltest du als Nächstes trainieren?',coach);
  const recent=CleanEvaluation.trainingDays(db,fitnessExercises,runs,allFitness,today,localDay,14);
  const plan=SmartCoach2.adapt(Adaptive.weeklyPlan(today,db.sessions||[],db.levels||{}),today,db.sessions||[],[],Adaptive,runs.filter(CleanEvaluation.validRun),localDay,allFitness);
  const active=recent.some(r=>r.value>0);const recovery=plan.context!=='normal';
  const measured=FitnessAthleticProfile.profile(s.test,'standard');const changes=Object.fromEntries(groups.map(([label,ids])=>{const values=measured.filter(t=>ids.includes(t.id)&&t.series.length>=2&&t.first>0).map(t=>100*t.change/t.first);return [label,values.length?values.reduce((a,b)=>a+b,0)/values.length:null]}));const candidates=[...recent].sort((a,b)=>a.value-b.value||((changes[a.label]??0)-(changes[b.label]??0))); const focus=recovery?'Beweglichkeit':active?candidates[0].label:null;
  el('p',recovery?'Heute ist eine lockere Einheit oder Erholung sinnvoll.':active?'Ergänze dein bisheriges Training.':'Starte mit einer passenden Einheit, wenn du dich fit fühlst.',coach);
  if(focus)el('strong','Nächster Schwerpunkt: '+focus,coach);
  el('small',recovery?'Kein zusätzliches intensives Training nötig.':active?'Empfehlung aus deinem bisherigen Training und deinen Tests.':'Dein Trainingsprofil wächst ab der ersten Einheit.',coach);
  const action=el('button',recovery?'Zum angepassten Tagestraining':'Empfohlenes Training ansehen',coach);action.className='local-primary';action.onclick=()=>{if(recovery){document.querySelector('[data-tab="home"]').click();return;}if(focus==='Ausdauer'){document.querySelector('[data-tab="training"]').click();window.openLocalRun?.();return;}window.openFitnessMix?.(focus===null?null:({'Oberkörper':0,'Beine':1,'Rumpf':2,'Koordination':3,'Beweglichkeit':4,'Schnelligkeit':7,'Prävention':8})[focus],'progress');};
  const menu=el('div','');menu.className='redesign-menu hp-eval-main';for(const [t,hint,icon] of [['Meine Testwerte','Tests und Laufentwicklung','trend'],['Trainingskalender','Deine bisherigen Einheiten','calendar']]){const b=el('button','',menu);b.type='button';b.setAttribute('data-eval-icon',icon);el('strong',t,b);el('small',hint,b);b.onclick=()=>{page=t==='Meine Testwerte'?'Leistungsentwicklung':'Trainingskalender';section='';draw();root.scrollIntoView?.({block:'start'})}}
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
 const m=CleanEvaluation.monthly(db,runs,fitness,s.exercises,month.getFullYear(),month.getMonth(),today,localDay);stats(content,[[m.days,'Aktive Tage'],[Math.round((m.fitnessSeconds+m.runSeconds)/60),'Minuten'],[Math.round(m.runSeconds/60),'Laufminuten'],[Math.round(m.fitnessSeconds/60),'Fitnessminuten'],[(m.meters/1000).toFixed(2),'Laufkilometer']]);el('h3','Training im Monatsverlauf',content);const max=Math.max(1,...m.weeks.map(w=>w.seconds));for(const w of m.weeks){el('p',w.label+'. Tag · '+Math.round(w.seconds/60)+' Min.',content);const bar=el('progress','',content);bar.max=max;bar.value=w.seconds;bar.setAttribute('aria-label',w.label+'. Tag: '+Math.round(w.seconds/60)+' Minuten');}el('small','Zeitabschnitte von je sieben Kalendertagen ab Monatsbeginn. Bestätigte Übungswerte sind keine gemessene Maximalleistung. Mehr Trainingszeit bedeutet nicht automatisch bessere Leistung.',content);if(!m.days)el('p','Noch keine erfassten Trainingstage in diesem Monat.',content);}
 render();
 }else if(page==='Trainingskalender'){
 const now=new Date();let month=new Date(now.getFullYear(),now.getMonth(),1), selected=DailyPlan.key(now);
 const content=el('div','');content.className='rc23-calendar';
 function render(){content.replaceChildren();const nav=el('div','',content);nav.className='calendar-nav';
 const prev=el('button','‹',nav);prev.setAttribute('aria-label','Vorheriger Monat');
 el('strong',month.toLocaleDateString('de-DE',{month:'long',year:'numeric'}),nav);
 const next=el('button','›',nav);next.setAttribute('aria-label','Nächster Monat');next.disabled=month.getFullYear()===now.getFullYear()&&month.getMonth()===now.getMonth();
 prev.onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1);selected='';render()};next.onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()+1,1);selected='';render()};
 const reactionRows=read('fitnesslab-football-reaction-v1',[]).filter(r=>r&&Number.isFinite(Date.parse(r.started))).map(r=>({kind:'Reaktionstraining',date:r.started,record:r,detail:Math.round((r.seconds||0)/60)+' Min.',status:r.status==='completed'?'Abgeschlossen':'Abgebrochen'}));const model=CleanEvaluation.calendar([...s.rows,...reactionRows],month.getFullYear(),month.getMonth(),v=>{const d=new Date(v);return Number.isFinite(d.getTime())?DailyPlan.key(d):null});
 const grid=el('div','',content);grid.className='training-calendar';for(const d of ['Mo','Di','Mi','Do','Fr','Sa','So'])el('small',d,grid);for(let i=0;i<model.offset;i++)el('span','',grid);
 const detail=el('section','',content);detail.className='training-day-detail';
 const today=DailyPlan.key(now);
 for(const d of model.days){const b=el('button',String(Number(d.date.slice(-2))),grid);const kinds=new Set(d.rows.map(r=>r.kind==='Fußball'?'B':r.kind==='Lauftraining'?'L':r.kind==='Fitnesstest'?'T':r.kind==='Kombitraining'?'K':r.kind==='Reaktionstraining'?'R':'F'));const complete=d.rows.some(row=>row.kind==='Fußball'||row.kind==='Lauftraining'||row.status==='Abgeschlossen'||row.record?.status==='completed');
  const missed=!complete&&d.date<today&&db.plannedDays?.[d.date]===true;
  if(complete)b.classList.add('calendar-completed');
  if(missed)b.classList.add('calendar-missed');
  if(kinds.size){const dots=el('span','',b);dots.className='calendar-dots';dots.setAttribute('aria-hidden','true');for(const kind of kinds){const dot=el('span','',dots);dot.className='calendar-dot calendar-dot-'+kind;}}
  b.setAttribute('aria-label',d.date+' · '+d.rows.length+' Einträge'+(complete?' · Training abgeschlossen':missed?' · Geplantes Training verpasst':''));b.setAttribute('aria-pressed',String(selected===d.date));b.onclick=()=>{selected=d.date;render()};}
 const legend=el('div','',content);legend.className='calendar-legend';for(const [kind,label] of [['F','Fitness'],['L','Laufen'],['K','Kombi'],['R','Reaktion'],['T','Test']]){const item=el('span','',legend);const dot=el('span','',item);dot.className='calendar-dot calendar-dot-'+kind;el('small',label,item);}content.append(detail);
 const day=model.days.find(d=>d.date===selected);if(day){el('h3',new Intl.DateTimeFormat('de-DE',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(day.date)),detail);if(!day.rows.length)el('p','Kein Training an diesem Tag.',detail);for(const r of day.rows){const tile=el('div','',detail);tile.className='calendar-activity';const line=el('div','',tile);line.className='calendar-activity-line';el('strong',r.kind,line);el('small',r.detail,line);if(r.status)el('small',r.status,tile);const extra=el('details','',tile);el('summary','Details',extra);const rec=r.record||{};
 if(r.kind==='Lauftraining'){
   const data=rec.runData||{};
   const sec=Number.isFinite(data.seconds)?data.seconds:rec.seconds;
   const meters=Number.isFinite(data.meters)?data.meters:rec.meters;
   const avg=Number.isFinite(data.avgSpeedKmh)?data.avgSpeedKmh:(Number.isFinite(sec)&&sec>0&&Number.isFinite(meters)&&meters>20?meters/sec*3.6:null);
   const pace=Number.isFinite(data.paceSecondsPerKm)?data.paceSecondsPerKm:(Number.isFinite(sec)&&sec>0&&Number.isFinite(meters)&&meters>20?sec/(meters/1000):null);
   const max=Number.isFinite(data.maxSpeedKmh)?data.maxSpeedKmh:(Number.isFinite(rec.maxSpeedKmh)?rec.maxSpeedKmh:null);
   const metrics=el('div','',extra);metrics.className='diary-run-metrics';
   const metric=(label,value)=>{const box=el('div','',metrics);el('strong',value,box);el('small',label,box);};
   if(Number.isFinite(sec))metric('Zeit',Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0'));
   if(Number.isFinite(meters))metric('Distanz',(meters/1000).toFixed(2).replace('.',',')+' km');
   if(Number.isFinite(pace)){const m=Math.floor(pace/60),ss=Math.floor(pace%60);metric('Ø Tempo',m+':'+String(ss).padStart(2,'0')+' min/km');}
   if(Number.isFinite(avg))metric('Ø Geschw.',avg.toFixed(1).replace('.',',')+' km/h');
   if(Number.isFinite(max)&&max>0)metric('Max. Geschw.',max.toFixed(1).replace('.',',')+' km/h');
   const route=Array.isArray(data.route)&&data.route.length?data.route:(Array.isArray(rec.points)?rec.points:[]);
   if(route.length&&typeof RouteMap!=='undefined'&&RouteMap.project(route).some(q=>q.join&&q.velocity>0)){
     const routeBox=el('section','',extra);routeBox.className='diary-route';el('h4','Strecke',routeBox);const map=el('div','',routeBox);
     try{RouteMap.mount(map,route,rec.guided?.phasePlan,{colors:true,onlineDefault:true});}catch{map.textContent='Strecke derzeit nicht verfügbar.';}
     const legend=el('div','',routeBox);legend.className='fl-live-pace-legend';legend.innerHTML='<span>Langsam</span><span>Mittel</span><span>Schnell</span><span>Sehr schnell</span>';
   }else el('p','Keine gültige GPS-Strecke gespeichert.',extra);
   if(rec.guided?.ift3015){const x=rec.guided.ift3015;const iftBox=el('section','',extra);iftBox.className='diary-ift';el('h4','30-15 IFT',iftBox);if(x.vift){const prior=CleanEvaluation.ift3015(read('runlab-history',[])).filter(v=>Date.parse(v.date)<=Date.parse(rec.started||r.date));const best=prior.length?Math.max(...prior.map(v=>v.value)):x.vift;stats(iftBox,[[x.vift.toFixed(1).replace('.',',')+' km/h','VIFT'],[String(x.completedStages),'Stufen'],[best.toFixed(1).replace('.',',')+' km/h','Bestwert bis dahin']]);}else el('p','Keine vollständige Stufe abgeschlossen.',iftBox);el('small','VIFT aus dem Signalprotokoll; keine GPS-Linienprüfung.',iftBox);}if(rec.guided?.sprintTraining){const st=rec.guided.sprintTraining;el('p','Sprinttraining: '+st.completedReps+' / '+st.plannedReps+' × '+st.distanceMeters+' m',extra);el('small','Ablaufdaten – keine GPS-Sprintzeitmessung.',extra);}if(rec.guided?.id)el('p','Laufprogramm: '+rec.guided.id,extra);
 }else{
   if(Number.isFinite(rec.seconds))el('p','Dauer: '+Math.floor(rec.seconds/60)+':'+String(Math.floor(rec.seconds%60)).padStart(2,'0')+' Min.',extra);
   for(const a of (Array.isArray(rec.answers)?rec.answers:Array.isArray(rec.steps)?rec.steps:[])){if(a&&a.id)el('p',name(a.id)+(Number.isFinite(a.value)?' · '+a.value+unit(a.id):''),extra);}
   if(!extra.querySelector('p'))el('p','Keine weiteren Details gespeichert.',extra);
 }}}else el('p','Tippe auf einen Tag, um die Einträge zu sehen.',detail);
 }render();
 }else if(page==='Leistungsentwicklung'){

 const footballRuns=s.run.filter(r=>r?.footballAnalysis&&r?.runData?.football);if(footballRuns.length&&window.FootballPerformance){const fs=FootballPerformance.summary(footballRuns);const fc=el('section','');fc.className='card football-progress-card';el('h3','Spiel & Analyse',fc);el('p',fs.count+' aufgezeichnete Fußball-Einheit'+(fs.count===1?'':'en'),fc);const fg=el('div','',fc);fg.className='fa-progress-grid';for(const [v,l] of [[fs.bestMpm===null?'–':fs.bestMpm.toFixed(0)+' m/min','Höchste Laufleistung pro Minute'],[fs.bestHsr===null?'–':Math.round(fs.bestHsr)+' m','Größte schnelle Laufdistanz'],[fs.bestSprints===null?'–':String(fs.bestSprints),'Meiste Sprints'],[FootballPerformance.kind(fs.latest.footballAnalysis.kind),'Letzte Einsatzart']]){const d=el('div','',fg);el('strong',v,d);el('small',l,d)}if(fs.series.length>1)chart(fs.series,'Spiel & Analyse · Laufleistung pro Minute',fc);const latest=el('details','',fc);el('summary','Letzte Fußballanalyse',latest);const perf=el('div','',latest);FootballPerformance.mount(perf,fs.latest);if(window.FootballSpatial){const spatial=el('section','',latest);FootballSpatial.mount(spatial,fs.latest)}for(const r of FootballPerformance.records(footballRuns).reverse()){const item=el('details','',fc);el('summary',new Date(r.started).toLocaleDateString('de-DE')+' · '+FootballPerformance.kind(r.footballAnalysis.kind),item);item.addEventListener('toggle',()=>{if(item.open&&!item.dataset.loaded){item.dataset.loaded='1';const detail=el('div','',item);FootballPerformance.mount(detail,r);if(window.FootballSpatial)FootballSpatial.mount(el('section','',item),r)}})}el('small','Vergleiche am besten ähnlich lange und ähnlich aufgebaute Einheiten.',fc);}const running=el('section','');el('h3','Laufen',running);
 if(s.run.length){stats(running,[[(s.longest/1000).toFixed(2),'Längster Lauf (km)']]);const latest=[...s.run].sort((a,b)=>Date.parse(b.started)-Date.parse(a.started))[0];el('p','Letzter Lauf: '+(latest.meters/1000).toFixed(2)+' km',running);const link=el('button','Laufstrecken ansehen',running);link.onclick=()=>{section='Leistungsentwicklung';page='Lauftraining';draw();root.scrollIntoView?.({block:'start'})};}else el('p','Noch kein abgeschlossener Lauf.',running);
 const iftSeries=CleanEvaluation.ift3015(s.run);if(iftSeries.length){const iftCard=el('section','');iftCard.className='card ift-progress-card';el('h3','30-15 IFT',iftCard);const first=iftSeries[0],last=iftSeries.at(-1),best=iftSeries.reduce((a,b)=>b.value>a.value?b:a,iftSeries[0]);stats(iftCard,[[last.value.toFixed(1).replace('.',',')+' km/h','Aktuelle VIFT'],[best.value.toFixed(1).replace('.',',')+' km/h','Beste VIFT'],[String(iftSeries.length),'IFT-Einheiten']]);if(iftSeries.length>1){chart(iftSeries,'30-15 IFT · VIFT in km/h',iftCard);const delta=last.value-first.value;el('strong',(delta>0?'+':'')+delta.toFixed(1).replace('.',',')+' km/h seit dem ersten gespeicherten IFT',iftCard);}else el('small','Der nächste 30-15 IFT zeigt deine Entwicklung.',iftCard);el('small','VIFT = Geschwindigkeit der letzten vollständig abgeschlossenen Stufe. Die Linienerreichung wird nicht per GPS bewertet.',iftCard);}el('h3','Meine Testwerte');
 const comparisons=FitnessAthleticProfile.developmentAreas(s.test,'standard').flatMap(area=>area.tests);
 const testChoice=el('select','');testChoice.setAttribute('aria-label','Leistungstest für den Verlauf');
 for(const test of comparisons){const option=el('option',test.name,testChoice);option.value=test.id;}
 const testPlot=el('div','');testPlot.className='test-plot-card';
 const drawTest=()=>{
   testPlot.replaceChildren();
   const test=comparisons.find(item=>item.id===testChoice.value);
   if(test.series.length)el('small',test.unit,testPlot).className='test-plot-unit';
   if(test.series.length)chart(test.series,test.name+' · '+test.unit,testPlot);
   if(test.last===null)el('small','Dein erster Test liefert den Startwert.',testPlot);
   else if(test.change===null)el('small','Startwert: '+test.last+' '+test.unit+' · Ein zweiter Test zeigt die Veränderung.',testPlot);
   else el('strong',(test.change>0?'+':'')+test.change+' '+test.unit+' seit dem ersten Test',testPlot);
 };
 testChoice.value=(comparisons.find(test=>test.last!==null)||comparisons[0]).id;
 testChoice.onchange=drawTest;drawTest();
 for(const variant of ['standard','leicht'])for(const area of FitnessAthleticProfile.developmentAreas(s.test,variant))for(const t of area.tests){if(t.last===null)continue;if(variant==='standard'&&comparisons.some(test=>test.id===t.id))continue;const tile=el('div','');tile.className='card';el('strong',t.name+(variant==='leicht'?' (leicht)':''),tile);el('p',t.last+' '+t.unit+(t.change===null?' · Erster Testwert':' · Veränderung seit dem ersten Test: '+(t.change>0?'+':'')+t.change+' '+t.unit),tile);if(t.last===t.max)el('small','Höchstwert dieses Tests erreicht. Deine maximale Leistung wurde nicht gemessen.',tile);}
 const measured=ids.filter(eligible);if(measured.length){const detail=el('details','');el('summary','Übungsentwicklung',detail);const pick=el('select','',detail);pick.setAttribute('aria-label','Übung auswählen');for(const id of measured){const o=el('option',name(id),pick);o.value=id;}const plot=el('div','',detail);const show=()=>{plot.replaceChildren();chart(s.exercises[pick.value],name(pick.value)+unit(pick.value),plot);};pick.onchange=show;show();el('small','Von dir bestätigt, nicht unabhängig gemessen.',detail);}else el('small','Noch keine bestätigten Trainingswerte.');
 }else if(page==='Meilensteine'){const awards=Achievements.awards(DailyPlan.key(new Date()),db.sessions,null,runs,fitness,fitnessExercises,value=>Number.isFinite(Date.parse(value))?DailyPlan.key(new Date(value)):null);el('h3','Deine Auszeichnungen');stats(panel,[[awards.filter(a=>a.earned).length+'/'+awards.length,'Erreichte Meilensteine']]);el('small','Deine Erfolge zählen langfristig. Pausen setzen sie nicht zurück. Erholung gehört zum Training. Gelöschte Trainingsdaten werden nicht berücksichtigt.');const awardGrid=el('div','');awardGrid.className='milestone-grid';for(const award of awards){const tile=el('div','',awardGrid);tile.className='card milestone-tile';awardIcon(tile,award.id,award.earned);el('strong',award.title,tile);el('p',award.description,tile);el('small',award.earned?'Erreicht':'Noch offen',tile);if(award.earned)tile.classList.add('milestone-earned')}const legacy=el('details','');el('summary','Weitere Trainingsstatistik',legacy);for(const m of Achievements.milestones(read('fitnesslab-adaptive-v1',{}).sessions||[],s.run)){el('h3',m.label,legacy);el('p','Erfasst: '+m.value.toFixed(m.label==='Laufkilometer'?1:0),legacy)}}else{
 const views=[['Trainingskalender','Trainingskalender'],['Trainingszeit und Strecke','Monatsauswertung'],['Meine Laufstrecken','Lauftraining']];
 const nav=el('div','');nav.className='compact-stat-nav';const prev=el('button','‹',nav);prev.setAttribute('aria-label','Vorherige Statistik');const open=el('button','',nav);const next=el('button','›',nav);next.setAttribute('aria-label','Nächste Statistik');let index=0;const render=()=>{open.textContent=views[index][0]+' · '+(index+1)+'/3';};const move=d=>{index=(index+d+views.length)%views.length;render();};prev.onclick=()=>move(-1);next.onclick=()=>move(1);open.onclick=()=>{section='Trainingshistorie';page=views[index][1];draw();root.scrollIntoView?.({block:'start'})};let x=null;nav.addEventListener('touchstart',e=>{x=e.touches[0].clientX},{passive:true});nav.addEventListener('touchend',e=>{if(x!==null){const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)move(dx<0?1:-1);}x=null;},{passive:true});render();el('h3','Gespeicherte Einheiten');if(!s.rows.length)el('p','Noch keine Einheiten.');const filter=el('select','');for(const t of ['Alle','Fitness','Laufen','Fußball','Tests'])filter.add(new Option(t,t));const history=el('div','');history.className='history-cards';function historyDraw(){history.replaceChildren();const rows=s.rows.filter(r=>filter.value==='Alle'||(filter.value==='Laufen'?r.kind==='Lauftraining':filter.value==='Fußball'?r.kind==='Fußball':filter.value==='Tests'?r.kind==='Fitnesstest':!['Lauftraining','Fußball','Fitnesstest'].includes(r.kind)));if(!rows.length)el('p','Keine passenden Einheiten.',history);let last='';for(const r of rows){const day=new Date(r.date).toLocaleDateString('de-DE');if(day!==last){el('h3',day,history);last=day}const d=el('div','',history);d.className='card history-entry';el('strong',r.kind,d);el('p',r.detail,d);if(r.status)el('small',r.status,d);}}filter.onchange=historyDraw;historyDraw()}if(backButton)backButton.parentElement.append(backButton)}window.openFitnessTestProgress=()=>{
  document.querySelector('[data-tab="development"]').click();
  page='Leistungsentwicklung';section='';draw();root.scrollIntoView?.({block:'start'});
};
document.querySelector('[data-tab="development"]').addEventListener('click',()=>{page='';section='';draw()});window.addEventListener('focus',draw);window.addEventListener('fitness-adaptive-saved',draw);draw()})();
