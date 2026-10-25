'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const surface=require('../web/data/v170-core-example-surface-evidence.js');
const audit=require('../web/data/v170-current-example-scope.js');
const browser=require('../web/v170-browser-drafts.js');
const clone=x=>JSON.parse(JSON.stringify(x));
const rows=browser.records.map(d=>({selectionId:d.selectionId,sourceRef:'',japanese:d.canonicalHeadword,kana:browser.sourceReadings[d.selectionId],correctedKana:d.correctedKana||'',review:{coreExampleJapanese:d.coreExampleJapanese,coreExampleKana:d.coreExampleKana}}));
// Portable provenance fixtures; native CI independently checks live workbook/source identities and full-entry reports.
const byId=new Map(Array.from({length:20},(_,i)=>require('../web/data/v170-ai-full-entry-assessment-data'+(i?'-'+String(i+1).padStart(3,'0'):'')+'.js')).flat().map(p=>[p.selectionId,p]));
for(const row of rows){const p=byId.get(row.selectionId);row.sourceRef=p.expectedSource?.sourceRef||p.expectedWorkbookRow?.sourceRef||'Source005:'+p.expectedSelection.entryId;row.japanese=p.expectedSelection.japanese;}
const before=JSON.stringify({rows,browser}),records=rows.map(audit.classify),summary=audit.summarize(records);
assert.strictEqual(summary.totalEntries,500);
assert.deepStrictEqual(summary.scopeCounts,{FORM_MENTION_ONLY:7,COMPOUND_ONLY:3,NUMERAL_LEXEME_ONLY:1,UNCLASSIFIED_SURFACE_EVIDENCE:489,NO_MECHANICAL_EVIDENCE:0});
assert.strictEqual(summary.controlledEntryCount,11);assert.strictEqual(summary.entriesWithoutControlledUsageClassification,489);
assert.strictEqual(summary.mechanicalEvidenceValid,497);assert.strictEqual(summary.mechanicalEvidenceGaps,3);
assert.strictEqual(summary.lexicallyVerifiedByThisAudit,0);assert.strictEqual(summary.newLinguisticAssessments,0);
const rec=id=>records.find(r=>r.selectionId==='V170S005D'+id);
assert.strictEqual(rec('000347').scope,'FORM_MENTION_ONLY');assert.strictEqual(rec('000376').scope,'FORM_MENTION_ONLY');
assert.strictEqual(rec('000286').scope,'COMPOUND_ONLY');assert.strictEqual(rec('000291').scope,'NUMERAL_LEXEME_ONLY');
assert.strictEqual(rec('000144').sourceKana,'あれ');assert.strictEqual(rec('000144').effectiveKana,'われ');
for(const row of rows){
 const result=surface.evidence(row),scope=records.find(r=>r.selectionId===row.selectionId);
 assert.strictEqual(result.dictionaryVerified,false);assert.strictEqual(result.lexicalUsageVerified,false);assert.notStrictEqual(result.kind,'DICTIONARY');
 assert.strictEqual(result.valid,scope.mechanicalEvidenceValid);assert.strictEqual(scope.editorialDecision,'PENDING');
 assert.strictEqual(scope.lexicalUsageVerified,false);assert.strictEqual(scope.reviewerApproved,false);assert.strictEqual(scope.riskClosures,0);
 if(scope.controlled){assert(fs.existsSync(path.join(__dirname,'..',scope.recordedAssessmentPath)));assert(byId.get(row.selectionId).dimensions.japaneseExample.rationale);}
}
assert.strictEqual(surface.evidence(rows.find(r=>r.selectionId==='V170S005D000347')).kind,'LITERAL_SURFACE');
for(const row of rows.filter(r=>records.find(x=>x.selectionId===r.selectionId).controlled))for(const edit of [r=>r.sourceRef='Source005:wrong',r=>r.japanese='別',r=>r.kana='べつ',r=>r.correctedKana='べつ',r=>r.review.coreExampleJapanese+='変更',r=>r.review.coreExampleKana+='へんこう']){
 const changed=clone(row);edit(changed);assert.throws(()=>audit.classify(changed),/snapshot changed/);
}
assert.throws(()=>audit.classify({}),/complete Japanese\/kana/);
assert.throws(()=>audit.summarize([...records,records[0]]),/Duplicate/);
for(const edit of [r=>r.dictionaryVerified=true,r=>r.lexicalUsageVerified=true,r=>r.editorialDecision='ACCEPT',r=>r.reviewerApproved=true,r=>r.eligibleForPromotion=true,r=>r.riskClosures=1,r=>r.promotionPerformed=true,r=>r.scope='ORDINARY_LEXICAL_USAGE_VERIFIED']){
 const changed=clone(records);edit(changed[0]);assert.throws(()=>audit.summarize(changed),/cannot certify/);
}
// Adversarial extension outside the controlled corpus never becomes an ordinary-usage certificate.
const unknown={selectionId:'unclassified-example',sourceRef:'fixture',japanese:'児',kana:'こ',review:{coreExampleJapanese:'児という漢字です。',coreExampleKana:'じという かんじです。'}};
assert.strictEqual(audit.classify(unknown).scope,'UNCLASSIFIED_SURFACE_EVIDENCE');
assert.strictEqual(audit.classify(unknown).lexicalUsageVerified,false);
assert.strictEqual(JSON.stringify({rows,browser}),before);assert(Object.isFrozen(summary.scopeCounts));
console.log('PASS: 500 current-example scope annotations preserve 497/3 mechanical evidence, expose 7 recorded form mentions / 3 compounds / 1 numeral lexeme, leave 489 unclassified and certify zero lexical/dictionary usage');
