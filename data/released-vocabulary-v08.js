(function(root,factory){
  const data=factory(
    typeof module==='object'&&module.exports?require('./vocabulary.js'):root.JapaneseVocabulary,
    typeof module==='object'&&module.exports?require('./n5-adjectives.js'):root.JapaneseVocabularyBatch002,
    typeof module==='object'&&module.exports?require('./n5-lexical.js'):root.JapaneseVocabularyBatch003,
    typeof module==='object'&&module.exports?require('./n5-batch004.js'):root.JapaneseVocabularyBatch004,
    typeof module==='object'&&module.exports?require('./n5-batch005.js'):root.JapaneseVocabularyBatch005,
    typeof module==='object'&&module.exports?require('./n5-batch006.js'):root.JapaneseVocabularyBatch006,
    typeof module==='object'&&module.exports?require('./n5-batch007.js'):root.JapaneseVocabularyBatch007,
    typeof module==='object'&&module.exports?require('./n5-batch008.js'):root.JapaneseVocabularyBatch008,
    typeof module==='object'&&module.exports?require('./n5-batch009.js'):root.JapaneseVocabularyBatch009,
    typeof module==='object'&&module.exports?require('./n5-batch010.js'):root.JapaneseVocabularyBatch010
  );
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseReleasedVocabularyV08=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(base,...batches){
  const entries=[...base.entries,...batches.flatMap(b=>b.entries)];
  if(entries.length!==320)throw new Error('v0.8 released vocabulary snapshot must contain exactly 320 entries');
  return Object.freeze({schemaVersion:'0.1',corpusId:'JE-RELEASED-VOCABULARY-V08',release:Object.freeze({tag:'v0.8.0',firstId:'V000001',lastId:'V000320',count:320}),entries:Object.freeze(entries)});
});
