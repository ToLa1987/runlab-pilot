'use strict';
const RunPhaseAnalysis=(()=>{
function summarize(record){
 const plan=record?.guided?.phasePlan;if(!Array.isArray(plan)||!Array.isArray(record.points))return null;
 const rows=plan.map((p,index)=>({index,tone:p.tone,seconds:0,meters:0,pairs:0,plannedSeconds:p.unit==='seconds'?p.value:null}));
 for(const v of speedProfile(record)){const r=rows[v.phase];r.seconds+=v.end-v.start;r.meters+=v.meters;r.pairs++;}
 return rows.map(r=>({...r,kmh:r.pairs>=4&&r.seconds>=10&&(r.plannedSeconds===null||r.seconds>=r.plannedSeconds*.7)&&['easy','brisk','walk'].includes(r.tone)?r.meters/r.seconds*3.6:null}));
}
function speedProfile(record){
 const plan=record?.guided?.phasePlan,out=[];if(!Array.isArray(plan)||!Array.isArray(record.points))return out;
 for(let i=1;i<record.points.length;i++){
  const a=record.points[i-1],b=record.points[i];
  if(!Number.isInteger(a.runPhase)||a.runPhase!==b.runPhase||a.segment!==b.segment||!Number.isInteger(a.segment))continue;
  if(!plan[a.runPhase]||![a.accuracy,b.accuracy,a.t,b.t,a.active,b.active,a.m,b.m].every(Number.isFinite)||a.accuracy<=0||b.accuracy<=0||a.accuracy>10||b.accuracy>10)continue;
  const dt=b.active-a.active,wall=(b.t-a.t)/1000,dm=b.m-a.m;
  if(dt<=0||dt>5||wall<=0||wall>5||Math.abs(dt-wall)>1||dm<0||dm/dt>12)continue;
  out.push({start:a.active,end:b.active,phase:a.runPhase,tone:plan[a.runPhase].tone,kmh:dm/dt*3.6,meters:dm});
 }
 return out;
}
function mountSpeed(root,record){const data=speedProfile(record);if(!data.length)return;const doc=root.ownerDocument,ns='http://www.w3.org/2000/svg';const heading=doc.createElement('h3');heading.textContent='Geschwindigkeitsverlauf';root.append(heading);const svg=doc.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 150');svg.setAttribute('width','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label','GPS-Geschwindigkeit über aktive Trainingszeit; Lücken ohne Messung');const maxT=Math.max(1,...data.map(v=>v.end)),maxV=Math.max(10,...data.map(v=>v.kmh));const x=t=>32+296*t/maxT,y=v=>120-100*v/maxV;const add=(tag,attrs,text)=>{const e=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text)e.textContent=text;svg.append(e);};for(const v of [0,maxV/2,maxV]){add('line',{x1:32,x2:328,y1:y(v),y2:y(v),stroke:'#94a3b8','stroke-opacity':.4});add('text',{x:0,y:y(v)+4,fill:'currentColor','font-size':10},v.toFixed(0));}for(const v of data){add('line',{x1:x(v.start),x2:x(v.end),y1:y(v.kmh),y2:y(v.kmh),stroke:typeof RouteMap!=='undefined'?RouteMap.phaseColors[v.tone]||'#64748b':'#2163a5','stroke-width':2});}add('text',{x:32,y:140,fill:'currentColor','font-size':10},'0 min');add('text',{x:328,y:140,fill:'currentColor','font-size':10,'text-anchor':'end'},(maxT/60).toFixed(1)+' min');root.append(svg);const note=doc.createElement('small');note.textContent='GPS-Abschnittstempo in km/h · aktive Zeit · Lücken sind fehlende Messungen. Keine Sprint-Leistungsbewertung.';root.append(note);}
function feedback(rows){
 if(!Array.isArray(rows))return [];
 const valid=r=>r&&Number.isFinite(r.kmh)&&r.kmh>0&&Number.isFinite(r.plannedSeconds)&&r.plannedSeconds>=20&&r.seconds>=r.plannedSeconds*.8;
 const out=[]; const brisk=rows.filter(r=>valid(r)&&r.tone==='brisk');
 if(brisk.length>=3&&brisk.every(r=>Math.abs(r.plannedSeconds-brisk[0].plannedSeconds)<=brisk[0].plannedSeconds*.1)){
 const first=brisk[0].kmh,last=brisk.at(-1).kmh;
 if(last<first*.85)out.push('Dein letzter zügiger Abschnitt war langsamer als dein erster. Achte beim nächsten Mal auf eine gleichmäßige Krafteinteilung. Auch Gelände und GPS können das Ergebnis beeinflussen.');
 else if(Math.max(...brisk.map(r=>r.kmh))/Math.min(...brisk.map(r=>r.kmh))<=1.12)out.push('Deine vergleichbaren zügigen Abschnitte waren ähnlich schnell. Gut gemacht!');
 }
 const pairs=[];for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i];if(valid(a)&&valid(b)&&a.tone==='brisk'&&['easy','walk'].includes(b.tone))pairs.push(a.kmh/b.kmh);}
 if(pairs.length>=2){if(pairs.every(v=>v>=1.2))out.push('Deine Tempowechsel zwischen zügigen und lockeren Abschnitten waren deutlich erkennbar.');else if(pairs.every(v=>v<1.1))out.push('Die gemessenen Tempounterschiede waren gering. Wenn es zur Trainingsaufgabe passt, gestalte die Erholung bewusst locker.');}
 if(!out.length)out.push('Für eine zuverlässige vergleichende Rückmeldung liegen nicht genügend eindeutige Phasendaten vor.');
 return out;
}
function mountProfile(root,record){const rows=summarize(record);if(!rows)return;mountSpeed(root,record);const doc=root.ownerDocument;const title=doc.createElement('h3');title.textContent='Geschwindigkeit je Laufphase';root.append(title);const max=Math.max(1,...rows.map(r=>r.kmh||0));const labels={easy:'Locker',brisk:'Zügig',fast:'Antritt',walk:'Erholung',technique:'Technik',neutral:'Sonstige'};for(const r of rows){const line=doc.createElement('div');line.style.margin='8px 0';const label=doc.createElement('small');label.textContent=`${r.index+1}. ${labels[r.tone]||'Phase'} · ${r.kmh===null?'Keine verlässliche Messung':r.kmh.toFixed(1).replace('.',',')+' km/h'}`;line.append(label);if(r.kmh!==null){const bar=doc.createElement('div');bar.style.cssText=`height:8px;border-radius:4px;width:${100*r.kmh/max}%;background:${typeof RouteMap!=='undefined'?RouteMap.phaseColors[r.tone]||'#64748b':'#2163a5'}`;line.append(bar);}root.append(line);} const heading=doc.createElement("h3");heading.textContent="Dein Laufcoach";root.append(heading);for(const message of feedback(rows)){const p=doc.createElement("p");p.textContent=message;root.append(p);} }
return {summarize,mountProfile,feedback,speedProfile};})();
if(typeof module!=='undefined')module.exports=RunPhaseAnalysis;
