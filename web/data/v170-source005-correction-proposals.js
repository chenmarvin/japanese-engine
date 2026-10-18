'use strict';
// Human-review proposals for the 26 Source005 discovery anomalies.
// Suggestions are NOT modifications to source, reviewer decisions, or approvals.
const proposed=[
 [61,'安心','あんしん','SOURCE_FORM_CONFLICT'],
 [144,'あれ','あれ','ORTHOGRAPHY_REGISTER'],
 [151,'改定','かいてい','READING_CONFLICT'],
 [158,'外','そと','READING_REGISTER'],
 [176,'破れる','やぶれる','READING_CONFLICT'],
 [198,'机','つくえ','READING_CONFLICT'],
 [219,'義兄','ぎけい','READING_CONFLICT'],
 [220,'義姉','ぎし','READING_CONFLICT'],
 [221,'義弟','ぎてい','READING_CONFLICT'],
 [222,'義母','ぎぼ','READING_CONFLICT'],
 [223,'義妹','ぎまい','READING_CONFLICT'],
 [225,'客','きゃく','READING_CONFLICT'],
 [256,'虚','きょ','LEXEME_SEMANTICS'],
 [261,'公','こう','LEXEME_SEMANTICS'],
 [272,'極める','きわめる','READING_CONFLICT'],
 [286,'言葉','ことば','ORTHOGRAPHY_CONFLICT'],
 [291,'五つ','いつつ','COUNTER_HEADWORD'],
 [305,'侯','こう','REGISTER_AND_EXAMPLE'],
 [315,'幸','こう','REGISTER_AND_EXAMPLE'],
 [319,'江','え','REGISTER_AND_EXAMPLE'],
 [323,'考える','かんがえる','ORTHOGRAPHY_CONFLICT'],
 [328,'高い','たかい','ORTHOGRAPHY_CONFLICT'],
 [333,'左右','さゆう','READING_CONFLICT'],
 [334,'左記','さき','REGISTER_REVIEW'],
 [347,'妻','つま','SOURCE_FORM_CONFLICT'],
 [366,'酸味','さんみ','READING_CONFLICT']
];
const packets=new Map(require('./v170-review-packets.js').prepare().records.map(p=>[p.selectionId,p]));
const records=Object.freeze(proposed.map(([n,suggestedHeadword,suggestedKana,reason])=>{
 const selectionId='V170S005D'+String(n).padStart(6,'0');
 const packet=packets.get(selectionId);
 if(!packet)throw new Error('Missing source packet '+selectionId);
 return Object.freeze({selectionId,sourceRef:'Source005:'+packet.source.entryId,
  sourceHeadword:packet.source.japanese,sourceKana:packet.source.kana,
  suggestedHeadword,suggestedKana,reason,
  decision:'PENDING',requiresIndependentDictionaryEvidence:true,
  requiresExampleRevalidation:true,eligibleForPromotion:false});
}));
function reviewPacket(){
 const rows=new Map(require('./v170-expansion-review-workbook.js').prepare().batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
 const issues=new Map(require('./v170-editorial-issue-register.js').audit().findings.map(f=>[f.selectionId,f]));
 const reviewRows=records.map(p=>{
  const row=rows.get(p.selectionId);
  if(!row||row.sourceRef!==p.sourceRef||row.japanese!==p.sourceHeadword||row.kana!==p.sourceKana)throw new Error('Source identity drift: '+p.selectionId);
  return Object.freeze({...p,
   changeType:p.suggestedHeadword!==p.sourceHeadword?'HEADWORD_CHANGE':p.suggestedKana!==p.sourceKana?'READING_CHANGE':'REGISTER_OR_SENSE_REVIEW',
   currentDraft:Object.freeze({meanings:row.review.meanings,exampleJapanese:row.review.coreExampleJapanese,
    exampleKana:row.review.coreExampleKana,exampleTranslations:row.review.coreExampleTranslations}),
   issueFlags:Object.freeze([...(issues.get(p.selectionId)?.flags||[])]),
   reviewerEvidence:'',reviewerId:'',reviewDate:'',reviewStatus:'PENDING'});
 });
 return Object.freeze({total:reviewRows.length,records:Object.freeze(reviewRows),approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({records,reviewPacket,reviewedCount:0,promotedCount:0});
