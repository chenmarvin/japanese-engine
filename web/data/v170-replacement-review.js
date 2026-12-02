'use strict';
// Owner ratification of replacement drafts (words that fill the slots freed by alternate spellings / owner REJECTs).
// Separate from the 500-entry workbook chain: own IDs (V170R + candidate rank), own sheets
// (V170-REPLACEMENT-SHEET-NNN) and own decision store. Only the owner fills owner_decision; an ACCEPT
// does not assign a slot or promote the word.
const crypto=require('crypto');
const candidates=require('./v170-replacement-candidates.js');
const drafts=[require('./v170-replacement-drafts-001.js'),require('./v170-replacement-drafts-002.js')];
const assessments=require('./v170-replacement-assessment-data.js');
const ratification=require('./v170-owner-ratification.js');
const storeData=require('./v170-owner-replacement-decisions.json');
const STORE_SCHEMA='V170-OWNER-REPLACEMENT-DECISIONS-1';
const SHEET_SCHEMA='V170-REPLACEMENT-SHEET-1';
const ASSESSMENT_MODEL=Object.freeze({reviewerType:'AI',model:'claude-opus-5-5',family:'Claude Opus 5.5',assessmentDate:'2026-12-01',
 independentOfDrafter:false,sourceLookupPerformed:false});
const RECOMMENDATIONS=Object.freeze(['AI_RECOMMEND_ACCEPT','DEFER_FOR_EVIDENCE']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT','DEFER']);
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','replacement_id','source_ref','snapshot','tier','headword','kana','romaji','english','chinese_zh_tw',
 'example_ja','example_kana','example_en','example_zh_tw','ai_recommendation','ai_confidence','ai_rationale','suggested_decision','owner_decision','owner_note']);
