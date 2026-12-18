'use strict';
// v2.60 F26-001: this check covers the pre-v2.60 outputs; ignoreKeigoDrill bypasses the accepted honorific drill table
// (v2.70 F27-001: ignoreBaseClass likewise bypasses the accepted verb-class table, AC-F27-001-03)
// (tests/v260-keigo.test.js pins the exclusions).
// v2.30 F23-003: generators for five v2.30 N3 patterns (OD-3 b), built only from controlled conjugation forms.
const assert=require('assert'),crypto=require('crypto');
// Pinned on Master as at v2.30 (V000001–V004500); v2.40 words are covered by tests/v240-promotion.test.js.
const g=require('../web/grammar-engine.js'),gp=require('../web/grammar-patterns.js'),M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V004500');
const eff=require('../web/data/v210-verb-limits.js').effective(),table=eff.limits||eff;
assert.deepStrictEqual([...g.V230_IDS],['GP000049','GP000052','GP000061','GP000063','GP000064']);
// v2.50 F25-003 adds the four patterns accepted on V250-GRAMMAR-SHEET-001 (g.V250_IDS).
assert.deepStrictEqual(new Set(gp.patterns.slice(48).filter(p=>p.generation==='generative').map(p=>p.id)),new Set([...g.V230_IDS,...g.V250_IDS,...g.V280_IDS.filter(id=>id>='GP000049'),...g.V290_IDS.filter(id=>id>='GP000049'),...g.V300_IDS]));// v2.80 F28-004 adds GP000053/054/059/060
const verbs=M.filter(e=>/^V[123]$/.test(e.pos)),w=j=>verbs.find(e=>e.japanese===j);
const s=(j,id,o={})=>{const r=g.apply(w(j),id,{limits:table,...o});return [r.surface,r.reading,r.inputFormId,r.variant];};
// Spot checks: each output is a controlled form plus the pattern's fixed tail.
assert.deepStrictEqual(s('読む','GP000049'),['読ませてください','よませてください','CF012','causative']);
assert.deepStrictEqual(s('勉強する','GP000049'),['勉強させてください','べんきょうさせてください','CF012','causative']);
assert.deepStrictEqual(s('食べる','GP000052'),['食べずに','たべずに','CF003','verb']);
assert.deepStrictEqual(s('勉強する','GP000052'),['勉強せずに','べんきょうせずに','CF003','suru']);
assert.deepStrictEqual(s('する','GP000052'),['せずに','せずに','CF003','suru']);
assert.deepStrictEqual(s('来る','GP000052')[0],'来ずに');
assert.throws(()=>g.apply(w('ある'),'GP000052'),/archaic/);
assert.deepStrictEqual(s('買う','GP000061'),['買ったばかりです','かったばかりです','CF005','default-polite']);
assert.deepStrictEqual(s('買う','GP000061',{polite:false})[0],'買ったばかり');
assert.throws(()=>g.apply(w('分かる'),'GP000061'),/stative/);
assert.deepStrictEqual(s('手伝う','GP000063'),['手伝ってほしいです','てつだってほしいです','CF009','affirmative-polite']);
assert.deepStrictEqual(s('行く','GP000063',{variant:'negative',polite:false}),['行かないでほしい','いかないでほしい','CF003','negative-plain']);
assert.deepStrictEqual(s('作る','GP000064'),['作るところです','つくるところです','CF001','about-to-polite']);
assert.deepStrictEqual(s('作る','GP000064',{variant:'progressive'})[0],'作っているところです');
assert.deepStrictEqual(s('作る','GP000064',{variant:'completed',polite:false})[0],'作ったところだ');
assert.throws(()=>g.apply(w('着く'),'GP000064',{limits:table,variant:'progressive'}),/takes time/);
assert.throws(()=>g.apply(w('作る'),'GP000064',{variant:'bogus',limits:table}),/Unsupported variant/);
// Deliberate-action patterns are closed without the owner's verb limits, honour them, and skip unreviewed v2.20 verbs.
assert.throws(()=>g.apply(w('読む'),'GP000049'),/closed until the owner confirms/);
assert.throws(()=>g.apply(w('分かる'),'GP000049',{limits:table}),/verb limit|exclusion/);
assert.throws(()=>g.apply(w('深まる'),'GP000049',{limits:table}),/no owner verb-limit review/);
assert.throws(()=>g.apply(w('殺す'),'GP000063',{limits:table}),/harmful/);
assert.strictEqual(s('殴る','GP000052')[0],'殴らずに');
// Detection-only v2.30 patterns refuse generation.
for(const p of gp.patterns.slice(48).filter(p=>p.generation==='detection-only'))assert.throws(()=>g.apply(w('食べる'),p.id,{limits:table}),/detection-only/,p.id);
// AC-F23-003-01: every Master verb either generates each pattern and variant, with a kana reading that the rule detects,
// or is refused by a named safeguard; counts match the generation sheet (V230-GRAMMAR-SHEET-003).
const se=require('../web/sentence-engine.js'),counts={};
for(const id of g.V230_IDS)for(const vr of g.V230_VARIANTS[id]){let ok=0;
 for(const v of verbs){let r;try{r=g.apply(v,id,{limits:table,variant:vr});}catch(e){
   assert(/verb limit|exclusion|archaic|stative|harmful|honorific or humble|takes time|homographic|no owner verb-limit review|not applicable|restricted/.test(e.message),id+' '+v.japanese+': '+e.message);continue;}
  ok++;assert(r.reading&&/^[ぁ-ゖァ-ヺー]+$/.test(r.reading),id+' '+v.japanese+' reading '+r.reading);
  assert(r.surface.startsWith(r.inputSurface.slice(0,Math.max(0,r.inputSurface.length-3))),id+' '+r.surface);
  // The generated form, in a sentence frame, is detected as its pattern.
  const frame={GP000049:x=>x+'。',GP000052:x=>'今日は'+x+'出かけた。',GP000061:x=>x+'。',GP000063:x=>x+'。',GP000064:x=>x+'。'}[id](r.surface);
  assert(se.detectGrammarPatterns(frame,{includeV230:true}).some(q=>q.id===id),id+' not detected: '+frame);}
 counts[id+':'+vr]=ok;}
