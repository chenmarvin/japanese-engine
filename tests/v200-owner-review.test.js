'use strict';
// v2.00 F20-003 owner review (AC-F20-003-01 .. 03) and F20-005 usage-note decisions; shared effective-entry and
// confirmation code (AC-F20-007-02).
const assert=require('assert'),crypto=require('crypto'),fs=require('fs'),path=require('path');
const h=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
// AC-F20-007-02: v1.90 effective entries and confirmation sheets are unchanged through the shared code.
assert.strictEqual(h(require('../web/data/v190-effective-entries.js').prepare()),'0fda2c12510497595fc1e56d9e71c7b36dc20b8281ddb17778693dc8ea54e024');
assert.strictEqual(h(require('../web/data/v190-confirm-sheets.js').buildSheet(1)),'16dc9b886ae3744f974374c87eb5bf79c7acd51b07bfa754c0054d8bbc291974');
const sheets=require('../web/data/v200-review-sheets.js'),notes=require('../web/data/v200-owner-note-revisions.js');
const confirm=require('../web/data/v200-confirm-sheets.js'),eff=require('../web/data/v200-effective-entries.js').prepare();
// All 750 rows decided: ACCEPT, each with a binding note.
const store=sheets.readStore();
assert.strictEqual(store.decisions.length,750);
assert(store.decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote&&d.reviewDate==='2026-12-05'));
// Every note is dispositioned: verbatim change (REVIEW), confirmation (CONFIRM), guidance for v2.10, or confirmation only.
const refs=new Set(store.decisions.map(d=>d.sheetId+'#'+d.sheetRow));
for(const r of Object.keys(notes.REVIEW))assert(refs.has(r),'REVIEW key '+r+' is a decided row');
for(const c of notes.CONFIRM)assert(refs.has(c.ref),'CONFIRM ref '+c.ref+' is a decided row');
assert.strictEqual(Object.keys(notes.REVIEW).length,206);
assert.deepStrictEqual(notes.CONFIRM.reduce((m,c)=>(m[c.kind]=(m[c.kind]||0)+1,m),{}),{IDENTITY:6,ROMAJI:1,LEVEL:9,WORDING:9,CHECK:2});
// REVIEW values are text, not reviewer commentary.
for(const [r,ch] of Object.entries(notes.REVIEW))for(const [k,v] of Object.entries(ch)){
 assert(!/\b(Keep|keep|Avoid|verify|Verify|example natural|not necessarily)\b/.test(v),r+' '+k+' carries commentary: '+v);
 if(['zh','exZh','exJa'].includes(k))assert(!/[A-Za-z]{3,}/.test(v),r+' '+k+' contains Latin text: '+v);
}
// Effective entries: all 750 accepted, revised by notes, nothing blocked; confirmations pending until the owner answers.
assert.strictEqual(eff.accepted,750);
assert.strictEqual(eff.revisedByNote,206);
assert.strictEqual(eff.checks.blocked,0,eff.checks.results.filter(r=>r.blocked).map(r=>r.headword+':'+r.flags).join(', '));
assert.strictEqual(eff.guidance.length,245,'teaching guidance recorded for v2.10 (OD-7)');
assert.strictEqual(eff.entries.find(e=>e.headword==='実感').meanings['zh-TW'],'真實感；切身感受');
assert.strictEqual(eff.entries.find(e=>e.headword==='時差').example.japanese,'時差のため、友達に電話する時間に気をつけています。');
// With every confirmation accepted, the applied changes still pass the checks (identity changes, levels, waivers).
const all=require('../web/data/effective-entries-pipeline.js').createEffectiveEntries({schema:'TEST',
 drafts:()=>require('../web/data/v200-drafts.js').prepare().drafts,reviewStore:()=>store,notes:()=>notes,
 confirmStore:()=>({decisions:notes.CONFIRM.map(c=>({sourceRef:c.ref,decision:'ACCEPT'}))}),
 check:entries=>require('../web/data/v190-draft-checks.js').check(entries,{master:require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003000'),selection:require('../web/data/v200-selection.js').prepare()})})();
assert.strictEqual(all.checks.blocked,0);
assert.deepStrictEqual(all.entries.reduce((m,x)=>(m[x.proposedLevel]=(m[x.proposedLevel]||0)+1,m),{}),{N3:713,N5:10,N4:27});
const nanto=all.entries.find(e=>e.entryId===eff.entries.find(x=>x.headword==='何と').entryId);
assert.strictEqual(nanto.headword,'なんと');assert.deepStrictEqual(nanto.alsoWritten,['何と']);
assert.deepStrictEqual(all.checks.results.find(r=>r.headword==='間違いない').waived,['EXAMPLE_MISSING_WORD','EXAMPLE_READING_MISSING']);
// AC-F20-003-03: the confirmation sheet is issued and current; import refuses edited changes.
const file=path.join(__dirname,'..','docs','reviews','owner-sheets','V200-CONFIRM-SHEET-001.csv'),R=require('../web/data/v170-owner-ratification.js');
const issued=R.parseCsv(fs.readFileSync(file,'utf8'));
assert.strictEqual(issued.length-1,27);
if(!confirm.readStore().decisions.length)assert.strictEqual(fs.readFileSync(file,'utf8'),R.toCsv(confirm.buildSheet(1),confirm.COLUMNS));
const bad=issued.map(r=>r.slice());bad[1][4]='changed';
assert.throws(()=>confirm.importSheet(bad.map(r=>r.map(c=>'"'+c.replace(/"/g,'""')+'"').join(',')).join('\n'),{reviewDate:'2026-12-05',store:{decisions:[]}}),/edited/);
// F20-005: usage sheets 001–005 decided (204 ACCEPT); sheet 006 open; 35 notes carry owner text.
const usage=require('../web/data/v200-usage-notes.js'),st=usage.status(),rev=require('../web/data/v200-usage-note-revisions.js').REVISIONS;
assert.strictEqual(st.decided,204);assert.strictEqual(st.pending,41);assert.strictEqual(st.stale,0);assert.strictEqual(st.learnerFacing,204);
assert.strictEqual(rev.filter(r=>r[1]==='TEXT_REVISED').length,35);
const P=require('../web/data/usage-note-pipeline.js');
for(const n of usage.accepted())for(const t of P.japaneseTerms(n.en))assert(n.zhTW.includes(t),n.usageId+': '+t+' missing from the Chinese text');
for(const [,kind,,,en] of rev)if(kind==='TEXT_REVISED')assert(!/\bAvoid\b/.test(en),'drafter instruction left in learner text');
console.log('PASS: v2.00 owner review — 750 ACCEPT (206 revised by note, '+notes.CONFIRM.length+' awaiting confirmation, '+eff.guidance.length+' guidance notes for v2.10); usage notes 204 ACCEPT, 41 pending');
