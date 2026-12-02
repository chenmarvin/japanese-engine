'use strict';
// Cited draft authorship, never independent linguistic review or approval.
const records=Object.freeze([
 {selectionId:'V170S005D000245',headword:'興業',kana:'こうぎょう',romaji:'kougyou',
  sourceMeanings:{en:'entertainment industry; show business','zh-TW':'娛樂事業；演藝業'},
  meanings:{en:'starting an enterprise; promoting industry','zh-TW':'興辦事業；振興產業'},
  exampleJapanese:'興業の歴史を調べました。',exampleKana:'こうぎょうの れきしを しらべました。',
  sourceTranslations:{en:'I researched the history of show business.','zh-TW':'我研究了演藝業的歷史。'},
  translations:{en:'I researched the history of industrial development.','zh-TW':'我研究了產業發展的歷史。'},
  citation:{url:'https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694',dictionary:'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',accessedOn:'2026-10-19'},
  rationale:'Select the primary enterprise/industry sense for this draft and align both translations. The dictionary also attests historical performance usage corresponding to 興行; it is not declared invalid.'},
 {selectionId:'V170S005D000402',headword:'次点',kana:'じてん',romaji:'jiten',
  sourceMeanings:{en:'runner-up; second place','zh-TW':'次名；第二順位'},
  meanings:{en:'next-highest score; highest-ranked unsuccessful candidate (election)','zh-TW':'次高分；最高票落選者（選舉）'},
  exampleJapanese:'選挙で次点となりました。',exampleKana:'せんきょで じてんと なりました。',
  sourceTranslations:{en:'They finished second in the election.','zh-TW':'他在選舉中名列第二。'},
  translations:{en:'They were the highest-ranked unsuccessful candidate in the election.','zh-TW':'他是選舉中得票最高的落選者。'},
  citation:{url:'https://kotobank.jp/word/%E6%AC%A1%E7%82%B9-521956',dictionary:'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',accessedOn:'2026-10-19'},
  rationale:'Distinguish the general next-highest-score sense from the electoral sense: the candidate immediately below the successful candidates is not necessarily second overall.'}
].map(record=>Object.freeze({...record,sourceMeanings:Object.freeze(record.sourceMeanings),
 meanings:Object.freeze(record.meanings),sourceTranslations:Object.freeze(record.sourceTranslations),
 translations:Object.freeze(record.translations),citation:Object.freeze(record.citation),
 status:'PROVISIONAL_AMENDMENT_PENDING_REVIEW',reviewerApproved:false,eligibleForPromotion:false})));
const byId=new Map(records.map(record=>[record.selectionId,record]));
function sameLocales(actual,expected){return actual&&actual.en===expected.en&&actual['zh-TW']===expected['zh-TW'];}
function applyToDraft(draft){
 const amendment=byId.get(draft.selectionId);
 if(!amendment)return Object.freeze(draft);
 if(draft.japanese!==amendment.headword||draft.kana!==amendment.kana||draft.romaji!==amendment.romaji||
    draft.coreExampleJapanese!==amendment.exampleJapanese||draft.coreExampleKana!==amendment.exampleKana||
    !sameLocales(draft.meanings,amendment.sourceMeanings)||!sameLocales(draft.coreExampleTranslations,amendment.sourceTranslations))
  throw new Error('Provisional sense amendment source/context mismatch: '+draft.selectionId);
 if(draft.status!=='Draft'||draft.eligibleForPromotion!==false||draft.romajiValidated!==false||
    draft.bilingualReviewed!==false||draft.coreExampleReviewed!==false)
  throw new Error('Sense amendments apply only to unapproved drafts');
 return Object.freeze({...draft,meanings:amendment.meanings,coreExampleTranslations:amendment.translations,
  reviewNote:draft.reviewNote+' Provisional sense amendment: '+amendment.rationale+
   ' Dictionary evidence ('+amendment.citation.accessedOn+'): '+amendment.citation.url+
   ' Independent editorial review remains pending.'});
}
module.exports=Object.freeze({records,applyToDraft,approvalImplied:false,promotionPerformed:false});
