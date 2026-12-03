// Build-time registration of explicitly approved local media. No runtime uploads.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const M=require('./exercise-media');
function prepare(manifest,fitness,media,sw,exists){
 const ids=new Set(Array.from({length:120},(_,i)=>'FIT-'+String(i+1).padStart(3,'0')));
 assert(Array.isArray(manifest.images)&&Array.isArray(manifest.animations),'Invalid manifest');
 assert(new Set(manifest.images).size===manifest.images.length,'Duplicate image');
 const assets=[];for(const id of manifest.images){assert(ids.has(id),'Invalid image ID');const p=`fitness/${id}.webp`;assert(exists(p),`Missing ${p}`);assets.push(p);}
 const catalog={};for(const item of manifest.animations){assert(item&&M.valid(item.id,item.path),'Invalid animation');assert(manifest.images.includes(item.id),'Animation requires approved static image');assert(!catalog[item.id],'Duplicate animation');assert(exists(item.path),`Missing ${item.path}`);catalog[item.id]=item.path;assets.push(item.path);}
 function replace(s,re,value){assert(re.test(s),'Source marker missing');return s.replace(re,()=>value);}
 fitness=replace(fitness,/const approvedIllustrations=new Set\(\[[^\]]*\]\);/,`const approvedIllustrations=new Set(${JSON.stringify(manifest.images)});`);
 media=replace(media,/const catalog=Object.freeze\(\{[^}]*\}\);/,`const catalog=Object.freeze(${JSON.stringify(catalog)});`);
 const match=sw.match(/const assets=\[([^\]]*)\];/);assert(match,'Cache list missing');const paths=[...match[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
 const kept=paths.filter(p=>!/^\.\/fitness\/animations\/FIT-\d{3}\.(mp4|webm)$/.test(p));
 sw=replace(sw,/const assets=\[[^\]]*\];/,`const assets=[${[...new Set([...kept,...assets.map(p=>'./'+p)])].map(p=>`'${p}'`).join(',')}];`);
 return {fitness,media,sw};
}
module.exports={prepare};
if(require.main===module){const manifest=JSON.parse(fs.readFileSync('media-approval.json','utf8'));const names=['fitness.js','exercise-media.js','sw.js'];const result=prepare(manifest,...names.map(p=>fs.readFileSync(p,'utf8')),p=>fs.existsSync(p)&&fs.statSync(p).size>0);if(process.argv.includes('--apply')){for(const [i,key] of ['fitness','media','sw'].entries())fs.writeFileSync(names[i],result[key]);console.log('Media registration updated. Bump release/cache version before deployment.');}else console.log('Media manifest validated (no changes).');}
