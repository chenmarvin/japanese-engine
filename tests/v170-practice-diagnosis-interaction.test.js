'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');
const practice=require('../web/practice-engine.js');
const feedback=require('../web/answer-feedback.js');
const grammarPatterns=require('../web/grammar-patterns.js');
const app=fs.readFileSync(path.join(__dirname,'../web/app.js'),'utf8');
const start=app.indexOf('function renderPractice()');
const end=app.indexOf('function renderProgress(',start);
assert(start>=0&&end>start,'Practice UI function boundaries missing');
const source=app.slice(start,end);
assert(source.startsWith('function renderPractice()'));
const labels={
 'zh-TW':{practiceCorrect:'答對了',practiceIncorrect:'再試一次',practiceExpectedAnswer:'正確答案'},
 en:{practiceCorrect:'Correct',practiceIncorrect:'Try again',practiceExpectedAnswer:'Expected answer'},
 bi:{practiceCorrect:'答對了 / Correct',practiceIncorrect:'再試一次 / Try again',practiceExpectedAnswer:'正確答案 / Expected answer'}
};
const cases=[
 {mode:'vocabulary',exercise:{type:'vocabulary-recall',vocabularyId:'V1',answer:'食べる',acceptedAnswers:['食べる','たべる']},correct:'たべる'},
 {mode:'morphology',exercise:{type:'morphology-recall',vocabularyId:'V2',formId:'CF009',answer:'食べて',acceptedAnswers:['食べて']},correct:'食べて'},
 {mode:'grammar',exercise:{type:'grammar-recall',vocabularyId:'V3',grammarPatternId:'GP000001',answer:'食べています',acceptedAnswers:['食べています']},correct:'食べています'}
];
for(const locale of ['zh-TW','en','bi']){
 for(const sample of cases){
  for(const correct of [true,false]){
   const nodes=new Map();
   const get=selector=>{if(!nodes.has(selector))nodes.set(selector,{textContent:'',value:'',hidden:true,innerHTML:'',onclick:null});return nodes.get(selector)};
   let checks=0,records=0,saves=0,progressRenders=0,evidenceRenders=0,traceLinks=0,ruleRenders=0,diagnosticCalls=0;
   const hasEvidence=sample.mode==='vocabulary';
   const bundle=hasEvidence?{exercise:sample.exercise,evidence:{sentencePatternIds:[]}}:sample.exercise;
   const vocabulary={id:sample.exercise.vocabularyId,japanese:'食べる',baseForm:'食べる',pos:'V2'};
   const state={attempts:[]};
   const context={
    document:{querySelector:get},practiceExercise:()=>bundle,JapaneseGrammarPatterns:grammarPatterns,practiceGrammarPatternId:'GP000001',
    label:key=>labels[locale][key]||key,
    JapanesePracticeEngine:{check(q,response){checks++;return practice.check(q,response)}},
    JapaneseAnswerFeedback:feedback,
    JapanesePracticeRuleExplanationUI:{render(root,q,v,currentLocale,doc){ruleRenders++;assert.strictEqual(root,get('#practiceRuleExplanation'));assert.strictEqual(q,sample.exercise);assert.strictEqual(v,vocabulary);assert.strictEqual(currentLocale,locale);assert.strictEqual(doc,context.document);return false}},
    JapaneseProgressEngine:{record(previous,q,result){records++;assert.strictEqual(q,sample.exercise);assert.strictEqual(result.correct,correct);assert(Number.isInteger(result.day));return {attempts:[...previous.attempts,result]}}},
    JapaneseLearningProgressEvidence:{link(previous,actual){traceLinks++;assert.strictEqual(actual,bundle);return {attemptSequence:previous.attempts.length}}},
    JapaneseLearningDiagnosticFeedback:{evaluate(previous,actual){diagnosticCalls++;assert.strictEqual(actual,bundle);return {attemptSequence:previous.attempts.length,outcome:correct?'correct':'incorrect',errorCause:'unclassified',causalInferenceMade:false,referenceAvailability:'available',referenceCount:1,referenceIds:{sentencePatternIds:['SP000001'],grammarPatternIds:[],expressionPatternIds:[],helpIds:[]},explanationStatus:'not-determined'}},describe:require('../web/learning-diagnostic-feedback.js').describe},
    globalThis:{JapaneseHelpEngine:{
      getTopic:id=>id==='HT000034'?{id}:null,
      getTopicsForSentencePattern:id=>id==='SP000001'?[{id:'HT000034'}]:[],
      getTopicsForGrammar:()=>[],
      getTopicsForExpression:()=>[]
    }},
    progressState:state,saveProgress:()=>{saves++},renderProgress:()=>{progressRenders++},
    renderPracticeLearningEvidence:evidence=>{assert.strictEqual(evidence,hasEvidence?bundle.evidence:null);evidenceRenders++;get('#practiceLearningEvidence').hidden=!evidence},
    locale,practiceMode:sample.mode,practiceIndex:0,vocab:[vocabulary],
    Math,Date
   };
   vm.createContext(context);
   vm.runInContext(source+';renderPractice();',context);
   assert.strictEqual(get('#practiceLearningEvidence').hidden,true,'Evidence shown before Check');
   assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,true,'Diagnosis shown before Check');
   get('#practiceAnswer').value=correct?sample.correct:'飲む';
   assert.strictEqual(typeof get('#practiceCheck').onclick,'function');
   get('#practiceCheck').onclick();
   const expected=correct?labels[locale].practiceCorrect:labels[locale].practiceIncorrect+' — '+labels[locale].practiceExpectedAnswer+': '+sample.exercise.answer;
   assert.strictEqual(get('#practiceFeedback').textContent,expected,locale+'/'+sample.mode+'/'+correct);
   assert.strictEqual(checks,1);assert.strictEqual(records,1);assert.strictEqual(saves,1);
   assert.strictEqual(progressRenders,1);assert.strictEqual(traceLinks,hasEvidence?1:0);assert.strictEqual(evidenceRenders,1);assert.strictEqual(ruleRenders,1);
   assert.strictEqual(context.progressState.attempts.length,1);
   assert.strictEqual(get('#practiceLearningEvidence').hidden,!hasEvidence);
   assert.strictEqual(diagnosticCalls,hasEvidence?1:0);
   assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,!hasEvidence);
   const helpLinks=get('#practiceDiagnosticHelpLinks');
   assert.strictEqual(helpLinks.hidden,!hasEvidence);
   if(hasEvidence){
     assert.ok(helpLinks.innerHTML.includes('data-help-id="HT000034"'));
     assert.strictEqual((helpLinks.innerHTML.match(/data-help-id=/g)||[]).length,1);
   }else assert.strictEqual(helpLinks.innerHTML,'');
   {
     const message=get('#practiceDiagnosticFeedback').textContent;
     if(hasEvidence)assert.ok(message.includes(correct?(locale==='en'?'Correct response recorded':'已記錄正確作答'):(locale==='en'?'Cause not determined':'尚無法判定錯誤原因')));
     else assert.strictEqual(message,'');
   }
   if(hasEvidence){
     // Unresolved controlled references must never become fabricated Help buttons.
     context.globalThis.JapaneseHelpEngine={
       getTopic:()=>null,
       getTopicsForSentencePattern:()=>[],
       getTopicsForGrammar:()=>[],
       getTopicsForExpression:()=>[]
     };
     context.progressState={attempts:[]};
     nodes.delete('#practiceDiagnosticFeedback');
     nodes.delete('#practiceDiagnosticHelpLinks');
     vm.runInContext('renderPractice();',context);
     get('#practiceAnswer').value=correct?sample.correct:'飲む';
     get('#practiceCheck').onclick();
     assert.strictEqual(get('#practiceDiagnosticHelpLinks').hidden,true);
     assert.strictEqual(get('#practiceDiagnosticHelpLinks').innerHTML,'');
     assert.ok(get('#practiceDiagnosticFeedback').textContent.includes('SP000001'));
   }
   if(hasEvidence){
     // Reset counters to isolate the optional-adapter fallback check.
     checks=1;records=1;saves=1;progressRenders=1;
     evidenceRenders=1;traceLinks=1;ruleRenders=1;diagnosticCalls=1;
     // An incomplete optional adapter must not disrupt the core Practice workflow.
     context.JapaneseLearningDiagnosticFeedback.describe=undefined;
     context.progressState={attempts:[]};
     // The lightweight DOM stub does not replace child nodes when innerHTML changes.
     // Recreate the diagnostic node as a browser would when Practice rerenders.
     nodes.delete('#practiceDiagnosticFeedback');
     vm.runInContext('renderPractice();',context);
     assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,true);
     get('#practiceAnswer').value=correct?sample.correct:'飲む';
     get('#practiceCheck').onclick();
     assert.strictEqual(checks,2);
     assert.strictEqual(records,2);
     assert.strictEqual(saves,2);
     assert.strictEqual(progressRenders,2);
     assert.strictEqual(traceLinks,2);
     assert.strictEqual(diagnosticCalls,1);
     assert.strictEqual(context.progressState.attempts.length,1);
     assert.strictEqual(get('#practiceDiagnosticFeedback').hidden,true);
     assert.strictEqual(get('#practiceDiagnosticFeedback').textContent,'');
   }
  }
 }
}
console.log('PASS: v1.70 interactive Practice diagnosis in three locales and modes shows diagnosis only for evidence-bearing vocabulary practice');
