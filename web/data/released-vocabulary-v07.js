(function(root,factory){
 const data=factory(
  typeof module==='object'&&module.exports?require('./vocabulary.js'):root.JapaneseVocabulary,
  typeof module==='object'&&module.exports?require('./n5-adjectives.js'):root.JapaneseVocabularyN5Adjectives,
  typeof module==='object'&&module.exports?require('./n5-lexical.js'):root.JapaneseVocabularyN5Lexical,
  typeof module==='object'&&module.exports?require('./n5-batch004.js'):root.JapaneseVocabularyBatch004,
  typeof module==='object'&&module.exports?require('./n5-batch005.js'):root.JapaneseVocabularyBatch005,
  typeof module==='object'&&module.exports?require('./n5-batch006.js'):root.JapaneseVocabularyBatch006,
  typeof module==='object'&&module.exports?require('./n5-batch007.js'):root.JapaneseVocabularyBatch007,
  typeof module==='object'&&module.exports?require('./n5-batch008.js'):root.JapaneseVocabularyBatch008
 );
 if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseReleasedVocabularyV07=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(base,...batches){
 const entries=[...base.entries,...batches.flatMap(b=>b.entries)];
 if(entries.length!==233)throw new Error('v0.7 released vocabulary snapshot must contain exactly 233 records');
 return Object.freeze({schemaVersion:'0.1',corpusId:'JE-RELEASED-VOCABULARY-V07',release:Object.freeze({tag:'v0.7.0',firstId:'V000001',lastId:'V000233',count:233}),entries:Object.freeze(entries)});
});
