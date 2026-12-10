'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const planned=require('../web/planned-session.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const practice=require('../web/practice-engine.js');
const ids=Array.from({length:6},(_,i)=>'GP'+String(i+1).padStart(6,'0'));
const vocab=Array.from({length:10},(_,i)=>({id:'V'+(i+1),japanese:'食べる',kana:'たべる',pos:'V2'}));
const plan={mode:'mastery',vocabularyIds:vocab.map(v=>v.id)};
const session=planned.create(vocab,plan);
const grammarItems=session.items.filter(item=>item.mode==='grammar');
assert(grammarItems.length>0);
assert.deepStrictEqual(grammarItems.map(x=>x.grammarPatternId),ids.slice(0,grammarItems.length));
assert(session.items.filter(x=>x.mode!=='grammar').every(x=>x.grammarPatternId===null));
const grammarPlan={mode:'mastery',vocabularyIds:vocab.map(v=>v.id)};
const progress={attempts:vocab.flatMap(v=>[
 {vocabularyId:v.id,type:'vocabulary-recall',correct:true},
 {vocabularyId:v.id,type:'morphology-recall',correct:true}
])};
const allGrammar=planned.create(vocab,grammarPlan,progress);
assert(allGrammar.items.every(x=>x.mode==='grammar'));
// v2.20 F22-006 (OD-5): after the original six, the rotation continues with the generative N5/N4 patterns the verb takes.
assert.deepStrictEqual(allGrammar.items.map(x=>x.grammarPatternId),[...ids,'GP000011','GP000015','GP000016','GP000017']);
for(const item of allGrammar.items){
 const v=vocab.find(v=>v.id===item.vocabularyId);
 const o=grammar.V220_IDS.includes(item.grammarPatternId)?{limits:require('../web/data/v210-verb-limits.js').effective(),variant:item.grammarVariant}:null;
 const q=o?practice.createGrammarRecall(v,grammar,patterns,item.grammarPatternId,'zh-TW',o):practice.createGrammarRecall(v,grammar,patterns,item.grammarPatternId);
 assert.strictEqual(q.grammarPatternId,item.grammarPatternId);
 assert.strictEqual(q.answer,(o?grammar.apply(v,item.grammarPatternId,o):grammar.apply(v,item.grammarPatternId)).surface);
}
const saved=JSON.parse(JSON.stringify(allGrammar));
const restored=planned.restore(vocab,saved);
assert(restored);
assert.deepStrictEqual(restored.items.map(x=>x.grammarPatternId),allGrammar.items.map(x=>x.grammarPatternId));
const partial=planned.record(allGrammar,allGrammar.items[0],{correct:true});
const resumed=planned.restore(vocab,JSON.parse(JSON.stringify(partial)));
assert(resumed);
assert.strictEqual(resumed.items[0].grammarPatternId,'GP000001');
assert.strictEqual(resumed.items[0].opportunitiesCompleted,partial.items[0].opportunitiesCompleted);
const legacy=JSON.parse(JSON.stringify(allGrammar));
for(const item of legacy.items)delete item.grammarPatternId;
assert(planned.restore(vocab,legacy).items.every(x=>x.grammarPatternId==='GP000001'));
const invalid=JSON.parse(JSON.stringify(allGrammar));
invalid.items[0].grammarPatternId='GP000007';
assert.strictEqual(planned.restore(vocab,invalid).items[0].grammarPatternId,'GP000001');
const mixed=JSON.parse(JSON.stringify(session));
mixed.items.find(x=>x.mode!=='grammar').grammarPatternId='GP000006';
assert(planned.restore(vocab,mixed).items.filter(x=>x.mode!=='grammar').every(x=>x.grammarPatternId===null));
const app=fs.readFileSync(path.join(__dirname,'../web/app.js'),'utf8');
const start=app.indexOf('function makeSessionExercise('),end=app.indexOf('function sessionSelectionReason(',start);
assert(start>=0&&end>start,'Session exercise boundaries missing');
const source=app.slice(start,end);
assert(source.includes("item.grammarPatternId||'GP000001'"));
assert(source.includes('Planned Session grammar generation failed'));
assert(!source.includes('catch(_){}}'),'Grammar generation errors must not silently fall back');
assert(app.includes("JapanesePracticeRuleExplanationUI.render(document.querySelector('#sessionRuleExplanation')"));
console.log('PASS: F6-003-B deterministic Planned Session grammar allocation (six patterns, then v2.20), generation, persistence, legacy/invalid restore and existing evidence wiring');
