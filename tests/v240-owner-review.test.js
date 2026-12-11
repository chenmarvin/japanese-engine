'use strict';
// v2.40 F24-003: owner decisions on V240-REVIEW-SHEET-001–019 and the binding-note overlay (same rules as v2.20).
const assert=require('assert'),fs=require('fs'),path=require('path');
const sheets=require('../web/data/v240-review-sheets.js'),store=sheets.readStore();
const eff=require('../web/data/v240-effective-entries.js').prepare(),notes=require('../web/data/v240-owner-note-revisions.js');
const confirm=require('../web/data/v240-confirm-sheets.js');
const sheetFile=f=>path.join(__dirname,'..','docs','reviews','owner-sheets',f);
// Decisions: all nineteen sheets, 750 rows, all ACCEPT, every one with a note, recorded with the review date.
assert.deepStrictEqual([...new Set(store.decisions.map(d=>d.sheetId))],Array.from({length:19},(_,i)=>i+1).map(sheets.sheetId));
assert.strictEqual(store.decisions.length,750);
assert(store.decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote&&d.reviewDate==='2026-12-11'&&d.reviewerType==='OWNER'));
assert.throws(()=>sheets.importSheet(fs.readFileSync(sheetFile('V240-REVIEW-SHEET-001.csv'),'utf8'),{reviewDate:'2026-12-11',store}),/already imported/);
// Every REVIEW change and every confirmation row belongs to an ACCEPT row whose note says "with correction".
const byRef=new Map(store.decisions.map(d=>[d.sheetId+'#'+d.sheetRow,d]));
for(const ref of [...Object.keys(notes.REVIEW),...notes.CONFIRM.map(c=>c.ref)]){const d=byRef.get(ref);assert(d,ref);assert(/with correction/i.test(d.ownerNote),ref);}
assert.strictEqual(Object.keys(notes.REVIEW).length,101);
assert.strictEqual(store.decisions.filter(d=>/with correction/i.test(d.ownerNote)).length,117);
// Owner wording is applied verbatim (meanings without the closing 。).
const e=h=>eff.entries.find(x=>x.headword===h);
assert.strictEqual(e('説教').meanings['zh-TW'],'說教；訓誡；（宗教）講道');
assert.deepStrictEqual(e('紛失').example,{japanese:'パスポートを紛失したら、すぐ警察に届け出てください。',kana:'パスポートを ふんしつ したら、すぐ けいさつに とどけでて ください。',
 en:'If you lose your passport, report it to the police right away.','zh-TW':'如果遺失護照，請立即向警方報案。'});
assert.deepStrictEqual([e('弱める').example.japanese,e('弱める').example.kana],['火を弱めて、10分煮ます。','ひを よわめて、じゅっぷん にます。']);
assert.deepStrictEqual(['あら','しまった','やれやれ'].map(h=>e(h).pos),['EXP','EXP','EXP']);
assert.strictEqual(e('だらけ').pos,'N');assert(/suffix attached to nouns/.test(e('だらけ').headwordNote));
assert.strictEqual(e('どんな').pos,'Prenoun','Prenoun is supported, so the note keeps it');
// Unrevised accepted entries equal their drafts, apart from confirmed display or note changes.
const drafts=require('../web/data/v240-drafts.js').prepare().drafts;
for(const x of eff.entries.filter(x=>!x.revisedByNote)){const d=drafts.find(y=>y.order===x.order);assert.deepStrictEqual([x.pos,x.meanings,x.example],[d.pos,d.meanings,d.example]);}
assert.strictEqual(eff.accepted,750);assert.strictEqual(eff.revisedByNote,101);
// Confirmation sheet 001: 18 rows. A change applies only once accepted; the seven quoted-kana texts pass only by their
// confirmed, entry-specific waiver.
assert.deepStrictEqual(notes.CONFIRM.map(c=>c.kind).reduce((m,k)=>(m[k]=(m[k]||0)+1,m),{}),{DISPLAY:6,CHECK:7,NOTE:4,WORDING:1});
const csv=f=>require('../web/data/v170-owner-ratification.js').parseCsv(fs.readFileSync(sheetFile(f),'utf8')).slice(1).filter(r=>r.length>1).map(r=>r[2]);
assert.deepStrictEqual(csv('V240-CONFIRM-SHEET-001.csv'),notes.CONFIRM.map(c=>c.ref));
const accepted=new Set(confirm.readStore().decisions.filter(d=>d.decision==='ACCEPT').map(d=>d.sourceRef));
const waivers=notes.CONFIRM.filter(c=>c.kind==='CHECK');
assert.deepStrictEqual(eff.checks.results.filter(r=>r.blocked).map(r=>r.order).sort((a,b)=>a-b),
 waivers.filter(c=>!accepted.has(c.ref)).map(c=>eff.entries.find(x=>x.ownerDecision===c.ref).order));
