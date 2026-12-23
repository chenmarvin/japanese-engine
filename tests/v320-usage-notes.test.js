'use strict';
// v3.20 F32-003 — usage notes from the teaching points in the v3.10 owner notes (AC-F32-003-01; OD-3 a).
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const usage=require('../web/data/v320-usage-notes.js'),drafts=require('../web/data/v320-usage-note-drafts.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const p=usage.prepare();
// The F28-006 screen over the v3.10 sheets: 97 pool notes, each drafted (32 notes in 30 drafts) or given a recorded reason (65).
assert.deepStrictEqual([p.guidanceNotes,p.covered,p.notDrafted,p.accounted,p.records.length],[97,32,65,97,30]);
assert.deepStrictEqual([p.records[0].usageId,p.records.at(-1).usageId],['UN000781','UN000810'],'IDs continue after UN000780');
assert.deepStrictEqual(p.unresolvedPartners,[],'every listed partner word links to one Master entry');
for(const r of p.records){
 assert(r.sourceNoteKeys.every(k=>/^V310-/.test(k)),r.usageId);
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
 assert(!/\b(must|always)\b/i.test(r.en),'usage is described as typical, not as a rule: '+r.usageId);
 assert(!/\b(he|she|his|her|him)\b/i.test(r.en)&&!/(?<!其)他(?!動詞)|她/.test(r.zhTW),'no gendered pronouns: '+r.usageId);
 assert(!/most common|最常/i.test(r.en+r.zhTW),'no "most common" rankings: '+r.usageId);
}
// The points the requirement names are drafted: the five guidance notes, 入れ墨／タトゥー and the verb-limit collocations.
const by=new Map(p.records.map(r=>[r.headword,r]));
for(const h of ['今ひとつ','背筋','寒気','鉢植え','兄ちゃん','入れ墨'])assert(by.has(h),h);
assert(by.get('鉢植え').linkedMasterIds.includes('V006647'),'鉢植え links 盆栽');
assert(by.get('兄ちゃん').sourceNoteKeys.includes('V310-VOCAB-CONFIRM-SHEET-001#5'));
assert(by.get('休まる').en.includes('心が休まる')&&by.get('報われる').en.includes('努力が報われる')&&by.get('飛び交う').en.includes('うわさが飛び交う'));
for(const r of p.notDraftedReasons)assert(r.reason&&Object.values(drafts.REASONS).some(x=>r.reason.startsWith(x)),r.ref);
// Earlier notes are unchanged: no v3.20 draft is for a word that already has a usage note.
const earlier=new Set();for(const v of ['180','200','210','230','250','260','270','280','290','300','310'])for(const n of Object.values(require('../web/data/v'+v+'-usage-notes-browser.js').notes))earlier.add(n.masterId);
for(const r of p.records)assert(!earlier.has(r.masterId),r.usageId+' '+r.headword);
// The issued sheet matches the drafts; nothing is learner-facing before the owner ACCEPTs.
const t=ratification.parseCsv(fs.readFileSync(path.join(root,'docs/reviews/owner-sheets/V320-USAGE-SHEET-001.csv'),'utf8'));
assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
const store=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
if(!store.decisions.length)assert.strictEqual(usage.accepted().length,0,'nothing live before the owner decides');
console.log('PASS: v3.20 usage notes: 30 drafts (UN000781–UN000810) from 97 v3.10 pool notes (32 drafted, 65 with reasons); V320-USAGE-SHEET-001 issued');
// 2026-12-23: V320-USAGE-SHEET-001 returned, all 30 ACCEPT with notes; 11 corrections applied verbatim, 19 confirm the draft.
{
 const rev=require('../web/data/v320-usage-note-revisions.js').REVISIONS,st=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
 assert.strictEqual(st.decisions.length,30);assert(st.decisions.every(e=>e.decision==='ACCEPT'&&e.ownerNote));
 assert.deepStrictEqual(rev.map(r=>r[0]),p.records.map(r=>r.usageId),'every owner note has a disposition');
 const note=Object.fromEntries(st.decisions.map(e=>[e.usageId,e.ownerNote])),live=new Map(usage.accepted().map(n=>[n.usageId,n])),draft=new Map(p.records.map(r=>[r.usageId,r]));
 for(const [id,kind,,zh,en] of rev){const n=live.get(id);assert(n,id);
  assert.strictEqual(n.zhTW,zh||draft.get(id).zhTW,id);assert.strictEqual(n.en,en||draft.get(id).en,id);
  if(kind==='TEXT_REVISED'){assert(zh||en,id);for(const x of [zh,en])if(x)assert(note[id].includes(x),'verbatim '+id);}
  else assert.strictEqual(kind,'NO_CHANGE');}
 assert.strictEqual(rev.filter(r=>r[1]==='TEXT_REVISED').length,11);assert.strictEqual(live.size,30);
 const b=require('../web/data/v320-usage-notes-browser.js').notes;
 assert.deepStrictEqual(Object.keys(b).sort(),[...live.keys()].sort(),'the browser file holds exactly the live notes');
 assert(fs.readFileSync(path.join(root,'web/index.html'),'utf8').includes('<script src="data/v310-search-readings.js?v=3100"></script><script src="data/v320-usage-notes-browser.js?v=3200"></script>'));
 console.log('PASS: V320-USAGE-SHEET-001 returned: 30 ACCEPT, 11 owner rewrites applied verbatim; 30 notes live');
}
