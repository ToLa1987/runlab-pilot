// Offline build helper. Only explicitly approved MP4 files; never scans or publishes automatically.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {prepare}=require('./media-release.cjs');
function plan(current,approved,exists){
 assert(Array.isArray(approved)&&approved.length,'No approved sequences');
 const map=new Map(current.animations.map(x=>[x.id,x]));const seen=new Set();
 for(const x of approved){assert(x.approved===true,'Explicit approval required');assert(/^FIT-(00[1-9]|0[1-9]\d|1[01]\d|120)$/.test(x.id),'Invalid ID');assert(!seen.has(x.id),'Duplicate ID');seen.add(x.id);const p=`fitness/animations/${x.id}.mp4`;assert(exists(p),'Missing sequence: '+p);map.set(x.id,{id:x.id,path:p});}
 return {...current,animations:[...map.values()].sort((a,b)=>a.id.localeCompare(b.id))};
}
module.exports={plan};
if(require.main===module){const file=process.argv[2];assert(file,'Usage: node sequence-import.cjs approved.json [--apply]');const names=['fitness.js','exercise-media.js','sw.js'];const exists=p=>fs.existsSync(p)&&fs.statSync(p).isFile()&&fs.statSync(p).size>0;const m=plan(JSON.parse(fs.readFileSync('media-approval.json')),JSON.parse(fs.readFileSync(file)),exists);const r=prepare(m,...names.map(p=>fs.readFileSync(p,'utf8')),exists);if(process.argv.includes('--apply')){for(const [i,k] of ['fitness','media','sw'].entries())fs.writeFileSync(names[i],r[k]);fs.writeFileSync('media-approval.json',JSON.stringify(m,null,2)+'\n');}console.log(JSON.stringify({mode:process.argv.includes('--apply')?'applied':'preview',images:m.images.length,animations:m.animations.length}));}
