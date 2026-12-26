'use strict';
// v3.00 F30-002/003/006: GP000050 ようだ／みたいだ, GP000056 はずだ, GP000057 らしい and GP000065 わけではない generated from the 100
// accepted context items (V300-CONTEXT-SHEET-001 to 004, owner 2026-12-18), in the Grammar Engine, manual Practice, Rule
// Explanations and the N3 Planned Session option only. Default sessions, applyAll and earlier generators are unchanged
// (pinned elsewhere). The HT000115 contrast and the 32 accepted usage notes go live with them.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const g=require('../web/grammar-engine.js'),pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
const re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js'),help=require('../web/help-topics.js');
const sheets=require('../scripts/v300-sheets.js'),T=require('../web/data/v300-clause-patterns-browser.js'),cx=require('../web/data/v300-context-items.js');
const usage=require('../web/data/v300-usage-notes.js');
const M=require('../web/data/master-vocabulary.js').entries,byId=new Map(M.map(v=>[v.id,v]));
const V300=['GP000050','GP000056','GP000057','GP000065'];
const HT={GP000050:'HT000109',GP000056:'HT000115',GP000057:'HT000116',GP000065:'HT000124'};
const KANA=/^[ぁ-ゖァ-ヺー、]+$/;
// The bundles are reproducible from the accepted sheets.
assert.strictEqual(sheets.browserText(),fs.readFileSync(sheets.BROWSER_FILE,'utf8'),'v300-clause-patterns-browser.js is stale: run node scripts/v300-sheets.js browser');
assert.strictEqual(sheets.helpText(),fs.readFileSync(sheets.HELP_FILE,'utf8'),'v300-help-browser.js is stale');
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','v300-usage-notes-browser.js'),'utf8'),usage.renderBrowser(undefined,'scripts/v300-usage-notes.js'),'run node scripts/v300-usage-notes.js browser');
assert.strictEqual(T.accepted,true);assert.strictEqual(Object.keys(T.items).length,100);
assert.deepStrictEqual([...g.V300_IDS],V300);assert.deepStrictEqual({...g.V300_HELP},HT);
for(const id of V300){assert.strictEqual(g.V300_VARIANTS[id].length,25,id);assert.strictEqual(gp.getById(id).generation,'generative',id);}
// AC-F30-002-05: no pattern is marked detection-only, and every N3 pattern has a generator. Fourteen N5/N4 patterns from
// v0.x never carried a generation field and have no generator; they are listed here so the gap stays visible.
const engineIds=new Set(['V180_IDS','V210_IDS','V220_IDS','V230_IDS','V250_IDS','V280_IDS','V290_IDS','V300_IDS'].flatMap(k=>[...g[k]]));
for(let n=1;n<=6;n++)engineIds.add('GP00000'+n);
assert(!gp.patterns.some(p=>p.generation==='detection-only'),'no pattern is detection-only');
for(const p of gp.patterns.filter(p=>p.jlpt==='N3'))assert(engineIds.has(p.id),p.id+' has a generator');
assert.deepStrictEqual(gp.patterns.filter(p=>!engineIds.has(p.id)).map(p=>p.id),['GP000007','GP000008','GP000009','GP000010','GP000012','GP000013','GP000018','GP000019','GP000020','GP000027','GP000028','GP000032','GP000033','GP000034']);
// Every accepted item generates exactly its accepted sentence from engine output; readings are kana.
const eff=new Map(cx.effective().map(r=>[r.id,r]));const per={};
for(const [id,it] of Object.entries(T.items)){
 const v=byId.get(it.masterId),x=g.apply(v,it.patternId,{variant:id}),r=eff.get(id);
 assert.deepStrictEqual([x.surface,x.reading,x.frameId,x.translationEn,x.translationZhTW,x.contextJa],[r.japanese,r.reading,id,r.en,r.zh,r.ctxJa],id);
 assert(KANA.test(x.reading),id+' '+x.reading);assert.strictEqual(x.grammarPatternId,it.patternId);
 if(['V1','V2','V3'].includes(v.pos))assert(/^CF00[1357]$|^CF009$/.test(x.inputFormId),id);
 if(it.patternId==='GP000050')assert.deepStrictEqual([...x.alternates],[r.alt.japanese,r.alt.reading]);else assert.deepStrictEqual([...x.alternates],[]);
 per[it.patternId]=(per[it.patternId]||0)+1;}
