'use strict';
// v2.10 F21-004 — N3 grammar (GP000037–048) in Practice and Planned Sessions (AC-F21-004-01 to 04).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const g=require('../web/grammar-engine.js'),gp=require('../web/grammar-patterns.js'),pe=require('../web/practice-engine.js');
const re=require('../web/rule-explanation.js'),help=require('../web/help-topics.js'),ps=require('../web/planned-session.js');
const se=require('../web/sentence-engine.js'),progress=require('../web/progress-engine.js');
// Sessions are pinned on Master as at v2.10 (V000001–V003750); v2.20 words are covered by tests/v220-promotion.test.js.
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003750'),byId=new Map(M.map(v=>[v.id,v]));
const limitsData=require('../web/data/v210-verb-limits-browser.js'),limits=limitsData.limits;
const GEN=['GP000037','GP000038','GP000039','GP000040','GP000044','GP000045','GP000046','GP000047','GP000048'],DET=['GP000041','GP000042','GP000043'];

// The browser copy of the verb limits is the owner-confirmed effective table.
assert.deepStrictEqual(JSON.parse(JSON.stringify(limits)),JSON.parse(JSON.stringify(require('../web/data/v210-verb-limits.js').effective())));
assert.deepStrictEqual([...g.V210_IDS],GEN);assert.deepStrictEqual([...g.V210_DETECTION_ONLY],DET);
assert.deepStrictEqual(Object.keys(g.V210_VARIANTS),GEN);

// AC-F21-004-01: every generative pattern and variant, over every Master word it applies to: the answer is the Grammar
// Engine's output, and the Rule Explanation is the pattern's owner-accepted Help topic.
const words={};
// An explanation held for wording confirmation (v210-grammar-confirm.js) has no Help topic yet; its exercises still work
// and report the Rule Explanation as unavailable.
const heldTopics=require('../web/data/v210-grammar-confirm.js').held(),drafts=require('../web/data/v210-grammar-drafts.js').prepare().patterns;
const heldGp=new Set(drafts.filter(p=>heldTopics.has(p.helpId)).map(p=>p.gpId));
for(const id of GEN){
 const topic=help.topics.find(t=>t.gpRefs.includes(id)&&Number(t.id.slice(2))>=72);assert.strictEqual(!topic,heldGp.has(id),id+' Help topic');
 let n=0;
 for(const variant of g.V210_VARIANTS[id])for(const v of M){
  let out;try{out=g.apply(v,id,{limits,variant});}catch(_){continue;}
  const ex=pe.createGrammarRecall(v,g,gp,id,'en',{limits,variant});
  assert.strictEqual(ex.answer,out.surface);assert.strictEqual(ex.grammarVariant,variant);assert.strictEqual(ex.inputFormId,out.inputFormId);
  if(g.V210_VARIANTS[id].length>1)assert(/ · (dictionary form|ない form|potential form)$/.test(ex.prompt),ex.prompt);
  const r=re.resolve(ex,v);
  if(topic){assert.strictEqual(r.status,'applicable',id+' '+v.japanese);assert.deepStrictEqual([...r.references.htIds],[topic.id]);assert.strictEqual(r.explanation.en,topic.summaryEn);}
  else assert.strictEqual(r.status,'unavailable');
  // A wrong answer or a variant the exercise did not ask for is not explained.
  assert.strictEqual(re.resolve({...ex,answer:ex.answer+'x'},v).status,'unavailable');
  n++;words[id]=(words[id]||0)+1;
 }
 assert(n>0,id);
}
// Owner-confirmed limits hold in Practice: no ために for 分かる, no passive for ある, no appearance そうだ for 赤い.
const w=(j,pos)=>M.find(v=>v.japanese===j&&(!pos||pos.includes(v.pos)));
assert.throws(()=>pe.createGrammarRecall(w('分かる'),g,gp,'GP000037','en',{limits}),/verb limit/);
assert.throws(()=>pe.createGrammarRecall(w('ある',['V1','V2','V3']),g,gp,'GP000038','en',{limits}),/verb limit/);
assert.throws(()=>pe.createGrammarRecall(w('赤い'),g,gp,'GP000047','en',{limits}),/not generated/);
// Earlier patterns build exactly the same exercises as before (no variant field).
assert.deepStrictEqual(pe.createGrammarRecall(w('泳ぐ'),g,gp,'GP000001','en'),{type:'grammar-recall',vocabularyId:w('泳ぐ').id,grammarPatternId:'GP000001',
 inputFormId:'CF009',prompt:'泳ぐ → ～てください · please do ~',answer:'泳いでください',acceptedAnswers:['泳いでください','およいでください']});

