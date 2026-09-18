const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batch016=require('../web/data/n5-batch016-examples.js'),batch017=require('../web/data/n5-batch017-examples.js');
const cases=Object.freeze([
 {id:'S000316',japanese:'山に登ります。',decision:'extend-existing-sp',target:'SP000011',rationale:'登る selects a に-marked endpoint/goal; this belongs with the controlled verb-governed に target/endpoint family rather than generic destination motion.'},
 {id:'S000325',japanese:'二日休みます。',decision:'defer-new-capability',target:null,rationale:'二日 is an unmarked duration. No current SP models bare duration + verb, and one example is insufficient to add a controlled duration pattern.'},
 {id:'S000337',japanese:'姉は来月結婚します。',decision:'intentional-unmarked-time',target:null,rationale:'来月 is an unmarked temporal adverbial. Existing SP000007 is specifically に-marked time, so widening it would erase a useful structural distinction.'},
 {id:'S000358',japanese:'兄弟は二人います。',decision:'extend-existing-sp',target:'SP000009',rationale:'This is topic-first animate quantity existence, parallel to already controlled quantity/existence behavior and corpus S000319 子供が二人います。'},
 {id:'S000461',japanese:'日曜日は休みます。',decision:'defer-new-capability',target:null,rationale:'日曜日は is a temporal topic, not SP000007 TにV. Do not reinterpret は as に merely to close coverage.'}
]);
for(const x of cases){const a=engine.analyze({id:x.id,japanese:x.japanese});assert(a,x.id+' must analyze');if(x.id==='S000316')assert.deepStrictEqual(a.sentencePatternIds,['SP000011'],'implemented reviewed S000316 decision');else if(x.id==='S000358')assert.deepStrictEqual(a.sentencePatternIds,['SP000009'],'implemented reviewed S000358 decision');else assert.strictEqual(a.sentencePatternIds.length+a.grammarPatternIds.length+a.expressionPatternIds.length,0,x.id+' must remain a gap until its reviewed decision is implemented');assert(x.rationale.length>40);}
assert.deepStrictEqual(cases.filter(x=>x.decision==='extend-existing-sp').map(x=>x.id),['S000316','S000358']);
assert.deepStrictEqual(cases.filter(x=>x.decision!=='extend-existing-sp').map(x=>x.id),['S000325','S000337','S000461']);
for(const s of [...batch016.sentences,...batch017.sentences]){const a=engine.analyze(s);assert(a,`${s.id} must analyze`);assert(a.sentencePatternIds.length+a.grammarPatternIds.length+a.expressionPatternIds.length>0,`${s.id} Batch016/017 must remain analytically covered`);}
console.log('PASS: 5/5 capability-review gaps assessed; S000316→SP000011 and S000358→SP000009 implemented; no new SP/GP/EP created');
