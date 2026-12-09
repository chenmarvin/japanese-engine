(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapanesePracticeEngine=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
function normalize(x){return String(x??'').trim().replace(/[\s　]+/g,'').replace(/[。！？!?]+$/g,'');}
function createVocabularyRecall(vocabulary,sentence,link,locale='zh-TW'){
  if(!vocabulary||!sentence||!link)throw new Error('vocabulary, sentence, and primary link are required');
  if(link.vocabularyId!==vocabulary.id||link.sentenceId!==sentence.id||link.role!=='primary')throw new Error('practice traceability mismatch');
  const prompt=locale==='en'?vocabulary.meanings.en:vocabulary.meanings['zh-TW'];
  return Object.freeze({type:'vocabulary-recall',vocabularyId:vocabulary.id,sentenceId:sentence.id,prompt,answer:vocabulary.japanese,acceptedAnswers:Object.freeze([...new Set([vocabulary.japanese,vocabulary.kana])]),example:sentence.japanese});
}
function createMorphologyRecall(vocabulary,morphology,form,locale='zh-TW'){
  if(!vocabulary||!morphology||!form)throw new Error('vocabulary, morphology, and form are required');
  const generated=morphology.generate(vocabulary),target=generated.forms.find(x=>(x.id&&x.id===form)||(x.key&&x.key===form));
  if(!target||!target.surface)throw new Error('requested morphology form is not available');
  const formId=target.id||target.key,label=locale==='en'?(target.labelEn||target.key):(target.labelZhTW||target.key);
  return Object.freeze({type:'morphology-recall',vocabularyId:vocabulary.id,morphologyType:generated.type,formId,prompt:`${vocabulary.japanese} → ${label}`,answer:target.surface,acceptedAnswers:Object.freeze([...new Set([target.surface,target.reading].filter(Boolean))])});
}
// v2.10 F21-004: options are passed to the Grammar Engine (N3 patterns need options.limits, the owner-confirmed verb
// limits; options.variant picks negative / potential). When a pattern has several variants the prompt names the input form.
const VARIANT_LABELS=Object.freeze({default:{zh:'辭書形',en:'dictionary form'},negative:{zh:'ない形',en:'ない form'},potential:{zh:'可能形',en:'potential form'}});
function createGrammarRecall(vocabulary,grammar,patterns,patternId,locale='zh-TW',options=null){
  if(!vocabulary||!grammar||!patterns||!patternId)throw new Error('vocabulary, grammar, patterns, and patternId are required');
  const pattern=patterns.getById(patternId);if(!pattern)throw new Error('unknown grammar pattern');
  const generated=options?grammar.apply(vocabulary,patternId,options):grammar.apply(vocabulary,patternId),label=locale==='en'?pattern.labelEn:pattern.labelZhTW;
  // v2.20 F22-006: the generative N5/N4 patterns carry variants the same way.
  const variants=(grammar.V210_VARIANTS&&grammar.V210_VARIANTS[patternId])||(grammar.V220_VARIANTS&&grammar.V220_VARIANTS[patternId]),variant=options&&options.variant||null;
  let hint=variants&&variants.length>1?' · '+VARIANT_LABELS[variant||'default'][locale==='en'?'en':'zh']:'';
  // v2.20 owner correction (GP000016-answerForms): ～てくれる／～てくれます names the form asked for.
  if(patternId==='GP000017')hint=' · '+(options&&options.polite?(locale==='en'?'polite form (～てくれます)':'丁寧形（～てくれます）'):(locale==='en'?'plain form (～てくれる)':'普通形（～てくれる）'));
  return Object.freeze({type:'grammar-recall',vocabularyId:vocabulary.id,grammarPatternId:pattern.id,inputFormId:generated.inputFormId||null,...(variants?{grammarVariant:variant}:{}),prompt:`${vocabulary.japanese} → ${pattern.patternJa} · ${label}${hint}`,answer:generated.surface,acceptedAnswers:Object.freeze([...new Set([generated.surface,generated.reading].filter(Boolean))])});
}
function check(exercise,response){if(!exercise||!Array.isArray(exercise.acceptedAnswers))throw new Error('invalid exercise');const actual=normalize(response);return Object.freeze({correct:exercise.acceptedAnswers.some(x=>normalize(x)===actual),expected:exercise.answer,response:String(response??'')});}
return Object.freeze({normalize,createVocabularyRecall,createMorphologyRecall,createGrammarRecall,check});
});
