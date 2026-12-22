'use strict';
// v2.60 F26-001: this check covers the pre-v2.60 outputs; ignoreKeigoDrill bypasses the accepted honorific drill table
// (v2.70 F27-001: ignoreBaseClass likewise bypasses the accepted verb-class table, AC-F27-001-03)
// (tests/v260-keigo.test.js pins the exclusions).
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
// The selection was made over the 2,000 Core Examples of v1.80; later (v1.90 to v3.10) example files are excluded
// (v2.80–v3.00 were missing from this list; the ranking did not change until the v3.10 batch was added).
const files=[...html.matchAll(/src="(data\/[^"?]*(?:examples|core-examples-coverage)[^"?]*\.js)/g)].map(m=>m[1]).filter(f=>!/v190|v200|v220|v240|v250|v260|v270|v280|v290|v300|v310/.test(f));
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
// Every applicable Master word generates every pattern; readings are kana. v3.00 owner note: ～とき is not drilled for the
// な-adjectives in g.NO_NA_TOKI (色とりどり, which usually takes の before a noun).
for(const id of g.V180_IDS)for(const e of master.filter(e=>['V1','V2','V3','A-i','A-na','N'].includes(e.pos))){
 let r;try{r=g.apply(e,id,{ignoreKeigoDrill:true,ignoreBaseClass:true});}catch(x){assert(/requires a verb|noun or adjective/.test(x.message)||(id==='GP000025'&&g.NO_NA_TOKI.includes(e.japanese)&&/usually takes の/.test(x.message)),e.id+' '+id+' '+x.message);continue;}
 assert(r.surface&&r.grammarPatternId===id,e.id+' '+id);
 if(r.reading!=null)assert(/^[぀-ヿー]+$/.test(r.reading),e.id+' '+id+' reading');
}
// The original six patterns are unchanged (applyAll default) — v1.60 six-pattern allocation is protected.
// Pinned over the 622 v1.80 Master verbs (V000001–V002000); verbs added later are covered by the generic loop above.
const verbs=master.filter(e=>['V1','V2','V3'].includes(e.pos)&&Number(e.id.slice(1))<=2000);
const rows=verbs.map(e=>[e.id,g.applyAll(e,{ignoreKeigoDrill:true,ignoreBaseClass:true}).map(r=>[r.grammarPatternId,r.surface,r.reading,r.inputFormId,r.variant])]);
assert(rows.every(([,r])=>r.length===6));
assert.strictEqual(crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex'),'8c0c4ea280fa54df2f63cbcbc53feeaaf911b765e222a6607e111e3dddb276c4','original six-pattern outputs changed');
assert.strictEqual(g.applyAll(w('食べる'),{includeV180:true}).length,11,'verbs: original six + five v1.80 (not になる)');
// AC-F8-004-01/04: one Help topic per pattern, bilingual, with at least two linked Core Examples that show the pattern.
const help=require('../web/help-engine.js');
const sentences=new Map();for(const f of files)for(const x of require('../web/'+f).sentences)sentences.set(x.id,x);
for(const id of g.V180_IDS){
 const t=help.getTopicsForGrammar(id);
 assert.strictEqual(t.length,1,id+' has one Help topic');
 assert(t[0].summaryZhTW&&t[0].summaryEn&&t[0].titleJa,id+' bilingual explanation');
 assert(t[0].sentenceRefs.length>=2,id+' links two Core Examples');
 for(const sid of t[0].sentenceRefs){const x=sentences.get(sid);assert(x,sid);assert(se.detectGrammarPatterns(x.japanese).some(p=>p.id===id),sid+' shows '+id);assert(t[0].examples.includes(x.japanese),sid+' quoted');}
}
// Rule explanations: the answer must equal the controlled output; explanation cites the pattern topic.
const rule=require('../web/rule-explanation.js'),practice=require('../web/practice-engine.js'),patterns=require('../web/grammar-patterns.js');
for(const [x,id] of [['食べる','GP000014'],['高い','GP000036'],['静か','GP000025'],['先生','GP000021'],['行く','GP000024'],['小さい','GP000035']]){
 const v=w(x),ex=practice.createGrammarRecall(v,g,patterns,id,'en'),r=rule.resolve(ex,v);
 assert.strictEqual(r.status,'applicable',x+' '+id);
 assert(r.references.gpIds.includes(id)&&r.references.htIds.includes(help.getTopicsForGrammar(id)[0].id));
 assert.strictEqual(rule.resolve({...ex,answer:ex.answer+'x'},v).status,'unavailable','tampered answer refused');
}
// AC-F8-004-03 (manual Practice): all 12 patterns are offered; new patterns can draw adjectives and nouns.
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8');
const V180_REF="((globalThis.JapaneseGrammarEngine&&globalThis.JapaneseGrammarEngine.V180_IDS)||[])";
assert(app.includes("/^GP00000[1-6]$/.test(p.id)||"+V180_REF+".includes(p.id)"),'Practice offers the original six and the v1.80 six');
assert(app.includes("("+V180_REF+".includes(practiceGrammarPatternId)&&['A-i','A-na','N'].includes(v.pos))"),'v1.80 patterns use adjectives and nouns');
assert.strictEqual(practice.createGrammarRecall(w('寒い'),g,patterns,'GP000021','en').answer,'寒くなる');
// AC-F8-004-03 (Planned Sessions, owner decision 2026-12-03): adjective/noun grammar items use the v1.80 patterns;
// verb items keep the original six-pattern rotation.
const planned=require('../web/planned-session.js');
const nominal=['GP000021','GP000024','GP000025','GP000035','GP000036'];
const pick=['高い','静か','先生','食べる','行く'].map(w);
const failedGrammar=pick.map(v=>({type:'grammar-recall',vocabularyId:v.id,correct:false}));
const session=planned.create(pick,{mode:'accuracy',vocabularyIds:pick.map(v=>v.id)},{attempts:failedGrammar});
for(const item of session.items.filter(i=>i.mode==='grammar')){
 const v=pick.find(x=>x.id===item.vocabularyId);
 // v2.20 F22-006 (OD-5): verbs and adjectives may also get the generative N5/N4 patterns they take.
 const v220=g.V220_IDS.includes(item.grammarPatternId);
 if(['V1','V2','V3'].includes(v.pos))assert(g.GENERATIVE_IDS.includes(item.grammarPatternId)||v220||g.V310_IDS.includes(item.grammarPatternId),v.japanese+' verb keeps the original six (or a v2.20 pattern)');
 else if(v220)assert(g.apply(v,item.grammarPatternId,{limits:require('../web/data/v210-verb-limits.js').effective(),variant:item.grammarVariant}).surface);
 // v3.10 F31-004 (OD-3 a): adjectives and nouns may also get the v3.10 N5/N4 generators they take.
 else if(g.V310_IDS.includes(item.grammarPatternId))assert(g.apply(v,item.grammarPatternId,{variant:item.grammarVariant}).surface);
 else{assert(nominal.includes(item.grammarPatternId),v.japanese+' uses a v1.80 pattern');assert(g.apply(v,item.grammarPatternId).surface);}
}
assert(session.items.some(i=>i.mode==='grammar'&&nominal.includes(i.grammarPatternId)),'adjective or noun grammar items are allocated');
assert(app.includes("(['A-i','A-na','N'].includes(v.pos)&&"+V180_REF+".includes(item.grammarPatternId))"),'session runner builds adjective/noun grammar items');
console.log('PASS: v1.80 grammar patterns — six most-used unexplained patterns generate from verbs, adjectives and nouns; original six unchanged');
