(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./conjugation-forms.js'):root.JapaneseConjugationForms,
    typeof module==='object'&&module.exports?require('./morphology-engine.js'):root.JapaneseMorphologyEngine,
    typeof module==='object'&&module.exports?require('./help-engine.js'):root.JapaneseHelpEngine,
    typeof module==='object'&&module.exports?require('./grammar-engine.js'):root.JapaneseGrammarEngine,
    typeof module==='object'&&module.exports?require('./data/v230-verb-limits-browser.js'):(root.JapaneseVerbLimits||root.JapaneseV210VerbLimits)
  );
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapaneseRuleExplanation=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(forms,morphology,help,grammar,v210Limits){
  const EMPTY=Object.freeze([]);
  function unavailable(){
    return Object.freeze({status:'unavailable',references:Object.freeze({cfIds:EMPTY,gpIds:EMPTY,spIds:EMPTY,epIds:EMPTY,htIds:EMPTY}),explanation:Object.freeze({zhTW:'',en:''})});
  }
  function resolveGrammar(exercise,vocabulary){
    // v3.20 F32-001/002 (checked first, since its patterns also have earlier generators): an exercise built from an accepted v3.20 item (its variant is the item ID). The answer must equal the
    // Grammar Engine's output for that item; the explanation is the pattern's Help topic (web/data/v320-generators-browser.js).
    if(grammar.V320_VARIANTS&&typeof exercise.grammarVariant==='string'&&(grammar.V320_VARIANTS[exercise.grammarPatternId]||[]).includes(exercise.grammarVariant)){
      const id=exercise.grammarPatternId,variant=exercise.grammarVariant;
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||typeof exercise.answer!=='string')return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,id,{variant});}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!==id||generated.sourceVocabularyId!==vocabulary.id||
         generated.surface!==exercise.answer||(exercise.inputFormId||null)!==(generated.inputFormId||null))return unavailable();
      const topic=help.getTopicsForGrammar(id).find(t=>t.id===grammar.V320_HELP[id]);
      if(!topic)return unavailable();
      const input=generated.inputFormId;
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(input&&/^CF/.test(input)?[input]:[]),gpIds:Object.freeze([id]),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze([topic.id])}),
        explanation:Object.freeze({zhTW:topic.summaryZhTW,en:topic.summaryEn})
      });
    }
    // v1.80 F8-004: the six data-selected patterns (GP000014/021/024/025/035/036). The answer must equal the
    // controlled generator's output; the explanation is the pattern's Help topic, plus the adjective-form topic
    // when the input is an adjective form.
    if(grammar.V180_IDS&&grammar.V180_IDS.includes(exercise.grammarPatternId)){
      const id=exercise.grammarPatternId;
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||typeof exercise.answer!=='string')return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,id);}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!==id||generated.sourceVocabularyId!==vocabulary.id||
         generated.surface!==exercise.answer||(exercise.inputFormId||null)!==(generated.inputFormId||null))return unavailable();
      const topics=help.getTopicsForGrammar(id);
      if(topics.length!==1)return unavailable();
      const input=generated.inputFormId;
      if(input&&/^AF\d{3}$/.test(input)&&help.getTopicsForAdjectiveForm)topics.push(...help.getTopicsForAdjectiveForm(input).filter(t=>!topics.includes(t)));
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(input&&/^CF/.test(input)?[input]:[]),gpIds:Object.freeze([id]),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(topics.map(t=>t.id))}),
        explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
      });
    }
    // v2.10 F21-004: generative N3 patterns. The answer must equal the Grammar Engine's output for the exercise's variant
    // under the owner-confirmed verb limits; the explanation is the pattern's owner-accepted Help topic (HT000072+).
    if(grammar.V210_IDS&&grammar.V210_IDS.includes(exercise.grammarPatternId)){
      const id=exercise.grammarPatternId;
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||typeof exercise.answer!=='string'||!v210Limits||!v210Limits.limits)return unavailable();
      const variant=exercise.grammarVariant||null;
      if(!(grammar.V210_VARIANTS[id]||[]).includes(variant))return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,id,{limits:v210Limits.limits,variant});}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!==id||generated.sourceVocabularyId!==vocabulary.id||
         generated.surface!==exercise.answer||(exercise.inputFormId||null)!==(generated.inputFormId||null))return unavailable();
      const topics=help.getTopicsForGrammar(id);
      if(topics.length!==1)return unavailable();
      const input=generated.inputFormId;
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(input&&/^CF/.test(input)?[input]:[]),gpIds:Object.freeze([id]),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(topics.map(t=>t.id))}),
        explanation:Object.freeze({zhTW:topics[0].summaryZhTW,en:topics[0].summaryEn})
      });
    }
    // v2.20 F22-006: generative N5/N4 patterns. The answer must equal the Grammar Engine's output for the exercise's variant
    // (owner-confirmed verb limits where the pattern needs a deliberate action); the explanation is the pattern's v2.20
    // Help topic (HT000084+), its main topic. An earlier short overview topic on the same pattern is listed after it.
    if(grammar.V220_IDS&&grammar.V220_IDS.includes(exercise.grammarPatternId)){
      const id=exercise.grammarPatternId;
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||typeof exercise.answer!=='string')return unavailable();
      const variant=exercise.grammarVariant||null;
      if(!(grammar.V220_VARIANTS[id]||[]).includes(variant))return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,id,{limits:v210Limits&&v210Limits.limits,variant});}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!==id||generated.sourceVocabularyId!==vocabulary.id||
         generated.surface!==exercise.answer||(exercise.inputFormId||null)!==(generated.inputFormId||null))return unavailable();
      const all=help.getTopicsForGrammar(id),main=all.filter(t=>t.id>='HT000084');
      if(main.length!==1)return unavailable();
      const topics=[main[0],...all.filter(t=>t!==main[0])];
      const input=generated.inputFormId;
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(input&&/^CF/.test(input)?[input]:[]),gpIds:Object.freeze([id]),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(topics.map(t=>t.id))}),
        explanation:Object.freeze({zhTW:main[0].summaryZhTW,en:main[0].summaryEn})
      });
    }
    // v2.30 F23-003 (AC-F23-003-04): generative v2.30 N3 patterns. The answer must equal the Grammar Engine's output for the
    // exercise's variant under the merged owner-confirmed verb limits; the explanation is the pattern's v2.30 Help topic (HT000108+).
    // v2.50 F25-003: the four v2.50 generators use the same path; their Help topics are HT000117, HT000121, HT000126, HT000127.
    // v2.80 F28-004: the six v2.80 patterns. The answer must equal the Grammar Engine's output for the exercise's frame (its
    // variant) from the accepted v2.80 tables; the explanation is the pattern's existing Help topic (HT000076, 077, 112, 113,
    // 118, 119).
    // v2.90 F29-002/003: GP000043, 051, 055 and 066 the same way (Help topics HT000078, 110, 114, 125).
    // v3.00 F30-002: GP000050, 056, 057 and 065 the same way; the variant is the context item (Help topics HT000109, 115, 116, 124).
    // v3.10 F31-001/002/003: the 14 new N5/N4 generators the same way; the variant is the noun or context item, or a curated
    // できる item (null for engine-built drills). Help topics: web/data/v310-generators-browser.js help.
    const v290=grammar.V290_IDS&&grammar.V290_IDS.includes(exercise.grammarPatternId),v300=grammar.V300_IDS&&grammar.V300_IDS.includes(exercise.grammarPatternId),v310=grammar.V310_IDS&&grammar.V310_IDS.includes(exercise.grammarPatternId);
    if(v310||v300||v290||(grammar.V280_IDS&&grammar.V280_IDS.includes(exercise.grammarPatternId))){
      const id=exercise.grammarPatternId,variant=exercise.grammarVariant||null,VAR=v310?grammar.V310_VARIANTS:v300?grammar.V300_VARIANTS:v290?grammar.V290_VARIANTS:grammar.V280_VARIANTS,HELP=v310?grammar.V310_HELP:v300?grammar.V300_HELP:v290?grammar.V290_HELP:grammar.V280_HELP;
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||typeof exercise.answer!=='string')return unavailable();
      if(variant!==null&&!(VAR[id]||[]).includes(variant))return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,id,{variant});}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!==id||generated.sourceVocabularyId!==vocabulary.id||
         generated.surface!==exercise.answer||(exercise.inputFormId||null)!==(generated.inputFormId||null))return unavailable();
      const topic=help.getTopicsForGrammar(id).find(t=>t.id===HELP[id]);
      if(!topic)return unavailable();
      const input=generated.inputFormId;
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(input&&/^CF/.test(input)?[input]:[]),gpIds:Object.freeze([id]),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze([topic.id])}),
        explanation:Object.freeze({zhTW:topic.summaryZhTW,en:topic.summaryEn})
      });
    }
    const v250=grammar.V250_IDS&&grammar.V250_IDS.includes(exercise.grammarPatternId);
    if(v250||(grammar.V230_IDS&&grammar.V230_IDS.includes(exercise.grammarPatternId))){
      const id=exercise.grammarPatternId;
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||typeof exercise.answer!=='string'||!v210Limits||!v210Limits.limits)return unavailable();
      const variant=exercise.grammarVariant||null;
      if(!((v250?grammar.V250_VARIANTS:grammar.V230_VARIANTS)[id]||[]).includes(variant))return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,id,{limits:v210Limits.limits,variant});}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!==id||generated.sourceVocabularyId!==vocabulary.id||
         generated.surface!==exercise.answer||(exercise.inputFormId||null)!==(generated.inputFormId||null))return unavailable();
      const topics=help.getTopicsForGrammar(id).filter(t=>t.id>='HT000108');
      if(topics.length!==1)return unavailable();
      const input=generated.inputFormId;
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(input&&/^CF/.test(input)?[input]:[]),gpIds:Object.freeze([id]),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze([topics[0].id])}),
        explanation:Object.freeze({zhTW:topics[0].summaryZhTW,en:topics[0].summaryEn})
      });
    }
    if(exercise.grammarPatternId==='GP000006'){
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||
         !['V1','V2','V3'].includes(vocabulary.pos)||
         typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
         exercise.inputFormId!=='CF003'||typeof exercise.answer!=='string')return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,'GP000006');}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!=='GP000006'||
         generated.sourceVocabularyId!==vocabulary.id||generated.inputFormId!=='CF003'||
         generated.applicability!=='applicable'||generated.variant!=='default'||
         generated.surface!==exercise.answer||
         typeof generated.inputSurface!=='string'||!generated.inputSurface.endsWith('ない')||
         generated.surface!==generated.inputSurface.slice(0,-2)+'なければなりません')return unavailable();
      const ids=['HT000015'];
      if(vocabulary.japanese==='ある')ids.push('HT000007');
      const topics=ids.map(id=>help.getTopic(id));
      if(topics.some((topic,i)=>!topic||topic.id!==ids[i]||
         !Array.isArray(topic.cfRefs)||!topic.cfRefs.includes('CF003')||
         !Array.isArray(topic.gpRefs)||!topic.gpRefs.includes('GP000006')))return unavailable();
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(['CF003']),gpIds:Object.freeze(['GP000006']),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(ids)}),
        explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
      });
    }
    if(exercise.grammarPatternId==='GP000005'){
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||
         !['V1','V2','V3'].includes(vocabulary.pos)||
         typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
         exercise.inputFormId!=='CF009'||typeof exercise.answer!=='string')return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,'GP000005');}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!=='GP000005'||
         generated.sourceVocabularyId!==vocabulary.id||generated.inputFormId!=='CF009'||
         generated.applicability!=='applicable'||generated.variant!=='default'||
         generated.surface!==exercise.answer)return unavailable();
      const ids=['HT000002','HT000014'];
      if(vocabulary.japanese==='行く')ids.push('HT000006');
      const topics=ids.map(id=>help.getTopic(id));
      if(topics.some((topic,i)=>!topic||topic.id!==ids[i]||
         !Array.isArray(topic.cfRefs)||!topic.cfRefs.includes('CF009')||
         !Array.isArray(topic.gpRefs)||!topic.gpRefs.includes('GP000005')))return unavailable();
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(['CF009']),gpIds:Object.freeze(['GP000005']),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(ids)}),
        explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
      });
    }
    if(exercise.grammarPatternId==='GP000004'){
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||
         !['V1','V2','V3'].includes(vocabulary.pos)||
         typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
         exercise.inputFormId!=='CF009'||typeof exercise.answer!=='string')return unavailable();
      let generated;
      try{generated=grammar.apply(vocabulary,'GP000004');}catch(_){return unavailable();}
      if(!generated||generated.grammarPatternId!=='GP000004'||
         generated.sourceVocabularyId!==vocabulary.id||generated.inputFormId!=='CF009'||
         generated.applicability!=='applicable'||generated.variant!=='default'||
         generated.surface!==exercise.answer)return unavailable();
      const ids=['HT000002','HT000013'];
      if(vocabulary.japanese==='行く')ids.push('HT000006');
      const topics=ids.map(id=>help.getTopic(id));
      if(topics.some((topic,i)=>!topic||topic.id!==ids[i]||
         !Array.isArray(topic.cfRefs)||!topic.cfRefs.includes('CF009')||
         !Array.isArray(topic.gpRefs)||!topic.gpRefs.includes('GP000004')))return unavailable();
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(['CF009']),gpIds:Object.freeze(['GP000004']),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(ids)}),
        explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
      });
    }
    if(exercise.grammarPatternId==='GP000003'){
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||
         !['V1','V2','V3'].includes(vocabulary.pos)||
         typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
         exercise.inputFormId!=='CF002'||typeof exercise.answer!=='string')return unavailable();
      let generated;
      try{
        generated=[grammar.apply(vocabulary,'GP000003',{polite:true}),grammar.apply(vocabulary,'GP000003',{polite:false})];
      }catch(_){return unavailable();}
      if(!generated.some((item,i)=>item&&item.grammarPatternId==='GP000003'&&
         item.sourceVocabularyId===vocabulary.id&&item.inputFormId==='CF002'&&
         item.applicability==='applicable'&&item.variant===(i===0?'polite':'plain')&&
         item.surface===exercise.answer))return unavailable();
      const topic=help.getTopic('HT000012');
      if(!topic||topic.id!=='HT000012'||!Array.isArray(topic.gpRefs)||
         !topic.gpRefs.includes('GP000003'))return unavailable();
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(['CF002']),gpIds:Object.freeze(['GP000003']),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(['HT000012'])}),
        explanation:Object.freeze({zhTW:topic.summaryZhTW,en:topic.summaryEn})
      });
    }
    if(exercise.grammarPatternId==='GP000002'){
      if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||
         !['V1','V2','V3'].includes(vocabulary.pos)||
         typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
         exercise.inputFormId!=='CF009'||typeof exercise.answer!=='string')return unavailable();
      let generated;
      try{
        generated=[grammar.apply(vocabulary,'GP000002',{polite:true}),grammar.apply(vocabulary,'GP000002',{polite:false})];
      }catch(_){return unavailable();}
      if(!generated.some((item,i)=>item&&item.grammarPatternId==='GP000002'&&
         item.sourceVocabularyId===vocabulary.id&&item.inputFormId==='CF009'&&
         item.applicability==='applicable'&&item.variant===(i===0?'polite':'plain')&&
         item.surface===exercise.answer))return unavailable();
      const ids=['HT000002','HT000011'];
      if(vocabulary.japanese==='行く')ids.push('HT000006');
      const topics=ids.map(id=>help.getTopic(id));
      if(topics.some((topic,i)=>!topic||topic.id!==ids[i]||
         !Array.isArray(topic.cfRefs)||!topic.cfRefs.includes('CF009')||
         !Array.isArray(topic.gpRefs)||!topic.gpRefs.includes('GP000002')))return unavailable();
      return Object.freeze({
        status:'applicable',
        references:Object.freeze({cfIds:Object.freeze(['CF009']),gpIds:Object.freeze(['GP000002']),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(ids)}),
        explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
      });
    }
    if(!vocabulary||!vocabulary.id||exercise.vocabularyId!==vocabulary.id||
       !['V1','V2','V3'].includes(vocabulary.pos)||
       typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
       exercise.grammarPatternId!=='GP000001'||exercise.inputFormId!=='CF009'||
       typeof exercise.answer!=='string')return unavailable();
    let generated;
    try{generated=grammar.apply(vocabulary,'GP000001');}catch(_){return unavailable();}
    if(!generated||generated.grammarPatternId!=='GP000001'||
       generated.sourceVocabularyId!==vocabulary.id||
       generated.inputFormId!=='CF009'||generated.applicability!=='applicable'||
       generated.surface!==exercise.answer)return unavailable();
    const ids=['HT000002','HT000010'];
    if(vocabulary.japanese==='行く')ids.push('HT000006');
    const topics=ids.map(id=>help.getTopic(id));
    if(topics.some((topic,i)=>!topic||topic.id!==ids[i]||
       !topic.cfRefs.includes('CF009')||
       (ids[i]==='HT000010'&&!topic.gpRefs.includes('GP000001'))))return unavailable();
    return Object.freeze({
      status:'applicable',
      references:Object.freeze({cfIds:Object.freeze(['CF009']),gpIds:Object.freeze(['GP000001']),spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(ids)}),
      explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
    });
  }
  function resolve(exercise,vocabulary){
    if(exercise&&exercise.type==='grammar-recall')return resolveGrammar(exercise,vocabulary);
    if(!exercise||exercise.type!=='morphology-recall'||!vocabulary||
       !vocabulary.id||exercise.vocabularyId!==vocabulary.id||
       !['V1','V2','V3'].includes(vocabulary.pos)||
       typeof vocabulary.japanese!=='string'||vocabulary.japanese!==vocabulary.baseForm||
       typeof exercise.formId!=='string'||!forms.getById(exercise.formId)||
       typeof exercise.answer!=='string')return unavailable();
    let generated;
    try{generated=morphology.generate(vocabulary);}catch(_){return unavailable();}
    if(!generated||generated.type!=='verb')return unavailable();
    const form=generated.forms.find(x=>x.id===exercise.formId);
    if(!form||form.applicability==='not-applicable'||form.surface!==exercise.answer)return unavailable();
    // F6-002-A intentionally supports only the verified CF009 te-form rule.
    if(exercise.formId!=='CF009')return unavailable();
    const ids=['HT000002'];
    if(vocabulary.japanese==='行く')ids.push('HT000006');
    const topics=ids.map(id=>help.getTopic(id));
    if(topics.some((topic,i)=>!topic||!topic.cfRefs.includes(exercise.formId)||topic.id!==ids[i]))return unavailable();
    return Object.freeze({
      status:'applicable',
      references:Object.freeze({cfIds:Object.freeze([exercise.formId]),gpIds:EMPTY,spIds:EMPTY,epIds:EMPTY,htIds:Object.freeze(ids)}),
      explanation:Object.freeze({zhTW:topics.map(x=>x.summaryZhTW).join(' '),en:topics.map(x=>x.summaryEn).join(' ')})
    });
  }
  return Object.freeze({resolve});
});
