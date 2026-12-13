'use strict';
// v2.60 F26-002: "usually kana" headword screen and V260-HEADWORD-SHEET-001..003 (AC-F26-002-01/02).
const assert=require('assert'),fs=require('fs'),path=require('path');
const hw=require('../web/data/v260-headwords.js'),ratification=require('../web/data/v170-owner-ratification.js');
const master=require('../web/data/master-vocabulary.js').entries;
const root=path.join(__dirname,'..');
const s=hw.screen();
// Screen over all 4,693 kanji headwords: 111 marked, 23 of them settled by an owner-ratified spellingNote, 3 judgement words.
assert.deepStrictEqual([s.kanjiHeadwords,s.marked,s.settled.length,s.unmatched,s.judgement,s.rows.length],[4693,111,23,34,3,91]);
for(const x of s.settled)assert(x.spellingNote.length>10,x.headword);
const count=k=>s.rows.filter(r=>r.proposal===k).length;
assert.deepStrictEqual([count('KEEP'),count('KANA-FIRST'),count('KANA-SEARCH')],[67,19,5]);
const byId=new Map(master.map(e=>[e.id,e]));
for(const r of s.rows){const e=byId.get(r.id);
 assert(e&&e.japanese===r.headword&&e.kana===r.kana,r.id);
 assert(/[一-鿿々]/.test(r.headword)&&!e.spellingNote&&!e.alsoWritten,r.id+' is a kanji headword with no earlier spelling decision');
 assert(r.reason.length>=20,r.id+' reason');assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-13'});
 assert.strictEqual(r.origin,hw.JUDGEMENT.includes(r.id)?'JUDGEMENT':'SOURCE006_UK');}
// Senses: 見る and 犬 drop out as KEEP (the mark is on another sense); the requirement's examples are proposed for kana.
const p=h=>s.rows.find(r=>r.headword===h&&r.proposal!==undefined).proposal;
assert.strictEqual(p('見る'),'KEEP');assert.strictEqual(p('犬'),'KEEP');
for(const h of ['煙草','幾ら','色々','詰まらない','煩い','怠い'])assert.strictEqual(p(h),'KANA-FIRST',h);
for(const h of ['執拗い','颯と','如何にも'])assert.strictEqual(p(h),'KANA-SEARCH',h);
assert.strictEqual(hw.shownAs(s.rows.find(r=>r.headword==='煙草'),'KANA-FIRST'),'たばこ (also written 煙草)');
// The issued sheets match the screen.
const sheets=hw.prepareAllSheets();assert.deepStrictEqual(sheets.map(x=>x.rows.length),[31,31,29]);
const store=JSON.parse(fs.readFileSync(hw.STORE,'utf8'));
if(!store.decisions.length){
 assert.strictEqual(hw.effective(),null);
 for(const x of sheets){const t=ratification.parseCsv(fs.readFileSync(path.join(root,'docs','reviews','owner-sheets',x.sheetId+'.csv'),'utf8'));
  assert.deepStrictEqual(t[0],[...hw.COLUMNS]);assert.strictEqual(t.length,x.rows.length+1);
  t.slice(1).forEach((c,k)=>assert.strictEqual(c[hw.COLUMNS.indexOf('snapshot')],x.rows[k].snapshot));}
}
if(store.decisions.length){
 // 2026-12-13: V260-HEADWORD-SHEET-001..003 returned, 91 ACCEPT with notes; every note disposed; displays as proposed.
 assert.deepStrictEqual(hw.status(),{rows:91,decided:91,pending:0,keep:67,kanaFirst:19,kanaSearch:5});
 assert.strictEqual(hw.guidance().length,91);
 const eff=hw.effective();assert.strictEqual(eff.length,24);
 for(const x of eff)assert.strictEqual(x.display,s.rows.find(r=>r.id===x.id).proposal);
 assert.strictEqual(fs.readFileSync(path.join(root,'web','data','v260-headword-display-browser.js'),'utf8'),hw.renderBrowser(),'run node scripts/v260-headwords.js browser');
 const disp=require('../web/data/v260-headword-display-browser.js').byMaster;
 assert.deepStrictEqual(disp.V000421,{display:'KANA-FIRST',kana:'たばこ',kanji:'煙草'});
 assert.deepStrictEqual(disp.V001572,{display:'KANA-SEARCH',kana:'しつこい',kanji:'執拗い'});
 assert.deepStrictEqual(disp.V001730,{display:'KANA-FIRST',kana:'ご',kanji:'御',posDisplay:'prefix'});
 assert.strictEqual(Object.keys(disp).length,25);assert.deepStrictEqual(disp.V001600,{withdrawn:true},'F26-005 withdrawal');
}
// Owner-ratified meaning corrections from the notes (16 field changes on 12 records; おしぼり worded by Claude to the note), shown to learners through app.js; the
// canonical records stay as released.
const corr=require('../web/data/v260-master-corrections.js');
const hwRows=corr.rows.filter(r=>/^V260-HEADWORD-SHEET-/.test(r.ref));
assert.strictEqual(hwRows.length,16);assert.strictEqual(new Set(hwRows.map(r=>r.masterId)).size,12);
for(const c of hwRows){const e=byId.get(c.masterId);assert.strictEqual(e.meanings[c.lang],c.from,c.ref+': canonical record unchanged');
 assert.strictEqual(corr.apply(e).meanings[c.lang],c.to);assert.strictEqual(corr.original(corr.apply(e)).meanings[c.lang],c.from);
 const note=hw.latest().get(c.masterId);assert(note&&(note.ownerNote.includes(c.to.split('；')[0])||c.lang==='en'||c.masterId==='V001534'),c.ref+' text comes from the owner note');
 assert.strictEqual(note.sheetId+'#'+note.sheetRow,c.ref);}
