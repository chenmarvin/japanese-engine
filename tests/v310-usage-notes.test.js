'use strict';
// v3.10 F31-006 — usage notes from the teaching points in the v3.00 owner notes (AC-F31-006-01; OD-5 a).
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const usage=require('../web/data/v310-usage-notes.js'),drafts=require('../web/data/v310-usage-note-drafts.js'),pl=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const p=usage.prepare();
// The F28-006 screen over the v3.00 sheets: 76 pool notes, each drafted (36 notes in 25 drafts) or given a recorded reason (40).
assert.deepStrictEqual([p.guidanceNotes,p.covered,p.notDrafted,p.accounted,p.records.length],[76,36,40,76,25]);
assert.deepStrictEqual([p.records[0].usageId,p.records.at(-1).usageId],['UN000756','UN000780'],'IDs continue after UN000755');
assert.deepStrictEqual(p.unresolvedPartners,[],'every listed partner word links to one Master entry');
for(const r of p.records){
 assert(r.sourceNoteKeys.every(k=>/^V300-/.test(k)),r.usageId);
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
 assert(!/\b(must|always)\b/i.test(r.en),'usage is described as typical, not as a rule: '+r.usageId);
}
// The points the requirement names are drafted: 自体 as a suffix, 逃す／逃がす, 焦がす／焦げる and the verb-limit cautions.
const by=new Map(p.records.map(r=>[r.headword,r]));
assert(by.get('自体').en.includes('suffix'));assert(by.get('逃す').linkedMasterIds.includes('V005157'));assert(by.get('焦がす').linkedMasterIds.includes('V001825'));
for(const h of ['とかす','澄ます','ゆする','聞き取る','見分ける'])assert(by.get(h).sourceNoteKeys.some(k=>k.startsWith('V300-VERB-LIMITS-SHEET-001#')),h);
for(const r of p.notDraftedReasons)assert(r.reason&&Object.values(drafts.REASONS).some(x=>r.reason.startsWith(x)),r.ref);
// Earlier notes are unchanged: no v3.10 draft is for a word that already has a usage note.
const earlier=new Set();for(const v of ['180','200','210','230','250','260','270','280','290','300'])for(const n of Object.values(require('../web/data/v'+v+'-usage-notes-browser.js').notes))earlier.add(n.masterId);
for(const r of p.records)assert(!earlier.has(r.masterId),r.usageId+' '+r.headword);
// The issued sheet matches the drafts; nothing is learner-facing before the owner ACCEPTs.
const store=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
const t=ratification.parseCsv(fs.readFileSync(path.join(root,'docs/reviews/owner-sheets/V310-USAGE-SHEET-001.csv'),'utf8'));
assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
// 2026-12-21: V310-USAGE-SHEET-001 returned, all 25 ACCEPT with notes; 11 corrections applied verbatim, 13 confirm the draft.
assert.strictEqual(store.decisions.length,25);assert(store.decisions.every(e=>e.decision==='ACCEPT'&&e.ownerNote));
const rev=require('../web/data/v310-usage-note-revisions.js'),live=new Map(usage.accepted().map(n=>[n.usageId,n])),draft=new Map(p.records.map(r=>[r.usageId,r]));
assert.deepStrictEqual(rev.REVISIONS.map(r=>r[0]),p.records.map(r=>r.usageId),'every owner note has a disposition');
const owner=Object.fromEntries(t.slice(1).map(c=>[c[2],c[usage.COLUMNS.indexOf('owner_note')]]));
for(const [id,kind,,zh,en] of rev.REVISIONS){
 if(rev.CONFIRM.includes(id))continue;
 const n=live.get(id);assert(n,id);
 assert.strictEqual(n.zhTW,zh||draft.get(id).zhTW,id);assert.strictEqual(n.en,en||draft.get(id).en,id);
 // Owner wording is applied verbatim: each replacement text appears word for word in the owner's note.
 if(kind==='TEXT_REVISED')for(const x of [zh,en])if(x)assert(owner[id].includes(x),'verbatim '+id);
}
assert.strictEqual(rev.REVISIONS.filter(r=>r[1]==='TEXT_REVISED'&&!rev.CONFIRM.includes(r[0])).length,11);
// UN000780 (昨夜): wording Claude completed from a clarification stays hidden until V310-USAGE-CONFIRM-SHEET-001 is accepted.
const uc=require('../web/data/v310-usage-confirm.js');
assert.deepStrictEqual(rev.CONFIRM,['UN000780']);
// 2026-12-21: V310-USAGE-CONFIRM-SHEET-001 returned, ACCEPT: the wording as proposed and ゆうべ as a search-only reading.
assert.deepStrictEqual(uc.history().map(e=>[e.usageId,e.decision]),[['UN000780','ACCEPT']]);
assert.deepStrictEqual([...uc.held()],[]);assert.strictEqual(live.size,25);
{const r=rev.REVISIONS.find(x=>x[0]==='UN000780');assert.strictEqual(live.get('UN000780').zhTW,r[3]);assert.strictEqual(live.get('UN000780').en,r[4]);}
// The search reading is an overlay: the Master record (headword 昨夜, reading さくや) is unchanged and nothing is merged.
const sr=require('../web/data/v310-search-readings.js'),M=require('../web/data/master-vocabulary.js').entries,yesterday=M.find(v=>v.id==='V004465');
assert.deepStrictEqual(sr.byMaster,{V004465:[{reading:'ゆうべ',ownerDecision:'V310-USAGE-CONFIRM-SHEET-001#1'}]});
assert.deepStrictEqual([yesterday.japanese,yesterday.kana],['昨夜','さくや']);assert(!JSON.stringify(yesterday).includes('ゆうべ'));
assert.strictEqual(M.filter(v=>v.kana==='ゆうべ').length,0);
{const app=fs.readFileSync(path.join(root,'web/app.js'),'utf8');assert(app.includes('JapaneseV310SearchReadings'));}
const b=require('../web/data/v310-usage-notes-browser.js').notes;
assert.deepStrictEqual(Object.keys(b).sort(),[...live.keys()].sort(),'the browser file holds exactly the live notes');
assert(fs.readFileSync(path.join(root,'web/index.html'),'utf8').includes('<script src="data/v300-usage-notes-browser.js?v=3000"></script><script src="data/v310-usage-notes-browser.js?v=3100"></script><script src="data/v310-search-readings.js?v=3100"></script>'));
console.log('PASS: v3.10 usage notes: 25 drafts (UN000756–UN000780) from 76 v3.00 pool notes (36 drafted, 40 with reasons); V310-USAGE-SHEET-001 returned (25 ACCEPT; 11 owner rewrites), UN000780 confirmed on V310-USAGE-CONFIRM-SHEET-001; 25 live; ゆうべ finds 昨夜');
