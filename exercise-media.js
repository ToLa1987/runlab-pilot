(function(root){
 // Register only reviewed, locally packaged MP4/WebM files here.
 const catalog=Object.freeze({"FIT-001":"fitness/animations/FIT-001.mp4","FIT-002":"fitness/animations/FIT-002.mp4","FIT-003":"fitness/animations/FIT-003.mp4","FIT-004":"fitness/animations/FIT-004.mp4","FIT-005":"fitness/animations/FIT-005.mp4","FIT-006":"fitness/animations/FIT-006.mp4","FIT-007":"fitness/animations/FIT-007.mp4","FIT-008":"fitness/animations/FIT-008.mp4","FIT-009":"fitness/animations/FIT-009.mp4","FIT-010":"fitness/animations/FIT-010.mp4","FIT-011":"fitness/animations/FIT-011.mp4","FIT-012":"fitness/animations/FIT-012.mp4","FIT-013":"fitness/animations/FIT-013.mp4","FIT-014":"fitness/animations/FIT-014.mp4","FIT-015":"fitness/animations/FIT-015.mp4","FIT-016":"fitness/animations/FIT-016.mp4","FIT-017":"fitness/animations/FIT-017.mp4","FIT-018":"fitness/animations/FIT-018.mp4","FIT-019":"fitness/animations/FIT-019.mp4","FIT-020":"fitness/animations/FIT-020.mp4","FIT-021":"fitness/animations/FIT-021.mp4","FIT-022":"fitness/animations/FIT-022.mp4","FIT-023":"fitness/animations/FIT-023.mp4","FIT-024":"fitness/animations/FIT-024.mp4","FIT-025":"fitness/animations/FIT-025.mp4","FIT-026":"fitness/animations/FIT-026.mp4","FIT-027":"fitness/animations/FIT-027.mp4","FIT-028":"fitness/animations/FIT-028.mp4","FIT-029":"fitness/animations/FIT-029.mp4","FIT-030":"fitness/animations/FIT-030.mp4","FIT-031":"fitness/animations/FIT-031.mp4","FIT-032":"fitness/animations/FIT-032.mp4","FIT-033":"fitness/animations/FIT-033.mp4","FIT-034":"fitness/animations/FIT-034.mp4","FIT-035":"fitness/animations/FIT-035.mp4","FIT-036":"fitness/animations/FIT-036.mp4","FIT-037":"fitness/animations/FIT-037.mp4","FIT-038":"fitness/animations/FIT-038.mp4","FIT-039":"fitness/animations/FIT-039.mp4","FIT-040":"fitness/animations/FIT-040.mp4","FIT-041":"fitness/animations/FIT-041.mp4","FIT-042":"fitness/animations/FIT-042.mp4","FIT-043":"fitness/animations/FIT-043.mp4","FIT-044":"fitness/animations/FIT-044.mp4","FIT-045":"fitness/animations/FIT-045.mp4","FIT-046":"fitness/animations/FIT-046.mp4","FIT-047":"fitness/animations/FIT-047.mp4","FIT-048":"fitness/animations/FIT-048.mp4","FIT-049":"fitness/animations/FIT-049.mp4","FIT-050":"fitness/animations/FIT-050.mp4","FIT-051":"fitness/animations/FIT-051.mp4","FIT-052":"fitness/animations/FIT-052.mp4","FIT-053":"fitness/animations/FIT-053.mp4","FIT-054":"fitness/animations/FIT-054.mp4","FIT-055":"fitness/animations/FIT-055.mp4","FIT-056":"fitness/animations/FIT-056.mp4","FIT-057":"fitness/animations/FIT-057.mp4","FIT-058":"fitness/animations/FIT-058.mp4","FIT-059":"fitness/animations/FIT-059.mp4","FIT-060":"fitness/animations/FIT-060.mp4","FIT-061":"fitness/animations/FIT-061.mp4","FIT-062":"fitness/animations/FIT-062.mp4","FIT-063":"fitness/animations/FIT-063.mp4","FIT-064":"fitness/animations/FIT-064.mp4","FIT-065":"fitness/animations/FIT-065.mp4","FIT-066":"fitness/animations/FIT-066.mp4","FIT-067":"fitness/animations/FIT-067.mp4","FIT-068":"fitness/animations/FIT-068.mp4","FIT-069":"fitness/animations/FIT-069.mp4","FIT-070":"fitness/animations/FIT-070.mp4","FIT-071":"fitness/animations/FIT-071.mp4","FIT-072":"fitness/animations/FIT-072.mp4","FIT-073":"fitness/animations/FIT-073.mp4","FIT-074":"fitness/animations/FIT-074.mp4","FIT-075":"fitness/animations/FIT-075.mp4","FIT-076":"fitness/animations/FIT-076.mp4","FIT-077":"fitness/animations/FIT-077.mp4","FIT-078":"fitness/animations/FIT-078.mp4","FIT-079":"fitness/animations/FIT-079.mp4","FIT-080":"fitness/animations/FIT-080.mp4","FIT-081":"fitness/animations/FIT-081.mp4","FIT-082":"fitness/animations/FIT-082.mp4","FIT-083":"fitness/animations/FIT-083.mp4","FIT-084":"fitness/animations/FIT-084.mp4","FIT-085":"fitness/animations/FIT-085.mp4","FIT-086":"fitness/animations/FIT-086.mp4","FIT-087":"fitness/animations/FIT-087.mp4","FIT-088":"fitness/animations/FIT-088.mp4","FIT-089":"fitness/animations/FIT-089.mp4","FIT-090":"fitness/animations/FIT-090.mp4","FIT-091":"fitness/animations/FIT-091.mp4","FIT-092":"fitness/animations/FIT-092.mp4","FIT-093":"fitness/animations/FIT-093.mp4","FIT-094":"fitness/animations/FIT-094.mp4","FIT-095":"fitness/animations/FIT-095.mp4","FIT-096":"fitness/animations/FIT-096.mp4","FIT-097":"fitness/animations/FIT-097.mp4","FIT-098":"fitness/animations/FIT-098.mp4","FIT-099":"fitness/animations/FIT-099.mp4","FIT-100":"fitness/animations/FIT-100.mp4","FIT-101":"fitness/animations/FIT-101.mp4","FIT-102":"fitness/animations/FIT-102.mp4","FIT-103":"fitness/animations/FIT-103.mp4","FIT-104":"fitness/animations/FIT-104.mp4","FIT-105":"fitness/animations/FIT-105.mp4","FIT-106":"fitness/animations/FIT-106.mp4","FIT-107":"fitness/animations/FIT-107.mp4","FIT-108":"fitness/animations/FIT-108.mp4","FIT-109":"fitness/animations/FIT-109.mp4","FIT-110":"fitness/animations/FIT-110.mp4","FIT-111":"fitness/animations/FIT-111.mp4","FIT-112":"fitness/animations/FIT-112.mp4","FIT-113":"fitness/animations/FIT-113.mp4","FIT-114":"fitness/animations/FIT-114.mp4","FIT-115":"fitness/animations/FIT-115.mp4","FIT-116":"fitness/animations/FIT-116.mp4","FIT-117":"fitness/animations/FIT-117.mp4","FIT-118":"fitness/animations/FIT-118.mp4","FIT-119":"fitness/animations/FIT-119.mp4","FIT-120":"fitness/animations/FIT-120.mp4"});
 function valid(id,path){return /^FIT-(00[1-9]|0[1-9][0-9]|1[01][0-9]|120)$/.test(id)&&typeof path==='string'&&new RegExp('^fitness/animations/'+id+'\\.(mp4|webm)$').test(path);}
 function get(id){const path=catalog[id];return valid(id,path)?path:null;}
 function mount(container,id,img,zoom,animationFirst=false){
  const path=get(id);if(!path)return false;
  const doc=container.ownerDocument,video=doc.createElement('video');
  video.loop=true;video.muted=true;video.defaultMuted=true;video.playsInline=true;video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');video.controls=false;video.disablePictureInPicture=true;video.setAttribute('controlsList','nodownload noplaybackrate noremoteplayback');video.disableRemotePlayback=true;video.preload='none';video.setAttribute('aria-label','Bewegungsdemonstration');video.className='exercise-animation';
  if(zoom){zoom.hidden=true;zoom.setAttribute('aria-hidden','true');}
  container.append(video);
  const toggle=doc.createElement('button'),speed=doc.createElement('button');
  for(const [button,label,cls] of [[toggle,'Bild','previous'],[speed,'▶ Animation','next']]){button.type='button';button.className='media-arrow media-arrow-'+cls;button.textContent=label;button.setAttribute('aria-label',cls==='previous'?'Übungsbild anzeigen':'Bewegungsanimation abspielen');button.setAttribute('aria-pressed',String(cls==='previous'));}
  container.append(toggle,speed);video.hidden=true;if(zoom?.parentNode)zoom.remove();
  const dots=doc.createElement('div');dots.className='media-position';dots.setAttribute('aria-live','polite');dots.textContent='Übungsbild';container.append(dots);
  let failed=false,showing=false,attempt=0,brokenImage=img.hidden===true,introTimer;
  img.addEventListener('error',()=>{brokenImage=true;img.hidden=true;if(failed||!showing){notice.hidden=false;notice.textContent=failed?'Bild und Animation konnten nicht geladen werden. Nutze die Übungsanleitung.':'Übungsbild nicht verfügbar. Wähle Animation oder lies die Anleitung.';}});
  function show(animation){
    if(failed)return;
    clearTimeout(introTimer);
    const token=++attempt;showing=animation;notice.hidden=true;img.hidden=animation||brokenImage;video.hidden=!animation;
    dots.textContent=animation?'Bewegungsanimation':'Übungsbild';
    toggle.setAttribute('aria-pressed',String(!animation));speed.setAttribute('aria-pressed',String(animation));
    if(animation){
      const rejected=()=>{if(token===attempt&&showing&&!failed&&container.isConnected!==false){notice.hidden=false;notice.textContent='Start der Animation nicht möglich. Tippe erneut auf „Animation“.';}};
      try{Promise.resolve(video.play()).catch(rejected);}catch{rejected();}
    }else{
      video.pause();
      if(brokenImage){notice.hidden=false;notice.textContent='Übungsbild nicht verfügbar. Wähle Animation oder lies die Anleitung.';}
    }
  }
  let gesture;
  container.addEventListener('touchstart',event=>{
    if(event.target!==video&&event.target!==img)return;
    const finger=event.changedTouches[0];gesture=[finger.clientX,finger.clientY];
  },{passive:true});
  container.addEventListener('touchend',event=>{
    if(!gesture||failed)return;
    const finger=event.changedTouches[0], dx=finger.clientX-gesture[0], dy=finger.clientY-gesture[1];
    if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))show(!showing);
    gesture=null;
  },{passive:true});
  container.addEventListener('touchcancel',()=>{gesture=null;});
  const sideButtons=[];
  for(const [label,animation] of [['‹',false],['›',true]]){const b=doc.createElement('button');b.type='button';b.className='media-side '+(animation?'media-side-next':'media-side-prev');b.textContent=label;b.setAttribute('aria-label',animation?'Nächste Medienansicht':'Vorherige Medienansicht');b.onclick=()=>show(!showing);sideButtons.push(b);container.append(b);}
  toggle.onclick=()=>show(false);
  speed.onclick=()=>show(true);
  
  
  const notice=doc.createElement('p');notice.className='media-status';notice.setAttribute('role','status');notice.hidden=true;container.append(notice);
  const fallback=()=>{if(failed)return;clearTimeout(introTimer);attempt++;failed=true;showing=false;video.pause();for(const node of [video,toggle,speed,dots,...sideButtons])node.remove();img.hidden=brokenImage;notice.hidden=false;notice.textContent=brokenImage?'Bild und Animation konnten nicht geladen werden. Nutze die Übungsanleitung.':'Bewegungsablauf konnte nicht geladen werden. Das Übungsbild bleibt verfügbar.';};
  video.addEventListener('click',()=>{if(showing&&!failed)show(true);});video.addEventListener('error',fallback,{once:true});video.addEventListener('loadeddata',()=>{toggle.disabled=false;},{once:true});
  // Stop detached videos and release their decoder/network resources.
  if(typeof MutationObserver!=='undefined'&&doc.documentElement){const observer=new MutationObserver(()=>{if(!container.isConnected){observer.disconnect();clearTimeout(introTimer);attempt++;showing=false;video.pause();video.removeAttribute('src');video.load();}});observer.observe(doc.documentElement,{childList:true,subtree:true});}
  container.classList?.add('media-carousel');video.src=path;if(animationFirst===true){video.preload="metadata";show(true);}
  else if(Number.isFinite(animationFirst)&&animationFirst>0){
    img.classList.add('exercise-intro-image');
    introTimer=setTimeout(()=>{if(container.isConnected&&!failed)show(true);},animationFirst);
  }else if(brokenImage){show(false);}return true;
 }
 const api={get,valid,mount};root.ExerciseMedia=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
