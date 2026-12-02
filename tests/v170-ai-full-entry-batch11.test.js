'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),os=require('os');
const clone=x=>JSON.parse(JSON.stringify(x));
const groups=['','-002','-003','-004','-005','-006','-007','-008','-009','-010','-011','-012','-013','-014','-015','-016','-017','-018','-019','-020'].map(s=>require('../web/data/v170-ai-full-entry-assessment-data'+s+'.js'));
const plans=groups.flat(),byId=new Map(plans.map(p=>[p.selectionId,p]));
const source3={records:plans.filter(p=>!p.selectionSourcePath||p.selectionSourcePath.endsWith('003.js')).map(p=>clone(p.expectedSelection))};
const source4={selections:plans.filter(p=>p.selectionSourcePath==='./n4-source005-selection-batch004.js').map(p=>clone(p.expectedSelection))};
const packets=plans.filter(p=>p.selectionSourcePath==='./v170-review-packets.js').map(p=>{const {selectionId,...source}=clone(p.expectedSelection);return {selectionId,source};});
const browser=require('../web/v170-browser-drafts.js'),canonical=require('../web/data/v170-canonical-collision-gate.js');
const master={entries:clone(require('../web/data/v170-master-baseline.js').entries)};
const rows=browser.records.map(d=>byId.get(d.selectionId)?.expectedWorkbookRow?clone(byId.get(d.selectionId).expectedWorkbookRow):({selectionId:d.selectionId,...clone(byId.get(d.selectionId)?.expectedSource||{}),status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,review:{...clone(d),draftReviewNote:d.reviewNote,reviewerApproved:false}}));
const risks=plans.filter(p=>p.expectedDraft.linguisticRisks.length).map(p=>({selectionId:p.selectionId,reasons:clone(p.expectedDraft.linguisticRisks)}));
const bindings={
 './v170-expansion-review-workbook.js':{prepare:()=>({batches:[{records:rows}]})},
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:risks})},
 './n4-source005-selection-batch003.js':source3,'./n4-source005-selection-batch004.js':source4,
 './v170-review-packets.js':{prepare:()=>({records:packets})},'./master-vocabulary.js':master,'./v170-master-baseline.js':master
};
function load(file,overrides={}){const module={exports:{}},full=path.join(__dirname,'..',file),bound={...bindings,...overrides};vm.runInNewContext(fs.readFileSync(full,'utf8'),{module,require:name=>Object.hasOwn(bound,name)?bound[name]:require(path.resolve(path.dirname(full),name))},{filename:full});return module.exports;}
const a=load('web/data/v170-ai-full-entry-assessment.js'),before=JSON.stringify({rows,packets,master,risks});
const report=a.prepare(11),coverage=a.coverage(),rec=i=>report.records[i];
assert.strictEqual(report.assessmentDate,'2026-10-24');
assert.strictEqual(report.assessedAgainstCommit,'3f0e37105796bc4ab18c7da387904c452fff0d37');
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:15,REJECT_CANDIDATE:10}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(coverage.proposedChangeSelectionIds.length,46);assert.strictEqual(coverage.correctionSelectionIds.length,6);
assert.strictEqual(coverage.boundPrefixEvidenceSelectionIds.join(','),"V170S005D000161,V170S005D000197,V170S005D000232,V170S005D000298,V170S005D000340");
assert.strictEqual(coverage.additionalMasterComparisonSelectionIds.length,51);assert.strictEqual(coverage.masterMeaningLimitationSelectionIds.length,26);
assert.strictEqual(a.validate(clone(report)).fullEntryAssessments,25);assert.strictEqual(a.validateCoverage(clone(coverage)).editorialDecisions,0);assert.throws(()=>a.prepare(21),/Unsupported/);
const prefix=rec(6).dimensions.japaneseExample.targetUsageEvidence;
assert.strictEqual(prefix.kind,'BOUND_PREFIX_IN_EXAMPLE');assert.strictEqual(prefix.sourcePos,'pref');assert.strictEqual(prefix.exampleJapaneseSegment,'各教室');assert.strictEqual(prefix.exampleKanaSegment,'かくきょうしつ');assert.strictEqual(prefix.standaloneEvidenceClaimed,false);
assert.strictEqual(rec(0).dimensions.collisions.authoredComparison.relationship,'RELATED_POLYSEMOUS_SENSES');assert.strictEqual(rec(0).original.draft.coreExampleJapanese,'窓を空けてください。');assert.strictEqual(rec(0).proposed.changes.coreExampleJapanese,'部屋を空けてください。');assert(rec(0).original.draft.linguisticRisks.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION'));
assert.strictEqual(rec(3).original.sourceKana,'と');assert.strictEqual(rec(3).original.draft.coreExampleKana,'そとに でてください。');assert.strictEqual(rec(3).dimensions.collisions.additionalMasterComparisons[0].masterSnapshot.kana,'そと');
const amended=rec(21),sourceComparison=amended.dimensions.collisions.additionalMasterComparisons[0];
assert.strictEqual(amended.original.sourceKana,'われる');assert.strictEqual(amended.proposed.kana,'やぶれる');assert.strictEqual(amended.proposed.existingReadingAmendment.appliedByThisAssessment,false);assert.strictEqual(amended.dimensions.collisions.evidence.sameKanaMasterIds.length,0);assert.strictEqual(sourceComparison.basis,'ORIGINAL_SOURCE_KANA');assert.strictEqual(sourceComparison.masterSnapshot.id,'V001166');assert.strictEqual(sourceComparison.masterLocaleLimitations[0].value,'待審：break; split');assert(amended.original.draft.linguisticRisks.includes('SOURCE_READING_CONFLICT'));
assert.strictEqual(report.records.filter(r=>r.original.draft.linguisticRisks.length).length,2);
assert.strictEqual(rec(7).proposed.changes.meanings['zh-TW'],'等級；地位');assert.strictEqual(rec(10).proposed.changes.meanings.en,'angle (geometry)');assert.strictEqual(rec(18).proposed.changes.coreExampleTranslations.en,'A farmer is wearing a traditional sun hat.');assert.strictEqual(rec(22).proposed.changes.meanings['zh-TW'],'口渴；渴望');
for(const r of report.records){assert.strictEqual(Object.keys(r.dimensions).length,11);assert.strictEqual(r.reviewerType,'AI');assert.strictEqual(r.reviewerId,'GPT-6');assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);assert.strictEqual(r.proposed.contentChangeApplied,false);assert.strictEqual(r.sourceSnapshot.review.sameKanaDecision,'PENDING');assert.strictEqual(r.sourceSnapshot.review.controlledPos,null);}
const data='./v170-ai-full-entry-assessment-data-011.js';function refuse(alter,pattern){const changed=clone(groups[10]);alter(changed);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:changed}).prepare(11),pattern);}
refuse(p=>delete p[6].targetUsageEvidence,/Missing bound prefix/);
for(const alter of [p=>p[6].targetUsageEvidence.standaloneEvidenceClaimed=true,p=>p[6].targetUsageEvidence.exampleJapaneseSegment='各',p=>p[6].targetUsageEvidence.exampleJapaneseSegment='教室各',p=>p[6].targetUsageEvidence.exampleKanaSegment='きょうしつかく',p=>p[6].targetUsageEvidence.sourcePos='suf',p=>p[6].targetUsageEvidence.dictionaryUrl='https://example.invalid',p=>p[6].proposedChanges.coreExampleKana='',p=>p[6].targetUsageEvidence.adjudicated=true])refuse(alter,/Invalid bound prefix usage/);
// A forged suffix analysis cannot authorize the prefix example, even with an inspected URL.
refuse(p=>{p[6].targetUsageEvidence.kind='BOUND_SUFFIX_IN_EXAMPLE';p[6].targetUsageEvidence.sourcePos='suf';},/Invalid bound suffix usage/);
refuse(p=>p[6].recommendation='REJECT_CANDIDATE',/Distinct or ambiguous homophones/);
for(const recommendation of ['AI_RECOMMEND_ACCEPT','AI_RECOMMEND_CORRECT'])refuse(p=>p[21].recommendation=recommendation,/Pending source-reading amendment/);
refuse(p=>p[21].additionalMasterComparisons[0].masterLocaleLimitations=[],/Additional Master locale evidence/);
refuse(p=>p[21].additionalMasterComparisons[0].basis='SAME_KANA',/Invalid additional Master/);
refuse(p=>{p[0].proposedChanges.coreExampleKana='まどを あけて ください。';p[0].expectedDraft.coreExampleKana='tampered';},/snapshot changed/);
for(const alter of [r=>r.records[6].dimensions.japaneseExample.targetUsageEvidence.standaloneEvidenceClaimed=true,r=>r.records[21].proposed.kana='われる',r=>r.records[21].dimensions.collisions.additionalMasterComparisons[0].masterLocaleLimitations=[],r=>r.records[0].original.draft.linguisticRisks=[]]){const changed=clone(report);alter(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
for(const field of ['boundPrefixEvidenceSelectionIds','existingReadingAmendmentSelectionIds','proposedChangeSelectionIds']){const changed=clone(coverage);changed[field]=[];assert.throws(()=>a.validateCoverage(changed),/changed or stale/);}
const limited=[...require('../web/data/v170-ai-duplicate-assessment-data'),...require('../web/data/v170-ai-reading-assessment-data'),...require('../web/data/v170-ai-priority-assessment-data')].map(p=>p.selectionId),fullIds=new Set(plans.map(p=>p.selectionId));
assert.strictEqual(limited.filter(id=>fullIds.has(id)).sort().join(','),'V170S005D000144,V170S005D000151,V170S005D000176,V170S005D000198,V170S005D000217,V170S005D000219,V170S005D000220,V170S005D000221,V170S005D000222,V170S005D000223,V170S005D000225,V170S005D000230,V170S005D000238,V170S005D000272,V170S005D000273,V170S005D000286,V170S005D000290,V170S005D000291,V170S005D000333,V170S005D000347,V170S005D000366,V170S005D000376,V170S005D000396');assert.strictEqual(new Set([...limited,...fullIds]).size,500);
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)},cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full11-'));
try{for(const [selector,count]of [['full-entry-11',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(a.prepare(10).assessmentDate,'2026-10-23');
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),before);
console.log('PASS: batch 11 binds prefix host evidence, original/amended readings, nine locale limitations and five unapplied proposals; 500 full-entry AI assessments, 500 distinct any-AI entries, zero editorial decisions');