for(const c of notes.CONFIRM.filter(c=>c.apply&&c.kind!=='CHECK')){
 const x=eff.entries.find(x=>x.ownerDecision===c.ref),d=drafts.find(y=>y.order===x.order);
 const field={alt:'alternateSpelling',altSearch:'searchSpelling',note:'headwordNote'};
 for(const [k,v] of Object.entries(c.apply)){const got=k==='exZh'?x.example['zh-TW']:x[field[k]],was=k==='exZh'?d.example['zh-TW']:d[field[k]];
  if(accepted.has(c.ref))assert.strictEqual(got,v,c.ref+' '+k);else if(!(k==='exZh'&&notes.REVIEW[c.ref]&&notes.REVIEW[c.ref].exZh))assert.strictEqual(got,was,c.ref+' '+k+' waits');}
}
// Owner notes on V240-CONFIRM-SHEET-001: each waiver holds only for the exact confirmed field and wording.
const {scopeHolds}=require('../web/data/effective-entries-pipeline.js');
for(const c of waivers){
 const x=JSON.parse(JSON.stringify(eff.entries.find(x=>x.ownerDecision===c.ref)));
 assert(c.waiveScope,c.ref);assert.strictEqual(scopeHolds(x,c.apply),true,c.ref);
 const k=Object.keys(c.apply)[0],path={en:['meanings','en'],zh:['meanings','zh-TW'],exEn:['example','en'],exZh:['example','zh-TW']}[k];
 const y=JSON.parse(JSON.stringify(x));y[path[0]][path[1]]+='（改）';assert.strictEqual(scopeHolds(y,c.apply),false,c.ref+' changed wording');
 const other=k==='exEn'?['meanings','en']:['example','en'],z=JSON.parse(JSON.stringify(x));
 if(!(Object.keys(c.apply).includes(other[0]==='meanings'?'en':'exEn'))){z[other[0]][other[1]]+=' (ほか)';assert.strictEqual(scopeHolds(z,c.apply),false,c.ref+' kana elsewhere');}
}
// ウイスキー is shown as its own katakana spelling; the primary kana and romaji stay ウィスキー / wisukii.
if(accepted.has(notes.CONFIRM.find(c=>c.apply&&c.apply.alt==='ウイスキー').ref)){const w=e('ウィスキー');
 assert.deepStrictEqual([w.kana,w.romaji,w.alternateSpelling,w.searchSpelling],['ウィスキー','wisukii','ウイスキー',null]);}
// Guidance notes (teach / distinguish) are recorded for a later release; their wording changes are applied as given.
assert.deepStrictEqual(eff.guidance.map(g=>g.headword),['七夕','手洗い','寒波','手数']);
console.log('v2.40 owner review: '+store.decisions.length+' decisions, '+eff.revisedByNote+' revised by note, '+notes.CONFIRM.filter(c=>!accepted.has(c.ref)).length+' awaiting confirmation');