// Refusals: a word without an item, another pattern's item, an item for another word, tables not accepted or not matching.
const w=(j,pos)=>M.find(v=>v.japanese===j&&(!pos||pos.test(v.pos)));
assert.throws(()=>g.apply(w('食べる',/^V/),'GP000050'),/no accepted context item/);
assert.throws(()=>g.apply(w('留守'),'GP000050',{variant:'C056-01'}),/Unsupported variant/);
assert.throws(()=>g.apply(w('留守'),'GP000050',{variant:'C050-02'}),/no accepted context item/);
assert.throws(()=>g.apply(w('留守'),'GP000050',{v300Tables:{accepted:false}}),/owner-accepted v3.00/);
const bad={...T,items:{...T.items,'C050-01':{...T.items['C050-01'],japanese:'田中さんは留守なようです'}}};
assert.throws(()=>g.apply(w('留守'),'GP000050',{v300Tables:bad}),/does not match the generated sentence/);
assert.strictEqual(g.apply(w('病気'),'GP000065').surface,'病気というわけではありません');
assert.strictEqual(g.apply(byId.get('V000810'),'GP000056',{variant:'C056-11'}).surface,'値段はもう下がったはずです');
// Not in applyAll (the default outputs).
for(const v of [w('食べる',/^V/),w('ある',/^V/),byId.get(T.items['C056-11'].masterId)])assert(!g.applyAll(v).some(x=>V300.includes(x.grammarPatternId)));
// Practice prompts: the situation, the target shape and the meaning; the prompt names the pattern (GP000065 with the owner's
// line); ようだ accepts みたいです. Rule Explanations give the pattern's Help topic.
for(const [id,variant] of [['GP000050','C050-07'],['GP000056','C056-01'],['GP000057','C057-22'],['GP000065','C065-20']]){
 const it=T.items[variant],v=byId.get(it.masterId);
 for(const loc of ['en','zh-TW']){const x=pe.createGrammarRecall(v,g,gp,id,loc,{variant});
  assert(x.prompt.includes(it.ctxJa)&&x.prompt.includes(loc==='en'?it.en:it.zh),id+' '+loc);
  assert(x.prompt.includes(id==='GP000065'?T.promptPattern.GP000065:gp.getById(id).patternJa),id+' names the pattern');
  assert.strictEqual(x.grammarVariant,variant);assert(pe.check(x,it.reading).correct,id+' reading accepted');
  const r=re.resolve(x,v);assert.strictEqual(r.status,'applicable',id);assert.deepStrictEqual([...r.references.htIds],[HT[id]]);
  assert.strictEqual(re.resolve({...x,answer:'x'},v).status,'unavailable');assert.strictEqual(re.resolve({...x,grammarVariant:'C999-99'},v).status,'unavailable');}}
{const it=T.items['C050-07'],x=pe.createGrammarRecall(byId.get(it.masterId),g,gp,'GP000050','en',{variant:'C050-07'});
 assert(pe.check(x,'鈴木さんは野菜が嫌いみたいです').correct&&pe.check(x,'すずきさんはやさいがきらいみたいです').correct,'みたいです accepted');
 assert(!pe.check(x,'鈴木さんは野菜が嫌いらしいです').correct,'another pattern is not this drill');}
// HT000115 (V300-HELP-SHEET-001, accepted): the owner's contrast is live.
{const acc=require('../web/data/v300-help.js').effective();assert(acc&&acc.length===2);
 for(const r of acc){const t=help.getById(r.topicId)[r.field];assert(t.includes(r.to.trim()),r.field);}
 assert(/わけだ/.test(help.getById('HT000115').summaryEn)&&/難怪/.test(help.getById('HT000115').summaryZhTW));}
