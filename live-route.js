'use strict';
const LiveRoute=(()=>{
function geometry(points){const p=RouteMap.project(points);if(!p.length)return null;const f=RouteMap.frame(p);const s=256*2**f.z;const xy=q=>[(q.x-f.x)*s+180,(q.y-f.y)*s+130];return {path:p.map(q=>`${q.join?'L':'M'}${xy(q).map(v=>v.toFixed(2)).join(' ')}`).join(' '),start:xy(p[0]),end:xy(p.at(-1))};}
function mount(root){const ns='http://www.w3.org/2000/svg',doc=root.ownerDocument;const node=(tag,attrs,parent)=>{const e=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e};const svg=node('svg',{viewBox:'0 0 360 260',role:'img','aria-label':'Gelaufene Strecke, Norden oben'},root);const path=node('path',{fill:'none',stroke:'#65baff','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'},svg);const start=node('circle',{r:5,fill:'#6bd69b'},svg),end=node('circle',{r:6,fill:'#ffffff',stroke:'#65baff','stroke-width':2},svg);const msg=doc.createElement('small');root.append(msg);return points=>{const g=geometry(points);svg.style.display=g?'':'none';msg.textContent=g?'Live-Strecke · Norden oben':'Warte auf GPS-Strecke';if(!g)return;path.setAttribute('d',g.path);for(const [e,p] of [[start,g.start],[end,g.end]]){e.setAttribute('cx',p[0]);e.setAttribute('cy',p[1]);}};}
return {geometry,mount};})();
if(typeof module!=='undefined')module.exports=LiveRoute;
if(typeof document!=='undefined')(()=>{const shield=document.getElementById('shield'),root=document.createElement('div');root.className='pocket-live-route';shield.insertBefore(root,document.getElementById('pocketWake'));const draw=LiveRoute.mount(root);draw([]);let previous=null,count=-1;function tick(){if(!shield.classList.contains('on')||!['running','paused'].includes(state)){if(previous!==null){previous=null;count=-1;draw([]);}return;}if(previous===points&&count===points.length)return;previous=points;count=points.length;draw(points);}new MutationObserver(tick).observe(shield,{attributes:true,attributeFilter:['class']});setInterval(tick,1000);})();

// Normal run view: retain tile nodes while the viewport moves; never request tiles in pocket mode.
if(typeof document!=='undefined')(()=>{
 const controls=document.getElementById('runControls'),shield=document.getElementById('shield');
 const root=document.createElement('section');root.className='normal-live-route';root.hidden=true;controls.insertBefore(root,controls.querySelector('.controls'));
 const button=document.createElement('button');button.type='button';button.textContent='Straßenkarte ausblenden';button.className='street-map-toggle';
 const title=document.createElement('strong');title.textContent='Deine Strecke';title.className='live-route-title';title.hidden=true;
 const note=document.createElement('small');note.textContent='Straßenkarte: Kartenausschnitt und IP-Adresse werden an OpenStreetMap übertragen.';
 const ns='http://www.w3.org/2000/svg';const make=(tag,attrs,parent)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e};
 const svg=make('svg',{viewBox:'0 0 360 260',role:'img','aria-label':'Live-Laufstrecke, Norden oben'},root),layer=make('g',{},svg),path=make('path',{fill:'none',stroke:'#1765b5','stroke-width':4,'stroke-linejoin':'round','stroke-linecap':'round'},svg),start=make('circle',{r:5,fill:'#16834a',stroke:'white'},svg),end=make('circle',{r:6,fill:'#1765b5',stroke:'white','stroke-width':2},svg);
 const status=document.createElement('small');status.className='live-route-status';root.append(status,title);const credit=document.createElement('a');credit.href='https://www.openstreetmap.org/copyright';credit.textContent='© OpenStreetMap-Mitwirkende';credit.target='_blank';credit.rel='noopener';root.append(credit,button,note);credit.hidden=true;
 let online=true,last=null,count=-1,dirty=true,tiles=new Map(),failed=false;
 function clear(){layer.replaceChildren();tiles.clear();failed=false;}
 button.onclick=()=>{online=!online;button.textContent=online?'Straßenkarte ausblenden':'Straßenkarte laden';dirty=true;if(!online)clear();tick();};
 function tick(){const active=state==='running'||state==='paused';const free=!!controls.closest?.('.clean-free');
 const visible=(active||free)&&!shield.classList.contains('on')&&!document.hidden;
 root.hidden=!visible;title.hidden=!free;button.hidden=free&&(!active||!points.length);note.hidden=!active||!online;
 if(!active){svg.style.display='none';credit.hidden=true;status.textContent='Die Strecke erscheint mit den ersten GPS-Punkten.';online=true;button.textContent='Straßenkarte ausblenden';clear();last=null;count=-1;dirty=true;return;}if(!visible){dirty=true;return;}if(!dirty&&last===points&&count===points.length)return;dirty=false;last=points;count=points.length;
 const p=RouteMap.project(points),f=RouteMap.frame(p);svg.style.display=f?'':'none';credit.hidden=!online;if(!f){status.textContent='Warte auf GPS-Strecke';return;}
 const scale=256*2**f.z,xy=q=>[(q.x-f.x)*scale+180,(q.y-f.y)*scale+130];
 if(online){const wanted=new Set();for(const t of RouteMap.tiles(f)){const key=t.url;wanted.add(key);let e=tiles.get(key);if(!e){e=make('image',{width:256,height:256},layer);tiles.set(key,e);e.addEventListener('error',()=>{failed=true;status.textContent='Karte nicht vollständig verfügbar · Strecke bleibt sichtbar';});e.setAttribute('href',key);}e.setAttribute('x',t.x);e.setAttribute('y',t.y);}for(const [key,e] of tiles)if(!wanted.has(key)){e.remove();tiles.delete(key);}}
 path.setAttribute('d',p.map(q=>`${q.join?'L':'M'}${xy(q).map(v=>v.toFixed(2)).join(' ')}`).join(' '));for(const [e,q] of [[start,p[0]],[end,p.at(-1)]]){const [x,y]=xy(q);e.setAttribute('cx',x);e.setAttribute('cy',y);}status.textContent=online?(failed?'Karte nicht vollständig verfügbar · Strecke bleibt sichtbar':'Live-Karte · Norden oben'):'Live-Strecke · Norden oben';}
 new MutationObserver(tick).observe(shield,{attributes:true,attributeFilter:['class']});setInterval(tick,1000);tick();
})();
