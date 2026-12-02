'use strict';
const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');
const handoff=require('../web/data/v170-linguistic-review-handoff.js');
const queue=require('../web/data/v170-linguistic-risk-review-queue.js');
const result=handoff.prepare();
const source=queue.prepare();
assert.strictEqual(result.snapshotVersion,3);
assert.strictEqual(result.totalFlagged,source.totalFlagged);
assert.strictEqual(result.batchCount,source.batchCount);
assert.strictEqual(result.outstanding,source.outstanding);
assert.strictEqual(result.resolved,0);
assert.strictEqual(result.unappliedCorrections,0);
const rows=result.batches.flatMap(b=>b.records);
const original=source.batches.flatMap(b=>b.records);
assert.strictEqual(rows.length,original.length);
assert.strictEqual(new Set(rows.map(r=>r.selectionId)).size,rows.length);
for(let i=0;i<rows.length;i++){
 const r=rows[i],s=original[i];
 assert.strictEqual(r.selectionId,s.selectionId);
 assert.strictEqual(r.sourceHeadword,s.japanese);
 assert.strictEqual(r.sourceKana,s.kana);
 for(const field of ['draftHeadword','draftKana','draftRomaji'])assert.strictEqual(r[field],s[field]);
 for(const field of ['sourcePosEvidence','sourceSameKanaMasterIds','canonicalMasterIds','canonicalSameKanaMasterIds']){
  assert.deepStrictEqual(r[field],s[field]);assert(Object.isFrozen(r[field]));
 }
 assert.strictEqual(r.draftExample,s.coreExampleJapanese);
 assert.strictEqual(r.compoundOnlyExample,s.compoundOnlyExample);
 assert.deepStrictEqual(r.draftMeanings,s.meanings);
 assert.deepStrictEqual(r.draftExampleTranslations,s.coreExampleTranslations);
 assert.deepStrictEqual(r.flaggedReasons,s.reasons);
 assert.deepStrictEqual(r.reviewActions,s.reviewActions);
 assert.strictEqual(r.review.disposition,'PENDING');
 assert.strictEqual(r.review.sourceCitation,'');
 assert.strictEqual(r.review.evidence,'');
 assert.deepStrictEqual(r.review.resolvedReasons,[]);
 assert.strictEqual(r.eligibleForPromotion,false);
 assert(Object.isFrozen(r)&&Object.isFrozen(r.review)&&Object.isFrozen(r.review.resolvedReasons));
}
assert.strictEqual(result.approvalImplied,false);
assert.throws(()=>handoff.importReviewed({...result,snapshotVersion:2},[]),/Unsupported reviewer handoff snapshot version/);
const compoundRow=rows.find(r=>r.compoundOnlyExample===true);
assert(compoundRow,'Expected at least one compound-only flagged example');
assert.throws(()=>handoff.importReviewed(result,[{...compoundRow,compoundOnlyExample:false,review:{...compoundRow.review,disposition:'VERIFIED_AS_IS'}}]),/snapshot mismatch/);
assert.strictEqual(result.promotionPerformed,false);
assert.deepStrictEqual(result,handoff.prepare());
const first=original[0];
const verified={selectionId:first.selectionId,sourceHeadword:first.japanese,sourceKana:first.kana,
 disposition:'VERIFIED_AS_IS',reviewerId:'fixture-reviewer',reviewDate:'2026-10-18',
 sourceCitation:'Fixture source only',evidence:'Fixture review only',resolvedReasons:[...first.reasons]};
const after=handoff.prepare(25,[verified]);
assert.strictEqual(after.resolved,1);
assert.strictEqual(after.outstanding,result.outstanding-1);
assert(!after.batches.flatMap(b=>b.records).some(r=>r.selectionId===first.selectionId));
assert.strictEqual(after.promotionPerformed,false);
assert.throws(()=>handoff.prepare(25,[{...verified,sourceKana:'FORGED'}]),/snapshot mismatch/);
const editable={...rows[0],review:{...rows[0].review,
 disposition:'VERIFIED_AS_IS',reviewerId:'fixture-reviewer',reviewDate:'2026-10-18',
 sourceCitation:'Fixture citation',evidence:'Fixture evidence',
 resolvedReasons:[...rows[0].flaggedReasons]}};
const imported=handoff.importReviewed(result,[editable]);
assert.strictEqual(imported.resolutions.length,1);
assert.deepStrictEqual(imported.resolutions[0].resolvedReasons,rows[0].flaggedReasons);
assert.strictEqual(imported.promotionPerformed,false);
const assessed=handoff.assessReviewed(result,[editable]);
assert.strictEqual(assessed.importedCount,1);
assert.strictEqual(assessed.riskResolved,1);
assert.strictEqual(assessed.riskOutstanding,result.outstanding-1);
assert.strictEqual(assessed.reviewDecisionCounts.PENDING,500);
assert.strictEqual(assessed.promotionEligible,0);
assert.strictEqual(assessed.approvedTotal,C.count);
assert.strictEqual(assessed.readyForRelease,false);
assert.strictEqual(assessed.promotionPerformed,false);
assert.throws(()=>handoff.assessReviewed(result,[{...editable,sourceHeadword:'FORGED'}]),/snapshot mismatch/);
assert(Object.isFrozen(imported.resolutions[0]));
assert.throws(()=>handoff.importReviewed(result,[{...editable,sourceKana:'FORGED'}]),/snapshot mismatch/);
assert.throws(()=>handoff.importReviewed(result,[editable,editable]),/duplicate/);
assert.throws(()=>handoff.importReviewed(result,[{...editable,review:{...editable.review,evidence:''}}]),/evidence required/);
assert.throws(()=>handoff.importReviewed(result,[{...editable,review:{...editable.review,disposition:'PENDING'}}]),/disposition required/);
assert.throws(()=>handoff.prepare(0),/Batch size/);
console.log('PASS: evidence-first reviewer handoff preserves all flagged source and bilingual fields without approvals');