// AC-F21-004-02: Planned Sessions. Without the N3 option sessions carry no N3 pattern (until v2.10 they were exactly what v2.00 built)
// (fingerprint taken from the previous planned-session.js over 300 random plans and histories, some with N3 attempts).
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
const fingerprint=crypto.createHash('sha256');
for(let t=0;t<300;t++){
 const ids=[];while(ids.length<10){const v=M[Math.floor(rnd()*M.length)];if(!ids.includes(v.id))ids.push(v.id);}
 const attempts=[];const k=Math.floor(rnd()*60);for(let i=0;i<k;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
 // v3.10 F31-004 (AC-F31-004-01): the v2.20 pin is kept; {withoutV310:true} leaves out only the v3.10 default patterns.
 const plan={mode:['mastery','accuracy','maintain'][t%3],vocabularyIds:ids},a=ps.create(M,plan,{attempts},null,{withoutV310:true});
 assert.deepStrictEqual(ps.create(M,plan,{attempts},null,{n3Grammar:false,withoutV310:true}),a);assert(!('n3Grammar' in a));
 // v2.20 (OD-5): default sessions may carry the generative N5/N4 patterns (with a variant); never an N3 pattern.
 assert(a.items.every(i=>(!('grammarVariant' in i)||g.V220_IDS.includes(i.grammarPatternId))&&!GEN.includes(i.grammarPatternId)));
 assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(a))).items,a.items);
 fingerprint.update(JSON.stringify(a));
}
// v2.20 F22-006 (owner decision OD-5, 2026-12-09): the generative N5/N4 patterns join the default rotation, so default
// sessions change from v2.00/v2.10 (fingerprint f10622a9… until v2.10.0). This pins the v2.20 default.
assert.strictEqual(fingerprint.digest('hex'),'d15b3a660f03c1ea255a6831117cc6c99e7ad358a014be738341a237c7068542','default Planned Sessions (v2.20)');
// With N3 grammar on: verbs and adjectives may get N3 patterns (unseen N3 patterns first), only ones the word takes, with a
// variant it takes; nouns keep their rotation; the session restores to the same items.
const sample=M.filter(v=>['V1','V2','V3','A-i','A-na','N'].includes(v.pos)).filter((_,i)=>i%7===0).slice(0,60).map(v=>v.id);
const on=ps.create(M,{mode:'mastery',vocabularyIds:sample},null,null,{n3Grammar:true});
assert.strictEqual(on.n3Grammar,true);
const gi=on.items.filter(i=>i.mode==='grammar');assert(gi.length);
assert(gi.some(i=>GEN.includes(i.grammarPatternId)),'N3 patterns are allocated');
for(const i of gi){const v=byId.get(i.vocabularyId);assert('grammarVariant' in i);
 if(GEN.includes(i.grammarPatternId)){assert(g.V210_VARIANTS[i.grammarPatternId].includes(i.grammarVariant));g.apply(v,i.grammarPatternId,{limits,variant:i.grammarVariant});
  assert(['V1','V2','V3'].includes(v.pos)||(i.grammarPatternId==='GP000047'&&['A-i','A-na'].includes(v.pos)),v.japanese);}
 else if(g.V300_IDS.includes(i.grammarPatternId)){assert(g.V300_VARIANTS[i.grammarPatternId].includes(i.grammarVariant));assert.strictEqual(g.apply(v,i.grammarPatternId,{variant:i.grammarVariant}).frameId,i.grammarVariant);}// v3.00: context items
 else assert.strictEqual(i.grammarVariant,null);
 if(v.pos==='N')assert(!GEN.includes(i.grammarPatternId));}
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(on))),{...ps.restore(M,JSON.parse(JSON.stringify(on)))});
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(on))).items,on.items);
// Unseen N3 patterns come first in a fresh session; with every N3 pattern already practised, earlier patterns return.
const firstVerbs=gi.filter(i=>['V1','V2','V3'].includes(byId.get(i.vocabularyId).pos)).slice(0,3);
assert(firstVerbs.every(i=>GEN.includes(i.grammarPatternId)),'unseen N3 patterns first');
// A saved N3 item whose pattern is outside the pool falls back per word class.
const bad=JSON.parse(JSON.stringify(on));const bi=bad.items.findIndex(i=>i.mode==='grammar'&&['V1','V2','V3'].includes(byId.get(i.vocabularyId).pos));
bad.items[bi].grammarPatternId='GP000099';bad.items[bi].grammarVariant='bogus';
assert.deepStrictEqual([ps.restore(M,bad).items[bi].grammarPatternId,ps.restore(M,bad).items[bi].grammarVariant],['GP000001',null]);

// AC-F21-004-03: Progress records an N3 answer as a grammar item; earlier attempts are untouched.
const ex=pe.createGrammarRecall(w('泳ぐ'),g,gp,'GP000048','en',{limits,variant:'potential'});
const before={attempts:[{sequence:1,type:'grammar-recall',vocabularyId:w('泳ぐ').id,sentenceId:null,formId:'CF009',grammarPatternId:'GP000001',correct:true,day:1}]};
const after=progress.record(before,ex,{correct:true,day:2});
assert.deepStrictEqual(after.attempts[0],before.attempts[0]);
assert.deepStrictEqual({...after.attempts[1]},{sequence:2,type:'grammar-recall',vocabularyId:w('泳ぐ').id,sentenceId:null,formId:'CF010',grammarPatternId:'GP000048',correct:true,day:2});
assert.strictEqual(require('../web/adaptive-practice.js').modeForAttemptType(after.attempts[1].type),'grammar');

