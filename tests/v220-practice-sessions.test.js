'use strict';
// v2.60 F26-001: this check covers the pre-v2.60 outputs; ignoreKeigoDrill bypasses the accepted honorific drill table
// (v2.70 F27-001: ignoreBaseClass likewise bypasses the accepted verb-class table, AC-F27-001-03)
// (tests/v260-keigo.test.js pins the exclusions).
// v2.20 F22-006: generators, Practice, Rule Explanations and Planned Sessions for the ten generative N5/N4 patterns.
const assert=require('assert'),crypto=require('crypto');
const g=require('../web/grammar-engine.js'),pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
const re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js');
// The unchanged-output hashes cover Master as at v2.10 (V000001–V003750); promoted v2.20 words are checked in
// tests/v220-promotion.test.js.
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003750'),limits=require('../web/data/v210-verb-limits.js').effective();
const byId=new Map(M.map(v=>[v.id,v])),w=(j,pos)=>M.find(v=>v.japanese===j&&(!pos||pos.includes(v.pos)));
const V220=['GP000011','GP000015','GP000016','GP000017','GP000022','GP000023','GP000026','GP000029','GP000030','GP000031'];
assert.deepStrictEqual([...g.V220_IDS],V220);
// AC-F22-006-03: the 21 earlier generators (and their v2.10 variants) give the same output for every Master word as before
// v2.20 (hash taken with the v2.10 engine, 2026-12-09).
const h=crypto.createHash('sha256');
for(const v of M){let out;try{out=g.applyAll(v,{includeV180:true,includeV210:true,limits,ignoreKeigoDrill:true,ignoreBaseClass:true});}catch(e){out='ERR '+e.message;}h.update(v.id+JSON.stringify(out)+'\n');
 for(const id of g.V210_IDS)for(const vr of g.V210_VARIANTS[id]){let r;try{r=g.apply(v,id,{limits,variant:vr,ignoreKeigoDrill:true,ignoreBaseClass:true});}catch(e){r='ERR '+e.message;}h.update(JSON.stringify(r));}}
// Re-pinned for v2.50 F25-001 (2026-12-12): the ます forms (CF002/004/006/008) and imperative (CF015) of いらっしゃる, おっしゃる and くださる (V000644/V000685/V000769) were corrected. Verified: with those three verbs left out, the old and new engines give the same hash (d8c23e59…), so nothing else changed. Previous hash 4cec610c…. Re-pinned again 2026-12-12 after V250-CONJUGATION-SHEET-001 (owner-confirmed applicability of the same three verbs' other forms; GP000048's potential variant is now refused for them); the same exclusion check holds.
assert.strictEqual(h.digest('hex'),'0fdf5dddf73ff8981439974a2d755f467d5946a91e2418d972c4727dc226b620','earlier generators unchanged');
// …and so are verb CF / adjective AF outputs for every Master word and pattern detection over the 3,750 Core Examples
// (both hashes equal at the v2.10.0 tag).
const cj=require('../web/conjugation-engine.js'),aj=require('../web/adjective-engine.js'),se=require('../web/sentence-engine.js');
const h1=crypto.createHash('sha256');for(const v of M){let a,b;try{a=cj.generate(v);}catch(e){a='ERR';}try{b=aj.generate(v);}catch(e){b='ERR';}h1.update(v.id+JSON.stringify([a,b])+'\n');}
// Re-pinned for v2.50 F25-001 (2026-12-12): the ます forms and imperative of いらっしゃる, おっしゃる and くださる were corrected. Verified: with those three verbs left out, the old and new engines give the same hash (cddbca6d…). Previous hash 607e99c0…. Re-pinned again 2026-12-12 after V250-CONJUGATION-SHEET-001 (owner-confirmed applicability of the same three verbs' other forms; GP000048's potential variant is now refused for them); the same exclusion check holds.
assert.strictEqual(h1.digest('hex'),'e44f54b174ff737a1c00094bb28a7154341a2e78ce85ade3765060e0da732757','CF/AF outputs unchanged');
const core=[...require('../web/data/grammar-review-pipeline.js').coreSentences()];assert.strictEqual(core.length,3750);
const h2=crypto.createHash('sha256');for(const [id,ja] of core)h2.update(id+JSON.stringify(se.detectGrammarPatterns(ja).map(p=>p.id))+'\n');
assert.strictEqual(h2.digest('hex'),'be4b36cbcc806f71ff8e46db9c95f74ccf752c0fcd8d2b9d1c32b25a3c5731cd','Core Example detection unchanged');
// AC-F22-006-01: outputs come from controlled CF/AF forms, with readings; irregular verbs follow the Conjugation Engine.
const ap=(j,id,o={},pos)=>g.apply(w(j,pos),id,{limits,...o});
const expect={GP000011:['食べた後で','たべたあとで'],GP000015:['食べるつもりです','たべるつもりです'],GP000016:['食べてみます','たべてみます'],GP000017:['食べてくれる','たべてくれる'],
 GP000022:['食べれば','たべれば'],GP000023:['食べたら','たべたら'],GP000026:['食べてから','たべてから'],GP000029:['食べることにする','たべることにする'],
 GP000030:['食べ始める','たべはじめる'],GP000031:['食べても','たべても']};
