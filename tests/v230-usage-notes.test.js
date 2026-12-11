'use strict';
// v2.30 F23-004: usage notes from the owner's teaching notes on the v2.10 and v2.20 sheets (AC-F23-004-01..06).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const scan=require('../web/data/v230-teaching-notes.js').prepare(),usage=require('../web/data/v230-usage-notes.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js'),sr=require('../web/data/v230-teaching-scan-review.js');
// AC-01 (OD-6): every owner note on the v2.10 and v2.20 sheets is classified; 53 are teaching notes. Owner reclassifications on
// V230-TEACHING-SCAN-SHEET-001 (2026-12-11): くり → SPELLING_DECISION, パーセント → CONFIRMS_DRAFT, 欲しい → TEACHING.
assert.strictEqual(scan.notes.length,1261);
assert.deepStrictEqual(scan.counts,{TEACHING:53,CONFIRMS_DRAFT:465,APPLIED_CORRECTION:208,SPELLING_DECISION:26,APPLIED_REVISION:365,GENERATION_DECISION:144});
assert.strictEqual(new Set(scan.notes.map(n=>n.ref)).size,1261);
// Notes named in the requirements are teaching notes: 建つ／立つ, お坊さん, 叔母／伯母, 申し訳ありません.
const T=new Set(scan.notes.filter(n=>n.class==='TEACHING').map(n=>n.word.split(' ')[0]));
for(const w of ['建つ','坊さん','叔母','申し訳','通す','V001126'])assert(T.has(w),w);
// The broad scan's other flagged vocabulary notes go on the classification sheet.
// The scan list is the sheet as exported (classes before the owner's reclassification), so its snapshots still match.
assert.strictEqual(scan.scanList.length,98);assert(scan.scanList.every(n=>n.kind==='vocabulary'&&n.class!=='TEACHING'));
assert.strictEqual(sr.history().length,98);assert(sr.history().every(e=>e.decision==='ACCEPT'));
assert.strictEqual(scan.notes.find(n=>n.ref==='V220-REVIEW-SHEET-009#23').class,'TEACHING');
// AC-02/03: one draft per teaching note's word, UN000589 onward, four types, aligned text, Master links.
const p=usage.prepare();
assert.strictEqual(p.records.length,52);assert.strictEqual(p.undrafted,0);assert.strictEqual(p.accounted,53);
assert.deepStrictEqual(p.records.map(r=>r.usageId),Array.from({length:52},(_,i)=>'UN'+String(589+i).padStart(6,'0')));
const M=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
for(const r of p.records){
 assert(['CONTRAST','REGISTER','PATTERN','COMPOUND'].includes(r.type),r.usageId);
 assert.strictEqual(M.get(r.masterId).japanese,r.headword);
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
 assert(r.zhTW.includes(r.headword)&&r.en.includes(r.headword),r.usageId);
 assert(r.sourceNotes.every(s=>/^\[Claude: TEACHING note, /.test(s)));
 for(const id of r.linkedMasterIds)assert(M.has(id)&&id!==r.masterId);
}
assert.deepStrictEqual(p.records.find(r=>r.masterId==='V001126').grammarRefs,['GP000037']);
// Partners outside Master stay text only and are listed.
assert.deepStrictEqual(p.unresolvedPartners.map(u=>u.split(':')[1].replace(/\(0\)$/,'')),['ピアス','蜂','伯父','初め','問題用紙','戦闘','トイレットペーパー','滅菌','フリーマーケット','クラッカー','痛める','伯母','ミリメートル']);
// AC-05: nothing is learner-facing before the owner accepts it; sheets 001–002 carry all 51 drafts.
// V230-USAGE-SHEET-001/002 returned 2026-12-11: all 51 ACCEPT with notes; 15 replacement texts applied verbatim without the
// closing sentence addressed to the drafter; 36 notes confirm the draft.
const st=usage.status();assert.strictEqual(st.learnerFacing,51);assert.strictEqual(st.stale,0);
const revs=require('../web/data/v230-usage-note-revisions.js').REVISIONS;
assert.deepStrictEqual(revs.map(r=>r[0]),p.records.map(r=>r.usageId));
// UN000640 (欲しい, cross-linked to GP000063 at the owner's request): V230-USAGE-SHEET-003 ACCEPT with clarification;
// Claude added the event/state wish (早く春になってほしい), so it waits for V230-USAGE-CONFIRM-SHEET-001.
const un640=p.records.find(r=>r.usageId==='UN000640');assert.strictEqual(un640.masterId,'V004093');assert.deepStrictEqual(un640.grammarRefs,['GP000063']);
assert.strictEqual(st.pending,0);assert.strictEqual(st.decided,52);
assert.deepStrictEqual([...require('../web/data/v230-usage-confirm.js').held()],['UN000640']);
assert.strictEqual(revs.filter(r=>r[1]==='TEXT_REVISED').length,16);
const acc=new Map(usage.accepted().map(r=>[r.usageId,r]));assert(!acc.has('UN000640'));
for(const r of revs.filter(r=>r[1]==='TEXT_REVISED'&&r[0]!=='UN000640')){const a=acc.get(r[0]);assert.strictEqual(a.zhTW,r[3]);assert.strictEqual(a.en,r[4]);
 assert(!/\b(Avoid|Include|Restrict|Correct the claim|Do not imply|Do not equate|Express a|Keep the terminology|Limit the register|Distinguish medicines|The noun does not|The clothing sense)\b/.test(a.en),r[0]);
 for(const t of pl.japaneseTerms(a.en))assert(a.zhTW.includes(t),r[0]+' '+t);}
assert(/不一定正確/.test(acc.get('UN000604').zhTW)&&/整件式衣服/.test(acc.get('UN000631').zhTW));
assert.strictEqual(require('../web/data/v230-usage-notes-browser.js').count,51);
const done=new Set(usage.history().map(e=>e.sheetId)),sheetRows=[];
for(const [id,n] of [['V230-USAGE-SHEET-001',26],['V230-USAGE-SHEET-002',25]]){if(done.has(id))continue;
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets',id+'.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.strictEqual(t.length-1,n);sheetRows.push(...t.slice(1).map(c=>c[2]));
 for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));}
