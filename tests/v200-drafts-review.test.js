'use strict';
// v2.00 F20-002 complete-entry drafts (AC-F20-002-02 .. 07), F20-003 review sheets (AC-F20-003-01/02) and the shared
// draft-check and sheet code (AC-F20-007-02).
const assert=require('assert'),crypto=require('crypto'),fs=require('fs'),path=require('path');
const d=require('../web/data/v200-drafts.js'),drafts=d.prepare(),checks=d.checks();
const sel=require('../web/data/v200-selection.js').prepare();
const sheets=require('../web/data/v200-review-sheets.js');
// AC-F20-007-02: v1.90 check results and sheet CSVs are byte-identical through the shared code.
{const c=require('../web/data/v190-draft-checks.js').prepare(),r=require('../web/data/v190-review-sheets.js'),h=crypto.createHash('sha256');
 h.update(JSON.stringify(c));for(let n=1;n<=25;n++)h.update(r.toCsv(r.buildSheet(n)));
 assert.strictEqual(h.digest('hex'),'09d2379ef8d642529fc608d540b1161bdf5f1bf44874b1586dcb273d2b8d95a5','v1.90 draft checks and sheets unchanged');}
// AC-F20-002-07: every selected word drafted, marked AI-drafted, nothing learner-facing.
assert.strictEqual(drafts.draftedCount,750);
assert.strictEqual(drafts.learnerFacing,false);
assert.deepStrictEqual(drafts.drafts.map(x=>x.order),sel.selected.map(s=>s.order));
for(const x of drafts.drafts){
 assert.strictEqual(x.aiDrafted,true);assert.strictEqual(x.draftSource,'V200_CLAUDE_DRAFT');
 assert.deepStrictEqual(x.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-05'});
}
// AC-F20-002-02 .. 05: no draft is blocked by the v1.90 checks (source pair, romaji, conjugation, kana line, word use,
// translations, duplicates), run against Master V000001–V003000.
assert.strictEqual(checks.checked,750);
assert.strictEqual(checks.blocked,0,checks.results.filter(r=>r.blocked).map(r=>r.headword+':'+r.flags.join('/')).join(', '));
// Same-reading words are flagged for the owner with their Master counterparts; the N5/N4 picks are flagged as level gaps.
assert.strictEqual(checks.counts.BASIC_LEVEL_GAP,sel.levels.N5+sel.levels.N4);
assert(checks.results.find(r=>r.headword==='埋める').info.sameHeadwordMaster.length===1,'埋める (うめる) is flagged against 埋める (うずめる)');
// Katakana readings romanise as Master does.
assert.strictEqual(d.romaji('だんボール'),'danbooru');
assert.strictEqual(drafts.drafts.find(x=>x.headword==='段ボール').romaji,'danbooru');
// Negative-ending words are set expressions, so practice does not drill double negatives (見当たらなくない).
for(const h of ['見当たらない','間違いない'])assert.strictEqual(drafts.drafts.find(x=>x.headword===h).pos,'EXP');
// AC-F20-003-01/02: 19 sheets of about 40 rows; the issued files are current; import refuses edits and ambiguity.
assert.strictEqual(sheets.MAX_SHEETS,19);
let rows=0;
for(let n=1;n<=19;n++){
 const built=sheets.buildSheet(n),file=path.join(__dirname,'..','docs','reviews','owner-sheets',sheets.sheetId(n)+'.csv');
 assert.strictEqual(built.rows.length,n<19?40:30);rows+=built.rows.length;
 assert(fs.existsSync(file),sheets.sheetId(n)+' issued');
 // Returned sheets: snapshots still current, and the recorded decisions are the ones on the file.
 const t=require('../web/data/v170-owner-ratification.js').parseCsv(fs.readFileSync(file,'utf8')),H=t[0];
 t.slice(1).forEach((row,i)=>{
  assert.strictEqual(row[H.indexOf('snapshot')],built.rows[i].snapshot,sheets.sheetId(n)+' row '+(i+1)+' snapshot is current');
  const rec=sheets.readStore().decisions.find(e=>e.sheetId===sheets.sheetId(n)&&e.sheetRow===i+1);
  assert(rec&&rec.decision===row[H.indexOf('owner_decision')]&&rec.ownerNote===row[H.indexOf('owner_note')].trim(),sheets.sheetId(n)+' row '+(i+1)+' decision recorded');
 });
}
assert.strictEqual(rows,750);
assert.throws(()=>sheets.buildSheet(20),/1–19/);
const csv=sheets.toCsv(sheets.buildSheet(1)),store={schema:sheets.SCHEMA,decisions:[]};
const ratification=require('../web/data/v170-owner-ratification.js'),table=ratification.parseCsv(csv),C=sheets.COLUMNS;
const edit=(row,col,v)=>{const t=table.map(r=>r.slice());t[row][C.indexOf(col)]=v;return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(C.map((c,i)=>[c,r[i]])))},C);};
assert.strictEqual(sheets.importSheet(csv,{reviewDate:'2026-12-05',store}).pending,40);
assert.throws(()=>sheets.importSheet(edit(1,'owner_decision','OK'),{reviewDate:'2026-12-05',store}),/ambiguous/);
assert.throws(()=>sheets.importSheet(edit(1,'owner_decision','REVISE'),{reviewDate:'2026-12-05',store}),/REVISE needs/);
assert.throws(()=>sheets.importSheet(edit(1,'meaning_en','changed'),{reviewDate:'2026-12-05',store}),/was edited/);
assert.throws(()=>sheets.importSheet(edit(1,'snapshot','0000000000000000'),{reviewDate:'2026-12-05',store}),/changed since export/);
const ok=sheets.importSheet(edit(1,'owner_decision','ACCEPT'),{reviewDate:'2026-12-05',store});
assert.strictEqual(ok.entries.length,1);assert.strictEqual(ok.entries[0].decision,'ACCEPT');
assert.throws(()=>sheets.importSheet(csv,{reviewDate:'2026-12-05',store:{schema:sheets.SCHEMA,decisions:[{sheetId:'V200-REVIEW-SHEET-001'}]}}),/already imported/);
assert.strictEqual(sheets.readStore().decisions.length,750);
console.log('PASS: v2.00 drafts and review sheets — '+drafts.draftedCount+' drafts, 0 blocked, '+rows+' rows on 19 sheets; v1.90 output unchanged');
