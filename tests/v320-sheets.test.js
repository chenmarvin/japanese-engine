'use strict';
// v3.20 F32-001/002/004: the clause items (V320-CONTEXT-SHEET-001 to 003), the CONTEXT pair items (V320-PAIR-SHEET-001 and
// 002) and the Help rows (V320-HELP-SHEET-001). Nothing reaches the Grammar Engine, Help or the learner here.
const assert=require('assert'),fs=require('fs'),path=require('path'),os=require('os');
const cx=require('../web/data/v320-context-items.js'),px=require('../web/data/v320-pair-items.js'),help=require('../web/data/v320-help.js');
const sheets=require('../scripts/v320-sheets.js');
const M=require('../web/data/master-vocabulary.js'),ce=require('../web/conjugation-engine.js'),ae=require('../web/adjective-engine.js'),ge=require('../web/grammar-engine.js');
const byId=new Map(M.entries.map(e=>[e.id,e]));
const KANJI=/[一-鿿]/;
// F32-001: 20 items per pattern; GP000043 takes Vている with 間に or 間, the others plain forms with おかげで／せいで.
const items=cx.rows();assert.strictEqual(items.length,60);assert.strictEqual(new Set(items.map(r=>r.id)).size,60);
for(const p of ['GP000043','GP000055','GP000066'])assert.strictEqual(items.filter(r=>r.patternId===p).length,20,p);
const g43=items.filter(r=>r.patternId==='GP000043');
assert(g43.filter(r=>r.link==='間に').length>=8&&g43.filter(r=>r.link==='間').length>=8,'both 間に and 間');
assert(g43.every(r=>r.form==='TE_IRU'&&/^V[123]$/.test(r.pos)),'GP000043 takes Vている');
for(const r of items){
 const v=byId.get(r.masterId);assert(v&&v.japanese===r.headword&&v.id<='V006843',r.id);
 // Rebuild the clause independently from the engines.
 let s,k;
 if(/^V/.test(v.pos)){const cf={NONPAST:'CF001',PAST:'CF005',NEGATIVE:'CF003',PAST_NEGATIVE:'CF007',TE_IRU:'CF009'}[r.form],f=ce.generate(v).find(x=>x.id===cf);
  s=f.surface+(r.form==='TE_IRU'?'いる':'');k=(f.reading==null?f.surface:f.reading)+(r.form==='TE_IRU'?'いる':'');}
 else if(v.pos==='A-na'&&r.form==='NONPAST'){s=v.japanese+'な';k=v.kana+'な';}
 else{const f=ae.generate(v).find(x=>x.key==={NONPAST:'plainPresentAffirmative',PAST:'plainPastAffirmative',NEGATIVE:'plainPresentNegative',PAST_NEGATIVE:'plainPastNegative'}[r.form]);s=f.surface;k=f.reading;}
 assert.strictEqual(r.japanese,r.preJa+s+r.link+r.postJa,r.id);
 assert.strictEqual(r.reading,r.preKana+k+cx.LINK_KANA[r.link]+r.postKana,r.id);
 assert(!KANJI.test(r.reading),r.id+' reading is kana');
 assert(r.ctxEn&&r.ctxZh&&r.en&&r.zh&&r.reason.length>10,r.id);
 assert(!/\b(he|she|his|her|him)\b/i.test(r.en+' '+r.ctxEn),r.id+' no gendered pronouns');
 assert(!/[他她]/.test(r.zh+r.ctxZh),r.id+' no gendered pronouns (zh)');
}
assert(items.some(r=>r.patternId==='GP000055'&&/ironic/i.test(r.reason)),'one ironic おかげで item, flagged');
assert.throws(()=>cx.build({...items[0],link:'うちに'}),/not a link/);
assert.throws(()=>cx.build({...items[0],form:'PAST'}),/not a form/);
// F32-002: exactly one item per CONTEXT pair (72), each built from the Conjugation Engine.
const {list,notes}=px.pairs();assert.strictEqual(list.length,72);
const ps=px.rows();assert.strictEqual(ps.length,72);
assert.deepStrictEqual(ps.map(r=>r.masterId+':'+r.flag).sort(),list.map(x=>x.masterId+':'+x.flag).sort(),'one item per pair');
assert.deepStrictEqual(Object.fromEntries(['V290','V300','V310'].map(t=>[t,ps.filter(r=>r.table===t).length])),{V290:27,V300:30,V310:15});
const PAT={tameNi:'GP000037',youNiSuru:'GP000045',youNiSuruNegative:'GP000045',passive:'GP000038',causativeRequest:'GP000049',tabiNi:'GP000067',saichuuNi:'GP000068',uchiNi:'GP000058'};
for(const r of ps){
 const v=byId.get(r.masterId),f=id=>ce.generate(v).find(x=>x.id===id);
 assert.strictEqual(r.patternId,r.flag==='deliberate'?{TEMIRU:'GP000016',KOTONISURU:'GP000029'}[r.variant]:PAT[r.flag],r.id);
 const t={tameNi:()=>f('CF001').surface+'ために',youNiSuru:()=>f('CF001').surface+'ようにする',youNiSuruNegative:()=>f('CF003').surface+'ようにする',
  passive:()=>f('CF011').surface.replace(/る$/,r.variant==='TE'?'て':'た'),causativeRequest:()=>f('CF012').surface.replace(/る$/,'て')+'ください',
  tabiNi:()=>f('CF001').surface+'たびに',saichuuNi:()=>f('CF009').surface+'いる最中に',uchiNi:()=>f('CF009').surface+'いるうちに',
  deliberate:()=>r.variant==='TEMIRU'?f('CF009').surface+'みる':f('CF001').surface+'ことにする'}[r.flag]();
 assert.strictEqual(r.target,t,r.id);assert.strictEqual(r.japanese,r.preJa+t+r.postJa,r.id);
 assert(!KANJI.test(r.reading),r.id+' reading is kana');
 // OWNER: the owner's note contains the sentence verbatim; OWNER_FRAGMENT: the phrase up to the link.
 const o=px.ownerText(r);if(o!==null)assert(notes.get(r.masterId).includes(o),r.id+' owner text verbatim: '+o);
 assert(!/\b(he|she|his|her|him)\b/i.test(r.en+' '+r.ctxEn),r.id+' no gendered pronouns');
 assert(!/[他她]/.test(r.zh+r.ctxZh),r.id+' no gendered pronouns (zh)');
 // The cell stays CONTEXT: the engine still refuses the pair from the bare verb.
 const lim=require('../web/data/v230-verb-limits-browser.js').limits[r.masterId];
 const cell=r.flag==='deliberate'?lim.deliberate:lim[r.flag];assert.strictEqual(cell,'CONTEXT',r.id+' cell is CONTEXT');
}
assert.deepStrictEqual(Object.fromEntries(px.SOURCES.map(s=>[s,ps.filter(r=>r.source===s).length])),{OWNER:65,OWNER_FRAGMENT:3,CLAUDE:4});
assert(ps.filter(r=>r.source==='CLAUDE').every(r=>r.flag==='causativeRequest'),'Claude drafts only where the note gives no example');
assert(/REJECT/.test(ps.find(r=>r.id==='V320P014').reason),'思いやる causative flagged for REJECT');
assert(ps.filter(r=>r.masterId==='V006305').every(r=>r.japanese.includes('鼻を')),'かむ items keep 鼻を (owner, V290)');
// F32-004: two Help rows (HT000078 en/zh); the current text occurs once; nothing applies until accepted.
assert.strictEqual(help.rows().length,2);assert.deepStrictEqual(help.revisions(help.empty()),[]);
for(const r of help.rows())assert(r.to.includes('Vている間に')&&r.to.includes('私が出かけている間に、友だちから電話がありました'),r.field);
assert(items.some(r=>r.japanese==='私が出かけている間に、友だちから電話がありました'),'the Help example is an item');
// Sheets: issued into a temporary copy; every row open; the import round-trips.
for(const [t,n] of [[cx,60],[px,72],[help,2]])assert.deepStrictEqual(t.status(t.empty()),{rows:n,decided:0,pending:n,kept:0,dropped:0});
const s1=cx.prepareSheet({number:1,source:cx.empty(),size:20,part:0});assert.strictEqual(s1.rows.length,20);assert(s1.rows.every(r=>r.pattern_id==='GP000043'));
const s3=cx.prepareSheet({number:3,source:cx.empty(),size:20,part:2});assert(s3.rows.every(r=>r.pattern_id==='GP000066'));
const csv=cx.toCsv(s1).replace(/,,\r?\n/g,',ACCEPT,\n');
assert.strictEqual(sheets.tableFor(csv),'V320-CONTEXT-SHEET');
const res=cx.importSheet(csv,{reviewDate:'2026-12-22',source:cx.empty()});assert.strictEqual(res.entries.length,20);
assert.strictEqual(cx.status({schema:cx.SCHEMA,decisions:res.entries}).decided,20);
const ap=px.prepareSheet({number:1,source:px.empty(),size:36,part:0});assert.strictEqual(ap.rows.length,36);
assert.strictEqual(sheets.tableFor(px.toCsv(ap)),'V320-PAIR-SHEET');
// Owner decisions 2026-12-22: every row decided; each correction is the owner's wording, found verbatim in the row's note.
const store=t=>JSON.parse(fs.readFileSync(t.STORE,'utf8'));
for(const [t,n,kept] of [[cx,60,60],[px,72,71],[help,2,2]])assert.deepStrictEqual(t.status(store(t)),{rows:n,decided:n,pending:0,kept,dropped:n-kept});
const eff=px.effective(store(px));assert(!eff.some(r=>r.id==='V320P014'),'思いやる causative request rejected: not drilled');
assert.strictEqual(require('../web/data/v230-verb-limits-browser.js').limits.V006322.causativeRequest,'CONTEXT','and its cell stays CONTEXT');
for(const t of [cx,px]){const notes=new Map(store(t).decisions.map(d=>[d.key,d.ownerNote])),e=new Map(t.effective(store(t)).map(r=>[r.id,r]));
 for(const [id,[ch]] of Object.entries(t.CHANGED)){const note=notes.get(id);
  for(const [k,v] of Object.entries(ch))if(!/^pre/.test(k))assert(note.includes(v),id+' '+k+' verbatim from the note');
  if(t.OWNER_SENTENCE[id]){assert(note.includes(t.OWNER_SENTENCE[id][0])&&note.includes(t.OWNER_SENTENCE[id][1]),id+' owner sentence');
   assert.strictEqual(e.get(id).japanese,t.OWNER_SENTENCE[id][0]);assert.strictEqual(e.get(id).reading,t.OWNER_SENTENCE[id][1]);}
  else assert.strictEqual(e.get(id).japanese,t.rows().find(r=>r.id===id).japanese,id+' sentence unchanged');}}
assert.deepStrictEqual(Object.keys(cx.CHANGED).length+Object.keys(px.CHANGED).length,21);
assert.deepStrictEqual([...cx.IRONIC],['V320C040']);assert(cx.effective(store(cx)).find(r=>r.id==='V320C040').en.endsWith('(sarcastic)'));
const hn=new Map(store(help).decisions.map(d=>[d.key,d.ownerNote])),hr=help.revisions(store(help));
assert.strictEqual(hr.length,1);assert(hn.get('HT000078:summaryZhTW').includes(hr[0].summaryZhTW.slice(hr[0].summaryZhTW.indexOf('自動練習會'))),'Help zh verbatim');
assert(hr[0].summaryEn.includes('Practice and the N3 setting also drill Vている間に and Vている間'));
// The engine does not yet read any of this (wired after acceptance).
assert(!/v320/i.test(fs.readFileSync(path.join(__dirname,'..','web','grammar-engine.js'),'utf8')),'not wired before acceptance');
console.log('v3.20 sheets: 60 clause items, 72 pair items, 2 Help rows');
