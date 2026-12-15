'use strict';
// v2.70 F27-005 (OD-6 (a), AC-F27-005-03): a disk cache for an expensive, argument-free prepare() whose result is plain
// JSON and deeply frozen, so separate Node processes (one per registered test) can reuse the module load instead of
// recomputing it. The key is the SHA-256 of the module's static require graph: every relative require (.js or .json),
// and every file read through path.join(__dirname, '...'), walked recursively. Any change to any of those files gives
// a new key, so a stale result is never served. The cache dir is JE_PREPARE_CACHE_DIR or <tmpdir>/japanese-engine-
// prepare-cache; JE_PREPARE_CACHE=off computes every time. Outside Node (the browser), it always computes.
// tests/v270-prepare-cache.test.js recomputes each cached result in a fresh directory and compares it with the cache.
function nodeOnly(){
 if(typeof process==='undefined'||!process.versions||!process.versions.node)return null;
 return {fs:require('fs'),path:require('path'),os:require('os'),crypto:require('crypto')};
}
function graph(moduleFile,n=nodeOnly()){
 const {fs,path}=n,seen=new Set();
 (function walk(f){
  if(seen.has(f))return;seen.add(f);
  if(!f.endsWith('.js'))return;
  const s=fs.readFileSync(f,'utf8');
  for(const m of s.matchAll(/require\(\s*['"](\.{1,2}\/[^'"]+)['"]\s*\)/g)){
   let p=path.resolve(path.dirname(f),m[1]);if(!/\.(js|json)$/.test(p))p+='.js';
   if(fs.existsSync(p))walk(p);
  }
  for(const m of s.matchAll(/path\.join\(__dirname,\s*((?:['"][^'"]+['"]\s*,?\s*)+)\)/g)){
   const p=path.join(path.dirname(f),...[...m[1].matchAll(/['"]([^'"]+)['"]/g)].map(x=>x[1]));
   if(fs.existsSync(p)&&fs.statSync(p).isFile())walk(p);
  }
 })(require('path').resolve(moduleFile));
 return [...seen].sort();
}
function keyFor(moduleFile,name){
 const n=nodeOnly(),h=n.crypto.createHash('sha256');h.update('PREPARE-DISK-CACHE-1\0'+name+'\0');
 const root=n.path.resolve(__dirname,'..','..');
 for(const f of graph(moduleFile,n)){h.update(n.path.relative(root,f)+'\0');h.update(n.fs.readFileSync(f));h.update('\0');}
 return h.digest('hex');
}
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function dir(n){return process.env.JE_PREPARE_CACHE_DIR||n.path.join(n.os.tmpdir(),'japanese-engine-prepare-cache');}
function cached(moduleFile,name,compute){
 const n=nodeOnly();
 if(!n||process.env.JE_PREPARE_CACHE==='off')return compute();
 const file=n.path.join(dir(n),name+'-'+keyFor(moduleFile,name)+'.json');
 if(n.fs.existsSync(file)){
  try{return freeze(JSON.parse(n.fs.readFileSync(file,'utf8')));}catch(_){/* unreadable: recompute and rewrite */}
 }
 const value=compute(),text=JSON.stringify(value);
 // Only plain-JSON results are cached; anything else (undefined fields, Maps) is returned uncached.
 try{require('assert').deepStrictEqual(JSON.parse(text),value);}catch(_){return value;}
 n.fs.mkdirSync(n.path.dirname(file),{recursive:true});
 const tmp=file+'.'+process.pid+'.tmp';n.fs.writeFileSync(tmp,text);n.fs.renameSync(tmp,file);
 return value;
}
module.exports=Object.freeze({graph,keyFor,cached,dir:()=>dir(nodeOnly())});
