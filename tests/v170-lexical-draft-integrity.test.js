'use strict';
const assert=require('assert');
const integrity=require('../web/data/v170-lexical-draft-integrity.js');
const report=integrity.audit();
assert.strictEqual(report.draftCount,513);
assert.strictEqual(report.workbookCount,500);
assert.strictEqual(report.allocatedDraftCount,500);
assert.strictEqual(report.fallbackDraftCount,13);
assert.strictEqual(report.distinctCount,513);
assert.deepStrictEqual(report.issues,[]);
assert.strictEqual(report.passed,true);
assert.strictEqual(report.promotionPerformed,false);
assert(report.records.every(r=>r.sourceVerified));
assert(Object.isFrozen(report)&&Object.isFrozen(report.issues)&&Object.isFrozen(report.records));
console.log('PASS: all 500 provisional bilingual draft records have unique authoritative Source005 identities and complete examples');

// Export authoritative remaining review identities in CI for content authorship.
const queue=require('../web/data/v170-source005-review-queue.js');
const allDraftIds=new Set(report.records.map(r=>r.selectionId));
const remaining=queue.records.filter(r=>!allDraftIds.has(r.selectionId));
assert.strictEqual(queue.records.length,96);
assert.strictEqual(remaining.length,0);
console.log('V170_AUTHORITATIVE_UNDRAFTED_RESERVE='+JSON.stringify(remaining.map(r=>({selectionId:r.selectionId,japanese:r.japanese,kana:r.kana,controlledPos:r.controlledPos,sourceEntryId:r.sourceEntryId}))));
