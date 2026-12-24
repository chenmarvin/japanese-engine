'use strict';
// v3.30 F33-001 wiring: the owner-accepted items for the 160 older CONTEXT cells (159 accepted, V330P110 rejected) reach the
// Grammar Engine, Practice, Rule Explanations and the N3 setting; CONTEXT cells and default sessions are unchanged.
const assert=require('assert'),fs=require('fs'),path=require('path');
const sheets=require('../scripts/v330-sheets.js'),P=require('../web/data/v330-pair-items.js');
const g=require('../web/grammar-engine.js'),re=require('../web/rule-explanation.js'),ps=require('../web/planned-session.js');
const T=require('../web/data/v330-generators-browser.js'),limits=require('../web/data/v230-verb-limits-browser.js').limits;
const all=require('../web/data/master-vocabulary.js').entries,byId=new Map(all.map(v=>[v.id,v]));
assert.strictEqual(sheets.browserText(),fs.readFileSync(sheets.BROWSER_FILE,'utf8'),'v330-generators-browser.js is stale');
assert.strictEqual(T.accepted,true);
const eff=P.effective();assert.strictEqual(eff.length,159);assert.strictEqual(Object.keys(T.pairs).length,159);
assert(!T.pairs.V330P110,'rejected item stays out');assert.deepStrictEqual([...g.V330_ITEM_IDS].sort(),Object.keys(T.pairs).sort());
assert.throws(()=>g.apply(byId.get('V004356'),'GP000049',{variant:'V330P110'}),/Unsupported variant/);
// Every item rebuilds exactly from Master as a context item with the accepted (owner-corrected) text.
for(const r of eff){
 const v=byId.get(r.masterId),x=g.apply(v,r.patternId,{variant:r.id});
 assert.strictEqual(x.surface,r.japanese,r.id);assert.strictEqual(x.reading,r.reading,r.id);
 assert(x.contextItem&&x.contextJa===r.ctxJa&&x.translationEn===r.en&&x.translationZhTW===r.zh,r.id);
 assert(g.V320_VARIANTS[r.patternId].includes(r.id)&&g.V320_WORDS[r.patternId].includes(r.masterId),r.id);
 assert.throws(()=>g.apply(byId.get('V000001'),r.patternId,{variant:r.id}),/is not for/,r.id);
 // The cell stays CONTEXT: the bare verb is still refused.
 assert.strictEqual(limits[r.masterId][r.flag],'CONTEXT',r.id);
 if(r.flag!=='deliberate')assert.throws(()=>g.apply(v,r.patternId,{limits,variant:r.flag==='youNiSuruNegative'?'negative':undefined}),/verb limit/,r.id);
 // Rule Explanations: the pattern's Help topic; a wrong answer is unavailable.
 const e={type:'grammar-recall',vocabularyId:v.id,grammarPatternId:r.patternId,grammarVariant:r.id,answer:x.surface,inputFormId:x.inputFormId};
 const y=re.resolve(e,v);assert.strictEqual(y.status,'applicable',r.id);assert.deepStrictEqual([...y.references.htIds],[T.help[r.patternId]],r.id);
 assert.strictEqual(re.resolve({...e,answer:e.answer+'x'},v).status,'unavailable',r.id);
}
// Owner corrections are what the drill shows (sentence rewrites and translations).
{const x=g.apply(byId.get('V001124'),'GP000045',{variant:'V330P024'});assert.strictEqual(x.surface,'肌が焼けないようにする');assert.strictEqual(x.translationEn,'Make sure my skin doesn\'t get sunburned.');}
// Sessions: default sessions never get a v3.30 item; N3 sessions may; {withoutV330:true} keeps only the v3.20 items.
const words=[...new Set(eff.map(r=>r.masterId))],isV330=x=>typeof x==='string'&&/^V330/.test(x);let drawn=0;
for(let k=0;k<words.length;k+=6){const ids=[...words.slice(k,k+6),'V000001','V000010'];
 for(const mode of ['mastery','accuracy']){const plan={mode,vocabularyIds:ids};
  assert(ps.create(all,plan).items.every(i=>!isV330(i.grammarVariant)),'default session');
  const a=ps.create(all,plan,null,null,{n3Grammar:true}),b=ps.create(all,plan,null,null,{n3Grammar:true,withoutV330:true});
  assert(b.items.every(i=>!isV330(i.grammarVariant)));
  for(const i of a.items)if(isV330(i.grammarVariant)){drawn++;assert.strictEqual(g.apply(byId.get(i.vocabularyId),i.grammarPatternId,{variant:i.grammarVariant}).surface,T.pairs[i.grammarVariant].japanese);}
  assert.deepStrictEqual(ps.restore(all,JSON.parse(JSON.stringify(a))).items,a.items,'restore');}}
assert(drawn>0,'N3 sessions draw v3.30 items');
// The page loads the data before the engine, and the accepted usage notes after the v3.20 notes.
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v330-generators-browser.js?v=3300')>0&&html.indexOf('data/v330-generators-browser.js?v=3300')<html.indexOf('grammar-engine.js?v=3300'));
assert(html.includes('<script src="data/v320-usage-notes-browser.js?v=3200"></script><script src="data/v330-usage-notes-browser.js?v=3300"></script>'));
console.log('PASS: v3.30 generators: 159 items drillable, V330P110 refused; '+drawn+' allocated in the sample N3 sessions; default sessions unchanged');
