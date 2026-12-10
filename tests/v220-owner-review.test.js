'use strict';
// v2.20 F22-003: owner decisions on V220-REVIEW-SHEET-001–006 and the binding-note overlay (AC-F22-003-01 .. 03).
const assert=require('assert'),fs=require('fs'),path=require('path');
const sheets=require('../web/data/v220-review-sheets.js'),store=sheets.readStore();
const eff=require('../web/data/v220-effective-entries.js').prepare(),notes=require('../web/data/v220-owner-note-revisions.js');
const confirm=require('../web/data/v220-confirm-sheets.js');
// Decisions: all nineteen sheets, 750 rows, all ACCEPT, every one with a note, recorded with the review date.
assert.deepStrictEqual([...new Set(store.decisions.map(d=>d.sheetId))],Array.from({length:19},(_,i)=>i+1).map(sheets.sheetId));
assert.strictEqual(store.decisions.length,750);
assert(store.decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote&&d.reviewDate==='2026-12-10'&&d.reviewerType==='OWNER'));
assert.throws(()=>sheets.importSheet(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V220-REVIEW-SHEET-001.csv'),'utf8'),{reviewDate:'2026-12-10',store}),/already imported/);
// Every REVIEW change belongs to an ACCEPT row whose note says "with correction" or asks to omit a spelling.
const byRef=new Map(store.decisions.map(d=>[d.sheetId+'#'+d.sheetRow,d]));
for(const ref of Object.keys(notes.REVIEW)){const d=byRef.get(ref);assert(d,ref);assert(/correction/i.test(d.ownerNote),ref);}
assert.strictEqual(Object.keys(notes.REVIEW).length,179);
// Owner wording is applied verbatim.
const e=h=>eff.entries.find(x=>x.headword===h);
assert.strictEqual(e('一人前').example.en,'He too has become a fully fledged cook.');
assert.strictEqual(e('クリーム').example['zh-TW'],'咖啡要加鮮奶油嗎？');
assert.deepStrictEqual([e('目的地').example.japanese,e('目的地').example.kana],['目的地まであと10分ぐらいです。','もくてきちまで あと じゅっぷん ぐらいです。']);
assert.strictEqual(e('ただ').example.japanese,'ただ話を聞いてほしいだけです。');
for(const h of ['カタログ','ただ','ほぼ','コンクリート','ゴム'])assert.strictEqual(e(h).alternateSpelling,null,h);
// Unrevised accepted entries equal their drafts.
const drafts=require('../web/data/v220-drafts.js').prepare().drafts;
for(const x of eff.entries.filter(x=>!x.revisedByNote)){const d=drafts.find(y=>y.order===x.order);assert.deepStrictEqual([x.meanings,x.example],[d.meanings,d.example]);}
// Revised text passes the checks; the two quoted-kana glosses pass only by their confirmed, entry-specific waiver.
assert.strictEqual(eff.accepted,750);assert.strictEqual(eff.revisedByNote,179);
// Confirmation sheets: 001 (6 rows, all ACCEPT 2026-12-10) and 002 (3 headword notes); a change applies only once accepted.
const cstore=confirm.readStore(),accepted=new Set(cstore.decisions.filter(d=>d.decision==='ACCEPT').map(d=>d.sourceRef));
const somatsu=true,koyubi=accepted.has(notes.CONFIRM.at(-1).ref);
assert.deepStrictEqual(eff.checks.results.filter(r=>r.blocked).map(r=>r.headword),koyubi?[]:['小指']);
assert.deepStrictEqual(eff.checks.results.filter(r=>r.waived).map(r=>r.headword+':'+r.waived.join()),['通す:TRANSLATION_INVALID','ただ:TRANSLATION_INVALID','粗末:TRANSLATION_INVALID',...(koyubi?['小指:TRANSLATION_INVALID']:[])]);
assert.deepStrictEqual(notes.CONFIRM.map(c=>c.kind),['CHECK','DISPLAY','CHECK','DISPLAY','DISPLAY','DISPLAY','NOTE','NOTE','NOTE','CHECK','CHECK']);
const csv=f=>require('../web/data/v170-owner-ratification.js').parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets',f),'utf8')).slice(1).filter(r=>r.length>1).map(r=>r[2]);
assert.deepStrictEqual([...csv('V220-CONFIRM-SHEET-001.csv'),...csv('V220-CONFIRM-SHEET-002.csv'),...csv('V220-CONFIRM-SHEET-003.csv'),...csv('V220-CONFIRM-SHEET-004.csv')],notes.CONFIRM.map(c=>c.ref));
assert.deepStrictEqual(['カタログ','ただ','ほぼ','コンクリート','ゴム'].map(h=>e(h).searchSpelling),['型録','只','略','混凝土','護謨']);
for(const c of notes.CONFIRM.filter(c=>c.kind==='NOTE')){const x=eff.entries.find(x=>x.ownerDecision===c.ref);const want=(notes.CONFIRM_REPLY[c.ref]||{}).note||c.apply.note;assert.strictEqual(x.headwordNote===want,accepted.has(c.ref),c.ref);}
// Guidance notes (teach / distinguish) are recorded for a later release, not applied.
assert.deepStrictEqual(eff.guidance.slice(0,8).map(g=>g.headword),['アイロン','イヤリング','鉢','ただ','半月','写る','始め','不快']);
console.log('v2.20 owner review: '+store.decisions.length+' decisions, '+eff.revisedByNote+' revised by note, '+notes.CONFIRM.filter(c=>!accepted.has(c.ref)).length+' awaiting confirmation');
