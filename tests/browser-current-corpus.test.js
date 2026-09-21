const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(path.join(web,'index.html'),'utf8');
const nodes=new Map();
function node(selector){if(!nodes.has(selector))nodes.set(selector,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},addEventListener(event,fn){this.handlers[event]=fn;},classList:{add(){},remove(){}}});return nodes.get(selector);}
node('#jlpt').value='all';node('#pos').value='all';
const cards=new Map();
const document={documentElement:{lang:''},querySelector:node,querySelectorAll(selector){
  if(selector==='.card')return [...node('#list').innerHTML.matchAll(/<article class="card" data-id="([^"]+)"/g)].map(m=>{
    if(!cards.has(m[1]))cards.set(m[1],{dataset:{id:m[1]},getBoundingClientRect(){return{top:0};}});
    return cards.get(m[1]);
  });
  return[];
},addEventListener(){}};
const context=vm.createContext({document,window:{scrollTo(){}}});context.globalThis=context;
const scripts=[...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)];
assert(scripts.length>0,'page must contain scripts');
for(const [,src,inline] of scripts){
  if(src){const file=src.split('?')[0];vm.runInContext(fs.readFileSync(path.join(web,file),'utf8'),context,{filename:file});}
  else vm.runInContext(inline,context,{filename:'index.html:inline'});
}
const vocabulary=context.JapaneseMasterVocabulary.entries,examples=context.JapaneseExampleSentences;
assert.strictEqual(vocabulary.length,600,'page must load current Master Vocabulary');
assert.strictEqual(examples.sentences.length,600,'page must load every current Core Example');
assert.strictEqual(examples.links.filter(l=>l.role==='primary').length,600,'page must load one primary link per vocabulary record');
assert.strictEqual(node('#count').textContent,'600 個單字','rendered unfiltered browser count must be 600');
assert(node('#list').innerHTML.includes('V000600'),'last current entry must be visible');
assert(node('#status').innerHTML.includes('600/600 (100%)'),'status must reflect current example coverage');
assert.strictEqual(context.JapaneseHelpEngine.getTopic('HT000030').key,'destinationMotion','new Help must load on the same page');
assert.strictEqual(context.JapaneseHelpEngine.getTopic('HT000031').key,'niTargetVsStay','current に-target Help must load on the same page');
node('#search').value='V000600';node('#search').handlers.input();
assert.strictEqual(node('#count').textContent,'1 個單字','stable ID search must locate the latest record');
assert(node('#list').innerHTML.includes('V000600'));
const card=document.querySelectorAll('.card')[0];card.onclick();
assert(node('#detail').innerHTML.includes('S000600'),'latest vocabulary detail must display its linked Core Example');
assert(node('#detail').innerHTML.includes('駅はどちらですか。'));
node('#search').value='V000549';node('#search').handlers.input();
const requestCard=document.querySelectorAll('.card')[0];requestCard.onclick();
assert(node('#detail').innerHTML.includes('GP000012'),'Core Example must expose detected grammar analysis');
assert(node('#detail').innerHTML.includes('Nをください'),'analysis must show the controlled grammar surface');
assert(!node('#detail').innerHTML.includes('data-help-id="undefined"'),'analysis without a mapped Help topic must not create a broken Help link');
node('#search').value='V000593';node('#search').handlers.input();
const abilityCard=document.querySelectorAll('.card')[0];abilityCard.onclick();
assert(node('#detail').innerHTML.includes('SP000010'),'Core Example must expose detected sentence structure');
assert(!node('#detail').innerHTML.includes('data-help-id="undefined"'),'sentence analysis without mapped Help must remain valid');
node('#search').value='V000498';node('#search').handlers.input();
const multiCard=document.querySelectorAll('.card')[0];multiCard.onclick();
assert(node('#detail').innerHTML.includes('SP000004'),'multi-layer example must expose destination structure');
assert(node('#detail').innerHTML.includes('SP000012'),'multi-layer example must expose means/instrument structure');
assert(node('#detail').innerHTML.includes('HT000030'),'destination structure must retain Help traceability');
assert(!node('#detail').innerHTML.includes('data-help-id="undefined"'),'compositional analysis must not invent Help references');
node('#search').value='V000055';node('#search').handlers.input();
const iAdjCard=document.querySelectorAll('.card')[0];iAdjCard.onclick();
assert(node('#detail').innerHTML.includes('data-adjective-form="plainPresentNegative"'),'A-i detail must expose controlled adjective transformations');
assert(node('#detail').innerHTML.includes('高くない'),'A-i detail must generate the negative form');
assert(node('#detail').innerHTML.includes('普通形・現在否定'),'A-i detail must show a learner-facing localized form label');
assert(node('#detail').innerHTML.includes('高かった'),'A-i detail must generate the past form');
node('#search').value='V000066';node('#search').handlers.input();
const naAdjCard=document.querySelectorAll('.card')[0];naAdjCard.onclick();
assert(node('#detail').innerHTML.includes('静かな'),'A-na detail must generate the attributive form');
assert(node('#detail').innerHTML.includes('静かに'),'A-na detail must generate the adverbial form');
node('#search').value='V000030';node('#search').handlers.input();
const nounCard=document.querySelectorAll('.card')[0];nounCard.onclick();
assert(node('#detail').innerHTML.includes('data-noun-form="plainPresentAffirmative"'),'noun detail must expose controlled copula transformations');
assert(node('#detail').innerHTML.includes('学生だ'),'noun detail must generate plain present affirmative');
assert(node('#detail').innerHTML.includes('学生ではありませんでした'),'noun detail must generate polite past negative');
assert(node('#detail').innerHTML.includes('普通形・現在肯定'),'noun detail must reuse learner-facing localized form labels');
assert.strictEqual(context.JapaneseMorphologyEngine.generate(vocabulary.find(v=>v.id==='V000030')).type,'noun-copula','browser must load unified morphology routing');
console.log('PASS: v0.14 browser integrates 600 vocabulary/core examples through unified morphology routing');
