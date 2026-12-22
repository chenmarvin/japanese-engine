'use strict';
// v2.80 F28-004: GP000041, 042, 053, 054, 059 and 060 generated from the accepted V280 frames, noun classes, てある rows and
// renderings (owner decisions 2026-12-15) in the Grammar Engine, manual Practice, Rule Explanations and the N3 Planned
// Session option only (OD-3 (a)). Default sessions, applyAll and earlier generators are unchanged (pinned elsewhere).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const g=require('../web/grammar-engine.js'),pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
const re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js'),cj=require('../web/conjugation-engine.js');
const sheets=require('../scripts/v280-sheets.js'),T=require('../web/data/v280-noun-patterns-browser.js');
const M=require('../web/data/master-vocabulary.js').entries,byId=new Map(M.map(v=>[v.id,v]));
const V280=['GP000041','GP000042','GP000053','GP000054','GP000059','GP000060'];
const HT={GP000041:'HT000076',GP000042:'HT000077',GP000053:'HT000112',GP000054:'HT000113',GP000059:'HT000118',GP000060:'HT000119'};
const KANA=/^[ぁ-ゖァ-ヺー、]+$/;
// The bundle is reproducible from the accepted sheets and is accepted.
assert.strictEqual(sheets.browserText(),fs.readFileSync(sheets.BROWSER_FILE,'utf8'),'v280-noun-patterns-browser.js is stale: run node scripts/v280-sheets.js browser');
assert.strictEqual(T.accepted,true);
// HT000076/HT000077 say "not generated for practice": the replacement is on V280-HELP-SHEET-001 and applies once accepted.
{const hs=require('../web/data/v280-help.js'),help=require('../web/help-topics.js');
 assert.strictEqual(sheets.helpText(),fs.readFileSync(sheets.HELP_FILE,'utf8'),'v280-help-browser.js is stale');
 const acc=hs.effective();
 for(const r of acc||hs.rows()){const t=help.getById(r.topicId)[r.field];assert(t.includes(acc?r.to:r.from),r.topicId+' '+r.field);}
 // Owner decisions 2026-12-16: all 4 ACCEPT; rows 2–4 in the owner's wording. No topic still says "not generated for practice".
 assert(acc&&acc.length===4,'V280-HELP-SHEET-001 accepted');
 for(const id of ['HT000076','HT000077'])assert(!/not generated for practice/.test(help.getById(id).summaryEn),id);
 assert(help.getById('HT000077').summaryEn.includes('affected noun marked by が'));assert(help.getById('HT000076').summaryZhTW.includes('『依～而不同／要看～』'));
 for(const r of acc.filter(x=>x.field==='summaryEn'))for(const term of require('../web/data/usage-note-pipeline.js').japaneseTerms(r.to))
  assert(acc.find(x=>x.topicId===r.topicId&&x.field==='summaryZhTW').to.includes(term),r.topicId+' '+term);}
assert.deepStrictEqual([...g.V280_IDS],V280);assert.deepStrictEqual({...g.V280_HELP},HT);
assert.deepStrictEqual(Object.fromEntries(V280.map(id=>[id,[...g.V280_VARIANTS[id]]])),
 {GP000041:['F041-1','F041-2'],GP000042:['F042-1'],GP000053:['F053-1','F053-2'],GP000054:['F054-1','F054-2'],GP000059:['F059-1','F059-2'],GP000060:['F060-1','F060-2']});
for(const id of V280)assert.strictEqual(gp.getById(id).generation,'generative',id);
// Every accepted noun row and frame generates exactly its accepted rendering; readings are kana.
let count=0;
for(const [mid,classes] of Object.entries(T.nouns))for(const [cls,r] of Object.entries(classes))for(const f of r.frames){
 const x=g.apply(byId.get(mid),T.classPattern[cls],{variant:f}),s=r.sentences[f];
 assert.deepStrictEqual([x.surface,x.reading,x.translationEn,x.translationZhTW,x.frameId,x.inputFormId],[s.japanese,s.reading,s.en,s.zh,f,null],mid+' '+f);
 assert(KANA.test(x.reading),x.reading);count++;}
assert.strictEqual(count,Object.values(T.nouns).flatMap(c=>Object.values(c)).reduce((n,r)=>n+r.frames.length,0));
// てある builds on CF009; 付ける (spelling variant of つける) is not drilled twice.
let te=0;
for(const [vid,r] of Object.entries(T.verbs)){const v=byId.get(vid);
 if(r.variantOf){assert.throws(()=>g.apply(v,'GP000042'),/spelling variant/);continue;}
 const x=g.apply(v,'GP000042'),f=cj.generate(v).find(y=>y.id==='CF009');
 assert.strictEqual(x.inputFormId,'CF009');assert.strictEqual(x.inputSurface,f.surface);
 assert(x.surface.endsWith(f.surface+'あります'),x.surface);assert.strictEqual(x.surface,r.sentences['F042-1'].japanese);assert(KANA.test(x.reading.replace(/[ァ-ヺ]/g,'')),x.reading);te++;}
