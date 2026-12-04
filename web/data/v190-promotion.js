'use strict';
// v1.90 F9-004: gated promotion of the 1,000 owner-accepted words into Master (V002001–V003000, S002001–S003000).
// Every word must have an owner ACCEPT, no pending confirmation, no blocking check, and no Master duplicate.
// IDs follow the selection order, so they never shift. Promotion itself needs explicit owner authorization (RG-06).
// Levels (OD-3, OD-6): expansion words get jlpt "N3" + curriculumLevel "N3-provisional"; basic words missing
// from Master keep their real level with curriculumLevel "N5-gap-provisional" / "N4-gap-provisional".
const SCHEMA='V190-PROMOTION-1';
const FIRST_V=2001,FIRST_S=2001,COUNT=1000;
const vid=n=>'V'+String(n).padStart(6,'0'),sid=n=>'S'+String(n).padStart(6,'0');
let cache=null;
function prepare(){
 if(cache)return cache;
 const eff=require('./v190-effective-entries.js').prepare();
 const blocked=new Map(eff.checks.results.map(r=>[r.order,r]));
 const sel=new Map(require('./v190-selection.js').prepare().selected.map(s=>[s.order,s]));
 // Duplicates are checked against the live Master before v1.90 (V000001–V002000).
 const master=require('./master-vocabulary.js').entries.filter(e=>Number(e.id.slice(1))<=2000);
 const masterKeys=new Set(master.flatMap(e=>[e.japanese+'|'+e.kana,...(e.alsoWritten||[]).map(a=>(typeof a==='string'?a:a.spelling)+'|'+e.kana)]));
 const records=eff.entries.map((e,i)=>{
  const blockers=[];
  if(!/^V190-REVIEW-SHEET-\d{3}#\d+$/.test(e.ownerDecision||''))blockers.push('NO_OWNER_ACCEPT');
  if(e.pendingConfirmation.length)blockers.push('CONFIRMATION_PENDING');
  if(blocked.get(e.order)&&blocked.get(e.order).blocked)blockers.push('CHECK_BLOCKED');
  if(masterKeys.has(e.headword+'|'+e.kana))blockers.push('DUPLICATES_MASTER');
  if(e.order!==i+1)blockers.push('ORDER_GAP');
  const s=sel.get(e.order),level=e.proposedLevel,n3=level==='N3';
  const curriculumLevel=n3?'N3-provisional':level+'-gap-provisional';
  const entry={id:vid(FIRST_V+i),jlpt:level,japanese:e.headword,kana:e.kana,romaji:e.romaji,pos:e.pos,
   meanings:{'zh-TW':e.meanings['zh-TW'],en:e.meanings.en},baseForm:e.headword,
   tags:[level.toLowerCase(),'v190','expansion006','source006',n3?'n3-expansion':'basic-gap'],status:'Reviewed',
   source:'Japanese Engine v1.90 Expansion 006; selected from Source006 (JMdict frequency evidence) and promoted after owner ratification ('+e.ownerDecision+'); AI-drafted with owner decisions.',
   confidence:'High',candidateRef:'V190-SEL-'+String(e.order).padStart(4,'0'),reviewRef:e.ownerDecision,sourceRef:'Source006:'+e.entryId,
   curriculumLevel,
   ...(e.alsoWritten&&e.alsoWritten.length?{alsoWritten:[...e.alsoWritten]}:{}),
   ...(e.alsoRead&&e.alsoRead.length?{alsoRead:[...e.alsoRead]}:{}),
   ...(s&&s.replacementId?{v170ReplacementRef:s.replacementId}:{})};
  const sentence={id:sid(FIRST_S+i),jlpt:level,japanese:e.example.japanese,kana:e.example.kana,
   translations:{'zh-TW':e.example['zh-TW'],en:e.example.en},tags:[level.toLowerCase(),'contextual','v190','expansion006'],status:'Reviewed',
   source:'Japanese Engine v1.90 Expansion 006 Core Example; owner-ratified ('+e.ownerDecision+').',confidence:'High',grammarLinks:[]};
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
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,prepare});