assert.deepStrictEqual(counts,{'GP000049:null':447,'GP000052:null':695,'GP000061:null':677,'GP000063:null':675,'GP000063:negative':675,'GP000064:null':449,'GP000064:progressive':430,'GP000064:completed':449});
assert.strictEqual(verbs.length,696);
// AC-F23-003-03: the 31 earlier generators and their variants are unchanged over all 4,500 Master words (hash taken before v2.30).
const h=crypto.createHash('sha256'),ids=[...g.GENERATIVE_IDS,...g.V180_IDS,...g.V210_IDS,...g.V220_IDS];assert.strictEqual(ids.length,31);
for(const v of M)for(const id of ids)for(const vr of (g.V210_VARIANTS[id]||g.V220_VARIANTS[id]||[null]))for(const polite of [true,false]){
 let r;try{r=JSON.stringify(g.apply(v,id,{limits:table,variant:vr,polite,ignoreKeigoDrill:true,ignoreBaseClass:true}));}catch(e){r='X:'+e.message;}h.update(v.id+'|'+id+'|'+vr+'|'+polite+'|'+r+'\n');}
// Re-pinned 2026-12-11 after the owner's instruction on V230-GRAMMAR-SHEET-003 (GP000049-deliberateLimits): the 36 v2.20
// verbs (V003751+) are no longer assumed eligible for ために, Nに＋受身, ようにする, つもり, てみる and ことにする until
// V230-VERB-LIMITS-SHEET-001 is accepted. Verified against the previous engine: with only those 648 results (v2.20 verbs ×
// those six patterns) replaced, the old hash 27827198… reproduces this one, so no other output changed.
// Re-pinned for v2.50 F25-001 (2026-12-12): the ます forms (CF002/004/006/008) and imperative (CF015) of いらっしゃる, おっしゃる and くださる (V000644/V000685/V000769) were corrected. Verified: with those three verbs left out, the old and new engines give the same hash (ae556644…), so nothing else changed. Previous hash b94ebf86…. Re-pinned again 2026-12-12 after V250-CONJUGATION-SHEET-001 (owner-confirmed applicability of the same three verbs' other forms; GP000048's potential variant is now refused for them); the same exclusion check holds.
assert.strictEqual(h.digest('hex'),'0c3edce533c793dce48faf8f35be1dee559227b7b12f6519d0ffb674008affbf');
for(const id of ['GP000015','GP000016','GP000029','GP000037','GP000045'])assert.throws(()=>g.apply(w('悩む'),id,{limits:table}),/no owner verb-limit review yet/);
// applyAll adds v2.30 output only with includeV230.
assert(!g.applyAll(w('食べる'),{limits:table}).some(r=>g.V230_IDS.includes(r.grammarPatternId)));
assert.strictEqual(g.applyAll(w('食べる'),{limits:table,includeV230:true}).filter(r=>g.V230_IDS.includes(r.grammarPatternId)).length,5);
console.log('v2.30 grammar engine: 5 generative patterns, 8 pattern variants over 696 verbs; earlier 31 generators unchanged');
