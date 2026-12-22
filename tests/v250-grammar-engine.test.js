'use strict';
// v2.50 F25-003: the four generators accepted on V250-GRAMMAR-SHEET-001 (owner ACCEPT, 2026-12-12) in the Grammar Engine,
// manual Practice, Rule Explanations and the N3 Planned Session option only. Default sessions, earlier generators and
// detection are unchanged (pinned by the v2.10–v2.40 tests); verbs after V005250 wait for their F25-006 verb-limit review.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const g=require('../web/grammar-engine.js'),pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
const re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js'),se=require('../web/sentence-engine.js');
const M=require('../web/data/master-vocabulary.js').entries,limits=require('../web/data/v230-verb-limits-browser.js').limits;
const byId=new Map(M.map(v=>[v.id,v])),w=j=>M.find(v=>v.japanese===j&&/^V[123]$/.test(v.pos));
const V250=['GP000058','GP000062','GP000067','GP000068'];
assert.deepStrictEqual([...g.V250_IDS],V250);
for(const id of V250)assert.deepStrictEqual([...g.V250_VARIANTS[id]],[null]);
const HT={GP000058:'HT000117',GP000062:'HT000121',GP000067:'HT000126',GP000068:'HT000127'};
const KANA=/^[ぁ-ゖァ-ヺー]+$/;

// Controlled output: the input form is CF001 (たびに), CF009 (最中に, うちに) or CF016 (ば～ほど); readings are kana.
const out=(j,id)=>g.apply(w(j),id,{limits});
assert.deepStrictEqual(['GP000067','GP000068','GP000058','GP000062'].map(id=>[out('読む',id).surface,out('読む',id).reading,out('読む',id).inputFormId]),
 [['読むたびに','よむたびに','CF001'],['読んでいる最中に','よんでいるさいちゅうに','CF009'],['読んでいるうちに','よんでいるうちに','CF009'],['読めば読むほど','よめばよむほど','CF016']]);
assert.strictEqual(out('勉強する','GP000062').surface,'勉強すればするほど');assert.strictEqual(out('勉強する','GP000062').reading,'べんきょうすればするほど');
assert.strictEqual(out('話し合う','GP000062').surface,'話し合えば話し合うほど');
assert.strictEqual(out('来る','GP000067').reading,'くるたびに');
// Safeguards (owner notes: defaults for standalone practice, not grammar claims).
assert.throws(()=>out('来る','GP000068'),/ongoing/);assert.throws(()=>out('死ぬ','GP000067'),/repeatable/);
assert.throws(()=>out('分かる','GP000058'),/stative/);assert.throws(()=>out('殺す','GP000067'),/harmful/);
assert.throws(()=>out('おっしゃる','GP000068'),/honorific/);assert.throws(()=>out('来る','GP000062'),/30 listed/);
assert.throws(()=>g.apply(w('読む'),'GP000067',{limits,variant:'negative'}),/Unsupported variant/);
assert.throws(()=>g.apply(w('読む'),'GP000067'),/verb limits/);
assert.throws(()=>g.apply({...w('読む'),pos:'A-i'},'GP000067',{limits}),/verb/);
// A verb after V005250 is not generated until it has a verb-limit row (F25-006); V005999 is an unused ID.
assert.throws(()=>g.apply({...w('読む'),id:'V005999'},'GP000067',{limits}),/verb-limit review/);
assert.strictEqual(g.apply({...w('読む'),id:'V005999'},'GP000067',{limits:{...limits,V005999:{tabiNi:'ALLOW'}}}).surface,'読むたびに');
assert.throws(()=>g.apply({...w('読む'),id:'V005999'},'GP000067',{limits:{...limits,V005999:{tabiNi:'EXCLUDE'}}}),/owner verb limit/);
assert.throws(()=>g.apply({...w('読む'),id:'V005999'},'GP000068',{limits:{...limits,V005999:{tabiNi:'ALLOW'}}}),/owner verb limit/);
// applyAll adds v2.50 output only with includeV250; plain apply of a default pattern is unchanged.
assert(!g.applyAll(w('食べる'),{limits}).some(r=>V250.includes(r.grammarPatternId)));
assert.strictEqual(g.applyAll(w('食べる'),{limits,includeV250:true}).filter(r=>V250.includes(r.grammarPatternId)).length,4);

// Every applicable Master word builds a Practice item whose answer is the controlled output, whose prompt names the
// generated shape, and whose Rule Explanation is the pattern's Help topic.
const count={};
for(const v of M)for(const id of V250){let r;try{r=g.apply(v,id,{limits});}catch(_){continue;}
 assert(KANA.test(r.reading),v.id+' '+id+' reading');
 const q=pe.createGrammarRecall(v,g,gp,id,'en',{limits});
 assert.strictEqual(q.answer,r.surface);assert.strictEqual(q.grammarVariant,null);assert(q.acceptedAnswers.includes(r.reading));
 const x=re.resolve(q,v);assert.strictEqual(x.status,'applicable',v.id+' '+id);assert.deepStrictEqual([...x.references.htIds],[HT[id]]);
 assert.deepStrictEqual([...x.references.cfIds],[r.inputFormId]);
 count[id]=(count[id]||0)+1;}
