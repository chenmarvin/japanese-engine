'use strict';
// v1.80 F8-004 (engine increment): six more generative grammar patterns, chosen by Master example usage
// (owner decision OD-2): GP000036 ～て／～で 66, GP000024 ～ので 49, GP000021 になる 25,
// GP000014 ～ないでください 17, GP000035 ～が 16, GP000025 ～とき 14. Deterministic, UI-independent (AC-F8-004-02).
const assert=require('assert'),crypto=require('crypto'),fs=require('fs'),path=require('path');
const g=require('../web/grammar-engine.js');
const se=require('../web/sentence-engine.js');
const master=require('../web/data/master-vocabulary.js').entries;
const w=x=>master.find(e=>e.japanese===x);
const s=(x,id,o)=>g.apply(w(x),id,o).surface,rd=(x,id,o)=>g.apply(w(x),id,o).reading;
assert.deepStrictEqual([...g.V180_IDS].sort(),['GP000014','GP000021','GP000024','GP000025','GP000035','GP000036']);
// Selection rule: these six are the most-used patterns in the 2,000 Core Examples that had no generator yet.
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
const files=[...html.matchAll(/src="(data\/[^"?]*(?:examples|core-examples-coverage)[^"?]*\.js)/g)].map(m=>m[1]);
const counts={};
for(const f of files)for(const x of require('../web/'+f).sentences)for(const p of se.detectGrammarPatterns(x.japanese))counts[p.id]=(counts[p.id]||0)+1;
const ranked=Object.entries(counts).filter(([id])=>!g.GENERATIVE_IDS.includes(id)).sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1)).slice(0,6).map(([id])=>id).sort();
assert.deepStrictEqual(ranked,[...g.V180_IDS].sort(),'the six new patterns are the six most-used unexplained patterns');
// Verbs (controlled conjugation forms), i/na-adjectives (controlled adjective forms) and nouns.
assert.deepStrictEqual(['食べる','行く'].map(x=>s(x,'GP000014')),['食べないでください','行かないでください']);
assert.deepStrictEqual(['食べる','高い','いい','静か','同じ','先生'].map(x=>s(x,'GP000036')),['食べて','高くて','よくて','静かで','同じで','先生で']);
assert.deepStrictEqual(['食べる','高い','静か','先生'].map(x=>s(x,'GP000024')),['食べるので','高いので','静かなので','先生なので']);
assert.strictEqual(s('食べる','GP000024',{polite:true}),'食べますので');
assert.deepStrictEqual(['食べる','高い','静か','先生'].map(x=>s(x,'GP000035')),['食べますが','高いですが','静かですが','先生ですが'],'〜が defaults to polite');
assert.strictEqual(s('食べる','GP000035',{polite:false}),'食べるが');
assert.deepStrictEqual(['食べる','高い','静か','同じ','先生'].map(x=>s(x,'GP000025')),['食べるとき','高いとき','静かなとき','同じとき','先生のとき']);
assert.deepStrictEqual(['高い','いい','静か','先生'].map(x=>s(x,'GP000021')),['高くなる','よくなる','静かになる','先生になる']);
assert.strictEqual(s('高い','GP000021',{polite:true}),'高くなります');
assert.strictEqual(rd('食べる','GP000014'),'たべないでください');
assert.strictEqual(rd('静か','GP000025'),'しずかなとき');
assert.strictEqual(g.apply(w('高い'),'GP000036').inputFormId,'AF011','adjective inputs cite AF IDs');
assert.throws(()=>g.apply(w('先生'),'GP000014'),/requires a verb/);
assert.throws(()=>g.apply(w('食べる'),'GP000021'),/noun or adjective/);
// Every applicable Master word generates every pattern; readings are kana.
for(const id of g.V180_IDS)for(const e of master.filter(e=>['V1','V2','V3','A-i','A-na','N'].includes(e.pos))){
 let r;try{r=g.apply(e,id);}catch(x){assert(/requires a verb|noun or adjective/.test(x.message),e.id+' '+id+' '+x.message);continue;}
 assert(r.surface&&r.grammarPatternId===id,e.id+' '+id);
 if(r.reading!=null)assert(/^[぀-ヿー]+$/.test(r.reading),e.id+' '+id+' reading');
}
// The original six patterns are unchanged (applyAll default) — v1.60 six-pattern allocation is protected.
const verbs=master.filter(e=>['V1','V2','V3'].includes(e.pos));
const rows=verbs.map(e=>[e.id,g.applyAll(e).map(r=>[r.grammarPatternId,r.surface,r.reading,r.inputFormId,r.variant])]);
assert(rows.every(([,r])=>r.length===6));
assert.strictEqual(crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex'),'8c0c4ea280fa54df2f63cbcbc53feeaaf911b765e222a6607e111e3dddb276c4','original six-pattern outputs changed');
assert.strictEqual(g.applyAll(w('食べる'),{includeV180:true}).length,11,'verbs: original six + five v1.80 (not になる)');
console.log('PASS: v1.80 grammar patterns — six most-used unexplained patterns generate from verbs, adjectives and nouns; original six unchanged');
