'use strict';
const assert=require('assert');
const {prepare}=require('../web/data/v170-lexical-reading-correction-candidates.js');
const result=prepare();
assert.strictEqual(result.candidateCount,3);
assert.deepStrictEqual(result.records.map(r=>r.selectionId),[
 'V170S005D000217','V170S005D000230','V170S005D000238']);
assert.deepStrictEqual(result.records.map(r=>r.proposedKana),['おに','ゆみ','さかい']);
assert(result.records.every(r=>r.dictionaryCitation===''&&r.decision==='PENDING'&&
 r.eligibleForPromotion===false&&r.sourceRef.startsWith('Source005:')));
assert.strictEqual(result.approvalImplied,false);
assert.strictEqual(result.promotionPerformed,false);
assert(Object.isFrozen(result)&&Object.isFrozen(result.records)&&result.records.every(Object.isFrozen));
console.log('PASS: three source-reading correction hypotheses remain unverified and nonpromoting');
