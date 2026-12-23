'use strict';
// v3.20 F32-001/002/004 wiring: the owner-accepted clause and CONTEXT pair items reach the Grammar Engine, Practice, Rule
// Explanations and the N3 setting; the HT000078 revision is live with them; default sessions and CONTEXT cells are unchanged.
const assert=require('assert'),fs=require('fs'),path=require('path');
const sheets=require('../scripts/v320-sheets.js');
const g=require('../web/grammar-engine.js'),re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js'),help=require('../web/help-topics.js');
const T=require('../web/data/v320-generators-browser.js'),H=require('../web/data/v320-help-browser.js');
const limits=require('../web/data/v230-verb-limits-browser.js').limits;
const all=require('../web/data/master-vocabulary.js').entries,byId=new Map(all.map(v=>[v.id,v]));
// The browser files are current with the decision stores.
assert.strictEqual(sheets.browserText(),fs.readFileSync(sheets.BROWSER_FILE,'utf8'),'v320-generators-browser.js is stale');
assert.strictEqual(sheets.helpText(),fs.readFileSync(sheets.HELP_FILE,'utf8'),'v320-help-browser.js is stale');
assert.strictEqual(T.accepted,true);
const X=require('../web/data/v320-context-items.js'),P=require('../web/data/v320-pair-items.js'),C=require('../web/data/v320-confirm.js');
assert.strictEqual(Object.keys(T.clauses).length,X.effective().length);assert.strictEqual(Object.keys(T.pairs).length,P.effective().length);
assert(!T.pairs.V320P014,'rejected pair item stays out');
// V320C040 (ironic おかげで) waits for its label (V320-CONFIRM-SHEET-001); once accepted the drill shows the label.
const labelled=C.effective()!==null;
assert.deepStrictEqual(T.held,labelled?[]:['V320C040']);
assert.strictEqual(g.V320_VARIANTS.GP000055.includes('V320C040'),labelled);
// Every drillable item rebuilds exactly from Master through the engines, as a context item with the owner's translation.
let n=0;
for(const [id,it] of [...Object.entries(T.clauses),...Object.entries(T.pairs)]){
 if(T.held.includes(id)){assert.throws(()=>g.apply(byId.get(it.masterId),it.patternId,{variant:id}),/Unsupported variant/);continue;}
 const r=g.apply(byId.get(it.masterId),it.patternId,{variant:id});n++;
 assert.strictEqual(r.surface,it.japanese,id);assert.strictEqual(r.reading,it.reading,id);assert.strictEqual(r.variant,id);
 assert(r.contextItem&&r.contextJa===it.ctxJa&&r.translationEn===it.en&&r.translationZhTW===it.zh,id);
 assert(g.V320_VARIANTS[it.patternId].includes(id)&&g.V320_WORDS[it.patternId].includes(it.masterId),id);
 // Another word, another pattern or a tampered item is refused.
 assert.throws(()=>g.apply(byId.get('V000001'),it.patternId,{variant:id}),/is not for/,id);
 assert.throws(()=>g.apply(byId.get(it.masterId),it.patternId==='GP000016'?'GP000029':'GP000016',{variant:id}),/Unsupported variant/,id);
}
{const id='V320P001',it=T.pairs[id],bad={...T,pairs:{...T.pairs,[id]:{...it,japanese:it.japanese+'。'}}};
 assert.throws(()=>g.apply(byId.get(it.masterId),it.patternId,{variant:id,v320Tables:bad}),/does not match/);}
// Accepted 2026-12-23: the English label as drafted, the owner's Traditional Chinese verbatim (from the returned sheet).
assert(labelled,'V320-CONFIRM-SHEET-001 accepted');
{const r=g.apply(byId.get(T.clauses.V320C040.masterId),'GP000055',{variant:'V320C040'}),csv=fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V320-CONFIRM-SHEET-001.csv'),'utf8');
 assert.strictEqual(r.instructionEn,C.ROWS[0].en);assert.strictEqual(r.instructionZhTW,C.OWNER_ZH);assert(csv.includes(C.OWNER_ZH),'owner zh verbatim');
}
// A CONTEXT pair cell is still CONTEXT: the bare verb is refused under the owner-confirmed limits, item or not. For the
// ～ないようにする cell (youNiSuruNegative) only the negative variant is CONTEXT; the affirmative cell keeps its own limit.
for(const it of Object.values(T.pairs)){const variant=it.flag==='youNiSuruNegative'?'negative':undefined;
 assert.strictEqual(limits[it.masterId][it.flag],'CONTEXT',it.masterId+' '+it.flag);
 assert.throws(()=>g.apply(byId.get(it.masterId),it.patternId,{limits,variant}),/verb limit/,it.masterId+' '+it.patternId);}
