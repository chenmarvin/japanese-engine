'use strict';
const assert=require('assert');
const progress=require('../web/progress-engine.js');
const practice=require('../web/practice-learning-evidence.js');
const feedback=require('../web/learning-diagnostic-feedback.js');
const vocabulary=Object.freeze({id:'V001232',japanese:'練習',kana:'れんしゅう',meanings:{'zh-TW':'練習',en:'practice'}});
const sentence=Object.freeze({id:'S001232',japanese:'日本語を練習します。',kana:'にほんごをれんしゅうします。'});
const link=Object.freeze({vocabularyId:'V001232',sentenceId:'S001232',role:'primary',surfaceForm:'練習'});
const bundle=practice.createVocabularyRecall(vocabulary,sentence,link);
const original=progress.empty();
const state=progress.record(original,bundle.exercise,{correct:false,day:100});
const snapshot=JSON.stringify(state);
const result=feedback.evaluate(state,bundle);
assert.strictEqual(result.attemptSequence,1);
assert.strictEqual(result.vocabularyId,'V001232');
assert.strictEqual(result.sentenceId,'S001232');
assert.strictEqual(result.observedMode,'vocabulary');
assert.strictEqual(result.outcome,'incorrect');
assert.strictEqual(result.errorCause,'unclassified');
assert.strictEqual(result.causalInferenceMade,false);
assert.strictEqual(result.explanationStatus,'not-determined');
const referenceCount=Object.values(result.referenceIds).reduce((n,ids)=>n+ids.length,0);
assert.strictEqual(result.referenceCount,referenceCount);
assert.strictEqual(result.referenceAvailability,referenceCount?'available':'none');
assert.deepStrictEqual(result.referenceIds.helpIds,bundle.evidence.helpIds);
assert.deepStrictEqual(result.referenceIds.sentencePatternIds,bundle.evidence.structuralIds.sentencePatternIds);
assert.ok(Object.isFrozen(result));
assert.ok(Object.isFrozen(result.referenceIds));
assert.strictEqual(JSON.stringify(state),snapshot);
assert.ok(feedback.describe(result,'en').includes('Cause not determined'));
assert.ok(feedback.describe(result,'zh-TW').includes('尚無法判定錯誤原因'));
assert.ok(feedback.describe(result,'en').includes('not a confirmed error cause'));
const listed=Object.values(result.referenceIds).flat();
for(const id of listed){
 assert.ok(feedback.describe(result,'en').includes(id));
 assert.ok(feedback.describe(result,'zh-TW').includes(id));
}
const noRefs={...result,
 referenceIds:{sentencePatternIds:[],grammarPatternIds:[],expressionPatternIds:[],helpIds:[]},
 referenceCount:0,referenceAvailability:'none'};
