'use strict';
const assert=require('assert');
const fs=require('fs');
const os=require('os');
const path=require('path');
const {exportReview}=require('../scripts/v170-export-linguistic-review.js');
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'v170-review-'));
try{
 const output=path.join(folder,'review.json');
 const report=exportReview(output);
 const parsed=JSON.parse(fs.readFileSync(output,'utf8'));
 const records=parsed.batches.flatMap(b=>b.records);
 assert.strictEqual(parsed.schema,'V170-LINGUISTIC-REVIEW-HANDOFF-2');
 assert.strictEqual(parsed.snapshotVersion,2);
 assert(records.every(r=>r.draftHeadword&&r.draftKana&&r.draftRomaji&&Array.isArray(r.canonicalMasterIds)&&Array.isArray(r.canonicalSameKanaMasterIds)));
 assert.strictEqual(parsed.approvedVocabularyBaseline,1500);
 assert.strictEqual(report.records,records.length);
 assert.strictEqual(report.batches,parsed.batchCount);
 assert.strictEqual(parsed.approvalImplied,false);
 assert.strictEqual(parsed.promotionPerformed,false);
 assert(records.every(r=>r.review.disposition==='PENDING'&&r.review.evidence===''&&r.eligibleForPromotion===false));
 assert.throws(()=>exportReview(output),/EEXIST/);
 assert.throws(()=>exportReview(''),/Output path/);
}finally{fs.rmSync(folder,{recursive:true,force:true});}
console.log('PASS: portable reviewer dossier exports without overwriting files or granting approval');
