'use strict';
// Owner-directed expansion (2026-11-04) from five to ten priority cases. The original five stay in
// v170-ai-priority-docket.js unchanged; these five are the hardest remaining DEFER cases among the
// 63 risk-flagged entries, chosen to cover each risk type the original five do not.
// Selection is a work-queue decision only: no assessment, evidence, decision or promotion.
const ORIGINAL=Object.freeze(['V170S005D000286','V170S005D000291','V170S005D000347','V170S005D000376','V170S005D000396']);
const CASES=Object.freeze([
 {selectionId:'V170S005D000151',sourceRef:'Source005:1201040',sourceHeadword:'改定',sourceKana:'かいじょう',currentKana:'かいてい',risks:['SOURCE_READING_CONFLICT'],
  selectionReason:'Source kana かいじょう conflicts with the drafted reading かいてい; the only flagged case where the draft already substitutes a different reading.',
  openQuestion:'Does Source005 license 改定 at all under かいじょう, or should the entry be re-sourced to the standard かいてい record?'},
 {selectionId:'V170S005D000245',sourceRef:'Source005:1238240',sourceHeadword:'興業',sourceKana:'こうぎょう',currentKana:'こうぎょう',risks:['MEANING_REQUIRES_REVIEW'],
  selectionReason:'One of two MEANING_REQUIRES_REVIEW entries; same-kana 工業 (industry) is the common word, so sense and slot value are both open.',
  openQuestion:'Which sense (founding an enterprise vs promoting industry) is selected, and does 興業 justify an N4-range slot beside 工業?'},
 {selectionId:'V170S005D000256',sourceRef:'Source005:1245290',sourceHeadword:'虚',sourceKana:'そら',currentKana:'そら',risks:['HEADWORD_SURFACE_REQUIRES_INSPECTION'],
  selectionReason:'Compound-only example (虚偽／きょぎ) never shows 虚／そら; unusual writing of そら.',
  openQuestion:'Is standalone 虚／そら attested enough for learners, and what example would show it without a compound?'},
 {selectionId:'V170S005D000261',sourceRef:'Source005:1247250',sourceHeadword:'公',sourceKana:'きみ',currentKana:'きみ',risks:['HEADWORD_SURFACE_REQUIRES_INSPECTION'],
  selectionReason:'Compound-only example (公園／こうえん) never shows 公／きみ; literary pronoun reading.',
  openQuestion:'Is 公／きみ a suitable learner entry at all, given ordinary 君 and おおやけ, and if so with what example?'},
 {selectionId:'V170S005D000402',sourceRef:'Source005:1316740',sourceHeadword:'次点',sourceKana:'じてん',currentKana:'じてん',risks:['MEANING_REQUIRES_REVIEW'],
  selectionReason:'Second MEANING_REQUIRES_REVIEW entry; drafted electoral sense is a pre-existing amendment, and same-kana 辞典 is far more frequent.',
  openQuestion:'Is the runner-up / highest unsuccessful candidate sense correctly glossed in English and zh-TW, and is the word worth a slot?'}
].map(c=>Object.freeze({...c,risks:Object.freeze(c.risks),addedOn:'2026-11-04',status:'DEFER_FOR_EVIDENCE',editorialDecision:'PENDING'})));
const ALL=Object.freeze([...ORIGINAL,...CASES.map(c=>c.selectionId)]);
// Fails closed if a case's live packet record no longer matches what was selected.
function validate(records){
 const byId=new Map(records.map(r=>[r.selectionId,r]));
 for(const c of CASES){
  const r=byId.get(c.selectionId);
  if(!r||r.sourceRef!==c.sourceRef||r.identity?.sourceHeadword!==c.sourceHeadword||r.identity?.sourceKana!==c.sourceKana||
   r.identity?.currentKana!==c.currentKana||r.primaryAIRecommendation!=='DEFER_FOR_EVIDENCE'||
   JSON.stringify(r.linguisticRisks)!==JSON.stringify(c.risks)||ORIGINAL.includes(c.selectionId))
   throw new Error('Extended priority case '+c.selectionId+' no longer matches its live record; reselect');
 }
 return Object.freeze({priorityCases:ALL.length,original:ORIGINAL.length,added:CASES.length,newAssessments:0,editorialDecisionsApplied:0,promotionPerformed:false});
}
module.exports=Object.freeze({ORIGINAL,CASES,ALL,validate});
