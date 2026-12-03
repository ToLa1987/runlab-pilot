(function(root){
 // Register only reviewed, locally packaged MP4/WebM files here.
 const catalog=Object.freeze({"FIT-001":"fitness/animations/FIT-001.mp4","FIT-002":"fitness/animations/FIT-002.mp4","FIT-003":"fitness/animations/FIT-003.mp4","FIT-004":"fitness/animations/FIT-004.mp4","FIT-005":"fitness/animations/FIT-005.mp4","FIT-006":"fitness/animations/FIT-006.mp4","FIT-007":"fitness/animations/FIT-007.mp4","FIT-008":"fitness/animations/FIT-008.mp4","FIT-009":"fitness/animations/FIT-009.mp4","FIT-010":"fitness/animations/FIT-010.mp4","FIT-011":"fitness/animations/FIT-011.mp4","FIT-012":"fitness/animations/FIT-012.mp4","FIT-013":"fitness/animations/FIT-013.mp4","FIT-014":"fitness/animations/FIT-014.mp4","FIT-015":"fitness/animations/FIT-015.mp4","FIT-016":"fitness/animations/FIT-016.mp4","FIT-017":"fitness/animations/FIT-017.mp4","FIT-018":"fitness/animations/FIT-018.mp4","FIT-019":"fitness/animations/FIT-019.mp4","FIT-020":"fitness/animations/FIT-020.mp4","FIT-021":"fitness/animations/FIT-021.mp4","FIT-022":"fitness/animations/FIT-022.mp4","FIT-023":"fitness/animations/FIT-023.mp4","FIT-024":"fitness/animations/FIT-024.mp4","FIT-025":"fitness/animations/FIT-025.mp4","FIT-026":"fitness/animations/FIT-026.mp4","FIT-027":"fitness/animations/FIT-027.mp4","FIT-028":"fitness/animations/FIT-028.mp4","FIT-029":"fitness/animations/FIT-029.mp4","FIT-030":"fitness/animations/FIT-030.mp4","FIT-031":"fitness/animations/FIT-031.mp4","FIT-032":"fitness/animations/FIT-032.mp4","FIT-033":"fitness/animations/FIT-033.mp4","FIT-034":"fitness/animations/FIT-034.mp4","FIT-035":"fitness/animations/FIT-035.mp4","FIT-036":"fitness/animations/FIT-036.mp4","FIT-037":"fitness/animations/FIT-037.mp4","FIT-038":"fitness/animations/FIT-038.mp4","FIT-039":"fitness/animations/FIT-039.mp4","FIT-040":"fitness/animations/FIT-040.mp4"});
 function valid(id,path){return /^FIT-(00[1-9]|0[1-9][0-9]|1[01][0-9]|120)$/.test(id)&&typeof path==='string'&&new RegExp('^fitness/animations/'+id+'\\.(mp4|webm)$').test(path);}
 function get(id){const path=catalog[id];return valid(id,path)?path:null;}
 function mount(container,id,img,zoom){
  const path=get(id);if(!path)return false;
  const doc=container.ownerDocument,video=doc.createElement('video');
  video.loop=true;video.muted=true;video.defaultMuted=true;video.playsInline=true;video.controls=true;video.preload='metadata';video.setAttribute('aria-label','Bewegungsdemonstration');video.className='exercise-animation';
  const enlarge=doc.createElement('button');enlarge.type='button';enlarge.textContent='Animation vergrößern';enlarge.className='exercise-zoom';
  const dialog=doc.createElement('dialog');dialog.className='exercise-media-dialog';dialog.setAttribute('aria-label','Bewegungsdemonstration vergrößert');
  const close=doc.createElement('button');close.type='button';close.textContent='Schließen';dialog.append(close);container.append(video,enlarge,dialog);
  const toggle=doc.createElement('button'),speed=doc.createElement('button');
  for(const button of [toggle,speed]){button.type='button';button.className='exercise-zoom';}
  toggle.textContent='Bewegungsablauf ansehen';speed.textContent='Zeitlupe (0,5×)';
  speed.setAttribute('aria-pressed','false');
  container.append(toggle,speed);video.hidden=true;enlarge.hidden=true;speed.hidden=true;toggle.disabled=true;
  let failed=false,showing=false;
  function restore(){if(!failed&&enlarge.parentNode===container)container.insertBefore(video,enlarge);}
  function show(animation){showing=animation;img.hidden=animation;zoom.hidden=animation;video.hidden=!animation;enlarge.hidden=!animation;speed.hidden=!animation;toggle.textContent=animation?'Übungsbild ansehen':'Bewegungsablauf ansehen';if(animation)video.play().catch(()=>{});else video.pause();}
  toggle.onclick=()=>show(!showing);
  speed.onclick=()=>{const slow=video.playbackRate!==0.5;video.playbackRate=slow?0.5:1;speed.textContent=slow?'Normaltempo (1×)':'Zeitlupe (0,5×)';speed.setAttribute('aria-pressed',String(slow));};
  close.onclick=()=>dialog.close();dialog.addEventListener('close',restore);
  enlarge.onclick=()=>{if(!dialog.showModal||dialog.open)return;dialog.append(video);try{dialog.showModal();}catch(e){restore();}};
  const fallback=()=>{failed=true;video.pause();if(dialog.open)dialog.close();for(const node of [video,enlarge,dialog,toggle,speed])node.remove();img.hidden=false;zoom.hidden=false;};
  video.addEventListener('error',fallback,{once:true});video.addEventListener('loadeddata',()=>{toggle.disabled=false;},{once:true});
  video.src=path;return true;
 }
 const api={get,valid,mount};root.ExerciseMedia=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
