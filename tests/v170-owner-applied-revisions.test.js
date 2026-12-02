'use strict';
// Owner "apply AI proposal" REVISE decisions overlay learner-facing text; draft files and AI reports stay bound.
const assert=require('assert'),fs=require('fs'),path=require('path');
const revisions=require('../web/data/v170-owner-applied-revisions.js');
const decisions=require('../web/data/v170-owner-editorial-decisions.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const records=require('../web/data/v170-ai-editorial-packet.js').prepare().records;
const result=revisions.prepare(records);
const browserFile=path.join(__dirname,'..','web','data','v170-owner-revisions.js');
assert.strictEqual(fs.readFileSync(browserFile,'utf8'),revisions.renderBrowser(result),'Owner revisions are stale; run node scripts/v170-apply-owner-revisions.js');

// Exactly the six sheet-003 owner REVISE decisions; each adopts the AI proposal, nothing else.
assert.deepStrictEqual(result.revisions.map(r=>r.ownerDecision).sort(),[1,2,3,4,5,6].map(n=>'V170-OWNER-SHEET-003#'+n));
const byId=new Map(records.map(r=>[r.selectionId,r]));
for(const r of result.revisions){
 const record=byId.get(r.selectionId);
 assert.strictEqual(ratification.snapshot(record),r.snapshot,'revision bound to ratified snapshot');
 assert.deepStrictEqual(r.before,{meanings:record.currentDraft.meanings,coreExampleTranslations:record.currentDraft.coreExampleTranslations},'draft baseline untouched');
 assert.deepStrictEqual(r.after,{meanings:record.candidateDraft.meanings,coreExampleTranslations:record.candidateDraft.coreExampleTranslations});
 assert(r.changedFields.length>0&&r.draftFileChanged===false&&r.promotionPerformed===false);
 for(const f of r.changedFields){const [field,locale]=f.split('.');assert.strictEqual(r.after[field][locale],record.fullEntryAssessment.proposed.changes[field][locale]);}
}
assert.strictEqual(result.revisions.reduce((n,r)=>n+r.changedFields.length,0),10);

// Learner-facing study UI shows the revised text; the generated draft corpus keeps the AI-assessed baseline.
const study=require('../web/v170-study-ui.js'),baseDrafts=require('../web/v170-browser-drafts.js');
const お袋=result.revisions.find(r=>r.selectionId==='N4S005B004R054');
assert.strictEqual(baseDrafts.records.find(r=>r.selectionId==='N4S005B004R054').meanings.en,'my mother (informal)');
const index=baseDrafts.records.findIndex(r=>r.selectionId==='N4S005B004R054');
assert.strictEqual(study.buildQuestion(index,'en').correct,お袋.after.meanings.en,'practice question uses the owner-revised meaning');
// Binding owner note on sheet 017 (2026-12-02) layers on top of the REVISE overlay for the Chinese gloss.
const お袋note=require('../web/data/v170-owner-note-revisions.js').byId['N4S005B004R054'];
assert.strictEqual(study.buildQuestion(index,'zh-TW').correct,お袋note?.changes?.zh||お袋.after.meanings['zh-TW']);
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v170-owner-revisions.js')>=0&&html.indexOf('data/v170-owner-revisions.js')<html.indexOf('v170-study-ui.js'),'overlay loads before the study UI');

// Correction sheet 017 shows the revised text for final owner ACCEPT and still binds the same snapshot.
const sheet017=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V170-OWNER-SHEET-017.csv'),'utf8'));
const h=sheet017[0],col=n=>h.indexOf(n);
assert.strictEqual(sheet017.length-1,6);
for(const cells of sheet017.slice(1)){
 const r=result.revisions.find(x=>x.selectionId===cells[col('selection_id')]);
 assert(r&&cells[col('english')]===r.after.meanings.en&&cells[col('example_zh_tw')]===r.after.coreExampleTranslations['zh-TW']);
 assert.strictEqual(cells[col('snapshot')],'sha256:'+r.snapshot);
 assert(cells[col('ai_candidate_changes')].startsWith('APPLIED (owner REVISE): '));
}

// Synthetic: a later owner ACCEPT keeps the revision; voided or non-"apply" REVISE never applies.
const base=JSON.parse(fs.readFileSync(path.join(__dirname,'..','web','data','v170-owner-editorial-decisions.json'),'utf8'));
const rev=base.decisions.find(e=>e.selectionId==='N4S005B004R054'&&e.decision==='REVISE');
const accepted={...base,decisions:[...base.decisions,{...rev,decision:'ACCEPT',sheetId:'V170-OWNER-SHEET-099',sheetRow:1,ownerNote:'',agreedWithAI:false,evidence:'fixture'}]};
assert(revisions.ownerRevisionEntries(accepted).has('N4S005B004R054'));
const voided={...base,voids:[...base.voids,{selectionId:rev.selectionId,sheetId:rev.sheetId,sheetRow:rev.sheetRow,voidedOn:'2026-11-24',reason:'fixture'}]};
assert(!revisions.ownerRevisionEntries(voided).has('N4S005B004R054'));
const plain={...base,decisions:base.decisions.map(e=>e===rev?{...e,ownerNote:'needs a different wording'}:e)};
assert(!revisions.ownerRevisionEntries(plain).has('N4S005B004R054'));
assert.throws(()=>revisions.prepare(records.map(r=>r.selectionId==='N4S005B004R054'?{...r,currentDraft:{...r.currentDraft,meanings:{en:'changed','zh-TW':'changed'}}}:r)),/no longer matches/);
// The six owner REVISEs stay in history; a later owner ACCEPT (sheet 017) keeps the applied revision.
assert.strictEqual(decisions.history().filter(e=>e.decision==='REVISE').length,6);
assert.strictEqual(revisions.ownerRevisionEntries().size,6);
console.log('PASS: '+result.count+' owner-applied revisions ('+result.revisions.reduce((n,r)=>n+r.changedFields.length,0)+' fields) overlay learner text; drafts and AI reports unchanged; sheet 017 final owner decisions recorded');
