'use strict';
const assert=require('assert');
const planned=require('../web/planned-session.js');
const progressEngine=require('../web/progress-engine.js');
const ids=Array.from({length:6},(_,i)=>'GP'+String(i+1).padStart(6,'0'));
const vocab=Array.from({length:10},(_,i)=>({id:'V'+(i+1),japanese:'食べる',kana:'たべる',pos:'V2'}));
const plan={mode:'mastery',vocabularyIds:vocab.map(v=>v.id)};
const grammarItems=session=>session.items.filter(item=>item.mode==='grammar');
const allGrammarProgress={attempts:vocab.flatMap(v=>[
 {vocabularyId:v.id,type:'vocabulary-recall',correct:true},
 {vocabularyId:v.id,type:'morphology-recall',correct:true}
])};
const baseline=planned.create(vocab,plan,allGrammarProgress);
assert(grammarItems(baseline).length===10);
// v2.20 F22-006 (OD-5): the generative N5/N4 patterns follow the original six in the rotation.
const V220=['GP000011','GP000015','GP000016','GP000017','GP000022','GP000023','GP000026','GP000029','GP000030','GP000031'];
assert.deepStrictEqual(grammarItems(baseline).map(x=>x.grammarPatternId),[...ids,...V220.slice(0,4)]);
function attempt(id,correct=true,type='grammar-recall'){return {type,vocabularyId:'V1',grammarPatternId:id,correct};}
// The weakness scenario among the original six: the v2.20 patterns have already been practised well (four correct each).
const practisedV220=V220.flatMap(id=>Array.from({length:4},()=>attempt(id)));
const historical=[...allGrammarProgress.attempts,...practisedV220,
 ...Array.from({length:3},()=>attempt(ids[0])),
 ...Array.from({length:3},()=>attempt(ids[1])),
 attempt(ids[2]),attempt(ids[4]),attempt(ids[4]),attempt(ids[5]),
 attempt('GP000007'),attempt(null),attempt(ids[3],true,'vocabulary-recall')
];
const input={attempts:historical};
const selected=planned.create(vocab,plan,input);
assert.deepStrictEqual(grammarItems(selected).map(x=>x.grammarPatternId),[
 'GP000004','GP000003','GP000006','GP000005','GP000001','GP000002',
 'GP000011','GP000015','GP000016','GP000017'
]);
// Without that v2.20 history, unseen v2.20 patterns come straight after the unseen GP000004.
const withoutV220=historical.filter(x=>!practisedV220.includes(x));
assert.deepStrictEqual(grammarItems(planned.create(vocab,plan,{attempts:withoutV220})).map(x=>x.grammarPatternId),['GP000004',...V220.slice(0,9)]);
assert.deepStrictEqual(grammarItems(planned.create(vocab,plan,input)).map(x=>x.grammarPatternId),grammarItems(selected).map(x=>x.grammarPatternId));
assert.strictEqual(historical.length,input.attempts.length);
assert.strictEqual(historical.filter(x=>x.grammarPatternId==='GP000007').length,1);
const firstOnly={attempts:[...allGrammarProgress.attempts,attempt(ids[0],false)]};
assert.strictEqual(grammarItems(planned.create(vocab,plan,firstOnly))[0].grammarPatternId,'GP000002');
const state=progressEngine.record(progressEngine.empty(),{type:'grammar-recall',vocabularyId:'V1',grammarPatternId:'GP000001'},{correct:false});
assert.strictEqual(state.attempts[0].grammarPatternId,'GP000001');
assert.strictEqual(grammarItems(planned.create(vocab,plan,{attempts:[...allGrammarProgress.attempts,...state.attempts]}))[0].grammarPatternId,'GP000002');
const saved=JSON.parse(JSON.stringify(selected));
assert.deepStrictEqual(grammarItems(planned.restore(vocab,saved)).map(x=>x.grammarPatternId),grammarItems(selected).map(x=>x.grammarPatternId));
const recorded=planned.record(selected,selected.items[0],{correct:true});
assert.deepStrictEqual(grammarItems(planned.restore(vocab,JSON.parse(JSON.stringify(recorded)))).map(x=>x.grammarPatternId),grammarItems(selected).map(x=>x.grammarPatternId));
const legacy=JSON.parse(JSON.stringify(selected));
for(const item of legacy.items)delete item.grammarPatternId;
assert(grammarItems(planned.restore(vocab,legacy)).every(x=>x.grammarPatternId==='GP000001'));
assert(selected.items.every(x=>x.mode==='grammar'||x.grammarPatternId===null));
console.log('PASS: F6-003-C cross-session grammar coverage (six patterns, then v2.20) uses unseen-first GP selection with F6-003-D weakness-aware ordering, deterministic ties, incremental counts, invalid-history guards and immutable restore');
