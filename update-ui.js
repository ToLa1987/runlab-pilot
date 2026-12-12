(()=>{
 const version=document.querySelector('meta[name="fitnesslab-version"]').content;const badge=document.getElementById('app-version');if(badge)badge.textContent='V'+version;
 const sw=navigator.serviceWorker,anchor=document.getElementById('profile');
 if(!anchor)return;
 const panel=document.createElement('section');panel.className='card app-update-panel';panel.id='app-updates';
 const title=document.createElement('h3');title.textContent='App & Updates';const installed=document.createElement('p');installed.textContent='Installierte Version: V'+version;
 const status=document.createElement('p');status.setAttribute('role','status');status.textContent='Automatische Updates aktiv.';
 const button=document.createElement('button');button.type='button';button.textContent='Nach Updates suchen';panel.append(title,installed,status,button);const destination=document.getElementById('profile-update-section');if(destination)destination.append(panel);else {panel.hidden=true;anchor.append(panel);}
 if(!sw){status.textContent='Updates werden von diesem Browser nicht unterstützt.';button.disabled=true;return;}
 let activationTimer;let reg,checking=false,activating=false,reloadPending=false,lastCheck=0,hadController=!!sw.controller;
 const busy=()=>typeof state==='undefined'||state!=='idle'||!!window.fitnessBusy?.();
 const safe=()=>!busy()&&!document.hidden&&!document.querySelector('dialog[open]');
 const overlay=document.createElement('div');overlay.hidden=true;overlay.setAttribute('role','status');overlay.textContent='Fitness-Lab wird aktualisiert …';overlay.style.cssText='position:fixed;inset:0;z-index:99999;background:#174b78;color:white;place-items:center;text-align:center;padding:24px;display:none;';document.body.append(overlay);
 function lock(on){overlay.hidden=!on;overlay.style.display=on?'grid':'none';for(const el of document.querySelectorAll('main,nav'))el.inert=on;}
 function apply(){if(!safe())return;if(reloadPending){reloadPending=false;lock(true);location.reload();return;}if(!reg?.waiting||activating||!sw.controller)return;
 activating=true;lock(true);const ch=new MessageChannel();const timer=activationTimer=setTimeout(()=>{ch.port1.close();activating=false;lock(false);status.textContent='Update wartet. Erneute Prüfung folgt.';},8000);
 ch.port1.onmessage=e=>{ch.port1.close();if(e.data?.accepted){status.textContent='Update aktiviert – Neustart folgt.';return;}if(!e.data?.accepted){clearTimeout(timer);activating=false;lock(false);status.textContent='Update bereit. Schließe weitere Fitness-Lab-Ansichten in Safari und auf dem Home-Bildschirm. Öffne anschließend nur eine Ansicht.';}};
 try{reg.waiting.postMessage('activate-update',[ch.port2]);}catch{clearTimeout(timer);activating=false;lock(false);ch.port1.close();}}
 function watch(){if(reg?.waiting){status.textContent=busy()?'Update bereit – nach dem Training.':'Update bereit.';apply();}}
 async function check(manual=false){if(checking||(!manual&&Date.now()-lastCheck<30000))return;if(navigator.onLine===false){status.textContent='Offline – bisherige Version bleibt verfügbar.';return;}checking=true;lastCheck=Date.now();button.disabled=true;try{reg=await sw.register('./sw.js',{updateViaCache:'none'});reg.onupdatefound=()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')watch();});};await reg.update();status.textContent=reg.installing?'Update wird geladen …':'Updateprüfung abgeschlossen. Geladene Version: V'+version;watch();}catch{status.textContent='Updateprüfung momentan nicht möglich. Bisherige Version bleibt verfügbar.';}finally{checking=false;button.disabled=false;}}
 sw.addEventListener('controllerchange',()=>{clearTimeout(activationTimer);if(!hadController){hadController=true;return;}reloadPending=true;apply();});
 button.onclick=()=>check(true);window.addEventListener('online',()=>check(true));window.addEventListener('pageshow',()=>check(true));document.addEventListener('visibilitychange',()=>{if(!document.hidden){check(true);apply();}});setInterval(()=>{apply();if(!document.hidden)check();},30000);setInterval(apply,1000);check(true);
})();
