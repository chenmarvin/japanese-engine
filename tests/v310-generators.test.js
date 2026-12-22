'use strict';
// v3.10 F31-001/002/003/004/007: the 14 N5/N4 generators from the accepted V310 sheets, in the Grammar Engine, Practice, Rule
// Explanations, Help and default Planned Sessions.
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const g=require('../web/grammar-engine.js'),pe=require('../web/practice-engine.js'),gp=require('../web/grammar-patterns.js');
const re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js'),help=require('../web/help-topics.js');
const rules=require('../web/data/v310-rules.js'),nouns=require('../web/data/v310-noun-lists.js'),cx=require('../web/data/v310-context-items.js');
const sheets=require('../scripts/v310-sheets.js'),data=require('../web/data/v310-generators-browser.js');
const all=require('../web/data/master-vocabulary.js').entries,byId=new Map(all.map(v=>[v.id,v])),w=x=>all.find(v=>v.japanese===x);
// The browser data is current: regenerated from the accepted sheets, it is identical.
assert.strictEqual(fs.readFileSync(sheets.BROWSER_FILE,'utf8'),sheets.browserText(),'run node scripts/v310-sheets.js browser');
assert.strictEqual(fs.readFileSync(sheets.HELP_FILE,'utf8'),sheets.helpText());
assert(data.accepted);
const RULE=['GP000007','GP000008','GP000009','GP000018','GP000019','GP000028'],NOUN=['GP000012','GP000020','GP000027'],CTX=['GP000010','GP000013','GP000032','GP000033','GP000034'];
assert.deepStrictEqual([...g.V310_IDS].sort(),[...RULE,...NOUN,...CTX].sort());
// Every registry pattern now has a generator (AC-F31-001/002/003).
const gen=new Set([...g.GENERATIVE_IDS,...g.V180_IDS,...g.V210_IDS,...g.V220_IDS,...g.V230_IDS,...g.V250_IDS,...g.V280_IDS,...g.V290_IDS,...g.V300_IDS,...g.V310_IDS]);
assert.deepStrictEqual(gp.patterns.filter(p=>!gen.has(p.id)).map(p=>p.id),[],'no pattern without a generator');
// F31-001: every word the accepted rule table allows builds, and equals the rule module's own build; every other word is refused.
const gr=rules.generatorRules();const counts={};
for(const id of RULE){counts[id]=0;
 for(const v of all){const want=rules.build(v,id,gr);let got;try{got=g.apply(v,id);}catch(e){got=e;}
  if(want instanceof Error){assert(got instanceof Error,id+' '+v.japanese+' must be refused');continue;}
  assert(!(got instanceof Error),id+' '+v.japanese+': '+(got&&got.message));assert.deepStrictEqual([got.surface,got.reading],[want.surface,want.reading],id+' '+v.japanese);
  assert(!/[一-鿿]/.test(got.reading),id+' '+v.japanese+' reading is kana');counts[id]++;}}
assert.deepStrictEqual(counts,{GP000007:718,GP000008:601,GP000009:601,GP000018:716,GP000019:579,GP000028:875});
assert(Object.values(counts).every(n=>n>0));
assert(all.filter(v=>!['N5','N4'].includes(v.jlpt)).every(v=>RULE.every(id=>{try{g.apply(v,id);return false;}catch(_){return true;}})),'N5/N4 words only');
assert.throws(()=>g.apply(w('見る'),'GP000019'),/not allowed/);assert.throws(()=>g.apply(w('買う'),'GP000019'),/not allowed/);
assert.throws(()=>g.apply(w('先生'),'GP000028'),/not allowed/);assert.throws(()=>g.apply(w('できる'),'GP000008'),/not allowed/);
assert.strictEqual(g.apply(w('静か'),'GP000028').reading,'しずかだとおもいます');
// The curated できる pair (V310-CONFIRM-SHEET-001#1/#2).
assert.deepStrictEqual(['GP000008','GP000009'].map(id=>g.V310_VARIANTS[id]),[[null,'V310F001'],[null,'V310F002']]);
assert.strictEqual(g.apply(w('できる'),'GP000008',{variant:'V310F001'}).surface,'晩ご飯はもうできました');
assert.strictEqual(g.apply(w('できる'),'GP000009',{variant:'V310F002'}).surface,'晩ご飯はまだできていません');
assert.throws(()=>g.apply(w('食べる'),'GP000008',{variant:'V310F001'}),/not for/);
// F31-002 and F31-003: every accepted item is generated exactly as accepted; other words and items are refused.
for(const r of nouns.effective()){const x=g.apply(byId.get(r.masterId),r.patternId,{variant:r.id});assert.deepStrictEqual([x.surface,x.reading,x.translationEn,x.translationZhTW],[r.japanese,r.reading,r.en,r.zh],r.id);
 assert.strictEqual(g.apply(byId.get(r.masterId),r.patternId).frameId,r.id);}
