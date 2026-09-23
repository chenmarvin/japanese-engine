const assert=require('assert');
const batches=[
require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js'),
require('../web/data/n5-batch008-examples.js'),require('../web/data/n5-batch009-examples.js'),require('../web/data/n5-batch010-examples.js'),require('../web/data/n5-batch011-examples.js'),require('../web/data/n5-batch012-examples.js'),require('../web/data/n5-batch013-examples.js'),require('../web/data/n5-batch014-examples.js'),require('../web/data/n5-batch015-examples.js'),require('../web/data/n5-batch016-examples.js'),require('../web/data/n5-batch017-examples.js'),require('../web/data/n5-batch018-examples.js'),require('../web/data/n5-batch019-examples.js'),require('../web/data/n5-batch020-examples.js'),require('../web/data/n5-batch021-examples.js'),require('../web/data/n5-batch022-examples.js'),require('../web/data/n5-batch023-examples.js'),require('../web/data/n5-batch024-examples.js'),require('../web/data/n5-batch025-examples.js'),
require('../web/data/n4-batch001-examples.js'),require('../web/data/n4-batch002-examples-reviewed.js'),require('../web/data/n4-batch003-examples-reviewed-001.js'),require('../web/data/n4-batch003-examples-reviewed-002.js'),require('../web/data/n4-batch003-examples-reviewed-003.js'),require('../web/data/n4-batch003-examples-reviewed-004.js')];
const sentences=batches.flatMap(b=>b.sentences||[]),byId=new Map(sentences.map(s=>[s.id,s]));assert.strictEqual(sentences.length,1170);assert.strictEqual(byId.size,1170);
const evidence={
ba:sentences.filter(s=>/(?:^|[、，\s])(?:[^、，。！？!?]*?)(?:えば|けば|げば|せば|てば|ねば|べば|めば|れば)(?=[、，]|[^か])/u.test(s.japanese)&&!/例えば/.test(s.japanese)),
tara:sentences.filter(s=>/(?:たら|だら)/.test(s.japanese)),
mochiron:sentences.filter(s=>/(?:^|[、。！？!?])もちろん(?:[、，]|[^。！？!?])/.test(s.japanese))
};
assert(evidence.ba.some(s=>s.id==='S001090'));assert(!evidence.ba.some(s=>s.id==='S000936'),'例えば is lexicalized and must not count as ～ば conditional evidence');assert(evidence.tara.some(s=>s.id==='S001129'));assert(evidence.mochiron.some(s=>s.id==='S001115'));
const decision=(xs,id,type)=>Object.freeze({candidate:id,type,evidenceCount:xs.length,evidenceIds:xs.map(s=>s.id),decision:xs.length>=2?'review-for-promotion':'retain-candidate',reason:xs.length>=2?'Repeated corpus evidence exists; perform linguistic boundary review before assigning a stable controlled ID.':'Only one corpus example is evidenced; do not assign a stable controlled ID from a singleton.'});
const decisions=[decision(evidence.ba,'BA-CONDITIONAL','GP'),decision(evidence.tara,'TARA-CONDITIONAL','GP'),decision(evidence.mochiron,'MOCHIRON','EP')];
console.log('PASS: v0.35 candidate-evidence review scanned all 1170 Core Examples; no automatic GP/SP/EP promotion');
for(const d of decisions){console.log(d.candidate+'\t'+d.type+'\tevidence='+d.evidenceCount+'\tdecision='+d.decision+'\tids='+(d.evidenceIds.join(',')||'-'));for(const id of d.evidenceIds)console.log('  '+id+'\t'+byId.get(id).japanese);}
