'use strict';
const workbook=require('./v170-expansion-review-workbook.js');
function list(){return Object.freeze(workbook.prepare().batches.flatMap(b=>b.records).map(r=>Object.freeze({selectionId:r.selectionId,sourceEntryId:r.sourceEntryId,japanese:r.japanese,kana:r.kana,romaji:r.review.romaji,meanings:r.review.meanings,example:Object.freeze({japanese:r.review.coreExampleJapanese,kana:r.review.coreExampleKana,translations:r.review.coreExampleTranslations}),helpTopics:Object.freeze([]),reviewStatus:'DRAFT_NOT_APPROVED',eligibleForPromotion:false})));}
function get(selectionId){return list().find(r=>r.selectionId===selectionId)||null;}
module.exports=Object.freeze({list,get});
