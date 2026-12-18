'use strict';
// Owner bulk-ratification sheets. Claude prepares rows from the AI editorial packet;
// only the owner fills `owner_decision`. Import records exactly what the owner wrote,
// bound to a snapshot of the content shown, so a decision cannot drift onto changed content.
const crypto=require('crypto');
const decisionsStore=require('./v170-owner-editorial-decisions.js');
const SHEET_SCHEMA='V170-OWNER-RATIFICATION-SHEET-1';
const SUGGESTED=Object.freeze({AI_RECOMMEND_ACCEPT:'ACCEPT',AI_RECOMMEND_CORRECT:'REVISE',DEFER_FOR_EVIDENCE:'DEFER',REJECT_CANDIDATE:'REJECT'});
// Shorthands like AGREE were ambiguous (owner read it as 'approve the word'); only explicit decisions are accepted.
const AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
// Sheets 001–011 use LEGACY_COLUMNS; later sheets add approved_same_reading so homophones are visible.
const LEGACY_COLUMNS=Object.freeze(['sheet_id','row','selection_id','source_ref','snapshot','headword','kana','english','chinese_zh_tw',
 'example_ja','example_kana','example_en','example_zh_tw','risks','ai_recommendation','ai_confidence','ai_rationale',
 'ai_candidate_changes','suggested_decision','owner_decision','owner_note']);
