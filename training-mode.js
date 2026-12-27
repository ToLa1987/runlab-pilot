(function(root){
 const clock=seconds=>{const n=Math.max(0,Math.ceil(Number(seconds)||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
 function confirmEnd(action){
  if(document.querySelector('dialog.training-dialog[open]')?.open)return;
  const d=document.createElement('dialog');d.className='training-dialog';d.setAttribute('aria-label','Training beenden');
  const h=document.createElement('h2');h.textContent='Training beenden?';
  const p=document.createElement('p');p.textContent='Dein bisheriger Trainingsstand wird gespeichert.';p.className='training-dialog-copy';
  const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Weiter trainieren';cancel.className='local-primary training-dialog-continue';
  const end=document.createElement('button');end.type='button';end.textContent='Training beenden';end.className='local-quiet training-dialog-end';
  d.append(h,p,cancel,end);document.body.append(d);d.addEventListener('close',()=>d.remove());cancel.onclick=()=>d.close();end.onclick=()=>{if(!d.open)return;d.close();action()};d.showModal();cancel.focus();
 }

 function confirmSafety(message,action){
  if(document.querySelector('dialog.training-dialog[open]')?.open)return;
  const d=document.createElement('dialog');d.className='training-dialog training-safety-dialog';d.setAttribute('aria-label','Vor dem Training');
  const h=document.createElement('h2');h.textContent='Vor dem Training';
  const p=document.createElement('p');p.className='training-dialog-copy';p.textContent=message;
  const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Zurück';cancel.className='local-quiet training-dialog-end';
  const start=document.createElement('button');start.type='button';start.textContent='Bestätigen & starten';start.className='local-primary training-dialog-continue';
  d.append(h,p,cancel,start);document.body.append(d);d.addEventListener('close',()=>d.remove());cancel.onclick=()=>d.close();start.onclick=()=>{if(!d.open)return;d.close();action()};d.showModal();cancel.focus();
 }
 const isFocusPhase=phase=>['warmup','exercise','rest','cooldown'].includes(phase);
 const api={clock,confirmEnd,confirmSafety,isFocusPhase};if(typeof module!=='undefined')module.exports=api;root.TrainingMode=api;
 if(typeof document==='undefined')return;
 const update=()=>{const active=isFocusPhase(document.getElementById('adaptive-home')?.dataset.screen)&&!document.getElementById('home')?.hidden;document.body.classList.toggle('fitness-focus',active);document.body.classList.toggle('guided-focus',typeof state!=='undefined'&&state!=='idle'&&!!guidedProgram);};
 setInterval(update,150);update();
})(typeof window==='undefined'?globalThis:window);