// AC-F21-004-04: detection-only patterns are never generated; they appear in sentence analysis (n3GrammarPatternIds)
// and Help, while grammarPatternIds (learning evidence) stays N5/N4.
for(const id of DET){assert.throws(()=>g.apply(w('食べる'),id,{limits}),g.V280_IDS.includes(id)||g.V290_IDS.includes(id)?/no accepted/:/detection-only/);assert.strictEqual(help.topics.some(t=>t.gpRefs.includes(id)&&Number(t.id.slice(2))>=72),!heldGp.has(id),id);}
const a1=se.analyze({id:'X1',japanese:'留守の間に、荷物が届きました。'});
assert.deepStrictEqual([...a1.n3GrammarPatternIds],['GP000043']);assert(!a1.grammarPatternIds.some(id=>Number(id.slice(2))>=37));
assert(!('n3GrammarPatternIds' in a1.traceability));
assert.deepStrictEqual([...se.analyze({id:'X2',japanese:'机の上に手紙が置いてあります。'}).n3GrammarPatternIds],['GP000042']);
assert.deepStrictEqual([...se.analyze({id:'X3',japanese:'国によって、習慣が違います。'}).n3GrammarPatternIds],['GP000041']);

// The page: manual Practice offers the nine N3 patterns (not the detection-only three) and answers are recorded; a session
// started with N3 grammar on builds every grammar item; the word page lists N3 patterns from example analysis.
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8');
assert(html.indexOf('data/v210-verb-limits-browser.js')>html.indexOf('grammar-engine.js')&&html.indexOf('data/v210-verb-limits-browser.js')<html.indexOf('rule-explanation.js')&&
 html.indexOf('data/v210-verb-limits-browser.js')<html.indexOf('planned-session.js'),'verb limits load before Rule Explanation and Planned Session');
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
for(const id of GEN)assert(options.includes(id),'Practice offers '+id);for(const id of DET)assert.strictEqual(options.includes(id),g.V280_IDS.includes(id)||g.V290_IDS.includes(id)||g.V300_IDS.includes(id),'Practice offers '+id+' only if v2.80, v2.90 or v3.00 generates it');
assert.strictEqual(options.length,12+9+10+5+4+g.V280_IDS.length+g.V290_IDS.length+g.V300_IDS.length+g.V310_IDS.length,'v2.20 adds ten generative N5/N4 patterns; v2.30 adds five N3 patterns; v2.50 four more; v3.10 fourteen N5/N4');
for(const id of [...GEN,...g.V220_IDS]){
 b.node('#practiceGrammarPattern').value=id;b.node('#practiceGrammarPattern').onchange();
 const h=b.node('#practice').innerHTML;assert(h.includes('<span class="chip">'+id+'</span>'),id);
 const q=vm.runInContext('practiceExercise()',b.context),v=byId.get(q.vocabularyId);
 assert.strictEqual(q.answer,g.apply(v,id,{limits,variant:q.grammarVariant}).surface);
 b.node('#practiceAnswer').value=q.answer;b.node('#practiceCheck').onclick();
 const saved=JSON.parse(storage.get('japanese-engine-progress-v1')||storage.get([...storage.keys()].find(k=>/progress/.test(k))));
 const last=saved.attempts.at(-1);assert.deepStrictEqual([last.grammarPatternId,last.correct],[id,true]);
}
storage.set('japanese-engine-n3-grammar-v1','1');
const b2=loadBrowser();
assert(b2.node('#session').innerHTML.includes('id="sessionN3Grammar" checked'),'N3 grammar option shown and remembered');
b2.node('#sessionStart').onclick();
const session=JSON.parse(storage.get('japanese-engine-active-session-v1'));assert.strictEqual(session.n3Grammar,true);
for(const item of session.items.filter(i=>i.mode==='grammar')){
 const q=b2.context.makeSessionExercise(item),v=byId.get(item.vocabularyId);
 if(g.V220_IDS.includes(item.grammarPatternId)){assert.strictEqual(q.answer,g.apply(v,item.grammarPatternId,{limits,variant:item.grammarVariant}).surface);assert.strictEqual(re.resolve(q,v).status,'applicable');}
 assert.strictEqual(q.grammarPatternId,item.grammarPatternId);assert.strictEqual(re.resolve(q,v).status==='applicable'||!GEN.includes(item.grammarPatternId)||heldGp.has(item.grammarPatternId),true);
}
const app=fs.readFileSync(path.join(web,'app.js'),'utf8');
assert(app.includes('...(a.n3GrammarPatternIds||[]).map(id=>JapaneseGrammarPatterns.getById(id))'),'word page lists N3 patterns found in its example');
console.log('v2.10 N3 grammar in Practice and Planned Sessions: 9 patterns, '+GEN.map(id=>words[id]).reduce((x,y)=>x+y)+' word/variant exercises explained; default sessions carry no N3 pattern; detection-only in analysis and Help');
