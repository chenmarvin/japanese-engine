'use strict';
// v2.80 F28-005: the last spec1 ∪ gai1 batch: 150 AI selections, drafts and review sheets (AC-F28-005-01..04).
const assert=require('assert'),fs=require('fs'),path=require('path');
const s=require('../web/data/v280-selection.js'),sel=s.prepare(),R=require('../web/data/v170-owner-ratification.js');
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V005994');
// AC-01: the 2,534 candidates after the last v2.70 judged position, none spelled like Master V000001–V005994.
const c=s.candidates();assert.strictEqual(c.candidates.length,2534);assert.strictEqual(c.removed.length,0);
assert.strictEqual(require('../web/data/v270-selection.js').prepare().lastJudged,s.AFTER);
const spell=new Set(M.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
assert.ok(c.candidates.every(x=>!spell.has(x.japanese)));
// No earlier owner decision names a pick.
const stores=fs.readdirSync(path.join(__dirname,'..','web','data')).filter(f=>/owner.*decisions\.json$/.test(f)&&!/^v280-/.test(f))
 .map(f=>fs.readFileSync(path.join(__dirname,'..','web','data',f),'utf8')).join('\n');
for(const p of sel.selected)assert.ok(!stores.includes('"'+p.headword+'"'),p.headword);
// AC-02: judged in order until 150 were selected; the rest of the candidates stay unjudged; no shortfall.
assert.strictEqual(sel.selectedCount,150);assert.strictEqual(sel.shortfall,0);assert.strictEqual(sel.lastJudged,3453);
assert.strictEqual(sel.selected.length+sel.skipped.length,sel.judgedCount);assert.strictEqual(sel.selected.at(-1).candidateOrder,sel.lastJudged);
assert.deepStrictEqual(sel.levels,{N3:149,N4:1});assert.deepStrictEqual(sel.skipCounts,{H:966,P:78});
assert.ok(sel.selected.every(p=>!spell.has(p.headword)&&!spell.has(p.sourceSpelling)));
const eu=sel.selected.find(p=>p.kana==='ヨーロッパ');assert.strictEqual(eu.headword,'ヨーロッパ');assert.strictEqual(eu.searchSpelling,'欧羅巴');assert.strictEqual(eu.alternateSpelling,null);
assert.strictEqual(sel.skipped.find(x=>x.headword==='伯剌西爾').code,'P');
assert.ok(!sel.promotionAllowed&&!sel.learnerFacing);
// AC-03: one AI draft per pick, none blocked; each issued sheet matches a fresh build except the owner's columns.
const drafts=require('../web/data/v280-drafts.js'),sheets=require('../web/data/v280-review-sheets.js');
assert.strictEqual(drafts.prepare().draftedCount,150);assert.strictEqual(drafts.checks().blocked,0);
assert.ok(drafts.prepare().drafts.every(d=>d.aiDrafted&&d.drafter.model==='claude-opus-5-5'&&d.drafter.date==='2026-12-16'));
assert.strictEqual(sheets.MAX_SHEETS,4);
const strip=t=>{const rows=R.parseCsv(t).filter(r=>r.length>1);assert.deepStrictEqual(rows[0].slice(-2),['owner_decision','owner_note']);return rows.slice(1).map(r=>r.slice(0,-2));};
let rows=0;
for(let n=1;n<=4;n++){const sh=sheets.buildSheet(n),file=path.join(__dirname,'..','docs','reviews','owner-sheets',sh.sheetId+'.csv');
 const issued=strip(fs.readFileSync(file,'utf8'));assert.deepStrictEqual(issued,strip(sheets.toCsv(sh)),sh.sheetId+' matches the drafts');rows+=issued.length;}
assert.strictEqual(rows,150);
// AC-04: no verb was selected, so no verb-limit row is needed before generated patterns.
assert.ok(drafts.prepare().drafts.every(d=>!/^V[123]$/.test(d.pos)));
// Nothing is effective before the owner's decisions.
const eff=require('../web/data/v280-effective-entries.js').prepare();
if(!sheets.readStore().decisions.length)assert.strictEqual(eff.accepted,0);
else{
 // Owner review 2026-12-16: all 150 ACCEPT; 30 owner corrections applied as given; three changes wait on
 // V280-VOCAB-CONFIRM-SHEET-001 (named apart from the F28-004 V280-CONFIRM-SHEET files).
 assert.strictEqual(eff.accepted,150);assert.strictEqual(eff.revisedByNote,30);assert.strictEqual(eff.checks.blocked,0);
 const notes=require('../web/data/v280-owner-note-revisions.js'),cs=require('../web/data/v280-confirm-sheets.js');
 assert.strictEqual(Object.keys(notes.REVIEW).length,30);assert.strictEqual(notes.CONFIRM.length,3);
 const e=w=>eff.entries.find(x=>x.headword===w);
 assert.strictEqual(e('ピーマン').meanings['zh-TW'],'青椒（通常指綠色甜椒）');assert.strictEqual(e('ライバル').example.japanese,'彼とは高校時代からライバルです。');
 assert.strictEqual(e('ファイル').example.japanese,'書類をファイルに入れて保管しました。');
 const done=new Set(cs.readStore().decisions.map(d=>d.sourceRef));
 if(!done.size){assert.deepStrictEqual(e('パック').pendingConfirmation,['V280-REVIEW-SHEET-001#20']);assert.strictEqual(e('パック').example.kana,'スーパーで たまごを いちパック かいました。');
  const t=R.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V280-VOCAB-CONFIRM-SHEET-001.csv'),'utf8'));
  assert.deepStrictEqual(t.slice(1).map(c=>c[2]),notes.CONFIRM.map(c=>c.ref));}
 else{assert.strictEqual(done.size,3);assert.ok(cs.readStore().decisions.every(d=>d.decision==='ACCEPT'));
  assert.ok(!eff.entries.some(x=>x.pendingConfirmation&&x.pendingConfirmation.length));
  assert.strictEqual(e('パック').example.kana,'スーパーで たまごを ひとパック かいました。');
  assert.strictEqual(e('ホームステイ').meanings['zh-TW'],'住在寄宿家庭；在當地家庭寄宿');
  assert.strictEqual(e('バレンタインデー').meanings['zh-TW'],'情人節（在日本傳統上多由女性送巧克力）');}
 assert.ok(!fs.readdirSync(path.join(__dirname,'..','docs','reviews','owner-sheets')).some(f=>/^V280-CONFIRM-SHEET-00[3-9]/.test(f)),'vocabulary confirmations do not take renderings sheet numbers');
}
console.log('PASS: v2.80 150 selected from 2,534 candidates through candidate 3,453; 150 drafts, 0 blocked, 4 review sheets issued');