if(!done.size)assert.deepStrictEqual(sheetRows,p.records.map(r=>r.usageId));
// The browser file carries accepted notes only, and merges after the earlier releases' notes (word page, Help search).
const file=path.join(__dirname,'..','web','data','v230-usage-notes-browser.js');
assert.strictEqual(fs.readFileSync(file,'utf8'),usage.renderBrowser(undefined,'scripts/v230-usage-notes.js'));
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v210-usage-notes-browser.js')<html.indexOf('data/v230-usage-notes-browser.js'));
// Synthetic ACCEPT of sheet 001: the notes merge into JapaneseUsageNotes with UN000001–UN000588 unchanged.
const tab=ratification.parseCsv(ratification.toCsv(usage.prepareSheet({number:99,size:26,source:{schema:usage.SCHEMA,decisions:[]}}),usage.COLUMNS));
const col=c=>usage.COLUMNS.indexOf(c);for(const r of tab.slice(1))r[col('owner_decision')]='ACCEPT';
const csv=ratification.toCsv({rows:tab.slice(1).map(r=>Object.fromEntries(usage.COLUMNS.map((c,i)=>[c,r[i]])))},usage.COLUMNS);
const imp=usage.importSheet(csv,{reviewDate:'2026-12-11',source:{schema:usage.SCHEMA,decisions:[]}});
const acc2={schema:usage.SCHEMA,decisions:imp.entries};assert.strictEqual(usage.accepted(acc2).length,26);
const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
for(const f of ['v180-usage-notes-browser.js','v200-usage-notes-browser.js','v210-usage-notes-browser.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f),'utf8'),ctx);
const before=JSON.stringify(ctx.JapaneseUsageNotes.notes);vm.runInContext(usage.renderBrowser(acc2),ctx);
const after=ctx.JapaneseUsageNotes;assert.strictEqual(Object.keys(after.notes).length,JSON.parse(before)&&Object.keys(JSON.parse(before)).length+26);
for(const [k,v] of Object.entries(JSON.parse(before)))assert.deepStrictEqual(JSON.parse(JSON.stringify(after.notes[k])),v);
assert(after.byMaster.V003761.includes('UN000590'));
// The classification sheet: 98 rows, blank = agree; DRAFT requests are recorded.
const scanFile=path.join(__dirname,'..','docs','reviews','owner-sheets','V230-TEACHING-SCAN-SHEET-001.csv');
if(!sr.history().length){const t=ratification.parseCsv(fs.readFileSync(scanFile,'utf8'));assert.deepStrictEqual(t[0],[...sr.COLUMNS]);assert.strictEqual(t.length-1,98);
 const c2=t.map(r=>[...r]);c2[1][sr.COLUMNS.indexOf('owner_decision')]='DRAFT';
 const r2=sr.importSheet(ratification.toCsv({rows:c2.slice(1).map(r=>Object.fromEntries(sr.COLUMNS.map((c,i)=>[c,r[i]])))},sr.COLUMNS),{reviewDate:'2026-12-11',source:{schema:sr.SCHEMA,decisions:[]}});
 assert.strictEqual(r2.entries.length,1);assert.deepStrictEqual(sr.draftRequests({schema:sr.SCHEMA,decisions:r2.entries}),[t[1][2]]);
 c2[1][sr.COLUMNS.indexOf('owner_decision')]='YES';
 assert.throws(()=>sr.importSheet(ratification.toCsv({rows:c2.slice(1).map(r=>Object.fromEntries(sr.COLUMNS.map((c,i)=>[c,r[i]])))},sr.COLUMNS),{reviewDate:'2026-12-11',source:{schema:sr.SCHEMA,decisions:[]}}),/blank, ACCEPT, KEEP or DRAFT/);}
console.log('v2.30 usage notes: 1,261 owner notes classified, 53 teaching notes → 52 drafts (UN000589–UN000640); '+st.learnerFacing+' learner-facing (V230-USAGE-SHEET-001–003 imported; UN000640 awaits V230-USAGE-CONFIRM-SHEET-001)');
