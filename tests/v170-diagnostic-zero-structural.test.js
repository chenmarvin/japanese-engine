'use strict';
const assert=require('assert');
const progress=require('../web/progress-engine.js');
const practice=require('../web/practice-learning-evidence.js');
const feedback=require('../web/learning-diagnostic-feedback.js');
const vocabulary={id:'V001232',japanese:'練習',kana:'れんしゅう',meanings:{'zh-TW':'練習',en:'practice'}};
const sentence={id:'S001232',japanese:'日本語を練習します。',kana:'にほんごをれんしゅうします。'};
const link={vocabularyId:vocabulary.id,sentenceId:sentence.id,role:'primary',surfaceForm:'練習'};
const bundle=practice.createVocabularyRecall(vocabulary,sentence,link);
const emptyIds=Object.freeze({sentencePatternIds:Object.freeze([]),grammarPatternIds:Object.freeze([]),expressionPatternIds:Object.freeze([])});
function withEvidence(helpIds){
  const evidence=Object.freeze({...bundle.evidence,structuralIds:emptyIds,helpIds:Object.freeze([...helpIds]),evidenceKinds:Object.freeze(helpIds.length?['contextual-help']:[]),hasStructuralEvidence:false,hasContextualHelp:helpIds.length>0});
  return Object.freeze({...bundle,evidence,traceability:Object.freeze({...bundle.traceability,helpIds:evidence.helpIds})});
}
for(const correct of [true,false]){
  const state=progress.record(progress.empty(),bundle.exercise,{correct,day:100});
  const before=JSON.stringify(state);
  for(const ids of [[],['HT000034']]){
    const result=feedback.evaluate(state,withEvidence(ids));
    assert.strictEqual(result.outcome,correct?'correct':'incorrect');
    assert.strictEqual(result.errorCause,'unclassified');
    assert.strictEqual(result.causalInferenceMade,false);
    assert.strictEqual(result.explanationStatus,'not-determined');
    assert.strictEqual(result.referenceAvailability,ids.length?'available':'none');
    assert.strictEqual(result.referenceCount,ids.length);
    assert.deepStrictEqual(result.referenceIds.sentencePatternIds,[]);
    assert.deepStrictEqual(result.referenceIds.grammarPatternIds,[]);
    assert.deepStrictEqual(result.referenceIds.expressionPatternIds,[]);
    assert.deepStrictEqual(result.referenceIds.helpIds,ids);
    assert.ok(Object.isFrozen(result.referenceIds.helpIds));
    const en=feedback.describe(result,'en');
    const zh=feedback.describe(result,'zh-TW');
    assert.strictEqual(en.includes('learning references are shown below'),ids.length>0);
    assert.strictEqual(zh.includes('下方提供相關學習參考'),ids.length>0);
    if(!ids.length){
      assert.ok(en.includes('No controlled learning reference identified.'));
      assert.ok(zh.includes('目前沒有對應的受控學習參考資料。'));
    }
  }
  assert.strictEqual(JSON.stringify(state),before);
}
assert.throws(()=>feedback.evaluate(progress.record(progress.empty(),bundle.exercise,{correct:false}),{
  ...withEvidence(['HT000034']),
  evidence:{...withEvidence(['HT000034']).evidence,evidenceKinds:['structural','contextual-help']}
}),/evidence kinds mismatch/);
console.log('PASS: v1.70 no-structural-match diagnosis preserves zero SP/GP/EP evidence, optional contextual Help, and uncertainty');