for(const [id,[s,r]] of Object.entries(expect)){const x=ap('食べる',id);assert.deepStrictEqual([x.surface,x.reading],[s,r],id);}
assert.deepStrictEqual([ap('来る','GP000022').reading,ap('来る','GP000015',{variant:'negative'}).reading,ap('勉強する','GP000030').surface],['くれば','こないつもりです','勉強し始める']);
assert.strictEqual(ap('行く','GP000029',{variant:'negative'}).surface,'行かないことにする');
assert.strictEqual(ap('食べる','GP000016',{polite:false}).surface,'食べてみる');assert.strictEqual(ap('食べる','GP000017',{polite:true}).surface,'食べてくれます');
assert.deepStrictEqual(['GP000022','GP000023','GP000031'].map(id=>ap('高い',id).surface),['高ければ','高かったら','高くても']);
assert.deepStrictEqual(['GP000023','GP000031'].map(id=>ap('静か',id).surface),['静かだったら','静かでも']);
assert.throws(()=>ap('静か','GP000022'),/requires a verb/);assert.throws(()=>ap('高い','GP000011'),/requires a verb/);
// AC-F22-006-02: applicability from Master data and owner-confirmed limits. Deliberate-action patterns use the ようにする
// limits; stative verbs are not generated for Vた後で, てくれる, てから or 始める; keigo verbs not for てくれる.
assert.throws(()=>ap('降る','GP000015'),/verb limit/);assert.throws(()=>ap('ある','GP000016',{},['V1']),/verb limit/);
// Owner correction (V220-GRAMMAR-SHEET-002): the limits are only a first filter. Default context-free exclusions (分かる, できる …; owner label, V220-GRAMMAR-CONFIRM-SHEET-002),
// harmful acts and, for ～てみる, untriable actions are not generated; a negative needs both ようにする and ようにしない ALLOW.
for(const id of ['GP000015','GP000016','GP000029'])for(const x of ['分かる','できる','いる','見える','間に合う'])assert.throws(()=>ap(x,id),/default context-free exclusion/,x+' '+id);
assert.throws(()=>ap('殺す','GP000015'),/harmful/);assert.throws(()=>ap('諦める','GP000016'),/try/);assert(ap('諦める','GP000029').surface==='諦めることにする');
const lim=require('../web/data/v210-verb-limits.js');
for(const v of M.filter(v=>['V1','V2','V3'].includes(v.pos)))for(const id of ['GP000015','GP000029']){let ok=true;try{g.apply(v,id,{limits,variant:'negative'});}catch(_){ok=false;}
 if(ok)assert(limits[v.id]?(limits[v.id].youNiSuru==='ALLOW'&&limits[v.id].youNiSuruNegative==='ALLOW'):true,v.japanese+' negative needs both limits');}
assert.throws(()=>g.apply(w('食べる'),'GP000029',{}),/closed until the owner confirms/);
for(const id of ['GP000011','GP000017','GP000026','GP000030'])assert.throws(()=>ap('ある',id,{},['V1']),/stative/);
for(const id of ['GP000022','GP000023','GP000031'])assert(ap('ある',id,{},['V1']).surface.startsWith('あ'));
assert.throws(()=>ap('いらっしゃる','GP000017'),/honorific or humble/);
// なさる and 承る (v2.50 words) joined the honorific list in v2.60 (F26-001); they are checked against the full Master.
const ALL=require('../web/data/master-vocabulary.js').entries;
for(const x of [...g.V220_STATIVE_SKIP,...g.V220_KEIGO_SKIP])assert((['なさる','承る'].includes(x)?ALL:M).some(v=>v.japanese===x),x+' in Master');
const forms=require('../web/conjugation-engine.js'),adj=require('../web/adjective-engine.js');
const count={};
for(const v of M)for(const id of V220)for(const vr of g.V220_VARIANTS[id]){let r;try{r=g.apply(v,id,{limits,variant:vr});}catch(_){continue;}
 count[id]=(count[id]||0)+1;assert(r.reading,v.id+' '+id+' reading');
 const src=/^CF/.test(r.inputFormId)?forms.generate(v).find(f=>f.id===r.inputFormId):adj.generate(v).find(f=>f.formDefinitionId===r.inputFormId);
 assert(src,v.id+' '+id+' input form');
 if(id!=='GP000030')assert.strictEqual(r.inputSurface,src.surface,v.id+' '+id);assert(r.surface.startsWith(r.inputSurface),v.id+' '+id);}
