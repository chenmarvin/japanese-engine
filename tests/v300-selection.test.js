'use strict';
// v3.00 F30-004: the spec2 rows of Source006: every candidate judged, every S5/S4/S3 selected (AC-F30-004-01..02); one AI
// draft per pick and four owner review sheets (AC-F30-004-03). Nothing is learner-facing.
const assert=require('assert'),fs=require('fs'),path=require('path');
const s=require('../web/data/v300-selection.js'),sel=s.prepare();
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V006412');
// AC-01: the 1,621 spec2 rows outside spec1 ∪ gai1 (the v2.90 study count), re-screened against Master V000001–V006412.
const c=s.candidates();assert.strictEqual(c.candidates.length+c.removed.length,1621);assert.strictEqual(c.candidates.length,1619);
assert.deepStrictEqual(c.removed.map(r=>r.japanese+':'+r.masterId),['憎い:V000455','幼子:V001778']);
const spell=new Set(M.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
assert.ok(c.candidates.every(x=>!spell.has(x.japanese)&&x.priority.includes('spec2')&&!x.priority.includes('spec1')&&!x.priority.includes('gai1')));
// No earlier owner decision names a pick.
const stores=fs.readdirSync(path.join(__dirname,'..','web','data')).filter(f=>/owner.*decisions\.json$/.test(f)&&!/^v300-/.test(f))
 .map(f=>fs.readFileSync(path.join(__dirname,'..','web','data',f),'utf8')).join('\n');
const named=new Set([...stores.matchAll(/"headword":\s*"([^"]+)"/g)].map(m=>m[1]));
for(const p of sel.selected)assert.ok(!named.has(p.headword)&&!named.has(p.sourceSpelling),p.headword);
// AC-02: every candidate judged (OD-5 a, no cap); 145 selected, a 9.0% yield (F29-006 estimate ≈124, 95% range 71–209).
assert.strictEqual(sel.judgedCount,1619);assert.strictEqual(sel.target,null);
assert.strictEqual(sel.selectedCount,145);assert.strictEqual(sel.yield,9);assert.strictEqual(sel.selected.length+sel.skipped.length,1619);
assert.ok(sel.selectedCount>=71&&sel.selectedCount<=209,'within the F29-006 range');
assert.deepStrictEqual(sel.levels,{N3:143,N4:1,N5:1});
assert.deepStrictEqual(sel.skipCounts,{H:1401,C:24,X:29,D:9,P:4,N:2,J:4,M:1});
assert.deepStrictEqual(sel.headwordRules,{SOURCE006:138,KANA_HEADWORD_OD3:7});
assert.ok(sel.selected.every(p=>!spell.has(p.headword)&&!spell.has(p.sourceSpelling)));
const pick=h=>sel.selected.find(p=>p.headword===h);
assert.strictEqual(pick('何歳').proposedLevel,'N5');assert.strictEqual(pick('自己紹介').proposedLevel,'N4');
assert.strictEqual(pick('そうしたら').searchSpelling,'然うしたら');assert.strictEqual(pick('そうしたら').alternateSpelling,null);
assert.strictEqual(pick('たけのこ').alternateSpelling,'筍');assert.strictEqual(pick('とかす').sourceSpelling,'梳かす');
// School-grammar terms are judged as other words (AC-F30-004-02); the v2.60 study's S3 rows are all selected.
for(const h of ['主語','母音','部首'])assert.ok(pick(h),h);
const studyS=c.candidates.filter(x=>x.study&&/^S/.test(x.study.code));assert.strictEqual(studyS.length,12);
assert.ok(studyS.every(x=>sel.selected.some(p=>p.entryId===x.entryId)));
// Precedent codes: transparent compounds C, existing Master words M, grammar phrases X, offensive or dated D.
const code=h=>sel.skipped.find(x=>x.headword===h).code;
for(const h of ['食べ過ぎる','鍋料理','精神科医','関西人'])assert.strictEqual(code(h),'C',h);
assert.strictEqual(code('お葬式'),'M');for(const h of ['だとすると','これを機に','本来なら'])assert.strictEqual(code(h),'X',h);
for(const h of ['盲','土人'])assert.strictEqual(code(h),'D',h);
assert.ok(!sel.promotionAllowed&&!sel.learnerFacing&&!sel.reviewPerformed);
// AC-03: one AI draft per pick, none blocked; each issued sheet matches a fresh build except the owner's columns.
const R=require('../web/data/v170-owner-ratification.js');
const drafts=require('../web/data/v300-drafts.js'),sheets=require('../web/data/v300-review-sheets.js');
assert.strictEqual(drafts.prepare().draftedCount,145);assert.strictEqual(drafts.checks().blocked,0);
assert.deepStrictEqual(drafts.checks().counts,{SAME_KANA_MASTER:7,BASIC_LEVEL_GAP:2});
assert.ok(drafts.prepare().drafts.every(d=>d.aiDrafted&&d.drafter.model==='claude-opus-5-5'&&d.drafter.date==='2026-12-18'&&d.origin==='SPEC2'));
// The owner's drafting rules: durations and counts in digits; Taiwan terms; no kana in a translation (the check above).
const ex=h=>drafts.prepare().drafts.find(d=>d.headword===h).example;
assert.ok(/10分/.test(ex('瞑想').japanese)&&/1日3回/.test(ex('錠剤').japanese));
assert.ok(/溜滑梯/.test(ex('滑り台')['zh-TW'])&&/失智症/.test(ex('認知症')['zh-TW'])&&/天橋/.test(ex('歩道橋')['zh-TW']));
assert.ok(!drafts.prepare().drafts.some(d=>/爺爺|奶奶|外公|外婆/.test(d.example['zh-TW']+d.meanings['zh-TW'])),'kinship words do not assume a side');
assert.strictEqual(sheets.MAX_SHEETS,4);
const strip=t=>{const rows=R.parseCsv(t).filter(r=>r.length>1);assert.deepStrictEqual(rows[0].slice(-2),['owner_decision','owner_note']);return rows.slice(1).map(r=>r.slice(0,-2));};
let rows=0;
for(let n=1;n<=4;n++){const sh=sheets.buildSheet(n),file=path.join(__dirname,'..','docs','reviews','owner-sheets',sh.sheetId+'.csv');
 const issued=strip(fs.readFileSync(file,'utf8'));assert.deepStrictEqual(issued,strip(sheets.toCsv(sh)),sh.sheetId+' matches the drafts');rows+=issued.length;}
assert.strictEqual(rows,145);
// AC-04: the 20 new verbs get verb-limit rows after promotion (keyed by Master ID, as in v2.70–v2.90).
assert.strictEqual(drafts.prepare().drafts.filter(d=>/^V[123]$/.test(d.pos)).length,20);
// V300-REVIEW-SHEET-001–004 returned 2026-12-18: all 145 ACCEPT with notes; 33 entries take the owner's wording as given;
// 6 changes (3 check waivers for owner wording that quotes Japanese, 3 search-only spellings) went on
// V300-VOCAB-CONFIRM-SHEET-001.
const eff=require('../web/data/v300-effective-entries.js').prepare();
assert.strictEqual(sheets.readStore().decisions.length,145);assert.ok(sheets.readStore().decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote&&d.reviewDate==='2026-12-18'));
assert.strictEqual(eff.accepted,145);assert.strictEqual(eff.revisedByNote,33);assert.strictEqual(eff.checks.blocked,0);
const notes=require('../web/data/v300-owner-note-revisions.js'),vc=require('../web/data/v300-confirm-sheets.js');
assert.strictEqual(notes.CONFIRM.length,6);
const byH=h=>eff.entries.find(x=>x.headword===h);
assert.strictEqual(byH('手荷物').example.japanese,'この便では、手荷物は一つまで機内に持ち込めます。');
assert.strictEqual(byH('横幅').example.kana,'この つくえは よこはばが ひゃくにじゅうセンチ あります。');
assert.strictEqual(byH('氷点下').meanings['zh-TW'],'零下；低於冰點（氣溫）');assert.strictEqual(byH('母方').example['zh-TW'],'我外公住在九州。');
assert.strictEqual(byH('後々').meanings.en,'later on; in the future; in due course');
// V300-VOCAB-CONFIRM-SHEET-001 returned 2026-12-18: all 6 ACCEPT; every change applies.
assert.strictEqual(vc.readStore().decisions.length,6);assert.ok(vc.readStore().decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote));
assert.ok(eff.entries.every(x=>!x.pendingConfirmation.length));
assert.deepStrictEqual(['竜巻','釣り銭','メモリーカード'].map(h=>byH(h).searchSpelling),['龍巻','釣銭','メモリカード']);
assert.ok(['竜巻','釣り銭','メモリーカード'].every(h=>byH(h).alternateSpelling===null));
assert.ok(/見慣れない/.test(byH('見慣れる').meanings.en)&&/耳を澄ます/.test(byH('澄ます').meanings['zh-TW'])&&/キャラクター/.test(byH('キャラ').meanings['zh-TW']));
// The owner restricts each waiver to the exact record, field and text: the three rows carry waiveExact, and a waiver no
// longer holds once its wording changes.
const P=require('../web/data/effective-entries-pipeline.js'),waivers=notes.CONFIRM.filter(c=>c.waive);
assert.strictEqual(waivers.length,3);assert.ok(waivers.every(c=>c.waiveScope&&c.waiveExact));
for(const c of waivers){const r=eff.checks.results.find(x=>x.ownerDecision===c.ref||eff.entries.find(e=>e.ownerDecision===c.ref).order===x.order);
 assert.deepStrictEqual([...r.waived],['TRANSLATION_INVALID']);assert.ok(!r.flags.includes('TRANSLATION_INVALID'));
 const e=JSON.parse(JSON.stringify(eff.entries.find(x=>x.ownerDecision===c.ref)));e.meanings.en+=' (changed)';e.meanings['zh-TW']+='（改）';
 assert.ok(!P.scopeHolds(e,c.apply),c.ref+': the waiver does not cover changed wording');}
const t=R.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V300-VOCAB-CONFIRM-SHEET-001.csv'),'utf8')).filter(r=>r.length>1);
assert.deepStrictEqual(t.slice(1).map(r=>r[2]),notes.CONFIRM.map(c=>c.ref));
console.log('PASS: v3.00 selection: all 1,619 spec2 candidates judged; 145 selected (9.0%); 145 drafts; owner decisions imported (145 ACCEPT, 33 revised by note; V300-VOCAB-CONFIRM-SHEET-001: 6 ACCEPT); nothing learner-facing');
