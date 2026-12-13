'use strict';
const SmartVoice=(()=>{
 function create(voice,mode=()=> 'full'){
  const seen=new Set();
  return {reset(){seen.clear();voice.cancel()}, say(text,priority='normal',id=text){if(!text||seen.has(id))return false;const m=mode();if(m==='signals'&&priority!=='high'||m==='compact'&&priority==='normal')return false;const ok=voice.say(text,priority!=='high');if(ok)seen.add(id);return ok;}};
 }
 function cues(seconds,tech,motto){const a=[];if(seconds>=25&&tech)a.push([Math.ceil(seconds*.65),tech,'medium']);if(seconds>=40&&motto)a.push([Math.ceil(seconds*.35),motto,'normal']);return a;}
 return {create,cues};
})();
if(typeof module!=='undefined')module.exports=SmartVoice;
