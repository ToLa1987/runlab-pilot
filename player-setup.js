'use strict';
const PlayerSetup=(()=>{
 const key='fitnesslab-player-setup-v1', weekKey='fitnesslab-football-week', nameKey='runlab-player';
 const validWeek=w=>Array.isArray(w)&&w.length===7&&w.every(x=>['free','team','match'].includes(x));
 function read(s){try{let week;try{week=JSON.parse(s.getItem(weekKey))}catch{}return {name:(s.getItem(nameKey)||'').slice(0,60),week:validWeek(week)?week:Array(7).fill('free'),complete:s.getItem(key)==='1'}}catch{return {name:'',week:Array(7).fill('free'),complete:false}}}
 function save(s,name,week){if(typeof name!=='string'||name.trim().length>60||!validWeek(week))return false;const pairs=[[nameKey,name.trim()],[weekKey,JSON.stringify(week)],[key,'1']];let old=[],changed=0;try{old=pairs.map(([k])=>s.getItem(k));for(const [k,v] of pairs){s.setItem(k,v);changed++}return true}catch{for(let i=changed-1;i>=0;i--)try{if(old[i]===null)s.removeItem(pairs[i][0]);else s.setItem(pairs[i][0],old[i])}catch{}return false}}
 return {key,read,save,validWeek};
})();
if(typeof module!=='undefined')module.exports=PlayerSetup;
if(typeof window!=='undefined')(()=>{
 const player=document.getElementById('player'), parent=player.parentElement;
 const edit=document.createElement('button');edit.type='button';edit.textContent='Name und Fußballwoche ändern';parent.append(edit);
 const dialog=document.createElement('dialog');dialog.className='player-setup';dialog.setAttribute('aria-labelledby','setup-title');document.body.append(dialog);
 dialog.innerHTML='<form><h2 id="setup-title">Willkommen bei Fitness-Lab</h2><p>Deine Angaben helfen bei der Trainingsplanung. Alles bleibt auf diesem Gerät.</p><label>Vorname (freiwillig)<input maxlength="60" autocomplete="given-name"></label><h3>Deine normale Fußballwoche</h3><p>Wähle pro Tag, was normalerweise ansteht. Bei wechselnden Spieltagen kannst du die Tage frei lassen.</p><div class="setup-days"></div><p>Du kannst deine Angaben später im Profil ändern.</p><p role="status"></p><button type="submit">Speichern und starten</button><button type="button" class="setup-cancel">Abbrechen</button></form>';
 const form=dialog.querySelector('form'),input=dialog.querySelector('input'),status=dialog.querySelector('[role=status]'),cancel=dialog.querySelector('.setup-cancel');
 const selects=['Mo','Di','Mi','Do','Fr','Sa','So'].map(day=>{const label=document.createElement('label'),select=document.createElement('select');label.textContent=day;for(const [v,t] of [['free','Kein Fußball / wechselnd'],['team','Vereinstraining'],['match','Spieltag']])select.add(new Option(t,v));label.append(select);dialog.querySelector('.setup-days').append(label);return select});
 let first=false;
 function open(initial){if(dialog.open||state!=='idle'||window.fitnessBusy?.())return;first=initial;const p=PlayerSetup.read(localStorage);input.value=p.name;selects.forEach((s,i)=>s.value=p.week[i]);dialog.querySelector('h2').textContent=initial?'Willkommen bei Fitness-Lab':'Deine persönlichen Daten';cancel.hidden=initial;status.textContent='';dialog.showModal()}
 edit.onclick=()=>open(false);cancel.onclick=()=>dialog.close();dialog.addEventListener('cancel',e=>{if(first)e.preventDefault()});
 form.onsubmit=e=>{e.preventDefault();if(!PlayerSetup.save(localStorage,input.value,selects.map(s=>s.value))){status.textContent='Speichern fehlgeschlagen. Bitte erneut versuchen.';return}player.value=input.value.trim();dialog.close();window.dispatchEvent(new Event('football-week-saved'));document.querySelector('[data-tab="home"]').click()};
 function initial(){if(PlayerSetup.read(localStorage).complete)return;if(document.getElementById('fl-intro')?.hidden===false){setTimeout(initial,250);return}open(true)}
 initial();
})();
