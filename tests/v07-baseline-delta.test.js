const engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js')];
const sentences=batches.flatMap(b=>b.sentences);
console.log('v0.7 detector evidence requiring explicit baseline review:');
for(const s of sentences){const ids=engine.detectStructuralPatterns(s.japanese).map(x=>x.id);if(ids.includes('SP000017')||ids.includes('SP000007')||ids.length>1)console.log(`${s.id}\t${ids.join('+')}\t${s.japanese}`);}
console.log('INFO: diagnostic only; compare semantic deltas with frozen v0.6 metrics before updating v0.7 acceptance expectations.');