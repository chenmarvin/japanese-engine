(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapanesePracticeEngine=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
function normalize(x){return String(x??'').trim().replace(/[\s　]+/g,'').replace(/[。！？!?]+$/g,'');}
function createVocabularyRecall(vocabulary,sentence,link,locale='zh-TW'){
  if(!vocabulary||!sentence||!link)throw new Error('vocabulary, sentence, and primary link are required');
  if(link.vocabularyId!==vocabulary.id||link.sentenceId!==sentence.id||link.role!=='primary')throw new Error('practice traceability mismatch');
  const prompt=locale==='en'?vocabulary.meanings.en:vocabulary.meanings['zh-TW'];
  return Object.freeze({type:'vocabulary-recall',vocabularyId:vocabulary.id,sentenceId:sentence.id,prompt,answer:vocabulary.japanese,acceptedAnswers:Object.freeze([...new Set([vocabulary.japanese,vocabulary.kana])]),example:sentence.japanese});
}
function check(exercise,response){if(!exercise||!Array.isArray(exercise.acceptedAnswers))throw new Error('invalid exercise');const actual=normalize(response);return Object.freeze({correct:exercise.acceptedAnswers.some(x=>normalize(x)===actual),expected:exercise.answer,response:String(response??'')});}
return Object.freeze({normalize,createVocabularyRecall,check});
});