for(const id of V220)assert(count[id]>400,id+' applies to '+count[id]);
// AC-F22-006-04: Practice builds each pattern; the Rule Explanation is the pattern's v2.20 Help topic, earlier overview after.
for(const id of V220)for(const vr of g.V220_VARIANTS[id]){
 const v=w('急ぐ'),q=pe.createGrammarRecall(v,g,gp,id,'en',{limits,variant:vr});
 assert.strictEqual(q.answer,g.apply(v,id,{limits,variant:vr}).surface);assert.strictEqual(q.grammarVariant,vr);
 if(g.V220_VARIANTS[id].length>1)assert(/ · (dictionary form|ない form)$/.test(q.prompt),q.prompt);
 const r=re.resolve(q,v);assert.strictEqual(r.status,'applicable',id);assert(r.references.htIds[0]>='HT000084',id);}
assert.deepStrictEqual(re.resolve(pe.createGrammarRecall(w('急ぐ'),g,gp,'GP000022','en',{limits}),w('急ぐ')).references.htIds,['HT000097','HT000032']);
// ～てくれる names the target form (owner correction, GP000016-answerForms); answers are the form and its reading only.
const kq=pe.createGrammarRecall(w('急ぐ'),g,gp,'GP000017','en',{limits});assert(/plain form \(～てくれる\)$/.test(kq.prompt),kq.prompt);assert.deepStrictEqual(kq.acceptedAnswers,['急いでくれる','いそいでくれる']);
assert(/丁寧形（～てくれます）$/.test(pe.createGrammarRecall(w('急ぐ'),g,gp,'GP000017','zh-TW',{limits,polite:true}).prompt));
// AC-F22-006-05 (OD-5): default Planned Sessions include the patterns for verbs and adjectives, with a variant the word
// takes; nouns keep their rotation; sessions restore to the same items.
const sample=M.filter(v=>['V1','V2','V3','A-i','A-na','N'].includes(v.pos)).filter((_,i)=>i%5===0).slice(0,80).map(v=>v.id);
const s=ps.create(M,{mode:'mastery',vocabularyIds:sample});
const gi=s.items.filter(i=>i.mode==='grammar');assert(gi.some(i=>V220.includes(i.grammarPatternId)),'v2.20 patterns allocated by default');
for(const i of gi){const v=byId.get(i.vocabularyId);
 if(V220.includes(i.grammarPatternId)){assert(g.V220_VARIANTS[i.grammarPatternId].includes(i.grammarVariant));g.apply(v,i.grammarPatternId,{limits,variant:i.grammarVariant});}
 // v3.10 F31-004 (OD-3 a): the v3.10 N5/N4 generators also join default sessions, with a variant the word takes.
 else if(g.V310_IDS.includes(i.grammarPatternId)){assert(g.V310_VARIANTS[i.grammarPatternId].includes(i.grammarVariant));g.apply(v,i.grammarPatternId,{variant:i.grammarVariant});}
 else assert(!('grammarVariant' in i));
 if(v.pos==='N')assert(!V220.includes(i.grammarPatternId));}
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(s))).items,s.items);
assert(!s.items.some(i=>i.mode!=='grammar'&&'grammarVariant' in i));
// Recorded progress is untouched: earlier attempts on earlier patterns keep counting; v2.20 attempts count for their pattern.
const att=[{sequence:1,type:'grammar-recall',vocabularyId:sample[0],grammarPatternId:'GP000001',correct:true,day:1}];
assert.doesNotThrow(()=>ps.create(M,{mode:'mastery',vocabularyIds:sample},{attempts:att}));
console.log('v2.20 grammar in Practice and Planned Sessions: 10 patterns, '+Object.values(count).reduce((a,b)=>a+b,0)+' word/variant items; earlier generators unchanged');
