const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js')];
const sentences=batches.flatMap(b=>b.sentences);
assert.strictEqual(sentences.length,200,'coverage audit must use the complete 200-sentence Core Example baseline');
const primaryCounts={},structuralCounts={},grammarCounts={},noPrimary=[],noLayer=[];
let structuralSentenceCount=0,grammarSentenceCount=0,multiStructuralCount=0,layeredSpGpCount=0;
for(const s of sentences){
  const primary=engine.detectPattern(s.japanese),sps=engine.detectStructuralPatterns(s.japanese),gps=engine.detectGrammarPatterns(s.japanese);
  if(primary)primaryCounts[primary.id]=(primaryCounts[primary.id]||0)+1;else noPrimary.push({id:s.id,japanese:s.japanese});
  if(sps.length){structuralSentenceCount++;for(const p of sps)structuralCounts[p.id]=(structuralCounts[p.id]||0)+1;}
  if(gps.length){grammarSentenceCount++;for(const p of gps)grammarCounts[p.id]=(grammarCounts[p.id]||0)+1;}
  if(sps.length>1)multiStructuralCount++;
  if(sps.length&&gps.length)layeredSpGpCount++;
  if(!sps.length&&!gps.length)noLayer.push({id:s.id,japanese:s.japanese});
}
assert.strictEqual(sentences.length,200);
assert.ok(structuralSentenceCount>=sentences.length-noPrimary.length,'multi-layer structural coverage must not be lower than legacy primary coverage');
console.log(`PASS: Multi-layer Sentence coverage audit over 200 Core Examples; structural=${structuralSentenceCount}/200, grammar=${grammarSentenceCount}/200, multi-SP=${multiStructuralCount}, SP+GP=${layeredSpGpCount}, no-SP/GP=${noLayer.length}`);
console.log('Primary SP coverage:',Object.keys(primaryCounts).sort().map(id=>`${id}=${primaryCounts[id]}`).join(', ')||'(none)');
console.log('Structural SP matches:',Object.keys(structuralCounts).sort().map(id=>`${id}=${structuralCounts[id]}`).join(', ')||'(none)');
console.log('Detected GP matches:',Object.keys(grammarCounts).sort().map(id=>`${id}=${grammarCounts[id]}`).join(', ')||'(none)');
if(noLayer.length){console.log('NO CONTROLLED SP/GP LAYER MATCH:');for(const x of noLayer)console.log(`${x.id}\t${x.japanese}`);}
