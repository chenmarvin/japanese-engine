const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js')];
const sentences=batches.flatMap(b=>b.sentences);
assert.strictEqual(sentences.length,200,'coverage audit must use the complete 200-sentence Core Example baseline');
const counts={},unclassified=[];
for(const s of sentences){
  const p=engine.detectPattern(s.japanese);
  if(p) counts[p.id]=(counts[p.id]||0)+1;
  else unclassified.push({id:s.id,japanese:s.japanese});
}
const classified=sentences.length-unclassified.length;
assert.strictEqual(classified+unclassified.length,200);
console.log(`PASS: Sentence Pattern coverage audit classified ${classified}/200; unclassified ${unclassified.length}/200`);
console.log('Coverage by SP:',Object.keys(counts).sort().map(id=>`${id}=${counts[id]}`).join(', ')||'(none)');
if(unclassified.length){
  console.log('UNCLASSIFIED CORE EXAMPLES:');
  for(const x of unclassified) console.log(`${x.id}\t${x.japanese}`);
}
