'use strict';
// v2.70 F27-005 (AC-F27-005-03): the disk cache for expensive prepare() results serves exactly what a fresh computation
// gives, and any change in the module's require graph changes the key.
const assert=require('assert'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const cache=require('../web/data/prepare-disk-cache.js');
// The test always exercises the cache, even when the caller turned it off.
delete process.env.JE_PREPARE_CACHE;
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'je-prepare-cache-'));process.env.JE_PREPARE_CACHE_DIR=dir;
const CACHED=[['web/data/v170-effective-entries.js','v170-effective-entries'],['web/data/v170-ai-editorial-packet.js','v170-ai-editorial-packet']];
try{
 for(const [file,name] of CACHED){
  // In an empty directory this process computes fresh (and writes the cache); a second process reads the cache.
  const fresh=require(path.join('..',file)).prepare();
  const written=fs.readdirSync(dir).filter(f=>f.startsWith(name+'-'));
  assert.deepStrictEqual(written,[name+'-'+cache.keyFor(path.join(__dirname,'..',file),name)+'.json'],name+' cache written');
  const read=execFileSync(process.execPath,['-e',`const p=require(${JSON.stringify(path.join(__dirname,'..',file))}).prepare();
   const f=x=>x&&typeof x==='object'?Object.isFrozen(x)&&Object.values(x).every(f):true;if(!f(p))throw new Error('not frozen');
   process.stdout.write(JSON.stringify(p))`],{env:{...process.env,JE_PREPARE_CACHE_DIR:dir},maxBuffer:1<<26}).toString();
  assert.strictEqual(read,JSON.stringify(fresh),name+': cached result equals the fresh computation');
 }
 const g=cache.graph(path.join(__dirname,'..','web/data/v170-effective-entries.js')).map(f=>path.relative(path.join(__dirname,'..'),f));
 for(const f of ['web/data/v170-owner-note-changes.js','web/data/v170-ai-editorial-packet.js','web/data/v170-owner-identity-decisions.js'])assert(g.includes(f),'graph includes '+f);
 // A change anywhere in the graph (here a JSON file two requires deep) changes the key; an unrelated file does not.
 const t=fs.mkdtempSync(path.join(os.tmpdir(),'je-graph-'));
 fs.writeFileSync(path.join(t,'a.js'),"module.exports=require('./b.js');");fs.writeFileSync(path.join(t,'b.js'),"module.exports=require('./c.json');");
 fs.writeFileSync(path.join(t,'c.json'),'{"x":1}');fs.writeFileSync(path.join(t,'d.json'),'{}');
 const k1=cache.keyFor(path.join(t,'a.js'),'t');assert.strictEqual(cache.keyFor(path.join(t,'a.js'),'t'),k1);
 fs.writeFileSync(path.join(t,'d.json'),'{"y":2}');assert.strictEqual(cache.keyFor(path.join(t,'a.js'),'t'),k1);
 fs.writeFileSync(path.join(t,'c.json'),'{"x":2}');assert.notStrictEqual(cache.keyFor(path.join(t,'a.js'),'t'),k1);
 fs.rmSync(t,{recursive:true,force:true});
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('PASS: v2.70 prepare disk cache: '+CACHED.length+' cached results equal fresh computation; keys follow the require graph');
