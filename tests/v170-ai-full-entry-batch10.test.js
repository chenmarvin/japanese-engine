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
const report=a.prepare(10),coverage=a.coverage(),rec=i=>report.records[i];
assert.strictEqual(report.fullEntryAssessmentCount,25);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:17,REJECT_CANDIDATE:8}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(coverage.correctionSelectionIds.length,6);assert.strictEqual(coverage.proposedChangeSelectionIds.length,46);assert.strictEqual(coverage.peerComparisonSelectionIds.length,26);assert.strictEqual(coverage.additionalMasterComparisonSelectionIds.length,51);assert.strictEqual(coverage.masterMeaningLimitationSelectionIds.length,26);
assert.strictEqual(coverage.existingReadingAmendmentSelectionIds.join(','),"V170S005D000144,V170S005D000151,V170S005D000176,V170S005D000198,V170S005D000217,V170S005D000219,V170S005D000220,V170S005D000221,V170S005D000222,V170S005D000223,V170S005D000225,V170S005D000230,V170S005D000238,V170S005D000272,V170S005D000273,V170S005D000290,V170S005D000333,V170S005D000366");assert.strictEqual(coverage.counterUsageEvidenceSelectionIds.join(','),"V170S005D000145,V170S005D000287,V170S005D000348,V170S005D000390");
assert.strictEqual(a.validate(clone(report)).editorialDecisions,0);assert.strictEqual(a.validateCoverage(clone(coverage)).riskClosures,0);assert.throws(()=>a.prepare(21),/Unsupported/);
for(const [i,source,effective,masterId]of [[14,'あれ','われ','V000513'],[21,'かいじょう','かいてい','V000708']]){
 const r=rec(i),m=r.proposed.existingReadingAmendment,c=r.dimensions.collisions;
 assert.strictEqual(r.original.sourceKana,source);assert.strictEqual(r.sourceSnapshot.kana,source);assert.strictEqual(r.proposed.kana,effective);assert.strictEqual(c.evidence.kana,effective);
 assert.strictEqual(m.status,'PREEXISTING_CONTEXTUAL_AMENDMENT_NOT_EDITORIAL_ACCEPT');assert.strictEqual(m.sourceKana,source);assert.strictEqual(m.effectiveKana,effective);assert.strictEqual(m.appliedByThisAssessment,false);assert.strictEqual(m.sourcePreserved,true);
 assert.strictEqual(c.authoredComparison.relationship,'NO_CURRENT_SAME_KANA_MATCH');assert.strictEqual(c.authoredComparison.masterIds.length,0);assert.strictEqual(c.evidence.sameKanaMasterIds.length,0);
 const original=c.additionalMasterComparisons.find(x=>x.basis==='ORIGINAL_SOURCE_KANA');assert.strictEqual(original.masterSnapshot.id,masterId);assert.strictEqual(original.masterSnapshot.kana,source);assert.strictEqual(original.relationship,'DISTINCT_SELECTED_SENSES');assert.strictEqual(r.recommendation,'DEFER_FOR_EVIDENCE');assert(r.original.draft.linguisticRisks.includes('SOURCE_READING_CONFLICT'));
}
assert(rec(14).dimensions.japaneseExample.rationale.includes('does not demonstrate lexical first-person use'));
assert(rec(6).original.draft.linguisticRisks.includes('EXAMPLE_READING_REQUIRES_REVIEW'));assert(rec(6).original.draft.coreExampleKana.includes('えがかれて'));
assert.strictEqual(rec(23).dimensions.collisions.authoredComparison.relationship,'AMBIGUOUS_SOURCE_READING');assert.strictEqual(rec(23).original.sourceKana,'みな');assert(rec(23).original.draft.coreExampleKana.startsWith('みんな'));assert.strictEqual(rec(23).dimensions.collisions.authoredComparison.masterLocaleLimitations[0].value,'待審：everyone');
const unit=rec(15).dimensions.japaneseExample.targetUsageEvidence;assert.strictEqual(unit.kind,'COUNTER_IN_NUMERAL_EXAMPLE');assert.strictEqual(unit.sourcePos,'ctr');assert.strictEqual(unit.exampleJapaneseSegment,'十画');assert.strictEqual(unit.exampleKanaSegment,'じっかく');assert.strictEqual(unit.standaloneEvidenceClaimed,false);
assert.strictEqual(rec(24).original.sourceHeadword,rec(15).original.sourceHeadword);assert.strictEqual(rec(24).original.sourceKana,'え');assert.strictEqual(rec(15).original.sourceKana,'かく');assert.strictEqual(rec(24).recommendation,'REJECT_CANDIDATE');assert.strictEqual(rec(15).recommendation,'DEFER_FOR_EVIDENCE');
for(const [i,j]of [[9,11],[11,9],[10,12],[12,10]]){const peer=rec(i).dimensions.collisions.relatedProvisionalComparisons[0];assert.strictEqual(peer.selectionId,rec(j).selectionId);assert.strictEqual(peer.adjudicated,false);}
assert.strictEqual(rec(3).proposed.changes.coreExampleTranslations.en,'My grandfather likes old songs.');assert.strictEqual(rec(3).original.draft.coreExampleTranslations.en,'My grandfather likes old popular songs.');assert.strictEqual(rec(11).proposed.changes.meanings['zh-TW'],'過程');assert.strictEqual(rec(11).original.draft.meanings['zh-TW'],'過程；過程');assert.strictEqual(rec(15).proposed.changes.meanings.en,'stroke (of a character); stroke count');
assert.strictEqual(rec(4).dimensions.collisions.additionalMasterComparisons[0].masterSnapshot.id,'V000197');assert.strictEqual(rec(5).dimensions.collisions.authoredComparison.relationship,'RELATED_POLYSEMOUS_SENSES');assert.strictEqual(rec(5).dimensions.collisions.additionalMasterComparisons[0].masterSnapshot.id,'V000244');assert.strictEqual(rec(18).dimensions.collisions.additionalMasterComparisons[0].masterSnapshot.id,'V000706');
assert.strictEqual(report.records.filter(r=>r.original.draft.linguisticRisks.length).length,7);
for(const r of report.records){assert.strictEqual(Object.keys(r.dimensions).length,11);assert.strictEqual(r.reviewerType,'AI');assert.strictEqual(r.reviewerId,'GPT-6');assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);assert.strictEqual(r.proposed.contentChangeApplied,false);assert.strictEqual(r.sourceSnapshot.review.sameKanaDecision,'PENDING');assert.strictEqual(r.sourceSnapshot.review.controlledPos,null);}
const data='./v170-ai-full-entry-assessment-data-010.js';function refuse(alter,pattern){const changed=clone(groups[9]);alter(changed);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:changed}).prepare(10),pattern);}
for(const i of [14,21])for(const recommendation of ['AI_RECOMMEND_ACCEPT','AI_RECOMMEND_CORRECT'])refuse(p=>p[i].recommendation=recommendation,/Pending source-reading amendment/);
refuse(p=>{p[0].masterComparison.relationship='NO_CURRENT_SAME_KANA_MATCH';p[0].masterComparison.masterIds=[];p[0].relatedMasterSnapshots=[];},/Invalid authored Master/);
refuse(p=>p[14].masterComparison.relationship='DISTINCT_HOMOPHONE',/Invalid authored Master/);
refuse(p=>p[21].additionalMasterComparisons[0].basis='SAME_KANA',/Invalid additional Master/);
refuse(p=>p[14].additionalMasterComparisons[0].basis='DIFFERENT_KANA_SEMANTIC_OVERLAP',/Invalid additional Master/);
refuse(p=>{p[4].additionalMasterComparisons[0].basis='ORIGINAL_SOURCE_KANA';},/Invalid additional Master/);
for(const alter of [p=>p[15].targetUsageEvidence.standaloneEvidenceClaimed=true,p=>p[15].targetUsageEvidence.exampleJapaneseSegment='画',p=>{p[15].targetUsageEvidence.exampleJapaneseSegment='漢字画';p[15].proposedChanges.coreExampleJapanese='この漢字画です。';},p=>p[15].targetUsageEvidence.exampleKanaSegment='じっえ',p=>p[15].targetUsageEvidence.sourcePos='suf',p=>p[15].targetUsageEvidence.dictionaryUrl='https://example.invalid',p=>p[15].proposedChanges.coreExampleKana=''])refuse(alter,/Invalid counter usage/);
const related=master.entries.find(m=>m.id==='V000708'),saved=clone(related);related.meanings.en='revision';assert.throws(()=>a.prepare(10),/Additional Master snapshot changed/);Object.assign(related,saved);
const row=rows[239],old=clone(row);row.review.correctedKana='あれ';assert.throws(()=>a.prepare(10),/snapshot changed/);Object.assign(row,old);
for(const alter of [r=>r.records[14].proposed.kana='あれ',r=>r.records[21].proposed.existingReadingAmendment.appliedByThisAssessment=true,r=>r.records[15].dimensions.japaneseExample.targetUsageEvidence.standaloneEvidenceClaimed=true,r=>r.records[23].dimensions.collisions.authoredComparison.masterLocaleLimitations=[],r=>r.records[6].original.draft.linguisticRisks=[]]){const changed=clone(report);alter(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
for(const field of ['counterUsageEvidenceSelectionIds','existingReadingAmendmentSelectionIds','proposedChangeSelectionIds']){const changed=clone(coverage);changed[field]=[];assert.throws(()=>a.validateCoverage(changed),/changed or stale/);}
// The first two overlaps with earlier limited reading scopes must not be counted twice.
const limited=[...require('../web/data/v170-ai-duplicate-assessment-data'),...require('../web/data/v170-ai-reading-assessment-data'),...require('../web/data/v170-ai-priority-assessment-data')].map(p=>p.selectionId);
const fullIds=new Set(plans.map(p=>p.selectionId)),overlap=limited.filter(id=>fullIds.has(id)).sort();assert.strictEqual(limited.length,23);assert.strictEqual(overlap.join(','),"V170S005D000144,V170S005D000151,V170S005D000176,V170S005D000198,V170S005D000217,V170S005D000219,V170S005D000220,V170S005D000221,V170S005D000222,V170S005D000223,V170S005D000225,V170S005D000230,V170S005D000238,V170S005D000272,V170S005D000273,V170S005D000286,V170S005D000290,V170S005D000291,V170S005D000333,V170S005D000347,V170S005D000366,V170S005D000376,V170S005D000396");assert.strictEqual(new Set([...limited,...fullIds]).size,500);
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)};
const cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full10-'));
try{for(const [selector,count]of [['full-entry-10',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),before);
console.log('PASS: batch 10 preserves original/amended reading scopes, numeric counter evidence, seven pending flags and cross-scope overlap; 500 full-entry assessments, 500 distinct entries with any AI recommendation and zero editorial decisions');