assert.ok(!feedback.describe(noRefs,'en').includes('Controlled IDs:'));
assert.ok(feedback.describe(noRefs,'en').includes('No controlled learning reference identified.'));
assert.throws(()=>feedback.describe({...result,causalInferenceMade:true},'en'),/validated/);
assert.throws(()=>feedback.describe({...result,errorCause:'grammar'},'en'),/validated/);
assert.throws(()=>feedback.describe({...result,referenceAvailability:'unknown'},'en'),/validated/);
for(const invalid of [
 {...result,referenceCount:result.referenceCount+1},
 {...result,referenceCount:-1},
 {...result,referenceCount:'1'},
 {...result,referenceAvailability:result.referenceCount?'none':'available'},
 {...result,referenceIds:{...result.referenceIds,helpIds:[...result.referenceIds.helpIds,'HT999999']}},
 {...result,referenceIds:null}
]){
 assert.throws(()=>feedback.describe(invalid,'en'),/validated non-causal diagnostic result required/);
}
for(const [group,id] of [
 ['sentencePatternIds','GP000001'],
 ['grammarPatternIds','SP000001'],
 ['expressionPatternIds','EP12'],
 ['helpIds','H001']
]){
 const ids={sentencePatternIds:[],grammarPatternIds:[],expressionPatternIds:[],helpIds:[],[group]:[id]};
 assert.throws(()=>feedback.describe({...result,referenceIds:ids,referenceCount:1,referenceAvailability:'available'},'en'),/validated/);
}
assert.throws(()=>feedback.describe({...result,referenceIds:{sentencePatternIds:['SP000001','SP000001'],grammarPatternIds:[],expressionPatternIds:[],helpIds:[]},referenceCount:2,referenceAvailability:'available'},'en'),/validated/);
// Duplicate controlled IDs must fail at the authoritative progress-evidence boundary.
for(const [group,id] of [
 ['sentencePatternIds','SP000001'],
 ['grammarPatternIds','GP000001'],
 ['expressionPatternIds','EP000001'],
 ['helpIds','HT000034']
]){
 const structuralIds={sentencePatternIds:[],grammarPatternIds:[],expressionPatternIds:[]};
 const helpIds=[];
 if(group==='helpIds')helpIds.push(id,id);
 else structuralIds[group]=[id,id];
 const evidence={...bundle.evidence,structuralIds,helpIds,
   evidenceKinds:group==='helpIds'?['contextual-help']:['structural']};
 const duplicateBundle={...bundle,evidence,traceability:{...bundle.traceability,helpIds}};
 assert.throws(()=>require('../web/learning-progress-evidence.js').link(state,duplicateBundle),/duplicate controlled reference ID/);
}
assert.strictEqual(progress.empty().attempts.length,0);
const correct=progress.record(original,bundle.exercise,{correct:true,day:100});
assert.strictEqual(feedback.evaluate(correct,bundle).outcome,'correct');
assert.throws(()=>feedback.evaluate(original,bundle),/progress attempt mismatch/);
assert.throws(()=>feedback.evaluate({attempts:[{...state.attempts[0],sequence:2}]},bundle),/progress attempt sequence history mismatch/);
assert.throws(()=>feedback.evaluate({attempts:[{...state.attempts[0],sequence:0}]},bundle),/progress attempt sequence history mismatch/);
const second=progress.record(state,bundle.exercise,{correct:true,day:101});
assert.strictEqual(feedback.evaluate(second,bundle).attemptSequence,2);
assert.throws(()=>feedback.evaluate({attempts:[...second.attempts.slice(0,1),{...second.attempts[1],sequence:1}]},bundle),/progress attempt sequence history mismatch/);
assert.throws(()=>feedback.evaluate(state,{...bundle,traceability:{...bundle.traceability,sentenceId:'S999999'}}),/mismatch/);
for(const [field,bad] of [
 ['sentencePatternIds','GP000001'],
 ['grammarPatternIds','SP000001'],
 ['expressionPatternIds','EP12']
]){
 const evidence={...bundle.evidence,structuralIds:{...bundle.evidence.structuralIds,[field]:[bad]}};
 const kinds=['structural',...(evidence.helpIds.length?['contextual-help']:[])];
 assert.throws(()=>feedback.evaluate(state,{...bundle,evidence:{...evidence,evidenceKinds:kinds}}),/invalid controlled structural reference ID/);
}
for(const bad of ['GP000001','Habc','H001','',42]){
 const evidence={...bundle.evidence,helpIds:[bad],evidenceKinds:['contextual-help',...(Object.values(bundle.evidence.structuralIds).some(ids=>ids.length)?['structural']:[])]};
 evidence.evidenceKinds=evidence.evidenceKinds.includes('structural')?['structural','contextual-help']:['contextual-help'];
 assert.throws(()=>feedback.evaluate(state,{...bundle,evidence,traceability:{...bundle.traceability,helpIds:[bad]}}),/invalid controlled Help reference ID/);
}
console.log('PASS: v1.70 diagnostic feedback links practice progress to observed outcome and contextual IDs without causal overclaim');
