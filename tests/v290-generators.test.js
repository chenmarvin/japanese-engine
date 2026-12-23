'use strict';
// v2.90 F29-002/003: GP000043 (Nの間に／Nの間), GP000055 (Nのおかげで), GP000066 (Nのせいで) and hearsay そうだ (GP000051) generated
// from the accepted V290 frames, noun classes and renderings (owner decisions 2026-12-17) and, for hearsay, the accepted v2.80
// INFO_SOURCE rows, in the Grammar Engine, manual Practice, Rule Explanations and the N3 Planned Session option only. Default
// sessions, applyAll and earlier generators are unchanged (pinned elsewhere). HT000078's accepted revision goes live with them.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const g=require('../web/grammar-engine.js'),pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
const re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js'),help=require('../web/help-topics.js');
const sheets=require('../scripts/v290-sheets.js'),T=require('../web/data/v290-noun-patterns-browser.js');
const M=require('../web/data/master-vocabulary.js').entries,byId=new Map(M.map(v=>[v.id,v]));
const V290=['GP000043','GP000051','GP000055','GP000066'];
const HT={GP000043:'HT000078',GP000051:'HT000110',GP000055:'HT000114',GP000066:'HT000125'};
const KANA=/^[ぁ-ゖァ-ヺー、]+$/;
// The bundles are reproducible from the accepted sheets.
assert.strictEqual(sheets.browserText(),fs.readFileSync(sheets.BROWSER_FILE,'utf8'),'v290-noun-patterns-browser.js is stale: run node scripts/v290-sheets.js browser');
assert.strictEqual(sheets.helpText(),fs.readFileSync(sheets.HELP_FILE,'utf8'),'v290-help-browser.js is stale');
assert.strictEqual(T.accepted,true);
// HT000078 (V290-HELP-SHEET-001, accepted): the live topic now describes the noun drills and no longer says it is not generated.
{const acc=require('../web/data/v290-help.js').effective();assert(acc&&acc.length===2);
 // v3.20 (V320-HELP-SHEET-001, accepted) replaces the topic's last sentences again; the v3.20 text is then what is served.
 for(const r of acc){const t=help.getById(r.topicId)[r.field],v320=require('../web/data/v320-help-browser.js').revisions.find(x=>x.id===r.topicId);
  if(v320){assert.strictEqual(t,v320[r.field],r.field);assert(!t.includes(r.from.trim()),r.field);continue;}
  assert(t.includes(r.to.trim()),r.field);assert(!t.includes(r.from.trim()),r.field);}
 assert(!/not generated for practice/.test(help.getById('HT000078').summaryEn));}
assert.deepStrictEqual([...g.V290_IDS],V290);assert.deepStrictEqual({...g.V290_HELP},HT);
assert.deepStrictEqual(Object.fromEntries(V290.map(id=>[id,[...g.V290_VARIANTS[id]]])),
 {GP000043:['F043-1','F043-2'],GP000051:['F051-1','F051-2','F051-3','F051-4'],GP000055:['F055-1','F055-2'],GP000066:['F066-1','F066-2']});
for(const id of V290)assert.strictEqual(gp.getById(id).generation,'generative',id);
assert.deepStrictEqual({...T.classPattern},{PERIOD:'GP000043',FAVOURABLE_CAUSE:'GP000055',UNFAVOURABLE_CAUSE:'GP000066',INFO_SOURCE:'GP000051'});
// Every accepted row and frame generates exactly its accepted rendering; readings are kana; hearsay keeps 好像 out.
let count=0;const per={};
for(const [mid,classes] of Object.entries(T.nouns))for(const [cls,r] of Object.entries(classes))for(const f of r.frames){
 const x=g.apply(byId.get(mid),T.classPattern[cls],{variant:f}),s=r.sentences[f];
 assert.deepStrictEqual([x.surface,x.reading,x.translationEn,x.translationZhTW,x.frameId,x.inputFormId],[s.japanese,s.reading,s.en,s.zh,f,null],mid+' '+f);
 assert(KANA.test(x.reading),x.reading);assert(!/好像/.test(x.translationZhTW),mid+' '+f);count++;per[T.classPattern[cls]]=(per[T.classPattern[cls]]||0)+1;}
// Hearsay follows the noun's accepted v2.80 Nによると frame: F053-1 nouns take F051-1/2, F053-2 nouns take F051-3/4.
{const n280=new Map(require('../web/data/v280-noun-classes.js').effective().filter(r=>r.cls==='INFO_SOURCE').map(r=>[r.masterId,r.frames]));
 assert.strictEqual(Object.values(T.nouns).filter(c=>c.INFO_SOURCE).length,n280.size);
 for(const [mid,fr] of n280){const got=[...T.nouns[mid].INFO_SOURCE.frames];
  assert.deepStrictEqual(got,[...(fr.includes('F053-1')?['F051-1','F051-2']:[]),...(fr.includes('F053-2')?['F051-3','F051-4']:[])],mid);}}
