(function(root,factory){
 const data=factory(
  typeof module==='object'&&module.exports?require('./released-vocabulary-v08.js'):root.JapaneseReleasedVocabularyV08,
  typeof module==='object'&&module.exports?require('./n5-batch011.js'):root.JapaneseVocabularyBatch011
 );if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseVocabularySnapshotV09PreBatch012=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(v08,b11){
 const entries=[...v08.entries,...b11.entries];
 if(entries.length!==354)throw new Error('v0.9 pre-Batch012 vocabulary snapshot must contain exactly 354 entries');
 return Object.freeze({schemaVersion:'0.1',corpusId:'JE-V09-PRE-BATCH012',baseline:Object.freeze({firstId:'V000001',lastId:'V000354',count:354}),entries:Object.freeze(entries)});
});