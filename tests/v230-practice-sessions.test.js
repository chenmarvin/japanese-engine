'use strict';
// v2.30 F23-003 (AC-F23-003-04/05, OD-3 b): the five generative v2.30 N3 patterns in manual Practice, Rule Explanations and
// the N3 Planned Session option. Default sessions are unchanged (fingerprint in tests/v210-practice-sessions.test.js).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const g=require('../web/grammar-engine.js'),pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
const re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js');
const M=require('../web/data/master-vocabulary.js').entries,limits=require('../web/data/v230-verb-limits-browser.js').limits;
const byId=new Map(M.map(v=>[v.id,v])),w=(j,pos)=>M.find(v=>v.japanese===j&&(!pos||pos.includes(v.pos)));
const V230=['GP000049','GP000052','GP000061','GP000063','GP000064'];
assert.deepStrictEqual([...g.V230_IDS],V230);
const HT={GP000049:'HT000108',GP000052:'HT000111',GP000061:'HT000120',GP000063:'HT000122',GP000064:'HT000123'};

// Every applicable Master word builds a Practice item whose answer is the controlled output and whose Rule Explanation is
// the pattern's v2.30 Help topic (the owner-confirmed wording).
const count={};
for(const v of M)for(const id of V230)for(const vr of g.V230_VARIANTS[id]){let r;try{r=g.apply(v,id,{limits,variant:vr});}catch(_){continue;}
 const q=pe.createGrammarRecall(v,g,gp,id,'en',{limits,variant:vr});
 assert.strictEqual(q.answer,r.surface);assert.strictEqual(q.grammarVariant,vr);assert(q.acceptedAnswers.includes(r.reading),v.id+' '+id);
 const x=re.resolve(q,v);assert.strictEqual(x.status,'applicable',v.id+' '+id);assert.deepStrictEqual([...x.references.htIds],[HT[id]]);
 assert.deepStrictEqual([...x.references.cfIds],[r.inputFormId]);
 count[id+'/'+(vr||'default')]=(count[id+'/'+(vr||'default')]||0)+1;}
for(const id of V230)assert(Object.keys(count).some(k=>k.startsWith(id)&&count[k]>200),id+' has items');
// Verb limits and default exclusions hold in Practice.
assert.throws(()=>pe.createGrammarRecall(w('深まる'),g,gp,'GP000064','en',{limits}),/verb limit/);
assert.throws(()=>pe.createGrammarRecall(w('間に合わせる'),g,gp,'GP000049','en',{limits}),/verb limit/);
assert.throws(()=>pe.createGrammarRecall(w('ある',['V1']),g,gp,'GP000052','en',{limits}),/archaic/);
// Prompts name the target shape; answers are the polite form (and its reading) only.
const q63=pe.createGrammarRecall(w('急ぐ'),g,gp,'GP000063','en',{limits,variant:'negative'});
assert(/ · negative, polite \(～ないでほしいです\)$/.test(q63.prompt),q63.prompt);assert.deepStrictEqual(q63.acceptedAnswers,['急がないでほしいです','いそがないでほしいです']);
assert(/正在做・丁寧形（Vているところです）$/.test(pe.createGrammarRecall(w('食べる'),g,gp,'GP000064','zh-TW',{limits,variant:'progressive'}).prompt));
assert.strictEqual(pe.createGrammarRecall(w('食べる'),g,gp,'GP000064','en',{limits,variant:'completed'}).answer,'食べたところです');
assert(/polite form \(～たばかりです\)$/.test(pe.createGrammarRecall(w('食べる'),g,gp,'GP000061','en',{limits}).prompt));
assert.strictEqual(pe.createGrammarRecall(w('勉強する'),g,gp,'GP000052','en',{limits}).answer,'勉強せずに');
assert.strictEqual(pe.createGrammarRecall(w('来る'),g,gp,'GP000052','en',{limits}).acceptedAnswers[1],'こずに');
assert.strictEqual(pe.createGrammarRecall(w('食べる'),g,gp,'GP000049','en',{limits}).answer,'食べさせてください');
// A tampered answer or an unsupported variant gets no explanation.
assert.strictEqual(re.resolve({...q63,answer:'x'},w('急ぐ')).status,'unavailable');
assert.strictEqual(re.resolve({...q63,grammarVariant:'bogus'},w('急ぐ')).status,'unavailable');

