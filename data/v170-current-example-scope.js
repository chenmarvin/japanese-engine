'use strict';
// Controlled current-example scope, not a tokenizer or dictionary/linguistic approval.
const surface=require('./v170-core-example-surface-evidence.js');
const controls=[
 ["V170S005D000144","Source005:1196670","我","あれ","われ","「我」という字の読み方を調べます。","「われ」という じの よみかたを しらべます。","FORM_MENTION_ONLY","web/data/v170-ai-full-entry-assessment-data-010.js"],
 ["V170S005D000256","Source005:1245290","虚","そら","","彼の話には虚偽がありました。","かれの はなしには きょぎが ありました。","COMPOUND_ONLY","web/data/v170-ai-full-entry-assessment-data-015.js"],
 ["V170S005D000261","Source005:1247250","公","きみ","","公園で友達に会いました。","こうえんで ともだちに あいました。","COMPOUND_ONLY","web/data/v170-ai-full-entry-assessment-data-015.js"],
 ["V170S005D000286","Source005:1264540","詞","ことば","","歌詞をノートに書きました。","かしを ノートに かきました。","COMPOUND_ONLY","web/data/v170-ai-full-entry-assessment-data-016.js"],
 ["V170S005D000291","Source005:1268060","五","いつ","","五つのりんごを買いました。","いつつの りんごを かいました。","NUMERAL_LEXEME_ONLY","web/data/v170-ai-full-entry-assessment-data-016.js"],
 ["V170S005D000306","Source005:1273270","公苑","こうえん","","古い地図には公苑と書かれています。","ふるい ちずには こうえんと かかれて います。","FORM_MENTION_ONLY","web/data/v170-ai-full-entry-assessment-data-017.js"],
 ["V170S005D000340","Source005:1292290","再","さい","","再という漢字の使い方を学びます。","さいという かんじの つかいかたを まなびます。","FORM_MENTION_ONLY","web/data/v170-ai-full-entry-assessment-data-018.js"],
 ["V170S005D000347","Source005:1294330","具","つま","","「具」という字の意味を調べます。","「ぐ」という じの いみを しらべます。","FORM_MENTION_ONLY","web/data/v170-ai-full-entry-assessment-data-018.js"],
 ["V170S005D000355","Source005:1297110","阪","さか","","地名に阪という字が使われます。","ちめいに さかという じが つかわれます。","FORM_MENTION_ONLY","web/data/v170-ai-full-entry-assessment-data-019.js"],
 ["V170S005D000376","Source005:1307770","児","こ","","児という漢字を練習しました。","じという かんじを れんしゅうしました。","FORM_MENTION_ONLY","web/data/v170-ai-full-entry-assessment-data-019.js"],
 ["V170S005D000398","Source005:1316140","土圭","とけい","","古い文書に土圭という語があります。","ふるい ぶんしょに とけいという ごが あります。","FORM_MENTION_ONLY","web/data/v170-ai-full-entry-assessment-data-020.js"]
];
const scopes=['FORM_MENTION_ONLY','COMPOUND_ONLY','NUMERAL_LEXEME_ONLY','UNCLASSIFIED_SURFACE_EVIDENCE','NO_MECHANICAL_EVIDENCE'];
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(controls);
function classify(row){
 const current=row?.review;
 if(!row||![row.selectionId,row.sourceRef,row.japanese,row.kana,current?.coreExampleJapanese,current?.coreExampleKana].every(s=>typeof s==='string'&&s.trim()))
  throw new TypeError('Current example scope requires source identity and complete Japanese/kana');
 const mechanical=surface.evidence(row),control=controls.find(c=>c[0]===row.selectionId);
 const snapshot=[row.selectionId,row.sourceRef,row.japanese,row.kana,row.correctedKana||'',current.coreExampleJapanese,current.coreExampleKana];
 if(control&&JSON.stringify(snapshot)!==JSON.stringify(control.slice(0,7)))throw new Error('Controlled current-example snapshot changed; reassess '+row.selectionId);
 const scope=control?control[7]:mechanical.valid?'UNCLASSIFIED_SURFACE_EVIDENCE':'NO_MECHANICAL_EVIDENCE';
 if(control&&((scope==='COMPOUND_ONLY')!==(mechanical.kind==='COMPOUND_ONLY_REQUIRES_REVIEW')||
  (scope!=='COMPOUND_ONLY'&&!mechanical.valid)))throw new Error('Controlled example scope and mechanical evidence disagree');
 return freeze({selectionId:row.selectionId,sourceRef:row.sourceRef,sourceHeadword:row.japanese,sourceKana:row.kana,
  effectiveKana:row.correctedKana||row.kana,currentExampleJapanese:current.coreExampleJapanese,currentExampleKana:current.coreExampleKana,
  scope,controlled:!!control,mechanicalEvidenceKind:mechanical.kind,mechanicalEvidenceValid:mechanical.valid,
  literalHeadwordPresent:current.coreExampleJapanese.includes(row.japanese),
  recordedAssessmentPath:control?control[8]:null,verificationScope:'THIS_MECHANICAL_AUDIT_ONLY',
  basis:control?'RECORDED_AI_SCOPE_AND_CONTROLLED_CURRENT_SNAPSHOT':'SURFACE_EVIDENCE_ONLY_NO_USAGE_CLASSIFICATION',notGeneralTokenizer:true,recordedBaselineCommit:'1bfe2a3f3bf663be125fc56f453f126b2870128c',
  dictionaryVerified:false,lexicalUsageVerified:false,newLinguisticAssessments:0,editorialDecision:'PENDING',
  reviewerApproved:false,eligibleForPromotion:false,riskClosures:0,promotionPerformed:false});
}
function summarize(records){
 const counts=Object.fromEntries(scopes.map(s=>[s,0]));
 if(!Array.isArray(records)||new Set(records.map(r=>r.selectionId)).size!==records.length)throw new Error('Duplicate or invalid current-example scope inventory');
 for(const row of records){
  if(!Object.hasOwn(counts,row.scope)||row.dictionaryVerified!==false||row.lexicalUsageVerified!==false||row.editorialDecision!=='PENDING'||row.reviewerApproved!==false||row.eligibleForPromotion!==false||row.riskClosures!==0||row.promotionPerformed!==false)
   throw new Error('Current-example scope cannot certify usage, dictionary evidence or approval');
  counts[row.scope]++;
 }
 return freeze({assessmentScope:'MECHANICAL_CURRENT_EXAMPLE_SCOPE_ONLY',totalEntries:records.length,scopeCounts:counts,
  controlledEntryCount:records.filter(r=>r.controlled).length,entriesWithoutControlledUsageClassification:counts.UNCLASSIFIED_SURFACE_EVIDENCE+counts.NO_MECHANICAL_EVIDENCE,
  mechanicalEvidenceValid:records.filter(r=>r.mechanicalEvidenceValid).length,mechanicalEvidenceGaps:records.filter(r=>!r.mechanicalEvidenceValid).length,
  lexicallyVerifiedByThisAudit:0,newLinguisticAssessments:0,newFullEntryAssessments:0,editorialDecisionsApplied:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({classify,summarize});
