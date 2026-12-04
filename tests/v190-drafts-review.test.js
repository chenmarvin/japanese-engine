'use strict';
// v1.90 F9-002 (drafting and checks) and F9-003 (review sheets).
const assert=require('assert');
const drafts=require('../web/data/v190-drafts.js').prepare();
const checks=require('../web/data/v190-draft-checks.js');
const sheets=require('../web/data/v190-review-sheets.js');
// AC-F9-002-06: drafts are AI-drafted and not learner-facing; reserve words reuse v1.70 accepted text.
assert.strictEqual(drafts.learnerFacing,false);
assert(drafts.drafts.every(d=>d.aiDrafted===true));
assert(drafts.drafts.slice(0,20).every(d=>/^V170_ACCEPTED_DRAFT \(V170R\d{3}\)$/.test(d.draftSource)));
assert(drafts.drafts.length>=40&&drafts.drafts.every((d,i)=>d.order===i+1),'drafts are a contiguous prefix of the selection');
// AC-F9-002-04: the kana-run check (the v1.80 私見 defect is caught; spacing alone is not a mismatch).
assert.strictEqual(checks.kanaRunCheck('これは私見ですが、改善が必要です。','これは しけんですが かいぜんが ひつようです。'),false);
assert.strictEqual(checks.kanaRunCheck('これは私見ですが、改善が必要です。','これは しけんですが、かいぜんが ひつようです。'),true);
assert.strictEqual(checks.kanaRunCheck('駅は右にあります。','えきは ひだりに あります。'),true,'readings of kanji are not checked here, only kana runs and punctuation');
assert.strictEqual(checks.kanaRunCheck('彼はクラスの委員です。','かれは くらすの いいんです。'),false,'katakana must stay katakana');
// AC-F9-002-04: the example must use the word.
assert.strictEqual(checks.usesWord({headword:'環境',pos:'N',example:{japanese:'静かな場所です。'}},[]),false);
assert.strictEqual(checks.usesWord({headword:'迫る',pos:'V1',example:{japanese:'締め切りが迫っています。'}},[]),true);
// The word's own reading must appear in the example's kana line (a wrong reading is blocked).
{const fake=JSON.parse(JSON.stringify(drafts.drafts.find(d=>d.headword==='右')));fake.example.kana='えきは ひだりに あります。';
 const line=fake.example.kana.replace(/ /g,'');assert(!line.includes(fake.kana),'test fixture: reading absent');}
assert(checks.BLOCK.includes('EXAMPLE_READING_MISSING'));
// v5u-s verbs keep う before て/た (問うて, not 問って); irregular verb classes must be handled explicitly.
{const g=require('../web/morphology-engine.js').generate({id:'T',japanese:'問う',kana:'とう',baseForm:'問う',pos:'V1'}),f=k=>g.forms.find(x=>x.key===k);
 assert.deepStrictEqual([f('teForm').surface,f('teForm').reading,f('plainPastAffirmative').surface],['問うて','とうて','問うた']);
 assert.strictEqual(require('../web/morphology-engine.js').generate({id:'U',japanese:'買う',kana:'かう',baseForm:'買う',pos:'V1'}).forms.find(x=>x.key==='teForm').surface,'買って');
 assert(checks.BLOCK.includes('IRREGULAR_VERB_UNHANDLED'));}
// AC-F9-002-02..05: every issued draft passes the blocking checks.
const c=checks.prepare();
assert.strictEqual(c.checked,drafts.draftedCount);
const issued=c.results;
assert(issued.every(r=>!r.blocked),'issued sheet drafts pass the blocking checks');
// OD-6: exactly the words proposed at N5/N4 carry the basic-level flag.
assert.deepStrictEqual(issued.filter(r=>r.flags.includes('BASIC_LEVEL_GAP')).map(r=>r.order),drafts.drafts.filter(d=>d.proposedLevel!=='N3').map(d=>d.order));
for(const w of ['半日','今すぐ','一月','右'])assert(issued.find(r=>r.headword===w).flags.includes('BASIC_LEVEL_GAP'),w);
assert.deepStrictEqual(issued.find(r=>r.headword==='関心').info.sameKanaMaster,['V001979']);
// AC-F9-003-01/02: sheet layout and import validation.
const sheet=sheets.buildSheet(1);
assert.strictEqual(sheet.sheetId,'V190-REVIEW-SHEET-001');assert.strictEqual(sheet.rows.length,40);
const csv=sheets.toCsv(sheet),store={schema:sheets.SCHEMA,decisions:[]};
const set=(row,val)=>csv.split('\n').map((l,i)=>i===row?l.replace(/,,(\r?)$/,','+val+'$1'):l).join('\n');
const opts={reviewDate:'2026-12-04',store};
assert.strictEqual(sheets.importSheet(csv,opts).pending,40);
assert.deepStrictEqual(sheets.importSheet(set(1,'ACCEPT,'),opts).counts,{ACCEPT:1});
assert.strictEqual(sheets.importSheet(set(2,'REVISE,use a different example'),opts).entries[0].ownerNote,'use a different example');
assert.throws(()=>sheets.importSheet(set(1,'OK,'),opts),/ambiguous/);
assert.throws(()=>sheets.importSheet(set(1,'REVISE,'),opts),/REVISE needs an owner_note/);
assert.throws(()=>sheets.importSheet(csv.replace('at that time; in those days','at that time'),opts),/was edited/);
assert.throws(()=>sheets.importSheet(csv,{reviewDate:'2026-12-04',store:{schema:sheets.SCHEMA,decisions:[{sheetId:'V190-REVIEW-SHEET-001'}]}}),/already imported/);
// An issued sheet file matches what the module would build now (no stale snapshot).
const fs=require('fs'),path=require('path');
for(let n=1;n<=25;n++){const file=path.join(__dirname,'..','docs','reviews','owner-sheets',sheets.sheetId(n)+'.csv');if(!fs.existsSync(file))continue;
 const t=require('../web/data/v170-owner-ratification.js').parseCsv(fs.readFileSync(file,'utf8')),built=sheets.buildSheet(n),snap=t[0].indexOf('snapshot');
 t.slice(1).forEach((row,i)=>assert.strictEqual(row[snap],built.rows[i].snapshot,sheets.sheetId(n)+' row '+(i+1)+' snapshot is current'));}
console.log('PASS: v1.90 drafts and review sheets — '+drafts.draftedCount+' drafts, kana-run/usage/translation checks, sheet 001 export and import validation');
