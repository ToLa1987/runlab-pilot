(function(root){
 // Register only reviewed, locally packaged MP4/WebM files here.
 const catalog=Object.freeze({"FIT-015":"fitness/animations/FIT-015.mp4"});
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