for(const r of cx.effective()){const x=g.apply(byId.get(r.masterId),r.patternId,{variant:r.id});assert.deepStrictEqual([x.surface,x.reading,x.translationEn,x.contextJa],[r.japanese,r.reading,r.en,r.ctxJa],r.id);}
for(const id of NOUN)assert.strictEqual(g.V310_VARIANTS[id].length,nouns.effective().filter(r=>r.patternId===id).length);
for(const id of CTX)assert.strictEqual(g.V310_VARIANTS[id].length,20);
assert.throws(()=>g.apply(w('食べる'),'GP000012'),/accepted noun list/);assert.throws(()=>g.apply(w('食べる'),'GP000010'),/no accepted context item/);
assert.throws(()=>g.apply(w('水'),'GP000012',{variant:'V310N002'}),/not on the accepted noun list/);assert.throws(()=>g.apply(w('水'),'GP000012',{variant:'X'}),/Unsupported variant/);
// Practice: the prompt names the pattern, the frame or situation, and for GP000013 the owner's instruction.
const q=(x,id,o,l='zh-TW')=>pe.createGrammarRecall(w(x),g,gp,id,l,o);
assert.strictEqual(q('食べる','GP000008',{variant:null}).prompt,'食べる → もう～ました · 已經～了 · 丁寧形（～ました）');
// The engine-built drills name the form asked for (plain ～ない for そんなに／なかなか, polite ～と思います).
assert(q('寝る','GP000019').prompt.endsWith('普通形（～ない）')&&q('食べる','GP000028',null,'en').prompt.endsWith('polite form (～と思います)')&&q('静か','GP000007').prompt.endsWith('（～ではありません）'));
assert(q('水','GP000012',{variant:'V310N001'},'en').prompt.includes('すみません、～をください（Excuse me, may I have some water?）'));
const q13=q('中止','GP000013',{variant:'V310C032'},'en');assert(q13.prompt.includes('→ どうして～んですか')&&q13.prompt.includes('ask that person directly'));
assert(q('遅れる','GP000034',{variant:'V310C081'}).prompt.includes('→ もう少しで～ところでした'));
assert(pe.check(q13,'どうしてきょうのかいぎはちゅうしなんですか').correct);
// Rule Explanations: each pattern's existing Help topic; a tampered answer or variant is refused.
const HT={GP000007:'HT000084',GP000008:'HT000085',GP000009:'HT000086',GP000018:'HT000094',GP000019:'HT000095',GP000028:'HT000101',GP000012:'HT000089',GP000020:'HT000096',GP000027:'HT000100',
 GP000010:'HT000087',GP000013:'HT000090',GP000032:'HT000105',GP000033:'HT000106',GP000034:'HT000107'};
assert.deepStrictEqual(g.V310_HELP,HT);
const sampleFor=id=>RULE.includes(id)?['食べる',undefined]:[byId.get((NOUN.includes(id)?nouns:cx).effective().find(r=>r.patternId===id).masterId).japanese,(NOUN.includes(id)?nouns:cx).effective().find(r=>r.patternId===id).id];
for(const id of g.V310_IDS){const [x,variant]=sampleFor(id),opt=variant?{variant}:(g.V310_VARIANTS[id].length>1?{variant:null}:null),e=q(x,id,opt);
 const r=re.resolve(e,w(x));assert.strictEqual(r.status,'applicable',id);assert.deepStrictEqual([...r.references.htIds],[HT[id]],id);
 assert.strictEqual(re.resolve({...e,answer:e.answer+'x'},w(x)).status,'unavailable',id);}
