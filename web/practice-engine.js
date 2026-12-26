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
const V230_HINTS=Object.freeze({
  GP000061:{default:{zh:'丁寧形（～たばかりです）',en:'polite form (～たばかりです)'}},
  GP000063:{default:{zh:'肯定・丁寧形（～てほしいです）',en:'affirmative, polite (～てほしいです)'},negative:{zh:'否定・丁寧形（～ないでほしいです）',en:'negative, polite (～ないでほしいです)'}},
  GP000064:{default:{zh:'正要做・丁寧形（Vるところです）',en:'about to, polite (Vるところです)'},progressive:{zh:'正在做・丁寧形（Vているところです）',en:'in the middle of, polite (Vているところです)'},
   completed:{zh:'剛做完・丁寧形（Vたところです）',en:'just done, polite (Vたところです)'}}});
// v2.50 F25-003: the registry pattern also covers shapes that are not generated, so the prompt names the generated shape.
const V250_HINTS=Object.freeze({GP000058:{zh:'Vているうちに',en:'Vているうちに'},GP000062:{zh:'VばVるほど',en:'VばVるほど'},
  GP000067:{zh:'Vるたびに',en:'Vるたびに'},GP000068:{zh:'Vている最中に',en:'Vている最中に'}});
function createGrammarRecall(vocabulary,grammar,patterns,patternId,locale='zh-TW',options=null){
  if(!vocabulary||!grammar||!patterns||!patternId)throw new Error('vocabulary, grammar, patterns, and patternId are required');
  const pattern=patterns.getById(patternId);if(!pattern)throw new Error('unknown grammar pattern');
  const generated=options?grammar.apply(vocabulary,patternId,options):grammar.apply(vocabulary,patternId),label=locale==='en'?pattern.labelEn:pattern.labelZhTW;
  // v2.20 F22-006: the generative N5/N4 patterns carry variants the same way.
  const variants=(grammar.V210_VARIANTS&&grammar.V210_VARIANTS[patternId])||(grammar.V220_VARIANTS&&grammar.V220_VARIANTS[patternId])||(grammar.V230_VARIANTS&&grammar.V230_VARIANTS[patternId])||(grammar.V250_VARIANTS&&grammar.V250_VARIANTS[patternId])||(grammar.V280_IDS&&grammar.V280_IDS.includes(patternId)?grammar.V280_VARIANTS[patternId]:undefined)||(grammar.V290_IDS&&grammar.V290_IDS.includes(patternId)?grammar.V290_VARIANTS[patternId]:undefined)||(grammar.V300_IDS&&grammar.V300_IDS.includes(patternId)?grammar.V300_VARIANTS[patternId]:undefined)||(grammar.V310_IDS&&grammar.V310_IDS.includes(patternId)&&grammar.V310_VARIANTS[patternId].length>1?grammar.V310_VARIANTS[patternId]:undefined),variant=options&&options.variant||null;
  let hint=variants&&variants.length>1&&!V230_HINTS[patternId]&&!generated.frameId&&!(grammar.V310_IDS&&grammar.V310_IDS.includes(patternId))?' · '+VARIANT_LABELS[variant||'default'][locale==='en'?'en':'zh']:'';
  // v2.30 F23-003: ～てほしい and ～ところだ name the target shape of each variant; their answers are polite (～です).
  if(V230_HINTS[patternId]){const x=V230_HINTS[patternId][variant||'default'];if(!x)throw new Error('Unsupported variant '+variant+' for '+patternId);hint=' · '+x[locale==='en'?'en':'zh'];}
  if(V250_HINTS[patternId])hint=' · '+V250_HINTS[patternId][locale==='en'?'en':'zh'];
  // v2.80 F28-004 (AC-F28-004-04): the frame names the target shape, with its accepted translation.
  if(generated.frameId)hint=' · '+generated.hintJa+'（'+(locale==='en'?generated.translationEn:generated.translationZhTW)+'）';
  // v3.00 F30-002 (AC-F30-002-03; owner notes on V300-CONTEXT-SHEET-001/003): a context item shows its situation, the target
  // shape and the accepted meaning; the prompt names the pattern being practised (GP000065 with the owner's pattern line), and
  // みたいです is accepted for ようだ items.
  if(generated.contextItem)hint=' · '+generated.contextJa+' → '+generated.hintJa+'（'+(locale==='en'?generated.translationEn:generated.translationZhTW)+'）';
  const patternText=generated.contextItem&&generated.promptPattern?generated.promptPattern:pattern.patternJa,alternates=generated.contextItem?generated.alternates:[];
  // v3.10 (owner, V310-CONFIRM-SHEET-001#4): GP000013 adds the owner's instruction (ask why with どうして～んですか; ask the person
  // directly about their own action).
  if(generated.contextItem&&generated.instructionEn)hint+=' · '+(locale==='en'?generated.instructionEn:generated.instructionZhTW);
  // v3.10: the engine-built drills name the form asked for, as GP000017 does (the accepted V310-RULE-SHEET shapes).
  const V310_FORM={GP000007:['丁寧形','polite form'],GP000008:['丁寧形（～ました）','polite form (～ました)'],GP000009:['丁寧形（～ていません）','polite form (～ていません)'],
   GP000018:['普通形（～ない）','plain form (～ない)'],GP000019:['普通形（～ない）','plain form (～ない)'],GP000028:['丁寧形（～と思います）','polite form (～と思います)']};
  if(V310_FORM[patternId]&&!generated.frameId){const f=V310_FORM[patternId];let x=locale==='en'?f[1]:f[0];
   if(patternId==='GP000007')x+=vocabulary.pos==='A-i'?(locale==='en'?' (～くないです)':'（～くないです）'):vocabulary.pos==='A-na'?(locale==='en'?' (～ではありません)':'（～ではありません）'):(locale==='en'?' (～ません)':'（～ません）');
   hint+=' · '+x;}
  // v2.20 owner correction (GP000016-answerForms): ～てくれる／～てくれます names the form asked for.
  if(patternId==='GP000017')hint=' · '+(options&&options.polite?(locale==='en'?'polite form (～てくれます)':'丁寧形（～てくれます）'):(locale==='en'?'plain form (～てくれる)':'普通形（～てくれる）'));
  // v3.50 F35-003: name the accepted context item, so progress can record it.
  const contextItem=generated.contextItem&&(grammar.CONTEXT_ITEMS||[]).find(x=>x.id===variant&&x.patternId===pattern.id);
  return Object.freeze({type:'grammar-recall',vocabularyId:vocabulary.id,grammarPatternId:pattern.id,inputFormId:generated.inputFormId||null,...(variants?{grammarVariant:variant}:{}),...(contextItem?{contextItemId:contextItem.id}:{}),prompt:`${vocabulary.japanese} → ${patternText} · ${label}${hint}`,answer:generated.surface,acceptedAnswers:Object.freeze([...new Set([generated.surface,generated.reading,...alternates].filter(Boolean))])});
}
function check(exercise,response){if(!exercise||!Array.isArray(exercise.acceptedAnswers))throw new Error('invalid exercise');const actual=normalize(response);return Object.freeze({correct:exercise.acceptedAnswers.some(x=>normalize(x)===actual),expected:exercise.answer,response:String(response??'')});}
return Object.freeze({normalize,createVocabularyRecall,createMorphologyRecall,createGrammarRecall,check});
});
