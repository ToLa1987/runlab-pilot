'use strict';
const PlayerSetup=(()=>{
 const key='fitnesslab-player-setup-v1', weekKey='fitnesslab-football-week', nameKey='runlab-player';
 const validWeek=w=>Array.isArray(w)&&w.length===7&&w.every(x=>['free','team','match'].includes(x));
 function read(s){try{let week;try{week=JSON.parse(s.getItem(weekKey))}catch{}return {name:(s.getItem(nameKey)||'').slice(0,60),week:validWeek(week)?week:Array(7).fill('free'),complete:s.getItem(key)==='1'}}catch{return {name:'',week:Array(7).fill('free'),complete:false}}}
 function save(s,name,week){if(typeof name!=='string'||name.trim().length>60||!validWeek(week))return false;const pairs=[[nameKey,name.trim()],[weekKey,JSON.stringify(week)],[key,'1']];let old=[],changed=0;try{old=pairs.map(([k])=>s.getItem(k));for(const [k,v] of pairs){s.setItem(k,v);changed++}return true}catch{for(let i=changed-1;i>=0;i--)try{if(old[i]===null)s.removeItem(pairs[i][0]);else s.setItem(pairs[i][0],old[i])}catch{}return false}}
 function toggleDay(week,i,kind){if(!validWeek(week)||!Number.isInteger(i)||i<0||i>6||!["team","match"].includes(kind))return week;return week.map((v,j)=>j===i?(v===kind?"free":kind):v)}
 return {key,read,save,validWeek,toggleDay};
})();
if(typeof module!=='undefined')module.exports=PlayerSetup;
if(typeof window!=='undefined')(()=>{
 const player=document.getElementById('player'), parent=player.parentElement;
 const edit=document.createElement('button');edit.type='button';edit.textContent='Profildaten ändern';parent.append(edit);
 player.hidden=true;document.querySelector('label[for=player]').hidden=true;document.getElementById('savePlayer').hidden=true;
 const summary=document.createElement('p');summary.className='profile-personal-summary';parent.insertBefore(summary,edit);
 function refreshSummary(){const p=PlayerSetup.read(localStorage);const days=['Mo','Di','Mi','Do','Fr','Sa','So'];const list=kind=>days.filter((_,i)=>p.week[i]===kind).join(', ')||'Nicht angegeben';summary.textContent=`${p.name||'Kein Vorname angegeben'}\nVereinstraining: ${list('team')}\nSpieltag: ${list('match')}`;}
 refreshSummary();window.addEventListener('football-week-saved',refreshSummary);document.querySelector('[data-tab=profile]').addEventListener('click',refreshSummary);
 const dialog=document.createElement('dialog');dialog.className='player-setup';dialog.setAttribute('aria-labelledby','setup-title');document.body.append(dialog);
 dialog.innerHTML='<form><h2 id="setup-title">Willkommen bei Fitness-Lab</h2><p>Deine Angaben helfen bei der Trainingsplanung. Alles bleibt auf diesem Gerät.</p><label>Vorname (freiwillig)<input maxlength="60" autocomplete="given-name"></label><div class="setup-days"></div><p>Bei wechselnden Spieltagen lass die Spieltage frei. Pro Tag gilt eine Auswahl; die zuletzt gewählte gilt.</p><p>Du kannst deine Angaben später im Profil ändern.</p><p role="status"></p><button type="submit">Speichern und starten</button><button type="button" class="setup-cancel">Abbrechen</button></form>';
 const form=dialog.querySelector('form'),input=dialog.querySelector('input'),status=dialog.querySelector('[role=status]'),cancel=dialog.querySelector('.setup-cancel');
 let week=Array(7).fill('free');const buttons=[];
 for(const [kind,title] of [['team','Wann hast du Vereinstraining?'],['match','Wann hast du normalerweise ein Spiel?']]){const group=document.createElement('section'),heading=document.createElement('h3'),row=document.createElement('div');heading.textContent=title;row.className='setup-week-row';row.setAttribute('role','group');row.setAttribute('aria-label',title);group.append(heading,row);dialog.querySelector('.setup-days').append(group);['Mo','Di','Mi','Do','Fr','Sa','So'].forEach((day,i)=>{const b=document.createElement('button');b.type='button';b.textContent=day;b.onclick=()=>{week=PlayerSetup.toggleDay(week,i,kind);renderWeek()};row.append(b);buttons.push({b,i,kind})})}
 function renderWeek(){for(const {b,i,kind} of buttons)b.setAttribute('aria-pressed',String(week[i]===kind))}
 let first=false;
 function open(initial){if(dialog.open||state!=='idle'||window.fitnessBusy?.())return;first=initial;const p=PlayerSetup.read(localStorage);input.value=p.name;week=p.week.slice();renderWeek();dialog.querySelector('h2').textContent=initial?'Willkommen bei Fitness-Lab':'Profildaten';cancel.hidden=initial;form.querySelector('[type=submit]').textContent=initial?'Speichern und starten':'Speichern';status.textContent='';dialog.showModal()}
 edit.onclick=()=>open(false);cancel.onclick=()=>dialog.close();dialog.addEventListener('cancel',e=>{if(first)e.preventDefault()});
 form.onsubmit=e=>{e.preventDefault();if(!PlayerSetup.save(localStorage,input.value,week)){status.textContent='Speichern fehlgeschlagen. Bitte erneut versuchen.';return}player.value=input.value.trim();dialog.close();window.dispatchEvent(new Event('football-week-saved'));if(first)document.querySelector('[data-tab="home"]').click();else edit.focus()};
 function initial(){if(PlayerSetup.read(localStorage).complete)return;if(document.getElementById('fl-intro')?.hidden===false){setTimeout(initial,250);return}open(true)}
 initial();
})();
