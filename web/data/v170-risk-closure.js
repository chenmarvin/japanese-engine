'use strict';
// Closure of the v1.70 linguistic risks (owner choice 2026-12-02: "AI evidence + owner sheet").
// - Risks on entries that will not become new words close as NOT_APPLICABLE with the reason recorded.
// - Risks on live entries close only by an owner decision (VERIFIED / CORRECTED) on a risk sheet, bound to a
//   snapshot of the effective text, the AI recommendation and the stored JMdict lookup.
// The legacy independent-review resolution path (v170-linguistic-risk-resolution.js) is unchanged.
const crypto=require('crypto');
const triage=require('./v170-linguistic-risk-triage.js');
const effective=require('./v170-effective-entries.js');
const assessments=require('./v170-risk-ai-assessment.js');
const evidence=require('./v170-risk-jmdict-evidence.json');
const storeData=require('./v170-owner-risk-decisions.json');
const SCHEMA='V170-OWNER-RISK-DECISIONS-1';
const DECISIONS=Object.freeze(['VERIFIED','CORRECTED','DEFER']);
const AMBIGUOUS=Object.freeze(['ACCEPT','AGREE','Y','YES','OK','APPROVE']);
const RECOMMENDATIONS=Object.freeze(['VERIFIED_AS_IS','CORRECTED','DEFER']);
const MODEL=Object.freeze({reviewerType:'AI',model:'claude-opus-5-5',assessmentDate:'2026-12-02',evidenceSource:'JMdict via jisho.org API'});
const COLUMNS=Object.freeze(['sheet_id','row','selection_id','headword','kana','source_kana','risks','snapshot','meaning_en','meaning_zh_tw',
 'example_ja','example_kana','jmdict_evidence','ai_recommendation','ai_rationale','owner_decision','owner_note']);
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function evidenceText(key){
 const l=evidence.lookups[key];
 if(!l)throw new Error('No stored dictionary lookup for '+key);
 return l.entries.map(e=>key+'【'+e.readings.join('／')+'】'+(e.common?' common':'')+': '+e.senses.map(s=>s.en.join(', ')+(s.tags.length?' ['+s.tags.join(', ')+']':'')).join('; ')).join(' || ')+' — '+l.url+(l.secondaryUrl?' ; '+l.secondaryUrl:'')+' (retrieved '+l.retrieved+')';
}
let cache=null;
function prepare(){
 if(cache)return cache;
 // The text the owner judged on a risk sheet excludes changes made by the owner's own risk-sheet notes.
 const eff=effective.prepare({excludeNotePrefix:'V170-RISK-SHEET-'}),byId=new Map(eff.main.map(e=>[e.id,e]));
 const alt=new Set(require('./v170-alternate-spellings-source.js').current().links.map(l=>l.selectionId));
 const dup=new Set(eff.slots.mainExactMasterDuplicates);
 const ai=new Map();
 for(const [id,key,rec,rationale] of assessments){
  if(ai.has(id))throw new Error('Duplicate risk assessment '+id);
  if(!RECOMMENDATIONS.includes(rec)||typeof rationale!=='string'||!rationale.trim())throw new Error('Invalid risk assessment '+id);
  ai.set(id,{lookup:key,recommendation:rec,rationale,evidence:evidenceText(key),...MODEL});
 }
 const records=triage.prepare().records.filter(r=>r.reasons.length).map(r=>{
  const e=byId.get(r.selectionId);
  const na=e.status==='DROPPED'?'DROPPED by owner identity decision':alt.has(r.selectionId)?'ALTERNATE_SPELLING of an approved word (display only)':
   dup.has(r.selectionId)?'EXACT_MASTER_DUPLICATE (already approved vocabulary)':e.identityChange?.type==='REPLACE_WORD'?'REPLACED by owner identity decision ('+e.headword+')':'';
  const base={selectionId:r.selectionId,sourceHeadword:r.japanese,sourceKana:r.kana,reasons:[...r.reasons],headword:e.headword,kana:e.kana,
   meanings:{...e.meanings},coreExampleJapanese:e.coreExampleJapanese,coreExampleKana:e.coreExampleKana};
  if(na)return {...base,applicable:false,notApplicableReason:na};
  const a=ai.get(r.selectionId);
  if(!a)throw new Error('Live risk without AI assessment: '+r.selectionId+' '+r.japanese);
  return {...base,applicable:true,assessment:a};
 });
 for(const id of ai.keys())if(!records.some(r=>r.selectionId===id&&r.applicable))throw new Error('AI risk assessment for a non-live risk: '+id);
 cache=freeze(records);return cache;
}
// Owner requirement (risk sheet 001 notes): verify source linkage before closure — the stored dictionary lookup
// must attest the original source reading (as a listed reading or a separate word) and the effective reading.
function sourceLinked(r){
 const l=evidence.lookups[r.assessment.lookup];
 return !!l&&l.entries.some(e=>e.readings.includes(r.sourceKana))&&l.entries.some(e=>e.readings.includes(r.kana));
}
function snapshot(r){
 return crypto.createHash('sha256').update(JSON.stringify([r.selectionId,r.reasons,r.headword,r.kana,r.meanings,r.coreExampleJapanese,r.coreExampleKana,
  r.assessment.recommendation,r.assessment.evidence])).digest('hex');
}
function validateEntry(e){
 if(!e||!/^V170-RISK-SHEET-\d{3}$/.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||typeof e.selectionId!=='string'||!DECISIONS.includes(e.decision)||
  e.reviewerType!=='OWNER'||e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||
  !RECOMMENDATIONS.includes(e.aiRecommendation)||typeof e.ownerNote!=='string'||
  (e.ownerWrote!==undefined&&(e.ownerWrote!=='ACCEPT'||typeof e.acceptMapping!=='string'||!e.acceptMapping.trim()||MAP_ACCEPT[e.aiRecommendation]!==e.decision)))throw new Error('Invalid owner risk decision');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner risk decision store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.selectionId,e);return m;}
