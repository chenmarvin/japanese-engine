'use strict';
// Editorial issue register. Flags suspicious Source005 draft metadata for human adjudication.
// This is a triage report, not an automatic correction or linguistic approval.
const workbook=require('./v170-expansion-review-workbook.js');
const suspicious=/historical|archaic|unusual|rare reading|reading disputed|source reading|nonstandard|variant orthograph|old orthograph|needs review|待核|罕見|古語|非標準|異讀|異體/i;
function audit(){
 const rows=workbook.prepare().batches.flatMap(b=>b.records);
 const findings=[];
 for(const row of rows){
  const flags=[];
  const meaning=row.review.meanings.en+' '+row.review.meanings['zh-TW'];
  const note=row.review.draftReviewNote||'';
  if(suspicious.test(meaning+' '+note) && suspicious.test(meaning))flags.push('SUSPECT_ORTHOGRAPHY_OR_READING');
  if(!row.review.coreExampleJapanese.includes(row.japanese))flags.push('HEADWORD_NOT_LITERAL_IN_EXAMPLE');
  if(row.review.coreExampleJapanese && !row.review.coreExampleKana)flags.push('EXAMPLE_KANA_MISSING');
  // A provisional example about a different lexeme must not be treated as a core example.
  if(row.review.coreExampleJapanese && !row.review.coreExampleJapanese.includes(row.japanese))
   flags.push('CORE_EXAMPLE_LEXEME_MISMATCH');
  // These terms indicate that the supplied reading or form is disputed even when
  // the illustrative sentence has been corrected. They require independent evidence.
  if(/reading disputed|source reading|needs review|unusual|archaic|nonstandard|variant|historical|rare reading|待核|罕見|古語|非標準|異讀|異體/i.test(meaning))
   flags.push('LEXICAL_SOURCE_REVIEW_REQUIRED');
  if(flags.length)findings.push(Object.freeze({selectionId:row.selectionId,sourceRef:row.sourceRef,japanese:row.japanese,kana:row.kana,flags:Object.freeze(flags),note}));
 }
 return Object.freeze({total:rows.length,flagged:findings.length,findings:Object.freeze(findings),promotionPerformed:false,approvalImplied:false});
}
module.exports=Object.freeze({audit});
