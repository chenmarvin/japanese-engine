'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');
const practice=require('../web/practice-engine.js');
const feedback=require('../web/answer-feedback.js');
const grammar=require('../web/grammar-patterns.js');
const app=fs.readFileSync(path.join(__dirname,'../web/app.js'),'utf8');
const start=app.indexOf('function renderPractice()');
const end=app.indexOf('function renderProgress(',start);
assert(start>=0&&end>start);
const nodes=new Map();
const fresh=()=>({textContent:'',value:'',hidden:true,innerHTML:'',onclick:null});
const get=selector=>{
 if(!nodes.has(selector))nodes.set(selector,fresh());
 return nodes.get(selector);
};
const root=get('#practice');
Object.defineProperty(root,'innerHTML',{get(){return this._html||''},set(html){
 this._html=html;
 for(const key of [...nodes.keys()])if(key!=='#practice')nodes.delete(key);
}});
const vocabulary={id:'V1',japanese:'食べる',baseForm:'食べる',pos:'V2'};
const bundle={exercise:{type:'vocabulary-recall',vocabularyId:'V1',answer:'食べる',acceptedAnswers:['食べる']},evidence:{sentencePatternIds:[]}};
let checks=0,records=0,diagnoses=0;
const context={
 document:{querySelector:get},practiceExercise:()=>bundle,JapaneseGrammarPatterns:grammar,
 practiceGrammarPatternId:'GP000001',practiceMode:'vocabulary',practiceIndex:0,
 vocab:[vocabulary],locale:'en',label:key=>key,Math,Date,
 globalThis:{JapaneseHelpEngine:{
  getTopic:id=>id==='HT000034'?{id}:null,
  getTopicsForSentencePattern:id=>id==='SP000001'?[{id:'HT000034'}]:[],
  getTopicsForGrammar:()=>[],getTopicsForExpression:()=>[]
 }},
 JapanesePracticeEngine:{check(q,a){checks++;return practice.check(q,a)}},
 JapaneseAnswerFeedback:feedback,
 JapaneseProgressEngine:{record(state,q,result){records++;return {attempts:[...state.attempts,result]}}},
 JapaneseLearningProgressEvidence:{link(state){return {attemptSequence:state.attempts.length}}},
 JapaneseLearningDiagnosticFeedback:{
  evaluate(state){diagnoses++;return {attemptSequence:state.attempts.length,outcome:'incorrect',errorCause:'unclassified',causalInferenceMade:false,referenceAvailability:'available',referenceCount:1,referenceIds:{sentencePatternIds:['SP000001'],grammarPatternIds:[],expressionPatternIds:[],helpIds:[]},explanationStatus:'not-determined'}},
  describe:require('../web/learning-diagnostic-feedback.js').describe
 },
 JapanesePracticeRuleExplanationUI:{render(){}},
 progressState:{attempts:[]},saveProgress(){},renderProgress(){},renderPracticeLearningEvidence(){}
};
vm.createContext(context);
vm.runInContext(app.slice(start,end)+';renderPractice();',context);
get('#practiceAnswer').value='飲む';
get('#practiceCheck').onclick();
assert.strictEqual(checks,1);
assert.strictEqual(records,1);
assert.strictEqual(diagnoses,1);
assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,false);
assert.ok(get('#practiceDiagnosticFeedback').textContent.includes('Cause not determined'));
assert.strictEqual(get('#practiceDiagnosticHelpLinks').hidden,false);
assert.ok(get('#practiceDiagnosticHelpLinks').innerHTML.includes('data-help-id="HT000034"'));
get('#practiceNext').onclick();
assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,true);
assert.strictEqual(get('#practiceDiagnosticFeedback').textContent,'');
assert.strictEqual(get('#practiceDiagnosticHelpLinks').hidden,true);
assert.strictEqual(get('#practiceDiagnosticHelpLinks').innerHTML,'');
assert.strictEqual(get('#practiceFeedback').textContent,'');
assert.strictEqual(get('#practiceLearningEvidence').hidden,true);
assert.strictEqual(get('#practiceRuleExplanation').hidden,true);
assert.strictEqual(context.progressState.attempts.length,1);
assert.strictEqual(diagnoses,1);
for(const [selector,expectedMode] of [['#practiceMorphology','morphology'],['#practiceGrammar','grammar'],['#practiceVocabulary','vocabulary']]){
  get('#practiceAnswer').value='飲む';
  get('#practiceCheck').onclick();
  assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,false);
  const before=context.progressState.attempts.length;
  get(selector).onclick();
  assert.strictEqual(context.practiceMode,expectedMode);
  assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,true);
  assert.strictEqual(get('#practiceDiagnosticFeedback').textContent,'');
assert.strictEqual(get('#practiceDiagnosticHelpLinks').hidden,true);
assert.strictEqual(get('#practiceDiagnosticHelpLinks').innerHTML,'');
  assert.strictEqual(get('#practiceFeedback').textContent,'');
  assert.strictEqual(get('#practiceLearningEvidence').hidden,true);
  assert.strictEqual(get('#practiceRuleExplanation').hidden,true);
  assert.strictEqual(context.progressState.attempts.length,before);
}
assert.strictEqual(records,4);
assert.strictEqual(diagnoses,4);
console.log('PASS: v1.70 next question and mode switches clear diagnostic, answer, and evidence without adding progress attempts');
