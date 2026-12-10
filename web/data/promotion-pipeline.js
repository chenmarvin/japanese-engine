'use strict';
// Shared gated promotion package (v1.90 F9-004; reused by v2.00 F20-004 per AC-F20-007-02).
// Every word must have an owner ACCEPT, no pending confirmation, no blocking check, and no Master duplicate.
// IDs follow the selection order, so they never shift. Promotion itself needs explicit owner authorization.
// Levels: expansion words get jlpt "N3" + curriculumLevel "N3-provisional"; basic words missing from Master keep
// their real level with curriculumLevel "N5-gap-provisional" / "N4-gap-provisional".
const vid=n=>'V'+String(n).padStart(6,'0'),sid=n=>'S'+String(n).padStart(6,'0');
// extraEntry(e): optional extra entry fields from the effective entry (v2.20: displayed and search-only spellings).
function create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,effective,selection,baseline,reviewRef,tags,entrySource,sentenceSource,candidatePrefix,extraEntry=()=>({})}){
 let cache=null;
 function prepare(){
  if(cache)return cache;
  const eff=effective();
  const blocked=new Map(eff.checks.results.map(r=>[r.order,r]));
  const sel=new Map(selection().selected.map(s=>[s.order,s]));
  const master=baseline();
  const masterKeys=new Set(master.flatMap(e=>[e.japanese+'|'+e.kana,...(e.alsoWritten||[]).map(a=>(typeof a==='string'?a:a.spelling)+'|'+e.kana)]));
  const records=eff.entries.map((e,i)=>{
   const blockers=[];
   if(!reviewRef.test(e.ownerDecision||''))blockers.push('NO_OWNER_ACCEPT');
   if(e.pendingConfirmation.length)blockers.push('CONFIRMATION_PENDING');
   if(blocked.get(e.order)&&blocked.get(e.order).blocked)blockers.push('CHECK_BLOCKED');
   if(masterKeys.has(e.headword+'|'+e.kana))blockers.push('DUPLICATES_MASTER');
   if(e.order!==i+1)blockers.push('ORDER_GAP');
   const s=sel.get(e.order),level=e.proposedLevel,n3=level==='N3';
   const curriculumLevel=n3?'N3-provisional':level+'-gap-provisional';
   const entry={id:vid(FIRST_V+i),jlpt:level,japanese:e.headword,kana:e.kana,romaji:e.romaji,pos:e.pos,
    meanings:{'zh-TW':e.meanings['zh-TW'],en:e.meanings.en},baseForm:e.headword,
    tags:[level.toLowerCase(),...tags,n3?'n3-expansion':'basic-gap'],status:'Reviewed',
    source:entrySource+' ('+e.ownerDecision+'); AI-drafted with owner decisions.',
    confidence:'High',candidateRef:candidatePrefix+String(e.order).padStart(4,'0'),reviewRef:e.ownerDecision,sourceRef:'Source006:'+e.entryId,
    curriculumLevel,
    ...(e.alsoWritten&&e.alsoWritten.length?{alsoWritten:[...e.alsoWritten]}:{}),
    ...(e.alsoRead&&e.alsoRead.length?{alsoRead:[...e.alsoRead]}:{}),
    ...(s&&s.replacementId?{v170ReplacementRef:s.replacementId}:{}),
    ...extraEntry(e)};
   const sentence={id:sid(FIRST_S+i),jlpt:level,japanese:e.example.japanese,kana:e.example.kana,
    translations:{'zh-TW':e.example['zh-TW'],en:e.example.en},tags:[level.toLowerCase(),'contextual',...tags.slice(0,2)],status:'Reviewed',
    source:sentenceSource+' ('+e.ownerDecision+').',confidence:'High',grammarLinks:[]};
   const link={sentenceId:sentence.id,vocabularyId:entry.id,role:'primary',surfaceForm:e.headword};
   return {order:e.order,blockers,entry,sentence,link};
  });
  const ready=records.filter(r=>!r.blockers.length),counts={};
  for(const r of records)for(const b of r.blockers)counts[b]=(counts[b]||0)+1;
  const levels=records.reduce((m,r)=>(m[r.entry.jlpt]=(m[r.entry.jlpt]||0)+1,m),{});
  cache=Object.freeze({schema:SCHEMA,planned:records.length,ready:ready.length,blocked:records.length-ready.length,blockerCounts:counts,levels,
   allReady:records.length===COUNT&&ready.length===COUNT,records,firstId:vid(FIRST_V),lastId:vid(FIRST_V+records.length-1),promotionPerformed:false});
  return cache;
 }
 return prepare;
}
module.exports=Object.freeze({create});
