'use strict';
// v2.90 F29-001/002/003: the PERIOD and CAUSE noun-class rows, the frames for GP000043/055/066 and hearsay そうだ (GP000051),
// and the HT000078 Help sentence, issued on V290-NOUN-CLASS-SHEET-001 to 003, V290-GRAMMAR-SHEET-001 and V290-HELP-SHEET-001.
// Nothing reaches the engine or Master here.
const assert=require('assert'),fs=require('fs'),path=require('path');
const fr=require('../web/data/v290-frames.js'),nc=require('../web/data/v290-noun-classes.js'),help=require('../web/data/v290-help.js');
const R=require('../web/data/v170-owner-ratification.js'),M=require('../web/data/master-vocabulary.js'),C=require('./helpers/current-corpus.js');
const byId=new Map(M.entries.map(e=>[e.id,e]));
// Frames: 2 per Nの pattern; 4 hearsay frames, each following an accepted v2.80 Nによると frame.
const frames=fr.rows();assert.deepStrictEqual(frames.map(f=>f.id),['F043-1','F043-2','F055-1','F055-2','F066-1','F066-2','F051-1','F051-2','F051-3','F051-4']);
for(const f of frames){assert(f.ja.includes('{N}')&&f.kana.includes('{K}')&&f.en.includes('{N}')&&f.zh.includes('{N}'),f.id);assert(fr.PATTERN_HELP[f.patternId],f.id);
 assert(!/好像/.test(f.zh),f.id+': hearsay and drills avoid 好像 (owner, V280-GRAMMAR-SHEET-001)');}
for(const f of frames.filter(f=>f.patternId==='GP000051')){assert(/そうです$/.test(f.ja),f.id);assert(['F053-1','F053-2'].includes(f.follows),f.id);}
assert(frames.find(f=>f.id==='F051-4').ja.includes('だそうです'),'noun + だ + そうです is drilled');
// Hearsay samples are accepted v2.80 INFO_SOURCE nouns that take the followed frame.
const v280=require('../web/data/v280-noun-classes.js').byNoun();assert(v280,'v2.80 noun classes accepted');
const v280Head=new Map(require('../web/data/v280-noun-classes.js').effective().filter(r=>r.cls==='INFO_SOURCE').map(r=>[r.japanese,r.masterId]));
for(const f of frames.filter(f=>f.patternId==='GP000051'))for(const [ja] of fr.SAMPLES[f.id]){const id=v280Head.get(ja);assert(id&&v280[id].INFO_SOURCE.includes(f.follows),f.id+' '+ja);}
// Noun classes: closed lists of 20–40 Master nouns per class; every row's frames are frames of its class.
const rows=nc.rows();assert.strictEqual(rows.length,85);
const count=c=>rows.filter(r=>r.cls===c).length;assert.deepStrictEqual([count('PERIOD'),count('FAVOURABLE_CAUSE'),count('UNFAVOURABLE_CAUSE')],[27,27,31]);
for(const c of Object.keys(nc.CLASS_PATTERN))assert(count(c)>=20&&count(c)<=40,c);
for(const r of rows){const e=byId.get(r.masterId);assert(e&&e.japanese===r.japanese&&/^(N|PRON)$/.test(e.pos),r.masterId);assert(e.id<='V006144','a released Master noun');
 for(const id of r.frames)assert.strictEqual(frames.find(f=>f.id===id).cls,r.cls,r.masterId+' '+id);}
// Samples on the frame sheet are members that take the frame.
for(const f of frames.filter(f=>f.patternId!=='GP000051'))for(const [ja] of fr.SAMPLES[f.id])assert(rows.some(r=>r.japanese===ja&&r.frames.includes(f.id)),f.id+' '+ja);
// Points in time are not PERIOD members (AC-F29-001-02).
for(const ja of ['朝','三時','今日','昨日','時'])assert(!rows.some(r=>r.cls==='PERIOD'&&r.japanese===ja),ja);
// Help: only HT000078 says "not generated"; the sentence is replaced, nothing else.
assert.deepStrictEqual(help.rows().map(r=>r.topicId+':'+r.field),['HT000078:summaryEn','HT000078:summaryZhTW']);
// Issued sheets carry the live snapshots; nothing is decided yet.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),read=f=>R.parseCsv(fs.readFileSync(path.join(dir,f),'utf8'));
const sheets={'V290-GRAMMAR-SHEET-001.csv':[fr,10],'V290-NOUN-CLASS-SHEET-001.csv':[nc,30],'V290-NOUN-CLASS-SHEET-002.csv':[nc,30],'V290-NOUN-CLASS-SHEET-003.csv':[nc,25],'V290-HELP-SHEET-001.csv':[help,2]};
for(const [file,[t,n]] of Object.entries(sheets)){const c=read(file);assert.strictEqual(c[0].join(','),t.COLUMNS.join(','),file);assert.strictEqual(c.length-1,n,file);
 const live=new Set(t.rows().map(r=>'sha256:'+t.snapshot(r)));for(const row of c.slice(1))assert(live.has(row[t.COLUMNS.indexOf('snapshot')]),file+' row '+row[1]);}