// Real-corpus file/CLI round trip. Reviewer declarations exist only in temporary
// fixtures and are never saved as production editorial decisions.
const fs=require('fs');
const os=require('os');
const path=require('path');
const {spawnSync}=require('child_process');
const {exportReview}=require('../scripts/v170-export-linguistic-review.js');
const {assessReviewFiles}=require('../scripts/v170-assess-linguistic-review.js');
const master=require('../web/data/v170-master-baseline.js');
const masterBefore=JSON.stringify(master.entries);
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'v170-review-roundtrip-'));
try{
 const dossier=path.join(folder,'dossier.json'),reviewed=path.join(folder,'reviewed.json');
 const report=path.join(folder,'report.json');
 exportReview(dossier);
 fs.writeFileSync(reviewed,JSON.stringify([editable]));
 const inputsBefore=[dossier,reviewed].map(file=>fs.readFileSync(file,'utf8'));
 const summary=assessReviewFiles(dossier,reviewed,report);
 assert.strictEqual(summary.importedCount,1);
 const parsed=JSON.parse(fs.readFileSync(report,'utf8'));
 assert.strictEqual(parsed.assessment.riskResolved,1);
 assert.strictEqual(parsed.assessment.riskOutstanding,source.outstanding-1);
 assert.strictEqual(parsed.remainingReview.outstanding,source.outstanding-1);
 assert.strictEqual(parsed.assessment.approvedTotal,C.count);
 assert.strictEqual(parsed.assessment.reviewDecisionCounts.PENDING,500);
 assert.strictEqual(parsed.assessment.promotionEligible,0);
 assert.strictEqual(parsed.assessment.readyForRelease,false);
 assert.strictEqual(parsed.approvalImplied,false);
 assert.strictEqual(parsed.promotionPerformed,false);
 assert.deepStrictEqual([dossier,reviewed].map(file=>fs.readFileSync(file,'utf8')),inputsBefore);
 assert.throws(()=>assessReviewFiles(dossier,reviewed,report),/EEXIST/);
 const cliReport=path.join(folder,'cli-report.json');
 const cli=spawnSync(process.execPath,[path.join(__dirname,'../scripts/v170-assess-linguistic-review.js'),dossier,reviewed,cliReport],{encoding:'utf8'});
 assert.strictEqual(cli.status,0,cli.stderr);
 assert.strictEqual(JSON.parse(cli.stdout).riskOutstanding,source.outstanding-1);
 assert.deepStrictEqual(JSON.parse(fs.readFileSync(cliReport,'utf8')),parsed);
 const corrected={...editable,review:{...editable.review,disposition:'CORRECTED',
  correctedHeadword:editable.sourceHeadword,correctedKana:editable.sourceKana,
  correctedExample:editable.draftExample,correctedExampleKana:editable.draftExampleKana+' '}};
 fs.writeFileSync(reviewed,JSON.stringify([corrected]));
 const correctionReport=path.join(folder,'correction-report.json');
 assessReviewFiles(dossier,reviewed,correctionReport);
 const unapplied=JSON.parse(fs.readFileSync(correctionReport,'utf8'));
 assert.strictEqual(unapplied.assessment.unappliedCorrections,1);
 assert.strictEqual(unapplied.assessment.riskResolved,0);
 assert.strictEqual(unapplied.assessment.riskOutstanding,source.outstanding);
 assert.strictEqual(unapplied.assessment.promotionEligible,0);
 assert.strictEqual(unapplied.promotionPerformed,false);
 assert.deepStrictEqual(handoff.prepare(),result,'File assessment must not modify the live queue');
 assert.strictEqual(JSON.stringify(master.entries),masterBefore);
}finally{fs.rmSync(folder,{recursive:true,force:true});}
console.log('PASS: reviewer export-to-assessment CLI round trip uses live risk/readiness gates without applying reviews or promoting vocabulary');
for(const selectionId of ['V170S005D000245','V170S005D000402']){
 const row=rows.find(item=>item.selectionId===selectionId);
 assert(row.flaggedReasons.includes('MEANING_REQUIRES_REVIEW'));
 const returned={...row,review:{...row.review,disposition:'VERIFIED_AS_IS',reviewerId:'fixture-only',
  reviewDate:'2026-10-19',sourceCitation:'Fixture only',evidence:'Fixture only',resolvedReasons:[...row.flaggedReasons]}};
 const imported=handoff.importReviewed(result,[returned]).resolutions[0];
 assert.deepStrictEqual(imported.sourceMeanings,row.draftMeanings);
 assert.deepStrictEqual(imported.sourceExampleTranslations,row.draftExampleTranslations);
 assert(Object.isFrozen(imported.sourceMeanings)&&Object.isFrozen(imported.sourceExampleTranslations));
 assert.strictEqual(require('../web/data/v170-linguistic-risk-resolution.js').assess([imported]).resolved,1);
 assert.throws(()=>require('../web/data/v170-linguistic-risk-resolution.js').assess([{...imported,
  sourceMeanings:{...imported.sourceMeanings,en:'Unreviewed change'}}]),/meaning source snapshot mismatch/);
}
console.log('PASS: real meaning-review imports retain immutable current bilingual snapshots and reject altered evidence');
