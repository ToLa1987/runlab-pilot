(function(root){
 const clock=seconds=>{const n=Math.max(0,Math.ceil(Number(seconds)||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
 function confirmEnd(action){
  const d=document.createElement('dialog');d.className='training-dialog';d.setAttribute('aria-label','Training beenden');
  const h=document.createElement('h2');h.textContent='Training beenden?';
  const p=document.createElement('p');p.textContent='Dein bisheriger Trainingsstand wird gespeichert.';
  const cancel=document.createElement('button');cancel.textContent='Weiter trainieren';cancel.className='local-primary';
  const end=document.createElement('button');end.textContent='Training beenden';end.className='local-quiet';
  d.append(h,p,cancel,end);document.body.append(d);d.addEventListener('close',()=>d.remove());cancel.onclick=()=>d.close();end.onclick=()=>{d.close();action()};d.showModal();cancel.focus();
 }
 const isFocusPhase=phase=>['warmup','exercise','rest','cooldown'].includes(phase);
 const api={clock,confirmEnd,isFocusPhase};if(typeof module!=='undefined')module.exports=api;root.TrainingMode=api;
 if(typeof document==='undefined')return;
 const update=()=>{const active=isFocusPhase(document.getElementById('adaptive-home')?.dataset.screen)&&!document.getElementById('home')?.hidden;document.body.classList.toggle('fitness-focus',active);document.body.classList.toggle('guided-focus',typeof state!=='undefined'&&state!=='idle'&&!!guidedProgram);};
 setInterval(update,150);update();
})(typeof window==='undefined'?globalThis:window);
