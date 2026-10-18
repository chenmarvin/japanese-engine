'use strict';
const assert=require('assert');
const register=require('../web/data/v170-editorial-issue-register.js');
const report=register.audit();
assert.strictEqual(report.total,500);
assert(report.flagged>0);
assert.strictEqual(report.flagged,report.findings.length);
assert(report.findings.every(f=>f.selectionId&&f.sourceRef.startsWith('Source005:')&&f.flags.length>0));
assert.strictEqual(new Set(report.findings.map(f=>f.selectionId)).size,report.flagged);
assert(report.findings.some(f=>f.flags.includes('SUSPECT_ORTHOGRAPHY_OR_READING')));
assert(report.findings.some(f=>f.flags.includes('LEXICAL_SOURCE_REVIEW_REQUIRED')));
assert(report.findings.every(f=>!f.flags.includes('HEADWORD_NOT_LITERAL_IN_EXAMPLE')));
assert(report.findings.some(f=>f.flags.includes('CORE_EXAMPLE_LEXEME_MISMATCH')));
const disputed=report.findings.find(f=>f.selectionId==='V170S005D000198');
assert(disputed && disputed.flags.includes('LEXICAL_SOURCE_REVIEW_REQUIRED'));
assert(!disputed.flags.includes('CORE_EXAMPLE_LEXEME_MISMATCH'), 'A corrected desk example must not be flagged as missing its headword');
assert(!disputed.flags.includes('EXAMPLE_KANA_MISSING'));
for(const id of ['V170S005D000225','V170S005D000261','V170S005D000286','V170S005D000305','V170S005D000315','V170S005D000319']){
 const item=report.findings.find(f=>f.selectionId===id);
 assert(item,id+' should require editorial triage');
 assert(item.flags.includes('SINGLE_KANJI_EMBEDDED_EXAMPLE_REVIEW'),id+' embedded usage requires independent lexical review');
 assert(!item.flags.includes('CORE_EXAMPLE_LEXEME_MISMATCH'),id+' still appears literally in its example');
}
assert(report.findings.every(f=>!f.flags.includes('SINGLE_KANJI_EMBEDDED_EXAMPLE_REVIEW')||!f.flags.includes('CORE_EXAMPLE_LEXEME_MISMATCH')));
assert(report.findings.some(f=>f.selectionId==='V170S005D000291'&&f.flags.includes('SINGLE_KANJI_EMBEDDED_EXAMPLE_REVIEW')), '五つ must remain a review heuristic, not an automatic rejection');
assert.strictEqual(report.promotionPerformed,false);
assert.strictEqual(report.approvalImplied,false);
assert(Object.isFrozen(report)&&Object.isFrozen(report.findings));
console.log('PASS: 500-candidate editorial issue register highlights disputed readings without approving or altering drafts');