// Rule Explanations: an exercise from an item resolves to the pattern's Help topic; a wrong answer does not.
for(const [id,it] of [...Object.entries(T.clauses),...Object.entries(T.pairs)]){if(T.held.includes(id))continue;
 const v=byId.get(it.masterId),r=g.apply(v,it.patternId,{variant:id}),e={type:'grammar-recall',vocabularyId:v.id,grammarPatternId:it.patternId,grammarVariant:id,answer:r.surface,inputFormId:r.inputFormId};
 const x=re.resolve(e,v);assert.strictEqual(x.status,'applicable',id);assert.deepStrictEqual([...x.references.htIds],[T.help[it.patternId]],id);
 assert.strictEqual(re.resolve({...e,answer:e.answer+'x'},v).status,'unavailable',id);}
// F32-004: the accepted HT000078 text is what Help serves.
{const t=help.getById('HT000078'),r=H.revisions.find(x=>x.id==='HT000078');assert.strictEqual(t.summaryEn,r.summaryEn);assert.strictEqual(t.summaryZhTW,r.summaryZhTW);
 assert(/Vている間に/.test(t.summaryEn)&&/Vている間に/.test(t.summaryZhTW));}
// Sessions: default sessions never get a v3.20 item (their digest is pinned in v310-generators.test.js). With N3 grammar on,
// a word with items may get one; {withoutV320:true} rebuilds the N3 session without them.
const words=[...new Set(Object.values({...T.clauses,...T.pairs}).map(x=>x.masterId))],isV320=x=>typeof x==='string'&&/^V320/.test(x);
let drawn=0;
for(let k=0;k<words.length;k+=5){const ids=[...words.slice(k,k+5),'V000001','V000002','V000010'];
 for(const mode of ['mastery','accuracy','maintain']){
  const plan={mode,vocabularyIds:ids},d=ps.create(all,plan);assert(d.items.every(i=>!isV320(i.grammarVariant)),'default session');
  const a=ps.create(all,plan,null,null,{n3Grammar:true}),b=ps.create(all,plan,null,null,{n3Grammar:true,withoutV320:true});
  assert(b.items.every(i=>!isV320(i.grammarVariant)));
  // Allocation balances patterns over the session, so other words may rotate to another pattern; their modes are unchanged
  // and they never get a v3.20 item.
  a.items.forEach((i,j)=>{assert.strictEqual(i.mode,b.items[j].mode);if(!words.includes(i.vocabularyId))assert(!isV320(i.grammarVariant));
   if(isV320(i.grammarVariant)){drawn++;assert(g.V320_VARIANTS[i.grammarPatternId].includes(i.grammarVariant));
    assert.strictEqual(g.apply(byId.get(i.vocabularyId),i.grammarPatternId,{variant:i.grammarVariant}).surface,(T.clauses[i.grammarVariant]||T.pairs[i.grammarVariant]).japanese);}});
  assert.deepStrictEqual(ps.restore(all,JSON.parse(JSON.stringify(a))).items,a.items,'restore');}}
assert(drawn>0,'N3 sessions draw v3.20 items');
// Practice: the page offers a pattern's items for the words they belong to, and loads the data before the engines.
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(/V320_VARIANTS/.test(app)&&/V320_WORDS/.test(app));
assert(html.indexOf('data/v320-generators-browser.js?v=3200')>0&&html.indexOf('data/v320-generators-browser.js?v=3200')<html.indexOf('grammar-engine.js?v=3200'));
assert(html.indexOf('data/v320-help-browser.js?v=3200')>0&&html.indexOf('data/v320-help-browser.js?v=3200')<html.indexOf('help-topics.js?v=3200'));
console.log('PASS: v3.20 generators: '+n+' items drillable ('+T.held.length+' held), '+g.V320_IDS.length+' patterns; '+drawn+' allocated in the sample N3 sessions');
