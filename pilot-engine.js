'use strict';
const Pilot=(()=>{
const t=(value,speech,area=false)=>({unit:'seconds',value,speech,area});
const m=(value,speech)=>({unit:'meters',value,speech});
const repeat=(n,p)=>Array.from({length:n},()=>p).flat();
const phases=[t(300,'Locker einlaufen'),...repeat(3,[m(200,'200 Meter kontrolliert zügig'),m(100,'100 Meter locker traben')]),t(60,'Locker traben'),{unit:'confirm',speech:'Anhalten und freie, ebene, verkehrsfreie Fläche prüfen'},...repeat(2,[t(10,'Seitwärts links',true),t(10,'Seitwärts rechts',true),t(10,'Kontrolliert rückwärts',true),t(10,'Kontrolliert wenden',true),t(40,'Locker erholen',true)]),...repeat(3,[t(15,'Kontrolliert zügig'),t(45,'Locker traben')]),t(180,'Locker auslaufen')];
const isCombo=id=>/^RL-P0(09|1[0-4])$/.test(id);
class Engine{
constructor(plan=phases,id="RL-P001"){this.id=id;this.plan=plan.slice();this.index=0;this.progress=0;this.log=[];this.safe=false;this.done=false;}
resolveArea(safe){if(!isCombo(this.id)||this.phase?.unit!=='confirm')return false;this.confirm(safe);return true;}
get phase(){return this.plan[this.index]||null}
advance(status='durchlaufen'){this.log.push({index:this.index,status,progress:this.progress});this.index++;this.progress=0;this.done=this.index>=this.plan.length;}
step(seconds,meters){let p=this.phase;if(!p||p.unit==='confirm')return;if(p.area&&!this.safe)return;let delta=p.unit==='seconds'?seconds:meters;if(!Number.isFinite(delta)||delta<0)return;this.progress+=delta;if(this.progress>=p.value)this.advance();}
confirm(safe){if(this.phase?.unit!=='confirm')return;this.safe=safe;this.advance(safe?'bestätigt':'Alternative');if(!safe){while(this.phase?.area)this.advance('sicherheitsbedingt ersetzt');this.plan=[...this.plan.slice(0,this.index),t(this.plan.slice(0,this.index).filter((p,i)=>this.log.some(l=>l.index===i&&l.status==='sicherheitsbedingt ersetzt')).reduce((a,p)=>a+p.value,0),'Locker vorwärts gehen oder traben'),...this.plan.slice(this.index)];}}
}
function restore(plan,id,snapshot){
  if(!snapshot||!Array.isArray(snapshot.log)||snapshot.log.length>plan.length*2
    ||!Number.isFinite(snapshot.progress)||snapshot.progress<0)return null;
  const engine=new Engine(plan,id);
  const sameEntry=(a,b)=>a?.index===b.index&&a.status===b.status&&a.progress===b.progress;
  for(let i=0;i<snapshot.log.length;){
    const row=snapshot.log[i], phase=engine.phase;
    if(!row||!phase||row.index!==engine.index||!Number.isFinite(row.progress)||row.progress<0)return null;
    if(phase.unit==='confirm'){
      if(!['bestätigt','Alternative'].includes(row.status)||row.progress!==0)return null;
      engine.confirm(row.status==='bestätigt');
    }else{
      if(row.status!=='durchlaufen'||row.progress<phase.value||(phase.area&&!engine.safe))return null;
      engine.step(phase.unit==='seconds'?row.progress:0,phase.unit==='meters'?row.progress:0);
    }
    const next=engine.log.length;
    if(next<=i||next>snapshot.log.length)return null;
    for(;i<next;i++)if(!sameEntry(snapshot.log[i],engine.log[i]))return null;
  }
  const phase=engine.phase;
  if((!phase||phase.unit==='confirm')?snapshot.progress!==0:snapshot.progress>=phase.value)return null;
  engine.progress=snapshot.progress;
  return engine;
}
return {phases,Engine,restore,isCombo};})();
if(typeof module!=='undefined')module.exports=Pilot;
