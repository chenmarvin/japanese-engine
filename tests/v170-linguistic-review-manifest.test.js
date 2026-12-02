'use strict';
const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const {manifest}=require('../web/data/v170-linguistic-review-manifest.js');
const source=workbook.prepare();
const pending=manifest(source);
assert.strictEqual(pending.total,500);
assert.strictEqual(pending.counts.PENDING,500);
assert.strictEqual(pending.counts.ACCEPT,0);
assert.deepStrictEqual([pending.reviewCoverage.total,pending.reviewCoverage.pending,pending.reviewCoverage.reviewed,pending.reviewCoverage.complete],[500,500,0,false]);
assert.strictEqual(pending.promotionPerformed,false);
assert(pending.records.every(r=>r.eligibleForPromotion===false));
const id=source.batches[0].records[0].selectionId;
const sourceRef=source.batches[0].records[0].sourceRef;
const reviewed=manifest(source,[{selectionId:id,sourceRef,decision:'ACCEPT',reviewerId:'linguist-01',reviewDate:'2026-10-18',evidence:'Editorial review record'}]);
assert.strictEqual(reviewed.counts.ACCEPT,1);
assert.strictEqual(reviewed.counts.PENDING,499);
assert.deepStrictEqual([reviewed.reviewCoverage.accepted,reviewed.reviewCoverage.reviewed,reviewed.reviewCoverage.pending],[1,1,499]);
assert.strictEqual(reviewed.records[0].eligibleForPromotion,false);
assert.throws(()=>manifest(source,[{selectionId:id,sourceRef,decision:'ACCEPT'}]),/provenance/);
for(const field of ['reviewerId','evidence']){
 const valid={selectionId:id,sourceRef,decision:'ACCEPT',reviewerId:'linguist-01',reviewDate:'2026-10-18',evidence:'Fixture editorial review'};
 assert.throws(()=>manifest(source,[{...valid,[field]:{untrusted:true}}]),/provenance/,'non-text '+field);
 assert.throws(()=>manifest(source,[{...valid,[field]:42}]),/provenance/,'numeric '+field);
}
assert.throws(()=>manifest(source,[{selectionId:id,sourceRef,decision:'REJECT',reviewerId:'x',reviewDate:'2026-10-18',evidence:'x'},{selectionId:id,sourceRef,decision:'DEFER',reviewerId:'x',reviewDate:'2026-10-18',evidence:'x'}]),/duplicate/);
assert.throws(()=>manifest(source,[{selectionId:'NOT_REGISTERED',decision:'ACCEPT'}]),/Unknown/);
assert.throws(()=>manifest(source,[{selectionId:id,sourceRef,decision:'ACCEPT',reviewerId:'x',reviewDate:'2026-02-30',evidence:'x'}]),/provenance/);
assert.throws(()=>manifest(source,[{selectionId:id,sourceRef,decision:'ACCEPT',reviewerId:'x',reviewDate:'2026-13-01',evidence:'x'}]),/provenance/);
assert.throws(()=>manifest(source,[{selectionId:id,sourceRef,decision:'ACCEPT',reviewerId:'x',reviewDate:'2026-10-18',evidence:'x'},{selectionId:id,sourceRef,decision:'ACCEPT',reviewerId:'x',reviewDate:'2026-10-18',evidence:'x'}]),/duplicate/);
assert.throws(()=>manifest(source,[{selectionId:id,sourceRef:'Source005:WRONG',decision:'ACCEPT',reviewerId:'x',reviewDate:'2026-10-18',evidence:'x'}]),/source reference mismatch/);
assert.throws(()=>manifest(source,[{selectionId:id,sourceRef,decision:'PENDING',reviewerId:'x'}]),/Pending review/);
const duplicateSource={...source,batches:source.batches.map((b,i)=>i===0?{...b,records:b.records.map((r,j)=>j===1?{...r,sourceRef:b.records[0].sourceRef,sourceEntryId:b.records[0].sourceEntryId}:r)}:b)};
assert.throws(()=>manifest(duplicateSource),/duplicate workbook selection/);
assert(Object.isFrozen(reviewed.reviewCoverage));
assert(Object.isFrozen(reviewed)&&Object.isFrozen(reviewed.records)&&Object.isFrozen(reviewed.counts));
console.log('PASS: 500-row linguistic review manifest records evidence without synthetic approval or promotion');


