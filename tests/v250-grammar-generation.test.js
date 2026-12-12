'use strict';
// v2.50 F25-003: the generation proposals on V250-GRAMMAR-SHEET-001 (AC-F25-003-01). The counts and examples quoted in
// the proposals are recomputed here from Master V000001–V005250, the engine's default lists and controlled CF output.
const assert=require('assert'),fs=require('fs'),path=require('path');
const drafts=require('../web/data/v250-grammar-drafts.js'),review=require('../web/data/v250-grammar-review.js');
const conj=require('../web/conjugation-engine.js');
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V005250');
const verbs=M.filter(e=>/^V[123]$/.test(e.pos));
assert.strictEqual(verbs.length,824);
const src=fs.readFileSync(path.join(__dirname,'..','web','grammar-engine.js'),'utf8');
const list=name=>new Set(Function('return '+src.match(new RegExp('const '+name+'=new Set\\((\\[[^\\]]*\\])\\)'))[1])());
const STATIVE=list('STATIVE_SKIP'),HARM=list('HARMFUL'),KEIGO=list('KEIGO_SKIP'),INSTANT=list('V230_INSTANT'),NONCONTROL=list('NONCONTROL');
assert.strictEqual(INSTANT.size,37);
const L={...require('../web/data/v210-verb-limits.js').effective(),...require('../web/data/v230-verb-limits.js').effective(),...(require('../web/data/v240-verb-limits.js').effective()||{})};
const reviewed=v=>!(v.id>'V003750'&&!L[v.id]);
assert(verbs.every(reviewed),'every Master verb has had its verb-limit review');
const ONCE=new Set(['死ぬ','生まれる']);
const has=(s,v)=>s.has(v.japanese);
const tabini=v=>!has(STATIVE,v)&&!has(HARM,v)&&!has(ONCE,v);
const saichuu=v=>!has(STATIVE,v)&&!has(HARM,v)&&!has(INSTANT,v)&&!has(NONCONTROL,v)&&!has(KEIGO,v);
const broadBaHodo=v=>!has(STATIVE,v)&&!has(HARM,v)&&!has(INSTANT,v)&&!has(NONCONTROL,v)&&!has(KEIGO,v)&&!has(ONCE,v)&&(L[v.id]?L[v.id].youNiSuru==='ALLOW':v.id<='V003750');
assert.strictEqual(verbs.filter(tabini).length,803);
assert.strictEqual(verbs.filter(saichuu).length,708);
assert.strictEqual(verbs.filter(broadBaHodo).length,523);
// The closed ば～ほど list: 30 Master verbs.
assert.strictEqual(drafts.BA_HODO_VERBS.length,30);
for(const w of drafts.BA_HODO_VERBS)assert.strictEqual(verbs.filter(v=>v.japanese===w).length,1,w);
// Examples quoted in the proposals come from controlled CF output.
const F=(w,id)=>conj.generate(verbs.find(v=>v.japanese===w)).find(f=>f.id===id);
const baHodo=w=>{const b=F(w,'CF016').surface,d=F(w,'CF001').surface;return b+(b.endsWith('すれば')&&d.endsWith('する')?'する':d)+'ほど';};
assert.deepStrictEqual(['読む','勉強する','来る'].map(w=>F(w,'CF001').surface+'たびに'),['読むたびに','勉強するたびに','来るたびに']);
assert.deepStrictEqual(['食べる','勉強する'].map(w=>F(w,'CF009').surface+'いる最中に'),['食べている最中に','勉強している最中に']);
assert.deepStrictEqual(['読む','勉強する'].map(w=>F(w,'CF009').surface+'いるうちに'),['読んでいるうちに','勉強しているうちに']);
assert.deepStrictEqual(['読む','食べる','勉強する'].map(baHodo),['読めば読むほど','食べれば食べるほど','勉強すればするほど']);
// Sheet rows: one per pattern plus the scope row; all five ACCEPTed with notes (2026-12-12), each note disposed of.
const items=review.items();
assert.deepStrictEqual(items.map(i=>i.id),['GP000058-uchiNiLimit','GP000062-baHodoLimit','GP000067-scope','GP000067-tabiniGenerate','GP000068-saichuuGenerate']);
assert(items.every(i=>i.kind==='GENERATION'));
const text=Object.fromEntries(items.map(i=>[i.id,i.content.text]));
assert(/803 of 824/.test(text['GP000067-tabiniGenerate'])&&/708 of 824/.test(text['GP000068-saichuuGenerate'])&&/708 of 824/.test(text['GP000058-uchiNiLimit']));
assert(/523 verbs/.test(text['GP000062-baHodoLimit'])&&drafts.BA_HODO_VERBS.every(w=>text['GP000062-baHodoLimit'].includes(w)));
assert(/37 change-of-state/.test(text['GP000068-saichuuGenerate']));
const st=review.status();
assert.deepStrictEqual(st.counts,{ACCEPT:5,REVISE:0,REJECT:0});assert.strictEqual(st.notesAwaitingDisposition,0);assert.strictEqual(st.learnerFacing,5);
// The engine generates exactly the accepted sets (tests/v250-grammar-engine.test.js covers Practice and sessions).
const g=require('../web/grammar-engine.js');
assert.deepStrictEqual([...g.V250_IDS].sort(),['GP000058','GP000062','GP000067','GP000068']);
assert.deepStrictEqual([...g.V250_BA_HODO].sort(),[...drafts.BA_HODO_VERBS].sort());
const takes=(v,id)=>{try{g.apply(v,id,{limits:L});return true;}catch(_){return false;}};
assert.deepStrictEqual(verbs.filter(v=>takes(v,'GP000067')).map(v=>v.id),verbs.filter(tabini).map(v=>v.id));
assert.deepStrictEqual(verbs.filter(v=>takes(v,'GP000068')).map(v=>v.id),verbs.filter(saichuu).map(v=>v.id));
assert.deepStrictEqual(verbs.filter(v=>takes(v,'GP000058')).map(v=>v.id),verbs.filter(saichuu).map(v=>v.id));
assert.strictEqual(verbs.filter(v=>takes(v,'GP000062')).length,30);
for(const w of drafts.BA_HODO_VERBS)assert.strictEqual(g.apply(verbs.find(v=>v.japanese===w),'GP000062',{limits:L}).surface,baHodo(w));
console.log('v2.50 grammar generation: 5 rows ACCEPTed; tabini 803, saichuu/uchini 708, ba-hodo 30');