const COLUMNS=Object.freeze([...LEGACY_COLUMNS.slice(0,9),'approved_same_reading',...LEGACY_COLUMNS.slice(9)]);
let masterCache=null;
function sameReading(kana){
 masterCache=masterCache||require('./v170-master-baseline.js').entries;
 return masterCache.filter(e=>e.kana===kana).map(e=>e.japanese+' ('+e.meanings.en+') '+e.id).join(' / ');
}
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
function snapshot(record){
 return crypto.createHash('sha256').update(JSON.stringify(stable({selectionId:record.selectionId,sourceRef:record.sourceRef,
  currentDraft:record.currentDraft||null,candidateDraft:record.candidateDraft||null,
  primaryAIRecommendation:record.primaryAIRecommendation,primaryAIConfidence:record.primaryAIConfidence||null,
  linguisticRisks:record.linguisticRisks||[]}))).digest('hex');
}
function sheetId(number){
 if(!Number.isInteger(number)||number<1||number>999)throw new RangeError('Sheet number must be 1..999');
 return 'V170-OWNER-SHEET-'+String(number).padStart(3,'0');
}
function changesSummary(record){
 const changes=record.fullEntryAssessment?.proposed?.changes;
 if(!changes||!Object.keys(changes).length)return '';
 return JSON.stringify(changes);
}
function row(record,id,index){
 // Entries with an owner "apply AI proposal" REVISE show the revised text, so a correction sheet ACCEPT ratifies it.
 const revised=require('./v170-owner-applied-revisions.js').ownerRevisionEntries().get(record.selectionId)?.snapshot===snapshot(record);
 const d=(revised?record.candidateDraft:record.currentDraft)||{},m=d.meanings||{},t=d.coreExampleTranslations||{};
 const out={sheet_id:id,row:String(index+1),selection_id:record.selectionId,source_ref:record.sourceRef,snapshot:'sha256:'+snapshot(record),
  headword:record.identity?.currentHeadword||d.canonicalHeadword||d.baseForm||'',kana:d.correctedKana||record.identity?.currentKana||record.identity?.sourceKana||'',
  english:m.en||'',chinese_zh_tw:m['zh-TW']||'',approved_same_reading:'',example_ja:d.coreExampleJapanese||'',example_kana:d.coreExampleKana||'',
  example_en:t.en||'',example_zh_tw:t['zh-TW']||'',risks:(record.linguisticRisks||[]).join(' + '),
  ai_recommendation:record.primaryAIRecommendation,ai_confidence:record.primaryAIConfidence||record.fullEntryAssessment?.confidence||'',
  ai_rationale:record.fullEntryAssessment?.rationale||'',ai_candidate_changes:(revised?'APPLIED (owner REVISE): ':'')+changesSummary(record),
  suggested_decision:SUGGESTED[record.primaryAIRecommendation],owner_decision:'',owner_note:''};
 out.approved_same_reading=sameReading(out.kana);
 return Object.freeze(out);
}
// records: AI editorial packet records. excluded: selectionIds already decided or on an open sheet.
// includeDecided: correction sheets that re-decide already-recorded entries (latest decision wins).
function prepareSheet(records,{number,filter='ALL',size=40,excluded=[],includeDecided=false}={}){
 if(!Array.isArray(records))throw new TypeError('Packet records required');
 if(filter!=='ALL'&&!Object.hasOwn(SUGGESTED,filter))throw new Error('Unsupported filter');
 if(!Number.isInteger(size)||size<1||size>100)throw new RangeError('Sheet size must be 1..100');
 const id=sheetId(number),skip=new Set(excluded);
 if(!includeDecided)for(const e of decisionsStore.latest())skip.add(e.selectionId);
 const chosen=records.filter(r=>!skip.has(r.selectionId)&&(filter==='ALL'||r.primaryAIRecommendation===filter)).slice(0,size);
 return Object.freeze({schema:SHEET_SCHEMA,sheetId:id,filter,rows:Object.freeze(chosen.map((r,i)=>row(r,id,i))),
  decisionsRecorded:0,approvalImplied:false,promotionPerformed:false});
}
function csvCell(value){const s=String(value??'');return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}
function toCsv(sheet,columns=COLUMNS){
 return '\ufeff'+[columns.join(','),...sheet.rows.map(r=>columns.map(c=>csvCell(r[c])).join(','))].join('\r\n')+'\r\n';
}
function parseCsv(text){
 if(typeof text!=='string')throw new TypeError('CSV text required');
 text=text.replace(/^\ufeff/,'');
 if(text.includes('\ufffd'))throw new Error('Sheet is not UTF-8; in Excel use Save As > "CSV UTF-8 (Comma delimited)"');
 const rows=[];let field='',rowCells=[],quoted=false,i=0;
 for(;i<text.length;i++){
  const ch=text[i];
  if(quoted){
   if(ch==='"'){if(text[i+1]==='"'){field+='"';i++;}else quoted=false;}
   else field+=ch;
  }else if(ch==='"'&&field==='')quoted=true;
  else if(ch===','){rowCells.push(field);field='';}
  else if(ch==='\n'||ch==='\r'){
   if(ch==='\r'&&text[i+1]==='\n')i++;
   rowCells.push(field);field='';
   if(rowCells.length>1||rowCells[0]!=='')rows.push(rowCells);
   rowCells=[];
  }else field+=ch;
 }
 if(quoted)throw new Error('Unterminated quoted CSV field');
 if(field!==''||rowCells.length){rowCells.push(field);rows.push(rowCells);}
 return rows;
}
// Returns new store entries for every row the owner filled; blank rows stay PENDING.
function importSheet(csvText,records,{reviewDate,store}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=parseCsv(csvText);
 const header=table.length&&[COLUMNS,LEGACY_COLUMNS].find(cols=>table[0].join(',')===cols.join(','));
 if(!header)throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(records.map(r=>[r.selectionId,r]));
 const prior=decisionsStore.history(store);
 const entries=[],seen=new Set(),canonicalRows=[],displayCorrections=[];let id=null;
 table.slice(1).forEach((cells,index)=>{
  const line=index+2;
  if(cells.length!==header.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(header.map((c,i)=>[c,cells[i].trim()]));
  if(id===null){id=r.sheet_id;sheetId(Number(id.slice(-3)));if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported; corrections go on a new sheet');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.selection_id))throw new Error('Sheet line '+line+': duplicate selection');
  seen.add(r.selection_id);
  const record=live.get(r.selection_id);
  if(!record||record.sourceRef!==r.source_ref)throw new Error('Sheet line '+line+': unknown selection or source reference');
  if(SUGGESTED[record.primaryAIRecommendation]!==r.suggested_decision&&r.owner_decision==='')
   throw new Error('Sheet line '+line+' ('+r.selection_id+'): suggested_decision was edited; put your decision in owner_decision instead');
  if('sha256:'+snapshot(record)!==r.snapshot||SUGGESTED[record.primaryAIRecommendation]!==r.suggested_decision||record.primaryAIRecommendation!==r.ai_recommendation)
   throw new Error('Sheet line '+line+' ('+r.selection_id+'): entry content or AI recommendation changed since export; re-export');
  // Spreadsheet apps can rewrite display cells (e.g. full-width digits); restore the exported text.
  const exported=row(record,id,Number(r.row)-1);
  for(const c of header)if(c!=='owner_decision'&&c!=='owner_note'&&exported[c]!==r[c])displayCorrections.push({line,selectionId:r.selection_id,column:c,found:r[c],restored:exported[c]});
  canonicalRows.push({...exported,owner_decision:r.owner_decision,owner_note:r.owner_note});
  const raw=r.owner_decision.toUpperCase();
  if(!raw)return;
  if(AMBIGUOUS.includes(raw))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REVISE, REJECT or DEFER');
  const decision=raw;
  if(!decisionsStore.DECISIONS.includes(decision))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE, REJECT or DEFER');
  const evidence='Owner ratification '+id+' row '+r.row+': '+decision+' (AI recommended '+r.ai_recommendation+')'+(r.owner_note?'; owner note: '+r.owner_note:'');
  entries.push(decisionsStore.validateEntry({selectionId:r.selection_id,sourceRef:r.source_ref,decision,reviewerType:'OWNER',
   reviewerId:decisionsStore.REVIEWER_ID,reviewDate,sheetId:id,sheetRow:Number(r.row),snapshot:r.snapshot.slice(7),
   aiRecommendation:r.ai_recommendation,agreedWithAI:decision===r.suggested_decision,ownerNote:r.owner_note,evidence}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return Object.freeze({sheetId:id,rows:seen.size,entries:Object.freeze(entries),pending:seen.size-entries.length,
  canonicalCsv:toCsv({rows:canonicalRows},header),displayCorrections:Object.freeze(displayCorrections),
  approvalImplied:false,promotionPerformed:false});
}
// Decisions whose content changed after ratification no longer apply and must be re-ratified.
function staleDecisions(records,store){
 const live=new Map(records.map(r=>[r.selectionId,r]));
 return decisionsStore.latest(store).filter(e=>!live.has(e.selectionId)||snapshot(live.get(e.selectionId))!==e.snapshot).map(e=>e.selectionId);
}
module.exports=Object.freeze({SHEET_SCHEMA,COLUMNS,LEGACY_COLUMNS,SUGGESTED,snapshot,sheetId,prepareSheet,toCsv,parseCsv,importSheet,staleDecisions});
