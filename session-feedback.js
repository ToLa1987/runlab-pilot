(function(root){
 const labels=['Sehr leicht','Leicht','Genau richtig','Schwer','Sehr schwer'];
 const valid=v=>Number.isInteger(v)&&v>=1&&v<=5;
 const label=v=>valid(v)?labels[v-1]:'';
 function set(record,value,persist){if(!record||!valid(value))return false;const old=record.sessionEffort;record.sessionEffort=value;try{if(persist()===true)return true}catch{}if(old===undefined)delete record.sessionEffort;else record.sessionEffort=old;return false;}
 function mount(parent,record,persist,onComplete){
 const panel=document.createElement('section');panel.className='card session-feedback';
 const h=document.createElement('h3');h.textContent='Wie war dein Training?';
 const note=document.createElement('p');note.textContent='Hilf deinem SmartCoach, dich besser einzuschätzen.';
 const group=document.createElement('div');group.setAttribute('role','group');group.setAttribute('aria-label','Empfundene Belastung');
 const status=document.createElement('p');status.setAttribute('role','status');
 let selected=valid(record?.sessionEffort)?record.sessionEffort:null;
 const next=document.createElement('button');next.type='button';next.className='effort-next';next.textContent='Weiter';
 const buttons=labels.map((text,i)=>{const b=document.createElement('button');b.type='button';b.className='effort-option effort-level-'+(i+1);const num=document.createElement('span');num.className='effort-number';num.textContent=String(i+1);const name=document.createElement('span');name.className='effort-label';name.textContent=text;const bars=document.createElement('span');bars.className='effort-bars';bars.setAttribute('aria-hidden','true');for(let j=0;j<5;j++){const bar=document.createElement('i');bar.className=j<=i?'filled':'';bars.append(bar)}b.append(num,name,bars);b.onclick=()=>{selected=i+1;status.textContent='';refresh()};group.append(b);return b});
 function refresh(){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(selected===i+1)));next.disabled=!valid(selected)}
 next.onclick=()=>{if(!valid(selected))return;const ok=set(record,selected,persist);status.textContent=ok?'Rückmeldung gespeichert.':'Speicherung fehlgeschlagen. Bitte erneut versuchen.';if(ok&&typeof onComplete==='function')onComplete()};
 const privacy=document.createElement('p');privacy.className='effort-privacy';privacy.textContent='Freiwillig · Deine Rückmeldung bleibt auf diesem Gerät.';
 refresh();panel.append(h,note,group,status,next,privacy);parent.append(panel);return panel;}
 function prompt(record,persist,done,host){const panel=host||document.createElement('dialog');if(!host){panel.className='shared-measurement-result';panel.id='session-effort-dialog';document.body.append(panel);}else panel.replaceChildren();panel.classList.add('effort-screen');let finished=false;const finish=()=>{if(finished)return;finished=true;if(!host){panel.close();panel.remove();}done();};mount(panel,record,persist,finish);const skip=document.createElement('button');skip.type='button';skip.textContent='Überspringen';skip.className='local-quiet effort-skip';skip.onclick=finish;panel.append(skip);if(!host){panel.addEventListener('cancel',e=>{e.preventDefault();finish();});panel.showModal();}panel.querySelector('h3')?.setAttribute('tabindex','-1');panel.querySelector('h3')?.focus();} const api={valid,label,set,mount,prompt};if(typeof module!=='undefined')module.exports=api;else root.SessionFeedback=api;
})(globalThis);
