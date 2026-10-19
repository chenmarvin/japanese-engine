'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const amendments=require('../web/data/v170-provisional-sense-amendments.js');
const readings=require('../web/data/v170-provisional-reading-amendments.js');
const browser=require('../web/v170-browser-drafts.js');
const ui=require('../web/v170-study-ui.js');
assert.deepStrictEqual(amendments.records.map(row=>row.selectionId),['V170S005D000245','V170S005D000402']);
const clone=value=>JSON.parse(JSON.stringify(value));
const sources=[];
for(const amendment of amendments.records){
 const draft={selectionId:amendment.selectionId,sourceEntryId:'fixture-'+amendment.selectionId,
  japanese:amendment.headword,kana:amendment.kana,romaji:amendment.romaji,
  meanings:amendment.sourceMeanings,coreExampleJapanese:amendment.exampleJapanese,
  coreExampleKana:amendment.exampleKana,coreExampleTranslations:amendment.sourceTranslations,
  reviewNote:'Fixture only.',status:'Draft',eligibleForPromotion:false,
  romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:''};
 const before=JSON.stringify(draft),result=amendments.applyToDraft(draft);
 assert.strictEqual(JSON.stringify(draft),before);
 for(const key of ['selectionId','sourceEntryId','japanese','kana','romaji','coreExampleJapanese','coreExampleKana',
  'status','eligibleForPromotion','romajiValidated','bilingualReviewed','coreExampleReviewed','reviewerEvidence'])
  assert.strictEqual(result[key],draft[key]);
 assert.deepStrictEqual(result.meanings,amendment.meanings);
 assert.deepStrictEqual(result.coreExampleTranslations,amendment.translations);
 assert(Object.isFrozen(amendment)&&Object.isFrozen(amendment.sourceMeanings)&&Object.isFrozen(amendment.citation));
 assert(Object.isFrozen(result.meanings)&&Object.isFrozen(result.coreExampleTranslations));
 assert(result.reviewNote.includes(amendment.citation.url));
 assert(result.reviewNote.includes('Independent editorial review remains pending'));
 const preview=browser.records.find(row=>row.selectionId===draft.selectionId);
 assert.deepStrictEqual(preview.meanings,result.meanings);
 assert.deepStrictEqual(preview.coreExampleTranslations,result.coreExampleTranslations);
 assert(preview.linguisticRisks.includes('MEANING_REQUIRES_REVIEW'));
 for(const locale of ['en','zh-TW','bi']){
  const notice=ui.reviewNotice(preview,locale);
  if(locale!=='zh-TW')assert(notice.includes('meaning and translation need verification'));
  if(locale!=='en')assert(notice.includes('詞義與翻譯尚待核對'));
  assert(ui.renderRow(preview,locale).includes(notice));
 }
 for(const key of ['japanese','kana','romaji','coreExampleJapanese','coreExampleKana'])
  assert.throws(()=>amendments.applyToDraft({...draft,[key]:'changed'}),/source\/context mismatch/);
 for(const key of ['meanings','coreExampleTranslations'])for(const locale of ['en','zh-TW'])
  assert.throws(()=>amendments.applyToDraft({...draft,[key]:{...draft[key],[locale]:'changed'}}),/source\/context mismatch/);
 for(const [key,value] of [['status','Reviewed'],['eligibleForPromotion',true],['romajiValidated',true],
  ['bilingualReviewed',true],['coreExampleReviewed',true]])
  assert.throws(()=>amendments.applyToDraft({...draft,[key]:value}),/unapproved drafts/);
 sources.push({selectionId:draft.selectionId,sourceEntryId:draft.sourceEntryId,sourceRef:'Source005:'+draft.sourceEntryId,japanese:draft.japanese,kana:draft.kana,
  status:'PROVISIONAL_CONTENT_PENDING_REVIEW',review:result});
}
assert(amendments.records[0].rationale.includes('historical performance usage'));
assert(!amendments.records[1].translations.en.includes('second'));
assert.strictEqual(amendments.promotionPerformed,false);
assert.strictEqual(amendments.approvalImplied,false);
function load(filename,bindings){
 const file=path.join(__dirname,'../web/data',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>
  Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const byReading=new Map(readings.records.map(row=>[row.selectionId,row]));
const bySense=new Map(amendments.records.map(row=>[row.selectionId,row]));
const packets=browser.records.map(row=>({selectionId:row.selectionId,source:{entryId:'fixture-'+row.selectionId,
 japanese:byReading.get(row.selectionId)?.sourceHeadword||row.canonicalHeadword,
 kana:byReading.get(row.selectionId)?.sourceKana||bySense.get(row.selectionId)?.kana||'fixture-reading',posEvidence:['noun']}}));
// Draft set 018 also retains fallback entries beyond the allocated main 500.
// Their process-local source placeholders are not reviewer evidence.
for(let number=405;number<=430;number++){
 const id='V170S005D'+String(number).padStart(6,'0');
 if(!packets.some(row=>row.selectionId===id))packets.push({selectionId:id,source:{
  entryId:'fixture-'+id,japanese:'fallback fixture',kana:'fixture-reading',posEvidence:['noun']}});
}
for(const name of ['v170-discovery-lexical-drafts-012.js','v170-discovery-lexical-drafts-018.js']){
 const authored=load(name,{'./v170-review-packets.js':{prepare:()=>({records:packets})}});
 const result=authored.records.find(row=>bySense.has(row.selectionId));
 const preview=browser.records.find(row=>row.selectionId===result.selectionId);
 assert.strictEqual(JSON.stringify(result.meanings),JSON.stringify(preview.meanings));
 assert.strictEqual(JSON.stringify(result.coreExampleTranslations),JSON.stringify(preview.coreExampleTranslations));
 assert.strictEqual(result.reviewNote,preview.reviewNote);
 assert.strictEqual(result.bilingualReviewed,false);
 assert.strictEqual(result.eligibleForPromotion,false);
}
const workbook={prepare:()=>({batches:[{records:sources}]})};
const triage=load('v170-linguistic-risk-triage.js',{'./v170-expansion-review-workbook.js':workbook});
assert.strictEqual(triage.prepare().flaggedCount,2);
assert(triage.prepare().records.every(row=>row.reasons.includes('MEANING_REQUIRES_REVIEW')));
const resolution=load('v170-linguistic-risk-resolution.js',{'./v170-linguistic-risk-triage.js':triage});
assert.strictEqual(resolution.assess().resolved,0);
const risk=triage.prepare().records[0];
const fixture={selectionId:risk.selectionId,sourceHeadword:risk.japanese,sourceKana:risk.kana,
 disposition:'VERIFIED_AS_IS',reviewerId:'fixture-only',reviewDate:'2026-10-19',
 sourceCitation:'Fixture only',evidence:'Fixture only',resolvedReasons:[...risk.reasons],
 sourceMeanings:risk.meanings,sourceExampleTranslations:risk.coreExampleTranslations};
assert.strictEqual(resolution.assess([fixture]).resolved,1);
assert.throws(()=>resolution.assess([{...fixture,resolvedReasons:[]}]),/All flagged/);
assert.throws(()=>resolution.assess([{...fixture,evidence:''}]),/evidence required/);
const queue=load('v170-linguistic-risk-review-queue.js',{
 './v170-expansion-review-workbook.js':workbook,'./v170-linguistic-risk-triage.js':triage,
 './v170-linguistic-risk-resolution.js':resolution
});
assert(queue.prepare().batches[0].records.every(row=>row.reviewActions.some(action=>action.includes('both meanings/translations'))));
console.log('PASS: cited bilingual sense amendments bind original content, preserve source readings and require independent meaning review');

for(const field of ['sourceMeanings','sourceExampleTranslations'])for(const locale of ['en','zh-TW']){
 assert.throws(()=>resolution.assess([{...fixture,[field]:{...fixture[field],[locale]:'stale'}}]),/meaning source snapshot mismatch/);
 assert.throws(()=>resolution.assess([{...fixture,[field]:undefined}]),/meaning source snapshot mismatch/);
}

const handoff=load('v170-linguistic-review-handoff.js',{
 './v170-linguistic-risk-review-queue.js':queue,'./v170-linguistic-risk-resolution.js':resolution});
const dossier=handoff.prepare();
const editable=clone(dossier.batches[0].records[0]);
editable.review={...editable.review,disposition:'VERIFIED_AS_IS',reviewerId:'fixture-only',
 reviewDate:'2026-10-19',sourceCitation:'Fixture only',evidence:'Fixture only',resolvedReasons:[...editable.flaggedReasons]};
const imported=handoff.importReviewed(dossier,[editable]).resolutions[0];
assert.strictEqual(JSON.stringify(imported.sourceMeanings),JSON.stringify(editable.draftMeanings));
assert(Object.isFrozen(imported.sourceMeanings)&&Object.isFrozen(imported.sourceExampleTranslations));
assert.strictEqual(JSON.stringify(imported.sourceExampleTranslations),JSON.stringify(editable.draftExampleTranslations));
const source=sources.find(row=>row.selectionId===imported.selectionId);
const originalReview=source.review;
source.review={...originalReview,meanings:{...originalReview.meanings,en:'Changed after import'}};
assert.throws(()=>resolution.assess([imported]),/meaning source snapshot mismatch/);
source.review=originalReview;
const proposal={selectionId:source.selectionId,sourceEntryId:source.sourceEntryId,japanese:source.japanese,
 kana:source.kana,reviewSourceRef:source.sourceRef,meanings:source.review.meanings,
 coreExampleTranslations:source.review.coreExampleTranslations,coreExampleJapanese:source.review.coreExampleJapanese,
 coreExampleKana:source.review.coreExampleKana};
assert.strictEqual(queue.prepare([imported],25,[proposal]).resolved,1);
for(const key of ['meanings','coreExampleTranslations'])for(const locale of ['en','zh-TW'])
 assert.strictEqual(queue.prepare([imported],25,[{...proposal,[key]:{...proposal[key],[locale]:'Unreviewed change'}}]).resolved,0);
console.log('PASS: imported meaning snapshots reject later draft changes and changed proposed meanings/translations in both locales');