function freeze(v){if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
function replacementId(rank){return 'V170R'+String(rank).padStart(3,'0');}
let cache=null;
function prepare(){
 if(cache)return cache;
 const byHeadword=new Map();
 for(const set of drafts)for(const d of set.records){if(byHeadword.has(d.japanese))throw new Error('Duplicate replacement draft '+d.japanese);byHeadword.set(d.japanese,d);}
 const assessed=new Map();
 for(const [headword,recommendation,confidence,rationale] of assessments){
  if(assessed.has(headword))throw new Error('Duplicate replacement assessment '+headword);
  if(!RECOMMENDATIONS.includes(recommendation)||!['HIGH','MEDIUM','LOW'].includes(confidence)||typeof rationale!=='string'||!rationale.trim())
   throw new Error('Invalid replacement assessment '+headword);
  assessed.set(headword,{recommendation,confidence,rationale});
 }
 const records=candidates.prepare().records.map(c=>{
  const d=byHeadword.get(c.japanese),a=assessed.get(c.japanese);
  if(!d)throw new Error('Replacement candidate without draft: '+c.japanese);
  if(!a)throw new Error('Replacement draft without AI assessment: '+c.japanese);
  if(d.sourceRef!==c.sourceRef||d.kana!==c.kana)throw new Error('Replacement draft drifted from candidate: '+c.japanese);
  const draft={japanese:d.japanese,kana:d.kana,romaji:d.romaji,meanings:{...d.meanings},coreExampleJapanese:d.coreExampleJapanese,
   coreExampleKana:d.coreExampleKana,coreExampleTranslations:{...d.coreExampleTranslations}};
  return {replacementId:replacementId(c.rank),rank:c.rank,tier:c.tier,sourceRef:c.sourceRef,sourceEntryId:c.sourceEntryId,draft,
   assessment:{...ASSESSMENT_MODEL,...a},eligibleForPromotion:false};
 });
 for(const h of byHeadword.keys())if(!records.some(r=>r.draft.japanese===h))throw new Error('Draft without replacement candidate: '+h);
 for(const h of assessed.keys())if(!records.some(r=>r.draft.japanese===h))throw new Error('Assessment without replacement candidate: '+h);
 cache=freeze({schema:'V170-REPLACEMENT-REVIEW-1',count:records.length,records,approvalImplied:false,promotionPerformed:false});
 return cache;
}
function snapshot(record){
 return crypto.createHash('sha256').update(JSON.stringify(stable({replacementId:record.replacementId,sourceRef:record.sourceRef,
  draft:record.draft,recommendation:record.assessment.recommendation,confidence:record.assessment.confidence}))).digest('hex');
}
function suggested(record){return record.assessment.recommendation==='AI_RECOMMEND_ACCEPT'?'ACCEPT':'DEFER';}
function sheetId(number){
 if(!Number.isInteger(number)||number<1||number>999)throw new RangeError('Sheet number must be 1..999');
 return 'V170-REPLACEMENT-SHEET-'+String(number).padStart(3,'0');
}
function row(record,id,index){
 const d=record.draft;
 return freeze({sheet_id:id,row:String(index+1),replacement_id:record.replacementId,source_ref:record.sourceRef,snapshot:'sha256:'+snapshot(record),
  tier:record.tier,headword:d.japanese,kana:d.kana,romaji:d.romaji,english:d.meanings.en,chinese_zh_tw:d.meanings['zh-TW'],
  example_ja:d.coreExampleJapanese,example_kana:d.coreExampleKana,example_en:d.coreExampleTranslations.en,example_zh_tw:d.coreExampleTranslations['zh-TW'],
  ai_recommendation:record.assessment.recommendation,ai_confidence:record.assessment.confidence,ai_rationale:record.assessment.rationale,
  suggested_decision:suggested(record),owner_decision:'',owner_note:''});
}
// --- decision store ---
function validateEntry(e){
 if(!e||typeof e!=='object'||!/^V170R\d{3}$/.test(e.replacementId||'')||typeof e.sourceRef!=='string'||!e.sourceRef||
  !DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||
  !/^V170-REPLACEMENT-SHEET-\d{3}$/.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
  !RECOMMENDATIONS.includes(e.aiRecommendation)||typeof e.ownerNote!=='string'||typeof e.evidence!=='string'||!e.evidence.trim())
  throw new Error('Invalid recorded owner replacement decision');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==STORE_SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner replacement decision store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){
 const byId=new Map();for(const e of history(source))byId.set(e.replacementId,e);
 return freeze([...byId.values()]);
}
function staleDecisions(source=storeData){
 const live=new Map(prepare().records.map(r=>[r.replacementId,r]));
 return latest(source).filter(e=>!live.has(e.replacementId)||snapshot(live.get(e.replacementId))!==e.snapshot).map(e=>e.replacementId);
}
// --- sheets ---
function prepareSheet({number,size=40,excluded=[],store=storeData}={}){
 if(!Number.isInteger(size)||size<1||size>100)throw new RangeError('Sheet size must be 1..100');
 const id=sheetId(number),skip=new Set(excluded);
 for(const e of latest(store))skip.add(e.replacementId);
 const chosen=prepare().records.filter(r=>!skip.has(r.replacementId)).slice(0,size);
 return freeze({schema:SHEET_SCHEMA,sheetId:id,rows:chosen.map((r,i)=>row(r,id,i)),decisionsRecorded:0,approvalImplied:false,promotionPerformed:false});
}
function toCsv(sheet){return ratification.toCsv(sheet,COLUMNS);}
function importSheet(csvText,{reviewDate,store=storeData}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(prepare().records.map(r=>[r.replacementId,r])),prior=history(store);
 const entries=[],seen=new Set(),canonicalRows=[],displayCorrections=[];let id=null;
 table.slice(1).forEach((cells,index)=>{
  const line=index+2;
  if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,i)=>[c,cells[i].trim()]));
  if(id===null){id=r.sheet_id;if(!/^V170-REPLACEMENT-SHEET-\d{3}$/.test(id))throw new Error('Not a replacement sheet');
   if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported; corrections go on a new sheet');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.replacement_id))throw new Error('Sheet line '+line+': duplicate replacement');
  seen.add(r.replacement_id);
  const record=live.get(r.replacement_id);
  if(!record||record.sourceRef!==r.source_ref)throw new Error('Sheet line '+line+': unknown replacement or source reference');
  if(suggested(record)!==r.suggested_decision&&r.owner_decision==='')
   throw new Error('Sheet line '+line+' ('+r.replacement_id+'): suggested_decision was edited; put your decision in owner_decision instead');
  if('sha256:'+snapshot(record)!==r.snapshot||record.assessment.recommendation!==r.ai_recommendation)
   throw new Error('Sheet line '+line+' ('+r.replacement_id+'): draft or AI recommendation changed since export; re-export');
  const exported=row(record,id,Number(r.row)-1);
  for(const c of COLUMNS)if(c!=='owner_decision'&&c!=='owner_note'&&exported[c]!==r[c])displayCorrections.push({line,replacementId:r.replacement_id,column:c,found:r[c],restored:exported[c]});
  canonicalRows.push({...exported,owner_decision:r.owner_decision,owner_note:r.owner_note});
  const decision=r.owner_decision.toUpperCase();
  if(!decision)return;
  if(AMBIGUOUS.includes(decision))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REVISE, REJECT or DEFER');
  if(!DECISIONS.includes(decision))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE, REJECT or DEFER');
  entries.push(validateEntry({replacementId:r.replacement_id,sourceRef:r.source_ref,headword:record.draft.japanese,decision,reviewerType:'OWNER',
   reviewerId:'PROJECT_OWNER',reviewDate,sheetId:id,sheetRow:Number(r.row),snapshot:r.snapshot.slice(7),aiRecommendation:r.ai_recommendation,
   agreedWithAI:decision===suggested(record),ownerNote:r.owner_note,
   evidence:'Owner replacement ratification '+id+' row '+r.row+': '+decision+' (AI recommended '+r.ai_recommendation+')'+(r.owner_note?'; owner note: '+r.owner_note:'')}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,canonicalCsv:ratification.toCsv({rows:canonicalRows},COLUMNS),
  displayCorrections,approvalImplied:false,promotionPerformed:false});
}
function status(store=storeData){
 const records=prepare().records,dec=latest(store),counts={ACCEPT:0,REVISE:0,REJECT:0,DEFER:0};
 for(const e of dec)counts[e.decision]++;
 const slotsNeeded=candidates.slotsNeeded?candidates.slotsNeeded():null;
 return freeze({candidates:records.length,aiRecommendAccept:records.filter(r=>r.assessment.recommendation==='AI_RECOMMEND_ACCEPT').length,
  decided:dec.length,pending:records.length-dec.length,counts,slotsNeeded,acceptedShortfall:slotsNeeded==null?null:Math.max(0,slotsNeeded-counts.ACCEPT),
  stale:staleDecisions(store),promotionPerformed:false});
}
module.exports=Object.freeze({STORE_SCHEMA,SHEET_SCHEMA,ASSESSMENT_MODEL,COLUMNS,DECISIONS,prepare,snapshot,replacementId,sheetId,
 prepareSheet,toCsv,importSheet,history,latest,staleDecisions,status,validateEntry});
