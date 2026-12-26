'use strict';
// v3.50 F35-002: runs web/app.js's own manual pattern-practice functions over a full pass, without the page. Two shortcuts keep
// it fast and leave every drill unchanged: Grammar Engine results are cached (the engine is pure), and a word the pattern
// cannot use is replaced by the next usable one, which is the word practice would skip forward to.
// The hash leaves out contextItemId (v3.50 F35-003), which is recorded for progress and not shown.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const web=path.join(__dirname,'..','..','web'),load=f=>require(path.join(web,f));
const g=load('grammar-engine.js'),limits=load('data/v230-verb-limits-browser.js').limits;
const vocab=load('data/master-vocabulary.js').entries.filter(v=>v.id!=='V001600');
const src=fs.readFileSync(path.join(web,'app.js'),'utf8'),code=src.slice(src.indexOf('function practiceContextExercise('),src.indexOf('function renderPractice('));
const PATTERNS=[1,2,3,4,5,6].map(n=>'GP00000'+n).concat(...['V180','V210','V220','V230','V250','V280','V290','V300','V310'].map(k=>[...g[k+'_IDS']])).sort();
const itemsOf=id=>[...(g.V300_IDS.includes(id)?g.V300_VARIANTS[id]:[]),...(g.V320_VARIANTS[id]||[])];
let memo=new Map();
const cached={...g,apply(v,id,o){const k=v.id+'|'+((o&&o.variant)||'')+(o&&o.limits?'|L':'');let r=memo.get(k);
 if(!r){try{r={x:g.apply(v,id,o)}}catch(e){r={e}}memo.set(k,r);}if(r.e)throw r.e;return r.x;}};
const context=vm.createContext({JapaneseGrammarEngine:cached,JapaneseGrammarPatterns:load('grammar-patterns.js'),JapanesePracticeEngine:load('practice-engine.js'),JapaneseVerbLimits:{limits},vocab});
vm.runInContext("var practiceMode='grammar',practiceGrammarPatternId='',practiceIndex=0,practiceExtra=0,locale='zh-TW';"+code,context);
const exercise=new vm.Script('practiceExercise()'),missed=new vm.Script('practiceMissedItems()');
function fullPass(id){
 const depth=Error.stackTraceLimit;Error.stackTraceLimit=0;memo=new Map();
 try{
  const base=[...new Set([null,...['V210','V220','V230','V250','V280','V290','V300','V310'].flatMap(k=>(g[k+'_VARIANTS']||{})[id]||[])])],words=new Set(g.V320_WORDS[id]||[]);
  const usable=vocab.map(v=>words.has(v.id)||[undefined,...base.map(variant=>({limits,variant}))].some(o=>{try{cached.apply(v,id,o);return true}catch(_){return false}}));
  const next=new Array(vocab.length);let last=null;
  for(let i=2*vocab.length-1;i>=0;i--){const j=i%vocab.length;if(usable[j])last=vocab[j];next[j]=last||vocab[j];}
  const hash=crypto.createHash('sha256'),ordinary=new Set(),extra=[];context.practiceGrammarPatternId=id;
  for(let i=0;i<vocab.length;i++){
   context.vocab=next;context.practiceIndex=i;context.practiceExtra=0;const x=exercise.runInContext(context);const {contextItemId,...drill}=x;hash.update(JSON.stringify(drill)+'\n');if(x.grammarVariant)ordinary.add(x.grammarVariant);
   if(!itemsOf(id).length)continue;
   context.vocab=vocab;for(const variant of missed.runInContext(context)){context.practiceExtra++;const y=exercise.runInContext(context);extra.push({index:i,variant,exercise:y});}}
  return{hash:hash.digest('hex'),ordinary,extra};
 }finally{Error.stackTraceLimit=depth;}}
module.exports={fullPass,PATTERNS,itemsOf,vocab,grammar:g};
