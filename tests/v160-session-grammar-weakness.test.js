'use strict';
const assert=require('assert');
const planned=require('../web/planned-session.js');
const progressEngine=require('../web/progress-engine.js');
const ids=Array.from({length:6},(_,i)=>'GP'+String(i+1).padStart(6,'0'));
const vocab=Array.from({length:12},(_,i)=>({id:'V'+(i+1),japanese:'食べる',kana:'たべる',pos:'V2'}));
const plan={mode:'mastery',vocabularyIds:vocab.map(v=>v.id)};
const V220=['GP000011','GP000015','GP000016','GP000017','GP000022','GP000023','GP000026','GP000029','GP000030','GP000031'];
// v2.20 F22-006 (OD-5): the weakness scenarios concern the original six; the v2.20 patterns in the rotation have already
// been practised well (four correct each), so they follow the six and, being least allocated, fill the second half.
const base=[...vocab.flatMap(v=>[{type:'vocabulary-recall',vocabularyId:v.id,correct:true},{type:'morphology-recall',vocabularyId:v.id,correct:true}]),
 ...V220.flatMap(id=>Array.from({length:4},()=>({type:'grammar-recall',vocabularyId:'V_HISTORY',grammarPatternId:id,correct:true})))];
function grammar(id,correct){return {type:'grammar-recall',vocabularyId:'V_HISTORY',grammarPatternId:id,correct};}
function pick(attempts){const session=planned.create(vocab,plan,{attempts:[...base,...attempts]});assert.strictEqual(session.items.length,12);assert(session.items.every(x=>x.mode==='grammar'));return session;}
const empty=pick([]);
assert.deepStrictEqual(empty.items.map(x=>x.grammarPatternId),[...ids,...V220.slice(0,6)]);
const partial=pick([grammar(ids[0],false),grammar(ids[1],true)]);
assert.deepStrictEqual(partial.items.slice(0,6).map(x=>x.grammarPatternId),ids.slice(2).concat(ids.slice(0,2)));
const history=[
 grammar(ids[0],true),grammar(ids[0],true),
 grammar(ids[1],false),grammar(ids[1],false),
 grammar(ids[2],false),grammar(ids[2],true),
 grammar(ids[3],true),
 grammar(ids[4],false),grammar(ids[4],true),grammar(ids[4],true),grammar(ids[4],false),
 grammar(ids[5],true),grammar(ids[5],true)
];
const selected=pick(history);
assert.deepStrictEqual(selected.items.slice(0,6).map(x=>x.grammarPatternId),[
 ids[1],ids[2],ids[4],ids[3],ids[0],ids[5]
]);
assert.deepStrictEqual(selected.items.slice(6).map(x=>x.grammarPatternId),V220.slice(0,6));
assert.deepStrictEqual(pick(history).items.map(x=>x.grammarPatternId),selected.items.map(x=>x.grammarPatternId));
const ignored=pick([...history,grammar('GP000007',false),{...grammar(ids[0],false),type:'vocabulary-recall'},grammar(null,false)]);
assert.deepStrictEqual(ignored.items.map(x=>x.grammarPatternId),selected.items.map(x=>x.grammarPatternId));
const recorded=progressEngine.record(progressEngine.empty(),{type:'grammar-recall',vocabularyId:'V_HISTORY',grammarPatternId:ids[0]},{correct:false});
assert.strictEqual(recorded.attempts[0].correct,false);
assert.strictEqual(pick([...recorded.attempts]).items[0].grammarPatternId,ids[1]);
const saved=JSON.parse(JSON.stringify(selected));
assert.deepStrictEqual(planned.restore(vocab,saved).items.map(x=>x.grammarPatternId),selected.items.map(x=>x.grammarPatternId));
const updated=planned.record(selected,selected.items[0],{correct:false});
assert.deepStrictEqual(planned.restore(vocab,JSON.parse(JSON.stringify(updated))).items.map(x=>x.grammarPatternId),selected.items.map(x=>x.grammarPatternId));
assert(selected.items.every(x=>Object.isFrozen(x)));
console.log('PASS: F6-003-D grammar weakness prioritizes unseen coverage, then accuracy and count with deterministic allocation (six patterns, then v2.20) and restore');
