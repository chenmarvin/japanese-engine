'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const practice=require('../web/practice-engine.js');
const morphology=require('../web/morphology-engine.js');
const grammar=require('../web/grammar-engine.js');
const patterns=require('../web/grammar-patterns.js');
const ui=require('../web/practice-rule-explanation-ui.js');
const app=fs.readFileSync(path.join(__dirname,'../web/app.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8');
const start=app.indexOf('function renderSession(){');
const end=app.indexOf('function returnToVocabulary(',start);
assert(start>=0&&end>start,'Exact Planned Session function boundary missing');
const session=app.slice(start,end);
const explanation="JapanesePracticeRuleExplanationUI.render(document.querySelector('#sessionRuleExplanation'),q,vocab.find(v=>v.id===q.vocabularyId),locale,document)";
assert(session.includes('<div id="sessionLearningEvidence" hidden></div><div id="sessionRuleExplanation" hidden></div>'));
assert.strictEqual(session.split(explanation).length,2,'Session explanation must be wired exactly once');
const checkStart=session.indexOf("document.querySelector('#sessionCheck').onclick=()=>{");
assert(checkStart>=0,'Session Check callback missing');
const checkFlow=session.slice(checkStart);
const anchors=[
 'JapanesePracticeEngine.check(q,',
 'JapaneseProgressEngine.record(progressState,q,',
 'saveProgress();renderProgress();',
 'JapanesePlannedSession.record(learningSession,item,r)',
 'saveSession();',
 'renderSessionLearningEvidence(learningEvidence);',
 explanation,
 "document.querySelector('#sessionCheck').disabled=true",
 "document.querySelector('#sessionNext').disabled=false"
];
let last=-1;
for(const anchor of anchors){
 const index=checkFlow.indexOf(anchor,last+1);
 assert(index>last,'Missing or out-of-order Session anchor: '+anchor);
 last=index;
}
assert(html.indexOf('src="rule-explanation.js')<html.indexOf('src="practice-rule-explanation-ui.js'));
assert(html.indexOf('src="practice-rule-explanation-ui.js')<html.indexOf('src="app.js'));
const doc={createElement(tag){return {tag,textContent:'',children:[],appendChild(x){this.children.push(x)}}}};
function root(){return {hidden:true,children:[],replaceChildren(...x){this.children=x},appendChild(x){this.children.push(x)}}}
const v={id:'VTEST',japanese:'行く',kana:'いく',baseForm:'行く',pos:'V1'};
const exercises=[
 practice.createGrammarRecall(v,grammar,patterns,'GP000001'),
 practice.createMorphologyRecall(v,morphology,'CF009')
];
for(const q of exercises){
 const el=root();
 for(const locale of ['zh-TW','en','bi']){
  assert.strictEqual(ui.render(el,q,v,locale,doc),true);
  assert.strictEqual(el.hidden,false);
  assert(el.children.some(x=>x.textContent.includes(q.type==='grammar-recall'?'GP000001':'CF009')));
  assert(el.children.some(x=>x.textContent.includes('HT000006')));
 }
 assert.strictEqual(ui.render(el,q,{...v,id:'OTHER'},'zh-TW',doc),false);
 assert.strictEqual(el.hidden,true);
 assert.strictEqual(el.children.length,0);
}
const el=root();
const unsupported=practice.createMorphologyRecall(v,morphology,'CF005');
assert.strictEqual(ui.render(el,unsupported,v,'en',doc),false);
assert.strictEqual(el.hidden,true);
console.log('PASS: F6-002-I Planned Session rule explanation wiring, ordering, locale rendering, controlled references and unavailable reset');
