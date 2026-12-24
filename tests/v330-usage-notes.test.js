'use strict';
// v3.30 F33-002 — usage notes from the teaching points in the v3.20 owner notes (AC-F33-002-01; OD-2 a).
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const usage=require('../web/data/v330-usage-notes.js'),drafts=require('../web/data/v330-usage-note-drafts.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const p=usage.prepare();
// The F28-006 screen over the v3.20 context, pair and confirmation sheets: 36 pool notes, 7 drafted in 6 notes, 29 with reasons.
assert.deepStrictEqual([p.guidanceNotes,p.covered,p.notDrafted,p.accounted,p.records.length],[36,7,29,36,6]);
assert.deepStrictEqual([p.records[0].usageId,p.records.at(-1).usageId],['UN000811','UN000816'],'IDs continue after UN000810');
assert.deepStrictEqual(p.unresolvedPartners,[],'every listed partner word links to one Master entry');
for(const r of p.records){
 assert(r.sourceNoteKeys.every(k=>/^V320-/.test(k)),r.usageId);
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
 assert(!/\b(must|always)\b/i.test(r.en),'usage is described as typical, not as a rule: '+r.usageId);
 assert(!/\b(he|she|his|her|him)\b/i.test(r.en)&&!/(?<!其)他(?!動詞)|她/.test(r.zhTW),'no gendered pronouns: '+r.usageId);
 assert(!/most common|最常/i.test(r.en+r.zhTW),'no "most common" rankings: '+r.usageId);
}
const by=new Map(p.records.map(r=>[r.headword,r]));
assert(by.get('聞こえる').linkedMasterIds.includes('V000008')&&by.get('見える').linkedMasterIds.includes('V000002'),'partners link 聞く and 見る');
for(const r of p.notDraftedReasons)assert(r.reason&&Object.values(drafts.REASONS).some(x=>r.reason.startsWith(x)),r.ref);
// Earlier notes are unchanged: no v3.30 draft is for a word that already has a usage note.
const earlier=new Set();for(const v of ['180','200','210','230','250','260','270','280','290','300','310','320'])for(const n of Object.values(require('../web/data/v'+v+'-usage-notes-browser.js').notes))earlier.add(n.masterId);
for(const r of p.records)assert(!earlier.has(r.masterId),r.usageId+' '+r.headword);
// The issued sheet matches the drafts; nothing is learner-facing before the owner ACCEPTs.
const t=ratification.parseCsv(fs.readFileSync(path.join(root,'docs/reviews/owner-sheets/V330-USAGE-SHEET-001.csv'),'utf8'));
assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
const store=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
if(!store.decisions.length)assert.strictEqual(usage.accepted().length,0,'nothing live before the owner decides');
console.log('PASS: v3.30 usage notes: 6 drafts (UN000811–UN000816) from 36 v3.20 pool notes (7 drafted, 29 with reasons); V330-USAGE-SHEET-001 issued');
// 2026-12-24: V330-USAGE-SHEET-001 returned, all 6 ACCEPT with notes; UN000812's English is the owner's text, verbatim.
{const rev=require('../web/data/v330-usage-note-revisions.js').REVISIONS,st=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
 assert.strictEqual(st.decisions.length,6);assert(st.decisions.every(e=>e.decision==='ACCEPT'&&e.ownerNote));
 assert.deepStrictEqual(rev.map(r=>r[0]),p.records.map(r=>r.usageId),'every owner note has a disposition');
 const note=Object.fromEntries(st.decisions.map(e=>[e.usageId,e.ownerNote])),live=new Map(usage.accepted().map(n=>[n.usageId,n])),draft=new Map(p.records.map(r=>[r.usageId,r]));
 for(const [id,kind,,zh,en] of rev){const n=live.get(id);assert(n,id);assert.strictEqual(n.zhTW,zh||draft.get(id).zhTW,id);assert.strictEqual(n.en,en||draft.get(id).en,id);
  if(kind==='TEXT_REVISED'){for(const x of [zh,en])if(x)assert(note[id].includes(x),'verbatim '+id);}else assert.strictEqual(kind,'NO_CHANGE');}
 assert.deepStrictEqual(rev.filter(r=>r[1]==='TEXT_REVISED').map(r=>r[0]),['UN000812']);
 assert.deepStrictEqual(Object.keys(require('../web/data/v330-usage-notes-browser.js').notes).sort(),[...live.keys()].sort(),'the browser file holds exactly the live notes');
 console.log('PASS: V330-USAGE-SHEET-001 returned: 6 ACCEPT, UN000812 in the owner\'s wording; 6 notes live');}
