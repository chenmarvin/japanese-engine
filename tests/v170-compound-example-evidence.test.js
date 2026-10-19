'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const surface=require('../web/data/v170-core-example-surface-evidence.js');
const browser=require('../web/v170-browser-drafts.js');
const cases=[
 ['V170S005D000256','虚','そら','虚偽'],
 ['V170S005D000261','公','きみ','公園'],
 ['V170S005D000286','詞','ことば','歌詞']
];
function row(id,japanese,kana,example){return {selectionId:id,japanese,kana,review:{coreExampleJapanese:example}};}
for(const [id,word,kana,compound] of cases){
 const example=browser.records.find(record=>record.selectionId===id).coreExampleJapanese;
 const input=row(id,word,kana,example);
 assert.strictEqual(surface.evidence(input).kind,'COMPOUND_ONLY_REQUIRES_REVIEW');
 assert.strictEqual(surface.hasHeadwordEvidence(input),false);
 assert.strictEqual(surface.compoundOnly({...input,selectionId:'OTHER'}),true,'Cannot bypass with a different selection ID');
 assert.strictEqual(surface.compoundOnly(row(id,word,kana,compound+'と'+compound)),true);
 for(const sentence of [word+'と'+compound,compound+'と'+word])
  assert.strictEqual(surface.compoundOnly(row(id,word,kana,sentence)),false,'Separate target occurrence remains visible');
 assert.strictEqual(surface.compoundOnly(row(id,word,'different reading',example)),false,'Do not adjudicate a different lexeme');
}
for(const input of [row('FAMILY','家','け','田中家の皆さんが集まりました。'),
 row('COUNTER','個','こ','三個ください。'),row('HONORIFIC','客','きゃく','お客さんが来ました。')]){
 assert.strictEqual(surface.compoundOnly(input),false);
 assert.strictEqual(surface.hasHeadwordEvidence(input),true);
}
for(const input of [null,{},row('EMPTY','','','')])assert.strictEqual(surface.compoundOnly(input),false);
assert(Object.isFrozen(surface.compoundCases)&&surface.compoundCases.every(Object.isFrozen));
function load(filename,bindings){
 const file=path.join(__dirname,'../web/data',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>
  Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const workbookRows=[];
for(const [id,japanese,kana] of cases){
 const preview=browser.records.find(record=>record.selectionId===id);
 const source={selectionId:id,sourceEntryId:'fixture-'+id,japanese,kana,controlledPos:'N',
  sameKanaMasterIds:[],exactMasterCollision:false};
 const reserve=load('v170-lexical-quality-gate.js',{'./v170-source005-review-queue.js':{records:[source]}});
 const staged=load('v170-staged-review-workflow.js',{
  './v170-source005-review-staging.js':{stage:()=>({records:[source]})},
  './v170-lexical-quality-gate.js':{evaluate:()=>({eligible:false,blockers:[]})}
 });
 const proposal={...source,canonicalHeadword:japanese,curriculumDecision:'ACCEPT',
  orthographicDecision:'REVIEWED_CANONICAL',registerDecision:'REVIEWED_APPROPRIATE',
  status:'Reviewed',confidence:'High',romaji:preview.romaji,romajiValidated:true,baseForm:japanese,
  meanings:preview.meanings,bilingualReviewed:true,reviewNote:'Fixture only',reviewerEvidence:'Fixture only',
  reviewerId:'fixture-only',reviewDate:'2026-10-19',reviewSourceRef:'Source005:'+source.sourceEntryId,
  exampleReviewEvidence:'Fixture only',coreExampleJapanese:preview.coreExampleJapanese,
  coreExampleKana:preview.coreExampleKana,coreExampleTranslations:preview.coreExampleTranslations,coreExampleReviewed:true};
 for(const [gate,decision] of [[reserve,'DISTINCT_LEXEME_REVIEWED'],[staged,'REVIEWED_DISTINCT']]){
  const inspect=value=>gate===reserve?gate.evaluate(value):gate.assess([value]).results[0];
  const input={...proposal,sameKanaDecision:decision};
  assert(inspect(input).blockers.includes('CORE_EXAMPLE_LEXEME_MISMATCH'));
  assert(!inspect({...input,coreExampleJapanese:japanese+'です。'}).blockers.includes('CORE_EXAMPLE_LEXEME_MISMATCH'));
 }
 const promotion=load('v170-controlled-promotion-review.js',{
  './v170-source005-review-queue.js':{records:[source]},
  './v170-source005-review-staging.js':{stage:()=>({records:[]})},
  './v170-lexical-quality-gate.js':reserve,'./v170-staged-review-workflow.js':staged,
  './v170-linguistic-risk-triage.js':{prepare:()=>({records:[]})},
  './v170-linguistic-risk-resolution.js':{assess:()=>({resolvedIds:[]})}
 });
 const reviewSource={...source,sourceRef:proposal.reviewSourceRef};
 const decision={selectionId:id,sourceRef:reviewSource.sourceRef,decision:'ACCEPT',
  reviewerId:'fixture-only',reviewDate:'2026-10-19',evidence:'Fixture only'};
 const readiness=promotion.assess({batches:[{records:[reviewSource]}]},[decision],
  [{...proposal,sameKanaDecision:'DISTINCT_LEXEME_REVIEWED'}]);
 assert.strictEqual(readiness.eligible,0);
 assert(readiness.results[0].blockers.includes('CORE_EXAMPLE_LEXEME_MISMATCH'));
 assert.strictEqual(readiness.promotionPerformed,false);
 workbookRows.push({...source,sourceRef:proposal.reviewSourceRef,status:'PROVISIONAL_CONTENT_PENDING_REVIEW',
  review:{...proposal,draftReviewNote:'Fixture only'}});
}
const workbook={prepare:()=>({batches:[{records:workbookRows}]})};
const triage=load('v170-linguistic-risk-triage.js',{'./v170-expansion-review-workbook.js':workbook});
const risks=triage.prepare();
assert.strictEqual(risks.flaggedCount,3);
assert(risks.records.every(record=>record.reasons.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION')));
assert(risks.records.find(record=>record.selectionId==='V170S005D000286').reasons.includes('SOURCE_READING_CONFLICT'));
const editorial=load('v170-editorial-issue-register.js',{'./v170-expansion-review-workbook.js':workbook});
assert(editorial.audit().findings.every(record=>record.flags.includes('CORE_EXAMPLE_LEXEME_MISMATCH')));
for(const [id] of cases)assert(browser.records.find(record=>record.selectionId===id).linguisticRisks.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION'));
assert.strictEqual(risks.promotionPerformed,false);
console.log('PASS: compound-only kanji cannot establish target-lexeme evidence or bypass lexical gates; valid suffix, counter and honorific uses remain supported');
const reconciliation=load('v170-expansion-review-reconciliation.js',{'./v170-expansion-review-workbook.js':workbook});
const submissions=workbookRows.map(source=>({...source.review,selectionId:source.selectionId,
 sourceEntryId:source.sourceEntryId,japanese:source.japanese,kana:source.kana,
 sourceRef:source.sourceRef,reviewerApproved:true}));
const reconciled=reconciliation.reconcile(submissions);
assert.strictEqual(reconciled.readyCount,0);
assert.strictEqual(reconciled.blockerCounts.CORE_EXAMPLE_REVIEW_REQUIRED,3);
assert.strictEqual(reconciled.rows.length,3);
assert.strictEqual(reconciled.promotionPerformed,false);
console.log('PASS: editorial submission reconciliation also blocks all three compound-only examples');