const handoff=require('../web/data/v170-editorial-review-dossier.js');
const triage=require('../web/data/v170-linguistic-risk-triage.js');
const dossier=handoff.prepare();
const all=dossier.batches.flatMap(batch=>batch.records);
assert.strictEqual(dossier.recordCount,500);
assert.strictEqual(dossier.batchCount,20);
assert(dossier.batches.every(batch=>batch.records.length===25));
assert.deepStrictEqual(all.map(row=>row.selectionId),source.batches.flatMap(batch=>batch.records).map(row=>row.selectionId));
const risks=new Map(triage.prepare().records.map(row=>[row.selectionId,row.reasons]));
assert.strictEqual(all.filter(row=>row.linguisticRisks.length).length,63);
for(const row of all){
 assert.deepStrictEqual(row.linguisticRisks,risks.get(row.selectionId)||[]);
 assert(row.source.review.meanings.en&&row.source.review.meanings['zh-TW']);
 assert(row.source.review.coreExampleJapanese&&row.source.review.coreExampleKana);
 assert(row.source.review.coreExampleTranslations.en&&row.source.review.coreExampleTranslations['zh-TW']);
 assert.strictEqual(row.review.decision,'PENDING');
 assert.strictEqual(row.eligibleForPromotion,false);
}
const fs=require('fs'),os=require('os'),path=require('path');
const {spawnSync}=require('child_process');
const files=require('../scripts/v170-editorial-review.js');
const {exportReview}=require('../scripts/v170-export-linguistic-review.js');
const {assessReviewFiles}=require('../scripts/v170-assess-linguistic-review.js');
const master=require('../web/data/v170-master-baseline.js');
const before=JSON.stringify(master.entries);
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'v170-all-editorial-'));
try{
 const exported=path.join(folder,'editorial.json'),returned=path.join(folder,'returned.json'),decisions=path.join(folder,'decisions.json');
 const summary=files.exportReview(exported);
 assert.strictEqual(summary.records,500);assert.strictEqual(summary.batches,20);
 const completed={...all[0],review:{decision:'ACCEPT',reviewerId:'fixture-only',
  reviewDate:'2026-10-19',evidence:'Process-local fixture, not production approval'}};
 fs.writeFileSync(returned,JSON.stringify([completed]));
 const cli=spawnSync(process.execPath,[path.join(__dirname,'../scripts/v170-editorial-review.js'),'assess',exported,returned,decisions],{encoding:'utf8'});
 assert.strictEqual(cli.status,0,cli.stderr);
 assert.strictEqual(JSON.parse(cli.stdout).reviewCoverage.pending,499);
 const parsed=JSON.parse(fs.readFileSync(decisions,'utf8'));
 assert.strictEqual(parsed.length,1);assert.strictEqual(parsed[0].decision,'ACCEPT');
 const riskDossier=path.join(folder,'risk.json'),riskReturned=path.join(folder,'risk-returned.json'),report=path.join(folder,'report.json');
 exportReview(riskDossier);fs.writeFileSync(riskReturned,'[]');
 assessReviewFiles(riskDossier,riskReturned,report,decisions);
 const assessed=JSON.parse(fs.readFileSync(report,'utf8'));
 assert.strictEqual(assessed.assessment.reviewDecisionCounts.ACCEPT,1);
 assert.strictEqual(assessed.assessment.reviewDecisionCounts.PENDING,499);
 assert.strictEqual(assessed.assessment.riskOutstanding,63);
 assert.strictEqual(assessed.assessment.approvedTotal,C.count);
 assert.strictEqual(assessed.assessment.promotionEligible,0);
 assert.strictEqual(assessed.promotionPerformed,false);
 assert.deepStrictEqual(handoff.prepare(),dossier);
 assert.strictEqual(JSON.stringify(master.entries),before);
}finally{fs.rmSync(folder,{recursive:true,force:true});}
console.log('PASS: 500-entry editorial dossier provides 20 complete batches; returned decisions feed read-only risk assessment without closing risks or promotion');
