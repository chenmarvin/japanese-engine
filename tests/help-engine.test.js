const assert=require('assert');
const engine=require('../web/help-engine.js');

const te=engine.getTopicsForConjugation('CF009');
assert(te.some(t=>t.id==='HT000002'),'CF009 must resolve to te-form Help');
assert(te.some(t=>t.id==='HT000010'),'CF009 must resolve to ～てください Help');
const request=engine.getTopicsForGrammar('GP000001');
assert(request.some(t=>t.id==='HT000010'),'GP000001 must resolve to ～てください Help');
const aspect=engine.getTopicsForGrammar('GP000002');
assert(aspect.some(t=>t.id==='HT000011'),'GP000002 must resolve to ～ている Help');
const obligation=engine.getTopicsForGrammar('GP000006');
assert(obligation.some(t=>t.id==='HT000015'),'GP000006 must resolve to obligation Help');
assert.strictEqual(engine.getTopic('HT000006').key,'ikuException');
assert.strictEqual(engine.getTopic('kuruReadings').id,'HT000009');
assert(engine.search('行って').some(t=>t.id==='HT000006'),'search should find 行く exception');
assert(engine.search('potential').some(t=>t.id==='HT000005'),'English search should work');
assert(engine.search('不可以').some(t=>t.id==='HT000014'),'Traditional Chinese search should work');
console.log('PASS: Help Engine CF/GP retrieval, direct lookup and multilingual search verified');