// N3 option only: words with an item may get the four patterns with N3 on; never without it. Sessions restore.
const sample=[...new Set(Object.values(T.items).map(i=>i.masterId)),...M.filter((v,i)=>i%53===0).map(v=>v.id)].filter((x,i,a)=>a.indexOf(x)===i&&x!=='V001600');
const off=ps.create(M,{mode:'mastery',vocabularyIds:sample});assert(!off.items.some(i=>V300.includes(i.grammarPatternId)));
const on=ps.create(M,{mode:'mastery',vocabularyIds:sample},null,null,{n3Grammar:true});
const gi=on.items.filter(i=>i.mode==='grammar'&&V300.includes(i.grammarPatternId));
assert(gi.length>0,'v3.00 patterns allocated with N3 on');
for(const i of gi)assert.strictEqual(g.apply(byId.get(i.vocabularyId),i.grammarPatternId,{variant:i.grammarVariant}).frameId,i.grammarVariant);
assert.deepStrictEqual(ps.restore(M,JSON.parse(JSON.stringify(on))).items,on.items);
// The page: scripts in order; manual Practice offers the four patterns and records answers; an N3 session builds every item.
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8'),storage=new Map();
assert(html.indexOf('data/v300-clause-patterns-browser.js')<html.indexOf('grammar-engine.js'),'items load before the engine');
assert(html.indexOf('data/v300-help-browser.js')<html.indexOf('help-topics.js'),'Help revision loads before Help');
assert(html.indexOf('data/v290-usage-notes-browser.js')<html.indexOf('data/v300-usage-notes-browser.js'));
const nodes=new Map(),node=s=>{if(!nodes.has(s))nodes.set(s,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},handlers:{},checked:false,
 addEventListener(e,f){this.handlers[e]=f;},appendChild(){},replaceChildren(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});return nodes.get(s);};
node('#jlpt').value='all';node('#pos').value='all';
const document={documentElement:{lang:''},querySelector:node,querySelectorAll:()=>[],addEventListener(){},createElement:()=>node('#__el'+Math.random())};
const localStorage={getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const context=vm.createContext({document,localStorage,Date,window:{scrollTo(){}}});context.globalThis=context;
for(const [,src,inline] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
 vm.runInContext(src?fs.readFileSync(path.join(web,src.split('?')[0]),'utf8'):inline,context,{filename:src||'inline'});
// The page's usage notes: the 35 accepted v3.00 notes after UN000720 (3 confirmed on V300-USAGE-CONFIRM-SHEET-001).
const N=context.JapaneseUsageNotes.notes;assert.strictEqual(Object.keys(N).length,755+['v310','v320','v330','v350'].reduce((n,v)=>n+Object.keys(require('../web/data/'+v+'-usage-notes-browser.js').notes).length,0));for(const id of ['UN000725','UN000734','UN000747'])assert(N[id],id);
assert(/sound length as well as intonation/.test(N.UN000741.en));
node('#practiceGrammar').onclick();
const options=[...node('#practice').innerHTML.matchAll(/<option value="(GP\d{6})"/g)].map(m=>m[1]);
for(const id of V300)assert(options.includes(id),'Practice offers '+id);
for(const id of V300){
 node('#practiceGrammarPattern').value=id;node('#practiceGrammarPattern').onchange();
 const x=vm.runInContext('practiceExercise()',context),v=byId.get(x.vocabularyId);
 assert.strictEqual(x.answer,g.apply(v,id,{variant:x.grammarVariant}).surface);assert.strictEqual(re.resolve(x,v).status,'applicable');
 node('#practiceAnswer').value=x.answer;node('#practiceCheck').onclick();
 const saved=JSON.parse(storage.get([...storage.keys()].find(k=>/progress/.test(k))));
 const last=saved.attempts.at(-1);assert.deepStrictEqual([last.grammarPatternId,last.correct],[id,true]);}
for(const item of gi){const x=context.makeSessionExercise(item),v=byId.get(item.vocabularyId);
 assert.strictEqual(x.answer,g.apply(v,item.grammarPatternId,{variant:item.grammarVariant}).surface);assert.strictEqual(re.resolve(x,v).status,'applicable');}
console.log('PASS: v3.00 generators: 100 context drills ('+V300.map(id=>id+' '+per[id]).join(', ')+'); '+gi.length+' allocated in the sample N3 session; default sessions unchanged; HT000115 and 35 usage notes live');