// F31-007: the accepted contrasts are live in Help.
assert(/不再～/.test(help.getById('HT000018').summaryZhTW)&&/demonstrated or expected in context/.test(help.getById('HT000084').summaryEn)&&/deliberately refusing/.test(help.getById('HT000095').summaryEn));
// F31-004 (OD-3 a): default Planned Sessions draw the v3.10 patterns for every learner, with a variant the word takes, and
// restore to the same items. Same 300 random plans and histories as the earlier pins (which stay reproducible with
// {withoutV310:true}); the new default is pinned over 6,557 words and, after promotion, over all 6,843. No N3 pattern appears by default.
const types=['vocabulary-recall','morphology-recall','grammar-recall'],gps=['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006','GP000021','GP000024','GP000025','GP000035','GP000036','GP000037','GP000040'];
const n3=[...g.V210_IDS,...g.V230_IDS,...g.V250_IDS,...g.V280_IDS,...g.V290_IDS,...g.V300_IDS];
const pin=all=>{let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;const fp=crypto.createHash('sha256'),seen=new Set();
for(let k=0;k<300;k++){
 const ids=[];while(ids.length<10){const v=all[Math.floor(rnd()*all.length)];if(!ids.includes(v.id))ids.push(v.id);}
 const attempts=[];const n=Math.floor(rnd()*60);for(let i=0;i<n;i++){const ty=types[Math.floor(rnd()*3)];attempts.push({sequence:i+1,type:ty,vocabularyId:ids[Math.floor(rnd()*10)],grammarPatternId:ty==='grammar-recall'?gps[Math.floor(rnd()*gps.length)]:null,correct:rnd()<.6,day:Math.floor(rnd()*20)});}
 const a=ps.create(all,{mode:['mastery','accuracy','maintain'][k%3],vocabularyIds:ids},{attempts});
 assert(a.items.every(i=>!n3.includes(i.grammarPatternId)),'no N3 pattern by default');
 for(const i of a.items.filter(i=>g.V310_IDS.includes(i.grammarPatternId))){seen.add(i.grammarPatternId);assert(g.V310_VARIANTS[i.grammarPatternId].includes(i.grammarVariant));
  assert(g.apply(byId.get(i.vocabularyId),i.grammarPatternId,{variant:i.grammarVariant}).surface);}
 if(k<30)assert.deepStrictEqual(ps.restore(all,JSON.parse(JSON.stringify(a))).items,a.items);
 fp.update(JSON.stringify(a));
}
return {digest:fp.digest('hex'),seen};};
// Pinned over V000001–V006557 (the v3.10 default before the v3.10 words were promoted) and over all 6,843 words.
const before=pin(all.filter(v=>v.id<='V006557')),full=pin(all),{seen}=full;
assert.strictEqual(before.digest,'72295ab39033a3472a0dfd531794766cd5404b00a442348223b39cb553189546','default Planned Sessions (v3.10, 6,557 words)');
assert(seen.size>=3,'v3.10 patterns allocated by default: '+[...seen].join());
// Selection prefers patterns the learner has not practised: once a verb's other patterns have attempts, an unseen v3.10
// pattern is chosen (here もう～ました, the only pattern without attempts).
{const v=w('終わる'),pool=[...g.GENERATIVE_IDS,...g.V220_IDS,...g.V310_IDS].filter(id=>id!=='GP000008');
 const hist=pool.map((id,i)=>({sequence:i+1,type:'grammar-recall',vocabularyId:v.id,grammarPatternId:id,correct:true,day:1}));
 const s=ps.create(all,{mode:'mastery',vocabularyIds:[v.id,'V000001','V000002']},{attempts:hist}),gi=s.items.filter(i=>i.mode==='grammar');
 assert(gi.length&&gi.every(i=>i.grammarPatternId==='GP000008'),JSON.stringify(gi));}
const digest=full.digest;if(process.env.PRINT_FP)console.log(digest);
assert.strictEqual(digest,'c731c412b85de1ea63a44121b2843291361a9104bc9cabf394d517c1ca2839d5','default Planned Sessions (v3.10, 6,843 words)');
// Recorded progress is untouched: a session built over earlier attempts still counts them for their pattern.
const att=[{sequence:1,type:'grammar-recall',vocabularyId:'V000001',grammarPatternId:'GP000001',correct:true,day:1}];
assert.doesNotThrow(()=>ps.create(all,{mode:'mastery',vocabularyIds:['V000001','V000002']},{attempts:att}));
// The page loads the data before the engines that read it.
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v310-generators-browser.js?v=3100')<html.indexOf('grammar-engine.js?v=3100')&&html.indexOf('data/v310-help-browser.js?v=3100')<html.indexOf('help-topics.js?v=3100'));
console.log('v3.10 generators: '+g.V310_IDS.length+' patterns; rule words '+JSON.stringify(counts)+'; default sessions draw '+seen.size+' of them');
