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
const report=a.prepare(9),coverage=a.coverage(),rec=i=>report.records[i];
assert.strictEqual(report.fullEntryAssessmentCount,25);
assert.strictEqual(JSON.stringify(report.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:13,REJECT_CANDIDATE:12}));
assert.strictEqual(coverage.fullEntryAssessmentCount,500);assert.strictEqual(coverage.entriesWithoutFullEntryAssessment,0);
assert.strictEqual(JSON.stringify(coverage.recommendationCounts),JSON.stringify({AI_RECOMMEND_ACCEPT:80,AI_RECOMMEND_CORRECT:6,DEFER_FOR_EVIDENCE:221,REJECT_CANDIDATE:193}));
assert.strictEqual(coverage.correctionSelectionIds.length,6);assert.strictEqual(coverage.proposedChangeSelectionIds.length,46);
assert.strictEqual(coverage.peerComparisonSelectionIds.length,26);assert.strictEqual(coverage.additionalMasterComparisonSelectionIds.length,51);assert.strictEqual(coverage.masterMeaningLimitationSelectionIds.length,26);
assert.strictEqual(coverage.boundSuffixEvidenceSelectionIds.join(','),'V170S005D000128');assert.strictEqual(coverage.searchOnlyFormSelectionIds.join(','),"V170S005D000126,V170S005D000192,V170S005D000195,V170S005D000208,V170S005D000240,V170S005D000243,V170S005D000278,V170S005D000280,V170S005D000283,V170S005D000285,V170S005D000306,V170S005D000316,V170S005D000328,V170S005D000341,V170S005D000342,V170S005D000343,V170S005D000350");
assert.strictEqual(a.validate(clone(report)).editorialDecisions,0);assert.strictEqual(a.validateCoverage(clone(coverage)).riskClosures,0);assert.throws(()=>a.prepare(21),/Unsupported/);
assert.strictEqual(rec(15).dimensions.collisions.authoredComparison.relationship,'RELATED_DOMAIN_SENSES');assert.strictEqual(rec(15).recommendation,'DEFER_FOR_EVIDENCE');
const noun=rec(22),suffix=rec(23),usage=suffix.dimensions.japaneseExample.targetUsageEvidence;
assert.strictEqual(noun.dimensions.collisions.authoredComparison.relationship,'RELATED_POLYSEMOUS_SENSES');
assert.strictEqual(noun.original.sourceHeadword,suffix.original.sourceHeadword);assert.strictEqual(noun.original.sourceKana,'うち');assert.strictEqual(suffix.original.sourceKana,'け');
for(const r of [noun,suffix]){assert.strictEqual(r.recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(r.dimensions.collisions.additionalMasterComparisons[0].masterSnapshot.id,'V000041');assert.strictEqual(r.dimensions.collisions.additionalMasterComparisons[0].masterSnapshot.kana,'いえ');const peer=r.dimensions.collisions.relatedProvisionalComparisons[0];assert.strictEqual(peer.selectionId,r===noun?suffix.selectionId:noun.selectionId);assert.strictEqual(peer.adjudicated,false);}
assert.strictEqual(usage.kind,'BOUND_SUFFIX_IN_EXAMPLE');assert.strictEqual(usage.sourcePos,'suf');assert.strictEqual(usage.exampleJapaneseSegment,'田中家');assert.strictEqual(usage.exampleKanaSegment,'たなかけ');assert.strictEqual(usage.standaloneEvidenceClaimed,false);assert.strictEqual(usage.adjudicated,false);
const display=rec(21).dimensions.orthographyPos.headwordDisplayEvidence;
assert.strictEqual(display.tag,'sK');assert.strictEqual(display.sourceForm,'奇怪しい');assert.strictEqual(display.status,'SEARCH_ONLY_KANJI_FORM');assert.strictEqual(display.regularDisplayRecommended,false);assert.strictEqual(display.sourceEntryId,rec(21).sourceSnapshot.sourceEntryId);assert.strictEqual(display.adjudicated,false);
assert(rec(21).citations.some(c=>c.type==='DICTIONARY_DOCUMENTATION'&&c.url===display.documentationUrl&&c.verifiedOn));
assert.strictEqual(rec(0).recommendation,'DEFER_FOR_EVIDENCE');assert.strictEqual(rec(0).original.draft.coreExampleTranslations['zh-TW'],'祖母吟詠了一首春天的詩。');assert.strictEqual(rec(0).proposed.changes.coreExampleTranslations['zh-TW'],'祖母作了一首關於春天的詩。');
assert.strictEqual(rec(9).original.draft.coreExampleJapanese,'扉を強く圧しました。');assert.strictEqual(rec(9).proposed.changes.coreExampleJapanese,'扉を強く押しました。');assert.strictEqual(rec(21).proposed.changes.coreExampleJapanese,'その話はおかしいです。');
for(const i of [0,9,21]){assert(coverage.proposedChangeSelectionIds.includes(rec(i).selectionId));assert(!coverage.correctionSelectionIds.includes(rec(i).selectionId));assert.strictEqual(rec(i).proposed.contentChangeApplied,false);}
for(const [i,k]of [[0,'よむ'],[1,'えき'],[4,'その'],[13,'さがる'],[17,'いつ'],[19,'どちら'],[22,'うち'],[23,'け']]){assert.strictEqual(rec(i).original.sourceKana,k);assert.strictEqual(rec(i).proposed.kana,k);}
assert(rec(4).original.draft.coreExampleKana.startsWith('その そのには'));assert.strictEqual(report.records.filter(r=>r.original.draft.linguisticRisks.length).length,7);
for(const r of report.records){assert.strictEqual(Object.keys(r.dimensions).length,11);assert.strictEqual(r.reviewerType,'AI');assert.strictEqual(r.reviewerId,'GPT-6');assert.strictEqual(r.reviewerApproved,false);assert.strictEqual(r.eligibleForPromotion,false);assert.strictEqual(r.sourceSnapshot.review.sameKanaDecision,'PENDING');assert.strictEqual(r.sourceSnapshot.review.controlledPos,null);}
const data='./v170-ai-full-entry-assessment-data-009.js';function refuse(alter,pattern){const changed=clone(groups[8]);alter(changed);assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:changed}).prepare(9),pattern);}
refuse(p=>delete p[23].targetUsageEvidence,/Missing bound suffix/);
for(const alter of [p=>p[23].targetUsageEvidence.standaloneEvidenceClaimed=true,p=>p[23].targetUsageEvidence.adjudicated=true,p=>p[23].targetUsageEvidence.exampleJapaneseSegment='家',p=>p[23].targetUsageEvidence.exampleKanaSegment='たなかいえ',p=>p[23].targetUsageEvidence.sourcePos='n',p=>p[23].targetUsageEvidence.sourceKana='うち',p=>p[23].targetUsageEvidence.dictionaryUrl='https://example.invalid/not-inspected',p=>p[23].proposedChanges.coreExampleJapanese='毛が落ちました。',p=>p[23].proposedChanges.coreExampleJapanese='',p=>p[23].proposedChanges.coreExampleKana=null])refuse(alter,/Invalid bound suffix/);
for(const alter of [p=>p[21].headwordDisplayEvidence.regularDisplayRecommended=true,p=>p[21].headwordDisplayEvidence.adjudicated=true,p=>p[21].headwordDisplayEvidence.tag='rK',p=>p[21].headwordDisplayEvidence.sourceEntryId='different',p=>p[21].headwordDisplayEvidence.sourceForm='可笑しい',p=>p[21].headwordDisplayEvidence.documentationUrl='https://example.invalid',p=>p[21].citations.find(c=>c.type==='DICTIONARY_DOCUMENTATION').verifiedOn=null])refuse(alter,/Invalid search-only/);
// Isolate form-status and suffix safeguards from earlier collision/peer guards.
const clearFor=(headword,kana)=>({inspect:x=>x.canonicalHeadword===headword&&x.kana===kana?{...canonical.inspect(x),blockers:[]}:canonical.inspect(x)});
const promoted=clone(groups[8]);promoted[21].recommendation='AI_RECOMMEND_ACCEPT';promoted[21].expectedCollision.blockers=[];assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:promoted,'./v170-canonical-collision-gate.js':clearFor('奇怪しい','おかしい')}).prepare(9),/Search-only form evidence cannot approve/);
const suffixPromoted=clone(groups[8]);suffixPromoted[23].recommendation='AI_RECOMMEND_ACCEPT';suffixPromoted[23].expectedCollision.blockers=[];delete suffixPromoted[23].additionalMasterComparisons;delete suffixPromoted[23].provisionalPeerComparisons;assert.throws(()=>load('web/data/v170-ai-full-entry-assessment.js',{[data]:suffixPromoted,'./v170-canonical-collision-gate.js':clearFor('家','け')}).prepare(9),/Bound suffix placement remains pending/);
for(const i of [0,4,8,15,22,23])refuse(p=>p[i].recommendation='REJECT_CANDIDATE',/homophones require adjudication/);
const related=master.entries.find(m=>m.id==='V000041'),saved=clone(related);related.meanings.en='a suffix only';assert.throws(()=>a.prepare(9),/Additional Master snapshot changed/);Object.assign(related,saved);
const row=rows[223],old=clone(row);row.review.sameKanaDecision='ACCEPT';assert.throws(()=>a.prepare(9),/peer snapshot|snapshot changed/);Object.assign(row,old);
for(const alter of [r=>r.records[23].dimensions.japaneseExample.targetUsageEvidence.standaloneEvidenceClaimed=true,r=>r.records[21].dimensions.orthographyPos.headwordDisplayEvidence.regularDisplayRecommended=true,r=>r.records[9].proposed.contentChangeApplied=true,r=>r.records[13].proposed.kana='くだる',r=>r.records[23].reviewerType='HUMAN',r=>r.records[0].original.draft.linguisticRisks=[]]){const changed=clone(report);alter(changed);assert.throws(()=>a.validate(changed),/changed or stale/);}
for(const field of ['boundSuffixEvidenceSelectionIds','searchOnlyFormSelectionIds','proposedChangeSelectionIds','peerComparisonSelectionIds','additionalMasterComparisonSelectionIds']){const changed=clone(coverage);changed[field]=[];assert.throws(()=>a.validateCoverage(changed),/changed or stale/);}
const api={prepareFullEntry:a.prepare,fullEntryCoverage:a.coverage,validate:r=>r.schema==='V170-AI-FULL-ENTRY-COVERAGE-1'?a.validateCoverage(r):a.validate(r)};
const cli=load('scripts/v170-export-ai-assessment.js',{fs,'../web/data/v170-ai-editorial-assessment.js':api}),dir=fs.mkdtempSync(path.join(os.tmpdir(),'v170-full9-'));
try{for(const [selector,count]of [['full-entry-9',25],['full-entry-coverage',500]]){const file=path.join(dir,selector+'.json');assert.strictEqual(cli.exportAssessment(file,selector).recommendations,count);api.validate(JSON.parse(fs.readFileSync(file,'utf8')));assert.throws(()=>cli.exportAssessment(file,selector),/EEXIST/);}}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.strictEqual(JSON.stringify({rows,packets,master,risks}),before);
console.log('PASS: batch 9 distinguishes bound suffix evidence, search-only form status, domain/household relationships and seven pending flags; 250 full-entry AI assessments with fifteen unapplied proposals and no editorial decisions');
