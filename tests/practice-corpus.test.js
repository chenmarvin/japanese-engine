const assert=require('assert'),practice=require('../web/practice-engine.js'),master=require('../web/data/master-vocabulary.js');
const batches=['core-examples-coverage','n5-batch004-examples','n5-batch005-examples','n5-batch006-examples','n5-batch007-examples',...Array.from({length:18},(_,i)=>'n5-batch'+String(i+8).padStart(3,'0')+'-examples')].map(x=>require('../web/data/'+x+'.js'));
const sentences=batches.flatMap(x=>x.sentences),links=batches.flatMap(x=>x.links),byS=new Map(sentences.map(x=>[x.id,x]));
assert.strictEqual(master.entries.length,600);assert.strictEqual(links.length,600);
for(const v of master.entries){const l=links.find(x=>x.vocabularyId===v.id&&x.role==='primary');assert(l,v.id+' primary link');const q=practice.createVocabularyRecall(v,byS.get(l.sentenceId),l);assert.strictEqual(q.vocabularyId,v.id);assert.strictEqual(q.sentenceId,l.sentenceId);assert(practice.check(q,v.japanese).correct);assert(practice.check(q,v.kana).correct);}
console.log('PASS: Practice Engine generates traceable vocabulary-recall exercises for all 600 frozen N5 records');