assert.strictEqual(te,37);
// Refusals (AC-F28-004-02): no accepted row, a frame the noun does not take, a frame of another pattern.
const w=(j,pos)=>M.find(v=>v.japanese===j&&(!pos||pos.test(v.pos)));
assert.throws(()=>g.apply(w('水'),'GP000041'),/no accepted noun-class row/);
assert.throws(()=>g.apply(w('食べる'),'GP000042'),/no accepted てある row/);
assert.throws(()=>g.apply(w('天気予報'),'GP000053',{variant:'F053-2'}),/noun class/);
assert.throws(()=>g.apply(w('動物'),'GP000060',{variant:'F060-1'}),/noun class/);
assert.throws(()=>g.apply(w('親'),'GP000060',{variant:'F060-1'}),/noun class/);
assert.throws(()=>g.apply(w('国'),'GP000041',{variant:'F053-1'}),/Unsupported variant/);
assert.throws(()=>g.apply(w('国'),'GP000041',{v280Tables:{accepted:false}}),/owner-accepted/);
// Not in applyAll (the default outputs). v2.90 F29-002 makes GP000043 generative for accepted PERIOD nouns only (tests/v290-generators.test.js).
assert(!g.applyAll(w('書く',/^V/)).some(x=>V280.includes(x.grammarPatternId)));
assert.throws(()=>g.apply(w('書く',/^V/),'GP000043'),/no accepted noun-class row/);
// Practice prompts name the frame with its translation; answers accept the reading; Rule Explanations use the Help topic.
const q=pe.createGrammarRecall(w('目上'),g,gp,'GP000060','en',{variant:'F060-1'});
assert.strictEqual(q.prompt,'目上 → '+gp.getById('GP000060').patternJa+' · '+gp.getById('GP000060').labelEn+' · 目上の人に対して丁寧です（They are polite toward people senior to them.）');
assert.deepStrictEqual([...q.acceptedAnswers],['目上の人に対して丁寧です','めうえのひとにたいしてていねいです']);
assert(pe.check(q,'めうえのひとにたいしてていねいです').correct);
const q42=pe.createGrammarRecall(w('縛る'),g,gp,'GP000042','zh-TW',{variant:'F042-1'});
assert(q42.prompt.endsWith(' · 新聞がひもでVてあります（報紙已經用繩子捆好了，並維持著該狀態（有人特意這麼做）。）'),q42.prompt);
for(const [id,word,variant] of [['GP000041','国','F041-2'],['GP000042','開ける','F042-1'],['GP000053','新聞','F053-2'],['GP000054','私','F054-1'],['GP000059','時代','F059-2'],['GP000060','犬','F060-2']]){
 const v=w(word),x=pe.createGrammarRecall(v,g,gp,id,'en',{variant}),r=re.resolve(x,v);
 assert.strictEqual(r.status,'applicable',id);assert.deepStrictEqual([...r.references.htIds],[HT[id]]);
 assert.strictEqual(re.resolve({...x,answer:'x'},v).status,'unavailable');assert.strictEqual(re.resolve({...x,grammarVariant:'F999-1'},v).status,'unavailable');}
// N3 option only: noun and verb items may get the six patterns with N3 on; never without it. Sessions restore.
const sample=[...Object.keys(T.nouns),...Object.keys(T.verbs),...M.filter((v,i)=>i%41===0).map(v=>v.id)].filter((x,i,a)=>a.indexOf(x)===i&&byId.get(x).id!=='V001600');
const off=ps.create(M,{mode:'mastery',vocabularyIds:sample});assert(!off.items.some(i=>V280.includes(i.grammarPatternId)));
const on=ps.create(M,{mode:'mastery',vocabularyIds:sample},null,null,{n3Grammar:true});
const gi=on.items.filter(i=>i.mode==='grammar'&&V280.includes(i.grammarPatternId));
assert(gi.length>0,'v2.80 patterns allocated with N3 on');assert(gi.some(i=>i.grammarPatternId!=='GP000042'),'noun patterns allocated');
for(const i of gi)g.apply(byId.get(i.vocabularyId),i.grammarPatternId,{variant:i.grammarVariant});
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(on))).items,on.items);
// The page: manual Practice offers the six patterns and records answers; an N3 session builds every v2.80 item.
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8'),storage=new Map();
assert(html.indexOf('data/v280-noun-patterns-browser.js')<html.indexOf('grammar-engine.js'),'tables load before the engine');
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
for(const id of V280)assert(options.includes(id),'Practice offers '+id);
assert.strictEqual(options.length,12+9+10+5+4+6+g.V290_IDS.length+g.V300_IDS.length+g.V310_IDS.length,'v2.80 adds six generative N3 patterns (v2.90 four more, v3.00 four more); v3.10 fourteen N5/N4');
for(const id of V280){
 node('#practiceGrammarPattern').value=id;node('#practiceGrammarPattern').onchange();
 const x=vm.runInContext('practiceExercise()',context),v=byId.get(x.vocabularyId);
 assert.strictEqual(x.answer,g.apply(v,id,{variant:x.grammarVariant}).surface);assert.strictEqual(re.resolve(x,v).status,'applicable');
 node('#practiceAnswer').value=x.answer;node('#practiceCheck').onclick();
 const saved=JSON.parse(storage.get([...storage.keys()].find(k=>/progress/.test(k))));
 const last=saved.attempts.at(-1);assert.deepStrictEqual([last.grammarPatternId,last.correct],[id,true]);}
for(const item of gi){const x=context.makeSessionExercise(item),v=byId.get(item.vocabularyId);
 assert.strictEqual(x.answer,g.apply(v,item.grammarPatternId,{variant:item.grammarVariant}).surface);assert.strictEqual(re.resolve(x,v).status,'applicable');}
console.log('v2.80 generators: '+count+' noun drills, '+te+' てある drills; '+gi.length+' allocated in the sample N3 session; default sessions unchanged');
