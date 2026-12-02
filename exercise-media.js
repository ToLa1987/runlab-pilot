(function(root){
 // Register only reviewed, locally packaged MP4/WebM files here.
 const catalog=Object.freeze({'FIT-015':'fitness/animations/FIT-015.mp4'});
 function valid(id,path){return /^FIT-(00[1-9]|0[1-9][0-9]|1[01][0-9]|120)$/.test(id)&&typeof path==='string'&&new RegExp('^fitness/animations/'+id+'\\.(mp4|webm)$').test(path);}
 function get(id){const path=catalog[id];return valid(id,path)?path:null;}
 function mount(container,id,img,zoom){
  const path=get(id);if(!path)return false;
  const doc=container.ownerDocument,video=doc.createElement('video');
  video.loop=true;video.muted=true;video.defaultMuted=true;video.playsInline=true;video.controls=true;video.preload='metadata';video.setAttribute('aria-label','Bewegungsdemonstration');video.className='exercise-animation';
  const enlarge=doc.createElement('button');enlarge.type='button';enlarge.textContent='Animation vergrößern';enlarge.className='exercise-zoom';
  const dialog=doc.createElement('dialog');dialog.className='exercise-media-dialog';dialog.setAttribute('aria-label','Bewegungsdemonstration vergrößert');
  const close=doc.createElement('button');close.type='button';close.textContent='Schließen';dialog.append(close);container.append(video,enlarge,dialog);
  let failed=false;
  function restore(){if(!failed&&enlarge.parentNode===container)container.insertBefore(video,enlarge);}
  close.onclick=()=>dialog.close();dialog.addEventListener('close',restore);
  enlarge.onclick=()=>{if(!dialog.showModal)return;dialog.append(video);dialog.showModal();};
  const fallback=()=>{failed=true;video.pause();if(dialog.open)dialog.close();video.remove();enlarge.remove();dialog.remove();img.hidden=false;zoom.hidden=false;};
  video.addEventListener('error',fallback,{once:true});video.addEventListener('loadeddata',()=>{img.hidden=true;zoom.hidden=true;if(!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)video.play().catch(()=>{});},{once:true});
  video.src=path;return true;
 }
 const api={get,valid,mount};root.ExerciseMedia=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
