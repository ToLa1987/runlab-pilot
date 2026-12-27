/* Shared result presentation; persistence remains owned by each training flow. */
(function(global){
  function trophy(add,parent,completed){
    if(completed!==true)return;
    const badge=add('span','',parent);badge.className='result-trophy';badge.setAttribute('aria-hidden','true');
    badge.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8v7a4 4 0 0 1-8 0zM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 14v5m-4 2h8m-6-2h4"/></svg>';
    return badge;
  }
  function motivation(completed){
    let name='';try{name=(global.localStorage?.getItem('runlab-player')||'').trim().slice(0,60);}catch{}
    return completed===true?(name?'Stark gemacht, '+name+'!':'Stark gemacht!'):(name?name+', bleib dran!':'Bleib dran!');
  }
  function header(add,parent,title,statusText="",completed=false){
    parent.classList?.add('shared-result-surface');
    const mark=add('img','',parent);mark.className='result-crest';mark.src='tvk-wappen.png';mark.alt='';
    const heading=add('h2',title,parent);heading.tabIndex=-1;
    const status=add('p',statusText,parent);status.setAttribute('role','status');status.hidden=!statusText||/^Ergebnis gespeichert\.?$/i.test(statusText.trim());const message=add('p',motivation(completed),parent);message.className='result-motivation';return heading;
  }
  function metrics(add,parent,rows,{showUnavailable=false}={}){
    rows=(rows||[]).filter(row=>Array.isArray(row)&&row[1]!=null&&(typeof row[1]!=="number"||Number.isFinite(row[1]))&&String(row[1]).trim()!==""&&(showUnavailable||String(row[1]).trim()!=="–"));
    if(!rows.length)return null;
    const grid=add("section","",parent);grid.className="shared-result-metrics daily-result-metrics run-result-values";
    for(const [label,value] of rows){const cell=add("div","",grid);const copy=add("div","",cell);copy.className="fl-metric-copy";const parts=String(value).match(/^(.*?)\s+(km\/h|min\/km|km|Min\.)$/);add("strong",parts?parts[1]:value,copy);add("span",label.replace("Ø Lauftempo","Ø Tempo").replace("Ø Geschwindigkeit","Ø Geschw."),copy);const clock=/^\d+:\d{2}$/.test(String(parts?parts[1]:value))&&/(?:zeit|dauer)/i.test(label)&&(!parts||parts[2]==='Min.');const unit=clock?'min:s':parts?parts[2]:/laufzeit/i.test(label)?"Min.":/tempo/i.test(label)?"min/km":/geschwindigkeit/i.test(label)?"km/h":/distanz/i.test(label)?"km":"";if(unit)add("small",unit,copy);const icon=add('span','',cell);icon.className='result-metric-icon';icon.setAttribute('aria-hidden','true');const paths=/zeit|dauer/i.test(label)?'M12 8v5l3 2M9 2h6M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16':/distanz/i.test(label)?'M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6':/tempo|geschwindigkeit/i.test(label)?'M4 17a8 8 0 1 1 16 0M12 13l4-5':/wiederholung/i.test(label)?'M4 11a8 8 0 0 1 14-5l2 3M20 3v6h-6M20 13a8 8 0 0 1-14 5l-2-3M4 21v-6h6':'M5 19v-5m7 5V9m7 10V4';const sourceId=/laufzeit/i.test(label)?'time':/distanz/i.test(label)?'dist':/tempo/i.test(label)?'pace':/geschwindigkeit/i.test(label)?'speed':null;const original=sourceId&&global.document?.getElementById(sourceId)?.closest('.tile')?.querySelector('.live-metric-icon');icon.innerHTML=/tempo/i.test(label)?'<img src="tempo-runner-icon.svg" alt="">':'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths+'"/></svg>';if(original)icon.replaceChildren(original.cloneNode(true));}
    return grid;
  }
  function adaptiveRows(record,single,clock){
    const answers=(record.answers||[]).filter(a=>a.confirmed===true&&a.feedback==='right');
    const counted=answers.filter(a=>Number.isInteger(a.guidedRepetitions)&&a.guidedRepetitions>=0);
    return [['Aktive Trainingszeit',clock(record.seconds)],[single?'Sätze':'Übungen',single?answers.length:record.done],['Geführte Wiederholungen',counted.length?counted.reduce((n,a)=>n+a.guidedRepetitions,0):null],['Abschlussquote',record.total>0?Math.round(100*record.done/record.total)+' %':null]];
  }
  const groupLabels=["Oberkörper","Beine","Rumpf","Koordination","Mobilität","Stabilität","Regeneration","Explosivität","Laufen"];
  function circuitDistribution(add,parent,steps,groupOf){
    return distribution(add,parent,(steps||[]).filter(s=>s.id&&!s.skipped).map(s=>({id:s.id,confirmed:true,feedback:"right"})),groupOf,groupLabels);
  }
  function comboDistribution(add,parent,combo){
    const groups=combo?.fitnessGroups;
    if(!Array.isArray(groups)||groups.length!==combo.exercises||!groups.every(g=>Number.isInteger(g)&&groupLabels[g]))return null;
    return distribution(add,parent,groups.map(id=>({id,confirmed:true,feedback:"right"})),id=>id,groupLabels);
  }
  function distribution(add,parent,answers,groupOf,labels){
    const counts=new Map();for(const a of answers||[]){if(a.confirmed!==true||a.feedback!=='right')continue;const g=groupOf(a.id);if(!labels[g])continue;counts.set(g,(counts.get(g)||0)+1);}
    const total=[...counts.values()].reduce((a,b)=>a+b,0);if(!total)return null;
    const section=add('section','',parent);section.className='result-distribution';add('h3','Trainingsverteilung',section);add('p','Anteil abgeschlossener Übungen',section);
    for(const [g,n] of counts){const row=add('div','',section);add('span',labels[g]+' · '+Math.round(n/total*100)+' %',row);const bar=add('progress','',row);bar.max=total;bar.value=n;bar.setAttribute('aria-label',labels[g]);}return section;
  }
  function action(add,parent,handler,existing){const button=existing||add("button","Zur Startseite",parent);button.textContent="Zur Startseite";button.type="button";button.className="shared-result-action local-primary";button.onclick=handler;if(typeof button.insertAdjacentHTML==='function')button.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/></svg>');return button;}
  function celebrate(add,parent,onReveal){
    if(global.matchMedia?.('(prefers-reduced-motion: reduce)').matches){onReveal();return;}
    const host=global.document?.body && parent.tagName!=='DIALOG' && !parent.closest?.('dialog[open]') ? global.document.body : parent;
    const overlay=add('div','',host);overlay.className='daily-celebration';overlay.setAttribute('role','status');overlay.setAttribute('aria-label','Ergebnis wird angezeigt');
    const emblem=add('img','',overlay);emblem.src='tvk-wappen.png';emblem.alt='';
    let finished=false;const reveal=()=>{if(finished)return;finished=true;overlay.remove();onReveal();};
    emblem.addEventListener('animationend',reveal,{once:true});setTimeout(reveal,1580);
  }
  function measurement(title,rows,statusText){
    const dialog=document.createElement('dialog');dialog.className='shared-measurement-result';
    const add=(tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};
    const heading=header(add,dialog,title,statusText,true);metrics(add,dialog,rows);
    const close=()=>{dialog.close();dialog.remove();document.querySelector('[data-tab=home]')?.click();window.scrollTo?.(0,0);};
    action(add,dialog,close);dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
    document.body.append(dialog);dialog.showModal();celebrate(add,dialog,()=>heading.focus());
  }
  global.FitnessResultUI={header,metrics,action,celebrate,measurement,trophy,motivation,adaptiveRows,distribution,circuitDistribution,comboDistribution};
})(globalThis);
