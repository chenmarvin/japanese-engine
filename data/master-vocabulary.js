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
    typeof module==='object'&&module.exports?require('./n5-batch010.js'):root.JapaneseVocabularyBatch010,
    typeof module==='object'&&module.exports?require('./n5-batch011.js'):root.JapaneseVocabularyBatch011,
    typeof module==='object'&&module.exports?require('./n5-batch012.js'):root.JapaneseVocabularyBatch012,
    typeof module==='object'&&module.exports?require('./n5-batch013.js'):root.JapaneseVocabularyBatch013,
    typeof module==='object'&&module.exports?require('./n5-batch014.js'):root.JapaneseVocabularyBatch014,
    typeof module==='object'&&module.exports?require('./n5-batch015.js'):root.JapaneseVocabularyBatch015,
    typeof module==='object'&&module.exports?require('./n5-batch016.js'):root.JapaneseVocabularyBatch016,
    typeof module==='object'&&module.exports?require('./n5-batch017.js'):root.JapaneseVocabularyBatch017,
    typeof module==='object'&&module.exports?require('./n5-batch018.js'):root.JapaneseVocabularyBatch018,
    typeof module==='object'&&module.exports?require('./n5-batch019.js'):root.JapaneseVocabularyBatch019,
    typeof module==='object'&&module.exports?require('./n5-batch020.js'):root.JapaneseVocabularyBatch020,
    typeof module==='object'&&module.exports?require('./n5-batch021.js'):root.JapaneseVocabularyBatch021,
    typeof module==='object'&&module.exports?require('./n5-batch022.js'):root.JapaneseVocabularyBatch022,
    typeof module==='object'&&module.exports?require('./n5-batch023.js'):root.JapaneseVocabularyBatch023,
    typeof module==='object'&&module.exports?require('./n5-batch024.js'):root.JapaneseVocabularyBatch024,
    typeof module==='object'&&module.exports?require('./n5-batch025.js'):root.JapaneseVocabularyBatch025,
    typeof module==='object'&&module.exports?require('./n4-batch001.js'):root.JapaneseN4Batch001,
    typeof module==='object'&&module.exports?require('./n4-batch002-reviewed.js'):root.JapaneseN4ReviewQuality002,
    typeof module==='object'&&module.exports?require('./n4-batch003.js'):root.JapaneseN4Batch003,
    typeof module==='object'&&module.exports?require('./n4-batch004-source005.js'):root.JapaneseN4Batch004Source005,
    typeof module==='object'&&module.exports?require('./n4-batch005-v170.js'):root.JapaneseN4Batch005V170,
    typeof module==='object'&&module.exports?require('./n3-batch006-v190.js'):root.JapaneseN3Batch006V190,
    typeof module==='object'&&module.exports?require('./n3-batch007-v200.js'):root.JapaneseN3Batch007V200,
    typeof module==='object'&&module.exports?require('./n3-batch008-v220.js'):root.JapaneseN3Batch008V220,
    typeof module==='object'&&module.exports?require('./n3-batch009-v240.js'):root.JapaneseN3Batch009V240,
    typeof module==='object'&&module.exports?require('./n3-batch010-v250.js'):root.JapaneseN3Batch010V250,
    typeof module==='object'&&module.exports?require('./n3-batch011-v260.js'):root.JapaneseN3Batch011V260,
    typeof module==='object'&&module.exports?require('./n3-batch012-v270.js'):root.JapaneseN3Batch012V270,
    typeof module==='object'&&module.exports?require('./n3-batch013-v280.js'):root.JapaneseN3Batch013V280,
    typeof module==='object'&&module.exports?require('./n3-batch014-v290.js'):root.JapaneseN3Batch014V290,
    typeof module==='object'&&module.exports?require('./n3-batch015-v300.js'):root.JapaneseN3Batch015V300
  );
  if(typeof module==='object'&&module.exports)module.exports=data; else root.JapaneseMasterVocabulary=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(base,...batches){
  const entries=[...base.entries,...batches.flatMap(b=>b.entries)];
  return Object.freeze({schemaVersion:'0.10',corpusId:'JE-MASTER-VOCABULARY-N3-6557',curriculumNote:base.curriculumNote,releasedBaseline:Object.freeze({tag:'v0.14.0',firstId:'V000001',lastId:'V000600',count:600}),developmentExpansion:Object.freeze({version:'v3.00.0',level:'N3',firstId:'V006413',lastId:'V006557',count:145,targetCount:6557}),previousExpansion:Object.freeze({version:'v2.90.0',level:'N3',firstId:'V006145',lastId:'V006412',count:268,targetCount:6412}),historicalBaseline:Object.freeze({tag:'v0.7.0',firstId:'V000001',lastId:'V000233',count:233}),entries:Object.freeze(entries)});
});