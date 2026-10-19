'use strict';
// Editorial issue register. Flags suspicious Source005 draft metadata for human adjudication.
// This is a triage report, not an automatic correction or linguistic approval.
const workbook=require('./v170-expansion-review-workbook.js');
const {compoundOnly}=require('./v170-core-example-surface-evidence.js');
const suspicious=/historical|archaic|unusual|rare reading|reading disputed|source reading|nonstandard|variant orthograph|old orthograph|needs review|待核|罕見|古語|非標準|異讀|異體/i;
function audit(){
 const rows=workbook.prepare().batches.flatMap(b=>b.records);
 const findings=[];
 const sourceById=new Map(rows.map(r=>[r.selectionId,r.sourceOrigin]));
 for(const row of rows){
  const flags=[];
  const meaning=row.review.meanings.en+' '+row.review.meanings['zh-TW'];
  const note=row.review.draftReviewNote||'';
  if(suspicious.test(meaning))flags.push('SUSPECT_ORTHOGRAPHY_OR_READING');
  if(row.review.coreExampleJapanese && !row.review.coreExampleKana)flags.push('EXAMPLE_KANA_MISSING');
  // A character embedded in a longer expression is only a triage signal.
  // It does not prove a lexical mismatch: okurigana, counters and honorifics
  // can be valid, so a reviewer must adjudicate this heuristic flag.
  const example=row.review.coreExampleJapanese;
  if(!example || !example.includes(row.japanese) || compoundOnly(row))
   flags.push('CORE_EXAMPLE_LEXEME_MISMATCH');
  else if(row.japanese.length===1 &&
   [...example.matchAll(new RegExp(row.japanese,'gu'))].every(match=>{
    const i=match.index;
    const adjacent=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
    return (i>0&&adjacent.test(example[i-1])) ||
     (i+row.japanese.length<example.length&&adjacent.test(example[i+row.japanese.length]));
   })) flags.push('SINGLE_KANJI_EMBEDDED_EXAMPLE_REVIEW');
  // These terms indicate that the supplied reading or form is disputed even when
  // the illustrative sentence has been corrected. They require independent evidence.
  if(/reading disputed|source reading|needs review|unusual|archaic|nonstandard|variant|historical|rare reading|待核|罕見|古語|非標準|異讀|異體/i.test(meaning))
   flags.push('LEXICAL_SOURCE_REVIEW_REQUIRED');
  if(flags.length)findings.push(Object.freeze({selectionId:row.selectionId,sourceRef:row.sourceRef,japanese:row.japanese,kana:row.kana,flags:Object.freeze(flags),note}));
 }
 const counts={};
 for(const finding of findings)for(const flag of finding.flags)counts[flag]=(counts[flag]||0)+1;
 const bySource=Object.freeze(Object.fromEntries([...new Set(rows.map(r=>r.sourceOrigin))].map(origin=>[origin,Object.freeze({total:rows.filter(r=>r.sourceOrigin===origin).length,flagged:findings.filter(f=>sourceById.get(f.selectionId)===origin).length})])));
 return Object.freeze({total:rows.length,flagged:findings.length,unflagged:rows.length-findings.length,flagCounts:Object.freeze(counts),bySource,findings:Object.freeze(findings),promotionPerformed:false,approvalImplied:false});
}
// Stable, bounded handoff for reviewers. Priority is an ordering aid, never an approval.
const severity=Object.freeze({
 LEXICAL_SOURCE_REVIEW_REQUIRED:100,
 SUSPECT_ORTHOGRAPHY_OR_READING:80,
 CORE_EXAMPLE_LEXEME_MISMATCH:60,
 EXAMPLE_KANA_MISSING:50,
 SINGLE_KANJI_EMBEDDED_EXAMPLE_REVIEW:20
});
function reviewQueue(limit=50,offset=0){
 if(!Number.isSafeInteger(limit)||limit<1||limit>500)throw new RangeError('Review queue limit must be 1..500');
 if(!Number.isSafeInteger(offset)||offset<0)throw new RangeError('Review queue offset must be nonnegative');
 const report=audit();
 const sourceRows=new Map(workbook.prepare().batches.flatMap(batch=>batch.records).map(row=>[row.selectionId,row]));
 const ordered=[...report.findings].sort((a,b)=>{
  const score=x=>Math.max(0,...x.flags.map(flag=>severity[flag]||0));
  return score(b)-score(a)||a.selectionId.localeCompare(b.selectionId);
 });
 return Object.freeze({total:report.total,flagged:report.flagged,offset,limit,
  records:Object.freeze(ordered.slice(offset,offset+limit).map(item=>Object.freeze({
   ...item,priority:Math.max(0,...item.flags.map(flag=>severity[flag]||0)),
   draft:Object.freeze({
    meanings:Object.freeze({...sourceRows.get(item.selectionId).review.meanings}),
    coreExampleJapanese:sourceRows.get(item.selectionId).review.coreExampleJapanese,
    coreExampleKana:sourceRows.get(item.selectionId).review.coreExampleKana,
    coreExampleTranslations:Object.freeze({...sourceRows.get(item.selectionId).review.coreExampleTranslations}),
    draftReviewNote:sourceRows.get(item.selectionId).review.draftReviewNote||''
   })
  }))),approvalImplied:false,promotionPerformed:false});
}
// Full handoff includes unflagged candidates; no flag never means approval.
function fullReviewQueue(limit=100,offset=0){
 if(!Number.isSafeInteger(limit)||limit<1||limit>500)throw new RangeError('Review queue limit must be 1..500');
 if(!Number.isSafeInteger(offset)||offset<0)throw new RangeError('Review queue offset must be nonnegative');
 const rows=workbook.prepare().batches.flatMap(b=>b.records);
 const flagged=reviewQueue(500).records;
 const ids=new Set(flagged.map(r=>r.selectionId));
 const remaining=rows.filter(r=>!ids.has(r.selectionId)).sort((a,b)=>a.selectionId.localeCompare(b.selectionId)).map(r=>Object.freeze({
  selectionId:r.selectionId,sourceRef:r.sourceRef,japanese:r.japanese,kana:r.kana,
  flags:Object.freeze([]),priority:0,note:r.review.draftReviewNote||'',
  draft:Object.freeze({meanings:Object.freeze({...r.review.meanings}),
   coreExampleJapanese:r.review.coreExampleJapanese,coreExampleKana:r.review.coreExampleKana,
   coreExampleTranslations:Object.freeze({...r.review.coreExampleTranslations}),
   draftReviewNote:r.review.draftReviewNote||''})
 }));
 const records=[...flagged,...remaining];
 if(records.length!==rows.length||new Set(records.map(r=>r.selectionId)).size!==rows.length)throw new Error('Review handoff coverage mismatch');
 return Object.freeze({total:rows.length,flagged:flagged.length,unflagged:remaining.length,
  offset,limit,records:Object.freeze(records.slice(offset,offset+limit)),
  approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({audit,reviewQueue,fullReviewQueue});

