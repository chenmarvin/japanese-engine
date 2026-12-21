'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');
const practice=require('../web/practice-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const morphology=require('../web/morphology-engine.js');
const feedback=require('../web/answer-feedback.js');
const app=fs.readFileSync(path.join(__dirname,'../web/app.js'),'utf8');
const start=app.indexOf('function practiceExercise(){');
const end=app.indexOf('function renderProgress(',start);
assert(start>=0&&end>start,'Practice function boundary missing');
const source=app.slice(start,end);
const ids=Array.from({length:6},(_,i)=>'GP'+String(i+1).padStart(6,'0'));
assert.deepStrictEqual(ids.map(id=>patterns.getById(id)?.id),ids);
const v={id:'VTEST',japanese:'行く',kana:'いく',baseForm:'行く',pos:'V1'};
const nodes=new Map();
function get(selector){if(!nodes.has(selector))nodes.set(selector,{innerHTML:'',textContent:'',value:'',hidden:true,onclick:null,onchange:null});return nodes.get(selector)}
let attempts=0,ruleCalls=0;
const context={
 vocab:[v],practiceIndex:0,practiceMode:'grammar',practiceGrammarPatternId:'GP000001',locale:'zh-TW',
 JapaneseGrammarPatterns:patterns,JapaneseGrammarEngine:grammar,JapanesePracticeEngine:practice,
 JapaneseMorphologyEngine:morphology,JapaneseAnswerFeedback:feedback,
 JapaneseProgressEngine:{record(s,q,r){attempts++;assert(ids.includes(q.grammarPatternId));return {attempts:[...(s.attempts||[]),{...r,grammarPatternId:q.grammarPatternId}]}}},
 JapanesePracticeRuleExplanationUI:{render(root,q,vocabulary){ruleCalls++;assert.strictEqual(vocabulary,v);assert(ids.includes(q.grammarPatternId));return true}},
 document:{querySelector:get},label:x=>x,progressState:{attempts:[]},
 saveProgress(){},renderProgress(){},renderPracticeLearningEvidence(){},Date,Math
};
vm.createContext(context);
vm.runInContext(source+';renderPractice();',context);
assert(get('#practice').innerHTML.includes('id="practiceGrammarPattern"'));
for(const locale of ['zh-TW','en','bi']){
 context.locale=locale;
 vm.runInContext('renderPractice()',context);
 const markup=get('#practice').innerHTML;
 for(const id of ids)assert(markup.includes('value="'+id+'"'),locale+'/'+id);
 // v3.10 F31-001: GP000007 あまり～ません has a generator and is offered too.
 assert(markup.includes('value="GP000007"'));
 for(const id of ids){
  get('#practiceGrammarPattern').value=id;
  get('#practiceGrammarPattern').onchange();
  assert.strictEqual(context.practiceGrammarPatternId,id);
  const q=vm.runInContext('practiceExercise()',context);
  assert.strictEqual(q.grammarPatternId,id);
  assert.strictEqual(q.vocabularyId,v.id);
  assert.strictEqual(q.inputFormId,id==='GP000006'?'CF003':id==='GP000003'?'CF002':'CF009');
  assert.strictEqual(q.answer,grammar.apply(v,id).surface);
  get('#practiceAnswer').value=q.answer;
  get('#practiceCheck').onclick();
  assert(get('#practiceFeedback').textContent.includes('practiceCorrect'));
 }
}
assert.strictEqual(attempts,18);
assert.strictEqual(ruleCalls,18);
// v3.10: every registry pattern has a generator, so an unknown ID stands for the unsupported selection.
get('#practiceGrammarPattern').value='GP000099';
assert.throws(()=>get('#practiceGrammarPattern').onchange(),/Unsupported grammar pattern selection/);
assert.strictEqual(context.practiceGrammarPatternId,'GP000006');
assert(source.includes("JapanesePracticeRuleExplanationUI.render(document.querySelector('#practiceRuleExplanation')"));
assert(app.includes("JapanesePracticeEngine.createGrammarRecall(v,JapaneseGrammarEngine,JapaneseGrammarPatterns,item.grammarPatternId||'GP000001'"),'Planned Session must use its own stored grammar pattern with legacy GP000001 fallback');
console.log('PASS: F6-003-A six controlled Grammar Practice choices across three locales, traceability, Check/Progress/Rule Explanation and GP000007 guard');