// V000001–V005250 as on V250-GRAMMAR-SHEET-001, plus the v2.50 verbs their accepted V250-VERB-LIMITS-SHEET-001 columns allow.
const v250Open=require('../web/data/v250-verb-limits.js').status().open;
// v2.70: V270-VERB-LIMITS-SHEET-001 allows うちに and たびに for all three verbs (+3 each) and 最中に for 持ち上げる and 変える (+2).
const v270n=require('../web/data/v270-verb-limits.js').status().open?0:1;
// v2.90: the accepted V290-VERB-LIMITS-SHEET-001 rows add たびに for 19 verbs, 最中に for 5 and ているうちに for 7 (CONTEXT does not generate).
const v290n=require('../web/data/v290-verb-limits.js').status().open?0:1,v300n=require('../web/data/v300-verb-limits.js').status().open?0:1;
// v3.10: the accepted V310-VERB-LIMITS-SHEET-001 rows add たびに for 振り込む and 最中に for 膨らます, 書き込む and 積み込む.
const v310n=require('../web/data/v310-verb-limits.js').status().open?0:1;
assert.deepStrictEqual(count,v250Open?{GP000058:708,GP000062:30,GP000067:803,GP000068:708}:{GP000058:708+37+3*v270n+7*v290n+4*v300n,GP000062:30,GP000067:803+105+(require('../web/data/v260-verb-limits.js').status().open?0:2)+3*v270n+19*v290n+4*v300n+v310n,GP000068:708+33+2*v270n+5*v290n+4*v300n+3*v310n});
// v2.60 F26-005: V260-VERB-LIMITS-SHEET-001 allows たびに for 損する and 得する (+2); their other v2.50 columns are EXCLUDE.
assert(/ · Vているうちに$/.test(pe.createGrammarRecall(w('読む'),g,gp,'GP000058','en',{limits}).prompt));
assert(/ · VばVるほど$/.test(pe.createGrammarRecall(w('読む'),g,gp,'GP000062','zh-TW',{limits}).prompt));
const q67=pe.createGrammarRecall(w('読む'),g,gp,'GP000067','en',{limits});
assert.strictEqual(re.resolve({...q67,answer:'x'},w('読む')).status,'unavailable');
assert.strictEqual(re.resolve({...q67,grammarVariant:'negative'},w('読む')).status,'unavailable');

// N3 option only: sessions with N3 grammar on may allocate the four patterns; without it, never. Sessions restore.
const sample=M.filter(v=>['V1','V2','V3'].includes(v.pos)).filter((_,i)=>i%7===0).slice(0,200).map(v=>v.id);
const off=ps.create(M,{mode:'mastery',vocabularyIds:sample});assert(!off.items.some(i=>V250.includes(i.grammarPatternId)));
const on=ps.create(M,{mode:'mastery',vocabularyIds:sample},null,null,{n3Grammar:true});
const gi=on.items.filter(i=>i.mode==='grammar'&&V250.includes(i.grammarPatternId));
assert(gi.length>0,'v2.50 patterns allocated with N3 on');
for(const i of gi){assert.strictEqual(i.grammarVariant,null);g.apply(byId.get(i.vocabularyId),i.grammarPatternId,{limits});}
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(on))).items,on.items);

// Detection is unchanged: Nのたびに and Nの最中に are still detected (detection-only), as are the generated shapes.
const d=j=>se.detectGrammarPatterns(j,{includeV230:true}).map(p=>p.id);
assert(d('会議の最中に電話が鳴りました。').includes('GP000068'));assert(d('旅行のたびにお土産を買います。').includes('GP000067'));
assert(d('本を読んでいるうちに眠くなりました。').includes('GP000058'));assert(d('読めば読むほど面白くなります。').includes('GP000062'));

// The page: manual Practice offers the four patterns and records answers; an N3 session builds every v2.50 item.
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8'),storage=new Map();
const nodes=new Map(),node=s=>{if(!nodes.has(s))nodes.set(s,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},checked:false,
 addEventListener(e,f){this.handlers[e]=f;},appendChild(){},replaceChildren(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});return nodes.get(s);};
node('#jlpt').value='all';node('#pos').value='all';
const document={documentElement:{lang:''},querySelector:node,querySelectorAll:()=>[],addEventListener(){},createElement:()=>node('#__el'+Math.random())};
const localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const context=vm.createContext({document,localStorage,Date,window:{scrollTo(){}}});context.globalThis=context;
for(const [,src,inline] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
 vm.runInContext(src?fs.readFileSync(path.join(web,src.split('?')[0]),'utf8'):inline,context,{filename:src||'inline'});
node('#practiceGrammar').onclick();
const options=[...node('#practice').innerHTML.matchAll(/<option value="(GP\d{6})"/g)].map(m=>m[1]);
for(const id of V250)assert(options.includes(id),'Practice offers '+id);
assert.strictEqual(options.length,12+9+10+5+4+g.V280_IDS.length+g.V290_IDS.length+g.V300_IDS.length+g.V310_IDS.length,'v2.50 adds four generative N3 patterns (v2.80 six more; v2.90 and v3.00 four each); v3.10 fourteen N5/N4');
for(const id of V250){
 node('#practiceGrammarPattern').value=id;node('#practiceGrammarPattern').onchange();
 const q=vm.runInContext('practiceExercise()',context),v=byId.get(q.vocabularyId);
 assert.strictEqual(q.answer,g.apply(v,id,{limits}).surface);assert.strictEqual(re.resolve(q,v).status,'applicable');
 node('#practiceAnswer').value=q.answer;node('#practiceCheck').onclick();
 const saved=JSON.parse(storage.get([...storage.keys()].find(k=>/progress/.test(k))));
 const last=saved.attempts.at(-1);assert.deepStrictEqual([last.grammarPatternId,last.correct],[id,true]);}
for(const item of gi){const q=context.makeSessionExercise(item),v=byId.get(item.vocabularyId);
 assert.strictEqual(q.answer,g.apply(v,item.grammarPatternId,{limits}).surface);assert.strictEqual(re.resolve(q,v).status,'applicable');}
console.log('v2.50 generators: '+JSON.stringify(count)+'; '+gi.length+' allocated in the sample N3 session; default sessions unchanged');
