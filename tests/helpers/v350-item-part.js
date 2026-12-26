'use strict';
// v3.50 F35-002 (AC-F35-002-01/02): every accepted context item (v3.00, v3.20, v3.30) is shown in one full pass of its
// pattern in manual Practice, and the ordinary drills keep their order and content. Two registered tests share the patterns.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const h=require('./pattern-practice-pass.js'),pins=require('../fixtures/v350-ordinary-practice-pass.json').hashes;
module.exports=(part,parts)=>{
const every=h.PATTERNS.filter(id=>h.itemsOf(id).length);assert.strictEqual(every.length,16);
assert.strictEqual(every.reduce((n,id)=>n+h.itemsOf(id).length,0),390);
const ids=every.filter((_,i)=>i%parts===part);let items=0;const extras={};
for(const id of ids){
 const r=h.fullPass(id),own=h.itemsOf(id),shown=new Set([...r.ordinary,...r.extra.map(e=>e.variant)]);items+=own.length;
 assert.strictEqual(r.hash,pins[id],id+': ordinary drills changed');
 assert.deepStrictEqual(own.filter(x=>!shown.has(x)),[],id+': items never shown');
 for(const e of r.extra){
  assert(!r.ordinary.has(e.variant),e.variant+' is not repeated');assert.strictEqual(e.exercise.grammarVariant,e.variant);
  assert.strictEqual(e.exercise.vocabularyId,h.vocab[e.index].id,'the item follows its own word');}
 if(r.extra.length)extras[id]=r.extra;
}
assert.deepStrictEqual(Object.fromEntries(Object.entries(extras).map(([k,v])=>[k,v.length])),Object.fromEntries(Object.entries({GP000045:40,GP000065:2}).filter(([id])=>ids.includes(id))));
// The page: Next shows the word's missed item, a correct answer is recorded, and Next then moves to the next word.
const web=path.join(__dirname,'..','..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8'),nodes=new Map(),storage=new Map();
const node=s=>{if(!nodes.has(s))nodes.set(s,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},checked:false,
 addEventListener(e,f){this.handlers[e]=f;},appendChild(){},replaceChildren(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});return nodes.get(s);};
node('#jlpt').value='all';node('#pos').value='all';
const document={documentElement:{lang:''},querySelector:node,querySelectorAll:()=>[],addEventListener(){},createElement:()=>node('#__el'+Math.random())};
const localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const context=vm.createContext({document,localStorage,Date,window:{scrollTo(){}}});context.globalThis=context;
for(const [,src,inline] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
 vm.runInContext(src?fs.readFileSync(path.join(web,src.split('?')[0]),'utf8'):inline,context,{filename:src||'inline'});
const run=x=>vm.runInContext(x,context);
for(const [id,list] of Object.entries(extras)){
 const {index,variant,exercise}=list[0];
 node('#practiceGrammar').onclick();node('#practiceGrammarPattern').value=id;node('#practiceGrammarPattern').onchange();
 run('practiceIndex='+index+';renderPractice()');node('#practiceNext').onclick();
 assert.deepStrictEqual([run('practiceIndex'),run('practiceExtra')],[index,1]);
 assert(node('#practice').innerHTML.includes(exercise.prompt),variant+' is on the page');
 node('#practiceAnswer').value=exercise.answer;node('#practiceCheck').onclick();
 const last=JSON.parse(storage.get([...storage.keys()].find(k=>/progress/.test(k)))).attempts.at(-1);
 assert.deepStrictEqual([last.vocabularyId,last.grammarPatternId,last.correct],[exercise.vocabularyId,id,true]);
 const more=list.filter(e=>e.index===index).length;for(let k=0;k<more;k++)node('#practiceNext').onclick();
 assert.deepStrictEqual([run('practiceIndex'),run('practiceExtra')],[index+1,0]);
 node('#practiceNext').onclick();node('#practiceGrammarPattern').onchange();assert.deepStrictEqual([run('practiceIndex'),run('practiceExtra')],[0,0],'choosing a pattern starts again');
}
console.log('PASS: v3.50 item reach, part '+(part+1)+' of '+parts+': all '+items+' context items of '+ids.length+' patterns shown in a full pass ('+Object.values(extras).reduce((n,x)=>n+x.length,0)+' as extra questions); ordinary drills unchanged');
};
