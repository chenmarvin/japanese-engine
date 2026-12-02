'use strict';
// Read-only, explicitly provisional study preview. Never promotes drafts.
const workbook=require('./v170-expansion-review-workbook.js');
const help=require('../help-topics.js');
const topicKeys=Object.freeze({
 'N4S005B004R040':['lexicalRegister','honorificO'],
 'N4S005B004R051':['roughSecondPerson'],
 'N4S005B004R054':['familyTerms'],
 'N4S005B004R070':['transitivityShift','stateGaAndActionWo'],
 'N4S005B004R099':['transitivityShift','dictionaryFormNominalization'],
 'N4S005B004R101':['lexicalPassiveMeaning','stateGaAndActionWo'],
 'N4S005B004R102':['teiruResultState'],
 'N4S005B004R084':['colloquialVerbs'],
 'N4S005B004R068':['colloquialVerbs'],
 'N4S005B004R100':['colloquialVerbs','verbTeShimau'],
 'N4S005B004R148':['adjectiveMultipleSenses'],
 'N4S005B004R153':['adjectiveMultipleSenses'],
 'N4S005B004R165':['colloquialYabai'],
 'N4S005B004R156':['adjectiveOrthography'],
 'N4S005B004R129':['suruIrregularCompounds'],
 'N4S005B004R133':['suruIrregularCompounds'],
 'N4S005B004R136':['suruIrregularCompounds'],
 'N4S005B004R112':['intransitiveOverflow','stateGaAndActionWo'],
 'N4S005B004R166':['naAdjectiveAttributiveN4Examples'],
 'N4S005B004R167':['naAdjectiveAttributiveN4Examples'],
 'N4S005B004R109':['aspectBefore']
});
function list(){
 return Object.freeze(workbook.prepare().batches.flatMap(b=>b.records).map(r=>{
  const topics=(topicKeys[r.selectionId]||[]).map(key=>{
   const t=help.getByKey(key);
   if(!t)throw new Error('Missing controlled Help key '+key);
   return Object.freeze({id:t.id,key:t.key,titleEn:t.titleEn,titleZhTW:t.titleZhTW});
  });
  return Object.freeze({
   selectionId:r.selectionId,sourceEntryId:r.sourceEntryId,
   japanese:r.japanese,kana:r.kana,romaji:r.review.romaji,
   meanings:r.review.meanings,
   example:Object.freeze({japanese:r.review.coreExampleJapanese,kana:r.review.coreExampleKana,translations:r.review.coreExampleTranslations}),
   helpTopics:Object.freeze(topics),
   reviewStatus:'DRAFT_NOT_APPROVED',eligibleForPromotion:false
  });
 }));
}
function get(selectionId){return list().find(r=>r.selectionId===selectionId)||null;}
module.exports=Object.freeze({list,get});
