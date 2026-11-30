(()=>{
 const intro=document.getElementById('fl-intro'); if(!intro)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const background=[document.querySelector('main'),document.querySelector('nav')].filter(Boolean);
 let done=false,timer;
 function close(){if(done)return;done=true;clearTimeout(timer);intro.hidden=true;background.forEach(el=>el.inert=false);intro.removeEventListener('click',close);document.removeEventListener('keydown',key);}
 function key(e){if(e.key==='Escape'){e.preventDefault();close();}}
 background.forEach(el=>el.inert=true);intro.hidden=false;
 intro.addEventListener('click',close);document.addEventListener('keydown',key);
 timer=setTimeout(close,reduced?1200:3200);
})();