// AC-F23-003-05: with N3 grammar on, sessions may allocate the v2.30 patterns with a variant the word takes; without it,
// never. Sessions restore to the same items.
const sample=M.filter(v=>['V1','V2','V3'].includes(v.pos)).filter((_,i)=>i%11===0).slice(0,120).map(v=>v.id);
const off=ps.create(M,{mode:'mastery',vocabularyIds:sample});assert(!off.items.some(i=>V230.includes(i.grammarPatternId)));
const allN3=[...g.V210_IDS,...V230];
const on=ps.create(M,{mode:'mastery',vocabularyIds:sample},null,null,{n3Grammar:true});
const gi=on.items.filter(i=>i.mode==='grammar');
for(const id of V230)assert(gi.some(i=>i.grammarPatternId===id),id+' allocated with N3 on');
for(const i of gi.filter(i=>V230.includes(i.grammarPatternId))){const v=byId.get(i.vocabularyId);
 assert(g.V230_VARIANTS[i.grammarPatternId].includes(i.grammarVariant));g.apply(v,i.grammarPatternId,{limits,variant:i.grammarVariant});}
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(on))).items,on.items);
assert(gi.every(i=>!allN3.includes(i.grammarPatternId)||'grammarVariant' in i));

// The page: manual Practice offers the five patterns and records answers; an N3 session builds every v2.30 item.
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8');
const storage=new Map();
function loadBrowser(){
 const nodes=new Map(),node=s=>{if(!nodes.has(s))nodes.set(s,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},checked:false,
  addEventListener(e,f){this.handlers[e]=f;},appendChild(){},replaceChildren(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});return nodes.get(s);};
 node('#jlpt').value='all';node('#pos').value='all';
 const document={documentElement:{lang:''},querySelector:node,querySelectorAll:()=>[],addEventListener(){},createElement:()=>node('#__el'+Math.random())};
 const localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
 const context=vm.createContext({document,localStorage,Date,window:{scrollTo(){}}});context.globalThis=context;
 for(const [,src,inline] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
  vm.runInContext(src?fs.readFileSync(path.join(web,src.split('?')[0]),'utf8'):inline,context,{filename:src||'inline'});
 return {context,node};
}
const b=loadBrowser();
b.node('#practiceGrammar').onclick();
const options=[...b.node('#practice').innerHTML.matchAll(/<option value="(GP\d{6})"/g)].map(m=>m[1]);
for(const id of V230)assert(options.includes(id),'Practice offers '+id);
assert.strictEqual(options.length,12+9+10+5+4+g.V280_IDS.length+g.V290_IDS.length+g.V300_IDS.length+g.V310_IDS.length,'v2.30 adds the five generative N3 patterns; v2.50 four more; v2.80 six more; v2.90 and v3.00 four each; v3.10 fourteen N5/N4');
for(const id of V230){
 b.node('#practiceGrammarPattern').value=id;b.node('#practiceGrammarPattern').onchange();
 const q=vm.runInContext('practiceExercise()',b.context),v=byId.get(q.vocabularyId);
 assert.strictEqual(q.answer,g.apply(v,id,{limits,variant:q.grammarVariant}).surface);assert.strictEqual(re.resolve(q,v).status,'applicable');
 b.node('#practiceAnswer').value=q.answer;b.node('#practiceCheck').onclick();
 const saved=JSON.parse(storage.get('japanese-engine-progress-v1')||storage.get([...storage.keys()].find(k=>/progress/.test(k))));
 const last=saved.attempts.at(-1);assert.deepStrictEqual([last.grammarPatternId,last.correct],[id,true]);
}
const items=on.items.filter(i=>i.mode==='grammar'&&V230.includes(i.grammarPatternId));
for(const item of items){const q=b.context.makeSessionExercise(item),v=byId.get(item.vocabularyId);
 assert.strictEqual(q.answer,g.apply(v,item.grammarPatternId,{limits,variant:item.grammarVariant}).surface);assert.strictEqual(re.resolve(q,v).status,'applicable');}
const total=Object.values(count).reduce((a,b)=>a+b,0);
console.log('v2.30 grammar in Practice and the N3 session option: 5 patterns, '+total+' word/variant items explained; '+items.length+' allocated in the sample N3 session');