function status(source=storeData){
 const decided=latest(source),rows=prepare().map(r=>{
  if(!r.applicable)return {selectionId:r.selectionId,headword:r.sourceHeadword,state:'NOT_APPLICABLE',reason:r.notApplicableReason};
  const d=decided.get(r.selectionId);
  if(!d)return {selectionId:r.selectionId,headword:r.headword,state:'PENDING_OWNER'};
  if(d.snapshot!==snapshot(r))return {selectionId:r.selectionId,headword:r.headword,state:'STALE',decision:d.decision};
  if(!sourceLinked(r))return {selectionId:r.selectionId,headword:r.headword,state:'SOURCE_LINKAGE_UNVERIFIED',decision:d.decision};
  return {selectionId:r.selectionId,headword:r.headword,state:d.decision==='DEFER'?'DEFERRED':'OWNER_'+d.decision,decision:d.decision};
 });
 const count=s=>rows.filter(r=>r.state===s).length;
 const closed=rows.filter(r=>['NOT_APPLICABLE','OWNER_VERIFIED','OWNER_CORRECTED'].includes(r.state)).length;
 return freeze({schema:'V170-RISK-CLOSURE-1',flagged:rows.length,notApplicable:count('NOT_APPLICABLE'),live:rows.length-count('NOT_APPLICABLE'),
  ownerVerified:count('OWNER_VERIFIED'),ownerCorrected:count('OWNER_CORRECTED'),deferred:count('DEFERRED'),stale:count('STALE'),
  pendingOwner:count('PENDING_OWNER'),closed,pending:rows.length-closed,rows});
}
function sheetId(n){if(!Number.isInteger(n)||n<1||n>999)throw new RangeError('Sheet number must be 1..999');return 'V170-RISK-SHEET-'+String(n).padStart(3,'0');}
function prepareSheet({number,excluded=[],source=storeData}={}){
 const id=sheetId(number),skip=new Set(excluded),decided=latest(source);
 const rows=prepare().filter(r=>r.applicable&&!skip.has(r.selectionId)&&!(decided.has(r.selectionId)&&decided.get(r.selectionId).snapshot===snapshot(r)&&decided.get(r.selectionId).decision!=='DEFER'))
  .map((r,i)=>freeze({sheet_id:id,row:String(i+1),selection_id:r.selectionId,headword:r.headword,kana:r.kana,source_kana:r.sourceKana,risks:r.reasons.join(' + '),
   snapshot:'sha256:'+snapshot(r),meaning_en:r.meanings.en,meaning_zh_tw:r.meanings['zh-TW'],example_ja:r.coreExampleJapanese,example_kana:r.coreExampleKana,
   jmdict_evidence:r.assessment.evidence,ai_recommendation:r.assessment.recommendation,ai_rationale:r.assessment.rationale,owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows,approvalImplied:false});
}
// acceptMapping: owner-confirmed reading of ACCEPT as "the AI recommendation" (risk sheet 001, chat 2026-12-02).
const MAP_ACCEPT=Object.freeze({VERIFIED_AS_IS:'VERIFIED',CORRECTED:'CORRECTED',DEFER:'DEFER'});
function importSheet(csvText,{reviewDate,source=storeData,acceptMapping=null}={}){
 const ratification=require('./v170-owner-ratification.js');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(prepare().filter(r=>r.applicable).map(r=>[r.selectionId,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,i)=>{
  const line=i+2;
  if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;sheetId(Number(id.slice(-3)));if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.selection_id))throw new Error('Sheet line '+line+': duplicate entry');
  seen.add(r.selection_id);
  const rec=live.get(r.selection_id);
  if(!rec||'sha256:'+snapshot(rec)!==r.snapshot||rec.assessment.recommendation!==r.ai_recommendation)
   throw new Error('Sheet line '+line+' ('+r.selection_id+'): entry, evidence or AI recommendation changed since export; re-export');
  let d=r.owner_decision.toUpperCase();const wrote=d;
  if(!d)return;
  if(d==='ACCEPT'&&acceptMapping){
   if(typeof acceptMapping.confirmation!=='string'||!acceptMapping.confirmation.trim())throw new Error('ACCEPT mapping needs the owner confirmation text');
   d=MAP_ACCEPT[r.ai_recommendation];
  }
  if(AMBIGUOUS.includes(d))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is not a risk decision; write VERIFIED, CORRECTED or DEFER');
  if(!DECISIONS.includes(d))throw new Error('Sheet line '+line+': owner_decision must be blank, VERIFIED, CORRECTED or DEFER');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),selectionId:r.selection_id,decision:d,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',
   reviewDate,snapshot:r.snapshot.slice(7),aiRecommendation:r.ai_recommendation,agreedWithAI:(d==='VERIFIED'&&r.ai_recommendation==='VERIFIED_AS_IS')||d===r.ai_recommendation,ownerNote:r.owner_note,
   ...(wrote!==d?{ownerWrote:wrote,acceptMapping:acceptMapping.confirmation}:{})}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,DECISIONS,COLUMNS,MODEL,MAP_ACCEPT,sourceLinked,prepare,snapshot,status,history,latest,sheetId,prepareSheet,importSheet,evidenceText});