assert.throws(()=>corr.apply({id:'V003631',meanings:{en:'x','zh-TW':'豆子'}}),/expects en/);
// Search (AC-F26-002-04) and keyed lists (AC-F26-002-05): the record's japanese and kana are unchanged, so search on the
// old headword and every engine list keyed by headword still match.
for(const r of s.rows){const e=byId.get(r.id);assert.strictEqual(e.japanese,r.headword);assert.strictEqual(e.kana,r.kana);}
const html=fs.readFileSync(path.join(root,'web','index.html'),'utf8'),app=fs.readFileSync(path.join(root,'web','app.js'),'utf8');
assert(html.indexOf('data/v260-master-corrections.js')>0&&html.indexOf('data/v260-master-corrections.js')<html.indexOf('app.js?v='));
assert(/\nconst vocab=\(c=>\(c\?globalThis\.JapaneseMasterVocabulary\.entries\.map\(c\.apply\)/.test('\n'+app),'app.js applies the corrections');
assert(html.indexOf('data/v260-headword-display-browser.js')>0&&html.indexOf('data/v260-headword-display-browser.js')<html.indexOf('app.js?v='));
assert(/matched\(headword\(v\)\)/.test(app)&&/headwordAlternatePanel\(v\)/.test(app)&&/v\.japanese,\n/.test(app),'list shows the display headword; search keeps v.japanese');
assert(app.includes('v.baseForm===v.japanese?headword(v):v.baseForm'),'the base form line does not show a search-only kanji');
// Synthetic decisions: ACCEPT takes Claude's proposal, an explicit choice overrides it, a note holds the row.
const empty={schema:hw.SCHEMA,decisions:[]};
const csv=(x,f)=>ratification.toCsv({rows:x.rows.map((r,k)=>({...r,...f(r,k)}))},hw.COLUMNS);
let acc=empty;
for(const x of sheets){const r=hw.importSheet(csv(x,()=>({owner_decision:'ACCEPT'})),{reviewDate:'2026-12-13',source:acc});acc={...acc,decisions:[...acc.decisions,...r.entries]};}
assert.deepStrictEqual(hw.status(acc),{rows:91,decided:91,pending:0,keep:67,kanaFirst:19,kanaSearch:5});
assert.strictEqual(hw.effective(acc).length,24);
assert.throws(()=>hw.importSheet(csv(sheets[0],()=>({owner_decision:'ACCEPT'})),{reviewDate:'2026-12-13',source:acc}),/already imported/);
// (Sheet 099 has no dispositions, so its note holds the row.)
const one=hw.importSheet(csv(sheets[0],(r,k)=>({sheet_id:'V260-HEADWORD-SHEET-099',...(k===13?{owner_decision:'KEEP'}:k===1?{owner_decision:'ACCEPT',owner_note:'check'}:{owner_decision:'ACCEPT'})})),{reviewDate:'2026-12-13',source:empty});
const st=hw.status({schema:hw.SCHEMA,decisions:one.entries});assert.strictEqual(st.pending,91-30);assert.strictEqual(st.keep+st.kanaFirst+st.kanaSearch,30);
assert.strictEqual(st.keep,[...sheets[0].rows].filter((r,k)=>k!==1&&(k===13||r.proposal==='KEEP')).length);
assert.strictEqual(hw.effective({schema:hw.SCHEMA,decisions:one.entries}),null);
assert.throws(()=>hw.importSheet(csv(sheets[0],()=>({owner_decision:'yes'})),{reviewDate:'2026-12-13',source:empty}),/ambiguous/);
assert.throws(()=>hw.importSheet(csv(sheets[0],(r,k)=>k?{}:{snapshot:'sha256:'+'0'.repeat(64)}),{reviewDate:'2026-12-13',source:empty}),/changed since export/);
console.log('PASS: v2.60 headword review: 91 decided (24 kana displays, Master headwords unchanged); 16 owner meaning corrections shown to learners');