for(const t of [fr,nc,help]){const s=t.status();if(!t.history().length){assert.strictEqual(s.decided,0);assert.strictEqual(t.effective(),null);}}
// Import rules through the real importer, on simulated sheets (stores untouched).
const s=nc.prepareSheet({number:99,source:nc.empty(),size:30,part:0});
assert.throws(()=>nc.importSheet(nc.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'OK'}))}),{reviewDate:'2026-12-17',source:nc.empty()}),/ambiguous/);
assert.throws(()=>nc.importSheet(nc.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'REVISE'}))}),{reviewDate:'2026-12-17',source:nc.empty()}),/REVISE needs owner_note/);
const ok=nc.importSheet(nc.toCsv({...s,rows:s.rows.map(r=>({...r,owner_decision:'ACCEPT'}))}),{reviewDate:'2026-12-17',source:nc.empty()});
assert.strictEqual(ok.entries.length,30);assert.strictEqual(nc.effective({schema:nc.SCHEMA,decisions:ok.entries}),null,'null until every row is decided');
// Accepted 2026-12-17: all 97 rows ACCEPT with notes; every note has a disposition (owner wording for F043-2, F055-1 and both
// HT000078 sentences; 栄養 takes the slot alias 十分な栄養).
if(nc.history().length){
 const F=fr.effective(),N=nc.effective(),H=help.revisions();assert(F&&N,'frames and noun classes accepted');
 assert.strictEqual(F.find(f=>f.id==='F043-2').en,'I was busy throughout {N}.');
 assert.deepStrictEqual([F.find(f=>f.id==='F055-1').en,F.find(f=>f.id==='F055-1').zh],['Thanks to {N}, I felt better.','多虧了{N}，我好多了。']);
 assert.strictEqual(N.length,85);assert.strictEqual(nc.sample(N.find(r=>r.masterId==='V003061')),'十分な栄養のおかげで、元気になりました');
 assert(/Vる間／間に where appropriate/.test(H[0].summaryEn)&&/適用情境下的Vる間／間に/.test(H[0].summaryZhTW));
 // Renderings: one row per accepted noun-class row, one sentence per frame, on V290-CONFIRM-SHEET-001.
 const rd=require('../web/data/v290-renderings.js'),RR=rd.rows();assert.strictEqual(RR.length,85);
 for(const r of RR){assert.strictEqual(r.sentences.length,N.find(n=>n.masterId+':'+n.cls===r.key).frames.length,r.key);
  for(const x of r.sentences){assert(x.en&&x.zh&&!x.en.includes('{N}')&&!x.zh.includes('{N}'),r.key);assert(!/好像/.test(x.zh),r.key);}}
 assert.strictEqual(RR.find(r=>r.key==='V003061:FAVOURABLE_CAUSE').sentences[0].en,'Thanks to adequate nutrition, I felt better.');
 const c=read('V290-CONFIRM-SHEET-001.csv');assert.strictEqual(c[0].join(','),rd.COLUMNS.join(','));assert.strictEqual(c.length-1,85);
 const live=new Set(RR.map(r=>'sha256:'+rd.snapshot(r)));for(const row of c.slice(1))assert(live.has(row[rd.COLUMNS.indexOf('snapshot')]),'confirm row '+row[1]);
}
// Master is untouched; the engine reads only the generated bundle (scripts/v290-sheets.js browser), never the stores.
assert.strictEqual(M.entries.length,C.count);{const ge=fs.readFileSync(path.join(__dirname,'..','web','grammar-engine.js'),'utf8');assert(/v290-noun-patterns-browser\.js/.test(ge));assert(!/v290-(frames|noun-classes|renderings)|owner-.*decisions/.test(ge));}
// V290-CONFIRM-SHEET-001 returned 2026-12-17: all 85 ACCEPT; five corrections in the owner's wording.
{const rd=require('../web/data/v290-renderings.js'),b=rd.byKey();assert.strictEqual(Object.keys(b).length,85);
 assert.deepStrictEqual(Object.keys(rd.FIX),['V003104:PERIOD','V006083:PERIOD','V003536:UNFAVOURABLE_CAUSE','V002875:UNFAVOURABLE_CAUSE','V003544:UNFAVOURABLE_CAUSE']);
 assert.deepStrictEqual(b['V003544:UNFAVOURABLE_CAUSE'].map(x=>x.en),['The train was late because of lightning.','I could not sleep well because of the thunder.']);
 assert.deepStrictEqual(b['V003536:UNFAVOURABLE_CAUSE'].map(x=>x.zh),['因為起霧，電車誤點了。']);
 assert.strictEqual(b['V001100:FAVOURABLE_CAUSE'][0].reading.slice(0,2),'みな');}
console.log('v2.90 side tables: '+frames.length+' frames, '+rows.length+' noun-class rows, '+help.rows().length+' Help rows accepted; V290-CONFIRM-SHEET-001 (85 renderings) issued');
