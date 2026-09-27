const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js')];
const sentences=batches.flatMap(b=>b.sentences);
assert.strictEqual(sentences.length,200,'coverage audit must use the complete 200-sentence Core Example baseline');
const primaryCounts={},structuralCounts={},grammarCounts={},expressionCounts={},noPrimary=[],noLayer=[],noAnalysis=[],secondaryEvidence={SP000005:[],SP000006:[],SP000012:[],SP000013:[]};
let structuralSentenceCount=0,grammarSentenceCount=0,multiStructuralCount=0,layeredSpGpCount=0;
for(const s of sentences){
  const primary=engine.detectPattern(s.japanese),sps=engine.detectStructuralPatterns(s.japanese),gps=engine.detectGrammarPatterns(s.japanese),expressions=engine.detectExpressions(s.japanese),spIds=sps.map(p=>p.id);
  for(const p of expressions)expressionCounts[p.id]=(expressionCounts[p.id]||0)+1;
  if(primary)primaryCounts[primary.id]=(primaryCounts[primary.id]||0)+1;else noPrimary.push({id:s.id,japanese:s.japanese});
  if(sps.length){structuralSentenceCount++;for(const p of sps)structuralCounts[p.id]=(structuralCounts[p.id]||0)+1;}
  if(gps.length){grammarSentenceCount++;for(const p of gps)grammarCounts[p.id]=(grammarCounts[p.id]||0)+1;}
  if(sps.length>1)multiStructuralCount++;
  if(sps.length&&gps.length)layeredSpGpCount++;
  if(!sps.length&&!gps.length)noLayer.push({id:s.id,japanese:s.japanese,epIds:expressions.map(p=>p.id)});
  if(!sps.length&&!gps.length&&!expressions.length)noAnalysis.push({id:s.id,japanese:s.japanese});
  for(const id of Object.keys(secondaryEvidence))if(spIds.includes(id)&&primary?.id!==id)secondaryEvidence[id].push({id:s.id,japanese:s.japanese,primary:primary?.id||'-',all:spIds.join('+')});
}
assert.strictEqual(sentences.length,200);
assert.ok(structuralSentenceCount>=sentences.length-noPrimary.length,'multi-layer structural coverage must not be lower than legacy primary coverage');
const reviewedAnalyticalGaps=Object.freeze({
    S000014:'conditional と clause is valid Japanese but remains outside the current controlled GP registry; it must not be misclassified as companion と',
  S000075:'contrastive が clause remains outside the current controlled GP registry',
  S000098:'いただきます is a formulaic meal expression without a current controlled EP',
  S000099:'ごちそうさまでした is a formulaic meal expression and must not be misclassified as SP000020 まで',
  S000166:'海へ流れます is a lexical directional predicate, not controlled destination-motion SP000004',
  S000178:'図書館へ返します uses a return target; 返す is not a controlled SP000004 motion verb'
});
assert.deepStrictEqual(
  noAnalysis.map(x=>x.id),
  Object.keys(reviewedAnalyticalGaps),
  'first-200 analytical gaps must match the explicitly reviewed boundary set'
);
for(const [id,reason] of Object.entries(reviewedAnalyticalGaps))
  assert.ok(reason.length>20,`${id} requires an explicit analytical rationale`);
console.log(`PASS: Multi-layer Sentence coverage audit over 200 Core Examples; structural=${structuralSentenceCount}/200, grammar=${grammarSentenceCount}/200, multi-SP=${multiStructuralCount}, SP+GP=${layeredSpGpCount}, no-SP/GP=${noLayer.length}`);
console.log('Primary SP coverage:',Object.keys(primaryCounts).sort().map(id=>`${id}=${primaryCounts[id]}`).join(', ')||'(none)');
console.log('Structural SP matches:',Object.keys(structuralCounts).sort().map(id=>`${id}=${structuralCounts[id]}`).join(', ')||'(none)');
console.log('Detected GP matches:',Object.keys(grammarCounts).sort().map(id=>`${id}=${grammarCounts[id]}`).join(', ')||'(none)');
console.log('Expression/discourse matches:',Object.keys(expressionCounts).sort().map(id=>`${id}=${expressionCounts[id]}`).join(', ')||'(none)');
console.log(`Analytical coverage: ${sentences.length-noAnalysis.length}/200 (SP, GP or EP); reviewed analytical boundaries=${noAnalysis.length}; structural coverage remains separately measured.`);
for(const id of Object.keys(secondaryEvidence)){
  console.log(`SECONDARY ${id} EVIDENCE (${secondaryEvidence[id].length}):`);
  for(const x of secondaryEvidence[id])console.log(`${x.id}\tprimary=${x.primary}\tall=${x.all}\t${x.japanese}`);
}
if(noLayer.length){console.log('NO STRUCTURAL SP / PRODUCTIVE GP MATCH (EP-COVERED):');for(const x of noLayer)console.log(`${x.id}\tEP=${x.epIds.join('+')}\t${x.japanese}`);}