// Refusals: no accepted row, a frame the noun does not take, a frame of another pattern, tables not accepted.
const w=(j,pos)=>M.find(v=>v.japanese===j&&(!pos||pos.test(v.pos)));
assert.throws(()=>g.apply(w('本'),'GP000055'),/no accepted noun-class row/);
assert.throws(()=>g.apply(w('書く',/^V/),'GP000043'),/no accepted noun-class row/);
assert.throws(()=>g.apply(w('天気予報'),'GP000051',{variant:'F051-3'}),/noun class/);
assert.throws(()=>g.apply(w('夏休み'),'GP000043',{variant:'F055-1'}),/Unsupported variant/);
assert.throws(()=>g.apply(w('夏休み'),'GP000043',{v290Tables:{accepted:false}}),/owner-accepted v2.90/);
assert.strictEqual(g.apply(w('夏休み'),'GP000043').surface,'夏休みの間に、本を三冊読みました');
assert.strictEqual(g.apply(w('夏休み'),'GP000043',{variant:'F043-2'}).surface,'夏休みの間、ずっと忙しかったです');
assert.strictEqual(g.apply(w('新聞'),'GP000051',{variant:'F051-4'}).surface,'新聞によると、駅前の道は今週工事中だそうです');
// Not in applyAll (the default outputs).
assert(!g.applyAll(w('書く',/^V/)).some(x=>V290.includes(x.grammarPatternId)));
// Practice prompts and Rule Explanations (the pattern's Help topic).
for(const [id,word,variant] of [['GP000043','夏休み','F043-2'],['GP000051','新聞','F051-3'],['GP000055','薬','F055-1'],['GP000066','雨','F066-1']]){
 const v=w(word),x=pe.createGrammarRecall(v,g,gp,id,'en',{variant}),r=re.resolve(x,v);
 assert(pe.check(x,g.apply(v,id,{variant}).reading).correct,id+' reading accepted');
 assert.strictEqual(r.status,'applicable',id);assert.deepStrictEqual([...r.references.htIds],[HT[id]]);
 assert.strictEqual(re.resolve({...x,answer:'x'},v).status,'unavailable');assert.strictEqual(re.resolve({...x,grammarVariant:'F999-1'},v).status,'unavailable');}
// N3 option only: nouns may get the four patterns with N3 on; never without it. Sessions restore.
const sample=[...Object.keys(T.nouns),...M.filter((v,i)=>i%41===0).map(v=>v.id)].filter((x,i,a)=>a.indexOf(x)===i&&x!=='V001600');
const off=ps.create(M,{mode:'mastery',vocabularyIds:sample});assert(!off.items.some(i=>V290.includes(i.grammarPatternId)));
const on=ps.create(M,{mode:'mastery',vocabularyIds:sample},null,null,{n3Grammar:true});
const gi=on.items.filter(i=>i.mode==='grammar'&&V290.includes(i.grammarPatternId));
assert(gi.length>0,'v2.90 patterns allocated with N3 on');
for(const i of gi)g.apply(byId.get(i.vocabularyId),i.grammarPatternId,{variant:i.grammarVariant});
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(on))).items,on.items);
// The page: manual Practice offers the four patterns and records answers; an N3 session builds every v2.90 item.
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8'),storage=new Map();
assert(html.indexOf('data/v290-noun-patterns-browser.js')<html.indexOf('grammar-engine.js'),'tables load before the engine');
assert(html.indexOf('data/v290-help-browser.js')<html.indexOf('help-topics.js'),'Help revision loads before Help');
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
for(const id of V290)assert(options.includes(id),'Practice offers '+id);
assert.strictEqual(options.length,12+9+10+5+4+6+4+g.V300_IDS.length+g.V310_IDS.length,'v2.90 adds four generative patterns (v3.00 four more); v3.10 fourteen N5/N4');
for(const id of V290){
 node('#practiceGrammarPattern').value=id;node('#practiceGrammarPattern').onchange();
 const x=vm.runInContext('practiceExercise()',context),v=byId.get(x.vocabularyId);
 assert.strictEqual(x.answer,g.apply(v,id,{variant:x.grammarVariant}).surface);assert.strictEqual(re.resolve(x,v).status,'applicable');
 node('#practiceAnswer').value=x.answer;node('#practiceCheck').onclick();
 const saved=JSON.parse(storage.get([...storage.keys()].find(k=>/progress/.test(k))));
 const last=saved.attempts.at(-1);assert.deepStrictEqual([last.grammarPatternId,last.correct],[id,true]);}
for(const item of gi){const x=context.makeSessionExercise(item),v=byId.get(item.vocabularyId);
 assert.strictEqual(x.answer,g.apply(v,item.grammarPatternId,{variant:item.grammarVariant}).surface);assert.strictEqual(re.resolve(x,v).status,'applicable');}
console.log('PASS: v2.90 generators: '+count+' noun drills ('+V290.map(id=>id+' '+per[id]).join(', ')+'); '+gi.length+' allocated in the sample N3 session; default sessions unchanged');
