'use strict';
// v3.30 F33-001: the 160 context items for the older CONTEXT cells (v2.10, v2.30 and v2.40 verb limits), drafted for
// V330-PAIR-SHEET-001 to 004. Each sentence is rebuilt here independently from the Conjugation Engine.
const assert=require('assert'),fs=require('fs'),path=require('path');
const px=require('../web/data/v330-pair-items.js'),p320=require('../web/data/v320-pair-items.js'),ce=require('../web/conjugation-engine.js'),g=require('../web/grammar-engine.js');
const byId=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e])),KANJI=/[一-鿿]/;
const limits=require('../web/data/v230-verb-limits-browser.js').limits;
const {list,notes}=px.pairs();assert.strictEqual(list.length,160);
const ps=px.rows();assert.strictEqual(ps.length,160);assert.strictEqual(new Set(ps.map(r=>r.id)).size,160);
assert.deepStrictEqual(ps.map(r=>r.masterId+':'+r.flag),list.map(x=>x.masterId+':'+x.flag),'one item per cell, in table order');
assert.deepStrictEqual(Object.fromEntries(['V210','V230','V240'].map(t=>[t,ps.filter(r=>r.table===t).length])),{V210:102,V230:8,V240:50});
// Coverage: with the v3.20 pair items, every live CONTEXT cell has exactly one item.
{const live=[];for(const [id,row] of Object.entries(limits))for(const [f,v] of Object.entries(row))if(v==='CONTEXT')live.push(id+':'+f);
 const have=[...p320.pairs().list,...list].map(x=>x.masterId+':'+x.flag);assert.strictEqual(live.length,232);assert.deepStrictEqual([...have].sort(),[...live].sort());}
const PAT={tameNi:'GP000037',youNiSuru:'GP000045',youNiSuruNegative:'GP000045',passive:'GP000038',causativeRequest:'GP000049'};
for(const r of ps){
 const v=byId.get(r.masterId),f=id=>ce.generate(v).find(x=>x.id===id);
 assert(v&&v.japanese===r.headword,r.id);
 assert.strictEqual(r.patternId,r.flag==='deliberate'?{TEMIRU:'GP000016',KOTONISURU:'GP000029'}[r.variant]:PAT[r.flag],r.id);
 const t={tameNi:()=>f('CF001').surface+'ために',youNiSuru:()=>f('CF001').surface+'ようにする',youNiSuruNegative:()=>f('CF003').surface+'ようにする',
  passive:()=>f('CF011').surface.replace(/る$/,r.variant==='TE'?'て':'た'),causativeRequest:()=>f('CF012').surface.replace(/る$/,'て')+'ください',
  deliberate:()=>r.variant==='TEMIRU'?f('CF009').surface+'みる':f('CF001').surface+'ことにする'}[r.flag]();
 assert.strictEqual(r.target,t,r.id);assert.strictEqual(r.japanese,r.preJa+t+r.postJa,r.id);
 assert(!KANJI.test(r.reading),r.id+' reading is kana');
 assert(r.ctxJa&&r.ctxEn&&r.ctxZh&&r.en&&r.zh&&r.reason.length>10,r.id);
 const o=px.ownerText(r);if(o!==null)assert(notes.get(r.masterId).includes(o),r.id+' owner text verbatim: '+o);
 if(r.source==='CLAUDE')assert(/drafted by Claude/.test(r.reason),r.id+' marked as drafted');
 assert(!/\b(he|she|his|her|him|hers)\b/i.test(r.en+' '+r.ctxEn),r.id+' no gendered pronouns');
 assert(!/[他她]/.test(r.zh+r.ctxZh),r.id+' no gendered pronouns (zh)');
 // The cell stays CONTEXT: the engine still refuses the pair from the bare verb.
 assert.strictEqual(limits[r.masterId][r.flag],'CONTEXT',r.id+' cell is CONTEXT');
 const variant=r.flag==='youNiSuruNegative'?'negative':undefined;
 if(r.flag!=='deliberate')assert.throws(()=>g.apply(v,r.patternId,{limits,variant}),/verb limit|not generated|requires/i,r.id+' bare verb refused');
}
assert.deepStrictEqual(Object.fromEntries(px.SOURCES.map(s=>[s,ps.filter(r=>r.source===s).length])),{OWNER:136,OWNER_FRAGMENT:8,CLAUDE:16});
// Sheets: four of 40, in item order; nothing decided yet.
const sheet=px.prepareSheet({number:1,source:px.empty(),size:40,part:0});assert.strictEqual(sheet.rows.length,40);assert.strictEqual(sheet.rows[0].item_id,'V330P001');
for(const n of [1,2,3,4]){const csv=fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V330-PAIR-SHEET-00'+n+'.csv'),'utf8');
 assert.strictEqual(csv.trim().split(/\r?\n/).length,41,'sheet '+n);}
// Wiring into the engine, Practice, Rule Explanations and the N3 setting: tests/v330-generators.test.js.
console.log('PASS: v3.30 sheets: 160 pair items (OWNER 136, OWNER_FRAGMENT 8, CLAUDE 16), 4 sheets');
// 2026-12-24: the four sheets returned: 159 ACCEPT, V330P110 REJECT, every row with a note; 38 corrections applied verbatim.
{const st=JSON.parse(fs.readFileSync(px.STORE,'utf8')).decisions;assert.strictEqual(st.length,160);assert(st.every(d=>d.ownerNote));
 assert.deepStrictEqual(st.filter(d=>d.decision==='REJECT').map(d=>d.key),['V330P110']);
 const note=Object.fromEntries(st.map(d=>[d.key,d.ownerNote])),eff=px.effective();assert.strictEqual(eff.length,159);
 assert.strictEqual(Object.keys(px.CHANGED).length,38);assert.strictEqual(Object.keys(px.OWNER_SENTENCE).length,7);
 for(const [id,[ch]] of Object.entries(px.CHANGED)){const r=eff.find(x=>x.id===id);assert(/^Accept with correction/.test(note[id]),id);
  for(const k of ['ctxJa','ctxEn','ctxZh','en','zh'])if(ch[k]!==undefined){assert.strictEqual(r[k],ch[k],id+' '+k);assert(note[id].includes(ch[k]),id+' '+k+' verbatim');}
  if(px.OWNER_SENTENCE[id]){assert.strictEqual(r.japanese,px.OWNER_SENTENCE[id][0],id);assert.strictEqual(r.reading,px.OWNER_SENTENCE[id][1],id);
   assert(note[id].includes('sentence_ja: '+r.japanese)&&note[id].includes('sentence_kana: '+r.reading),id+' sentence verbatim');}}
 for(const [id,n] of Object.entries(note))if(/^Accept with correction/.test(n))assert(px.CHANGED[id],id+' correction applied');
 console.log('PASS: V330 pair sheets returned: 159 ACCEPT, V330P110 REJECT; 38 corrections (7 sentences) applied verbatim');}
