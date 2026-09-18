const assert=require('assert');
const fs=require('fs');
const vm=require('vm');
const path=require('path');
const root=path.join(__dirname,'../web');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.match(html,/<script src="data\/grammar-examples\.js"><\/script>/);
assert.ok(html.indexOf('data/grammar-examples.js')<html.indexOf('app.js'));
assert.match(html,/id="grammarView"/);

const entries=[require('../web/data/vocabulary.js'),...['n5-adjectives','n5-lexical','n5-batch004','n5-batch005','n5-batch006','n5-batch007'].map(n=>require('../web/data/'+n+'.js'))];
const elements=new Map();
function element(id){if(!elements.has(id))elements.set(id,{value:id==='#jlpt'||id==='#pos'?'all':'',hidden:false,innerHTML:'',textContent:'',dataset:{},addEventListener(){},getBoundingClientRect(){return {top:0}}});return elements.get(id)}
const tabs=['vocab','grammar','status'].map(view=>({dataset:{view},classList:{add(){},remove(){}}}));
let sourceButtons=[],patternButtons=[],focusedPattern=null;
const document={documentElement:{lang:'zh-Hant'},querySelector:selector=>element(selector),querySelectorAll:selector=>{
  if(selector==='.tabs button')return tabs;
  if(selector==='.grammar-source')return sourceButtons;
  if(selector==='.grammar-link')return patternButtons;
  if(selector==='[data-i18n]')return [];
  return [];
}};
const originalQuery=document.querySelector;
document.querySelector=selector=>selector.startsWith('.grammar-card[data-grammar-id=')?{
  scrollIntoView(){focusedPattern=selector},focus(){}
}:originalQuery(selector);
Object.defineProperty(element('#grammarList'),'innerHTML',{get(){return this.html||''},set(html){this.html=html;sourceButtons=[...html.matchAll(/data-vocab-id="(V\d{6})"/g)].map(m=>({dataset:{vocabId:m[1]}}))}});
Object.defineProperty(element('#detail'),'innerHTML',{get(){return this.html||''},set(html){this.html=html;patternButtons=[...html.matchAll(/class="back grammar-link" data-pattern-id="(GP\d{6})"/g)].map(m=>({dataset:{patternId:m[1]}}))}});
const globals={document,window:{scrollY:0,scrollTo(){},scrollBy(){}},requestAnimationFrame:fn=>fn(),
  JapaneseVocabulary:entries[0],JapaneseVocabularyBatch002:entries[1],JapaneseVocabularyBatch003:entries[2],
  JapaneseVocabularyBatch004:entries[3],JapaneseVocabularyBatch005:entries[4],JapaneseVocabularyBatch006:entries[5],JapaneseVocabularyBatch007:entries[6],
  JapaneseExampleSentences:{sentences:[],links:[]},JapaneseGrammarExamples:require('../web/data/grammar-examples.js'),
  JapaneseGrammarPatterns:require('../web/grammar-patterns.js'),JapaneseGrammarEngine:require('../web/grammar-engine.js'),
  JapaneseConjugationEngine:require('../web/conjugation-engine.js')};
globals.globalThis=globals;
vm.runInNewContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),globals);
assert.strictEqual((element('#grammarList').innerHTML.match(/class="panel grammar-card"/g)||[]).length,6);
assert.ok(element('#grammarList').innerHTML.includes('本を読んでください。'));
assert.ok(!element('#grammarList').innerHTML.includes('undefined'));
assert.strictEqual(sourceButtons.length,6);
tabs[1].onclick();
assert.strictEqual(element('#grammarView').hidden,false);
sourceButtons[0].onclick();
assert.strictEqual(element('#detailView').hidden,false);
assert.ok(element('#detail').innerHTML.includes('V000009'));
assert.strictEqual(patternButtons.length,6);
patternButtons[0].onclick();
assert.strictEqual(element('#grammarView').hidden,false);
assert.ok(focusedPattern.includes('GP000001'));
sourceButtons[0].onclick();
element('#back').onclick();
assert.strictEqual(element('#grammarView').hidden,false);
element('#locale').value='en';element('#locale').onchange({target:element('#locale')});
assert.ok(element('#grammarList').innerHTML.includes('Please read the book.'));
assert.ok(!element('#grammarList').innerHTML.includes('undefined'));
assert.strictEqual(element('#count').textContent,'200 words');
console.log('PASS: Grammar Explorer shows 6 bilingual examples, supports Word Detail pattern links and preserves 200-word vocabulary count');
