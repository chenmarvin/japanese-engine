'use strict';
// Controlled promotion of the v1.70 new words into Master (owner authorization 2026-12-02).
// Every planned word must pass every gate; IDs are allocated deterministically in plan order
// (workbook order, then replacement shortlist rank) after V001500 / S001500, so they never shift.
const effective=require('./v170-effective-entries.js');
const pos=require('./v170-promotion-pos.js');
const SCHEMA='V170-PROMOTION-1';
const FIRST_V=1501,FIRST_S=1501;
const vid=n=>'V'+String(n).padStart(6,'0'),sid=n=>'S'+String(n).padStart(6,'0');
let cache=null;
function prepare(){
 if(cache)return cache;
 const eff=effective.prepare(),slots=eff.slots;
 const alt=new Set(require('./v170-alternate-spellings-source.js').current().links.map(l=>l.selectionId));
 const dup=new Set(slots.mainExactMasterDuplicates),assigned=new Set(slots.assignedReplacementIds);
 const mainDecisions=new Map(require('./v170-owner-editorial-decisions.js').latest().map(e=>[e.selectionId,e]));
 const staleMain=new Set(require('./v170-owner-ratification.js').staleDecisions(effective.packetRecords()));
 const repReview=require('./v170-replacement-review.js');
 const repDecisions=new Map(repReview.latest().map(e=>[e.replacementId,e]));const staleRep=new Set(repReview.staleDecisions());
 const notePending=new Set(require('./v170-owner-note-changes.js').prepare().records.filter(r=>['UNPROCESSED','IDENTITY_PENDING'].includes(r.disposition)).map(r=>r.store+':'+r.id));
 const risk=new Map(require('./v170-risk-closure.js').status().rows.map(r=>[r.selectionId,r.state]));
 const rows=new Map(require('./v170-expansion-review-workbook.js').prepare().batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
 const cands=new Map(require('./v170-replacement-candidates.js').prepare().records.map(r=>[repReview.replacementId(r.rank),r]));
 const planned=[...eff.main.filter(e=>e.status==='ACTIVE'&&!alt.has(e.id)&&!dup.has(e.id)),
  ...eff.replacements.filter(e=>assigned.has(e.id)).sort((a,b)=>a.rank-b.rank)];
 const masterKeys=new Set(require('./v170-master-baseline.js').entries.map(m=>m.japanese+'|'+m.kana));
 const records=planned.map((e,i)=>{
  const blockers=[];
  const d=e.store==='MAIN'?mainDecisions.get(e.id):repDecisions.get(e.id);
  if(!d||d.decision!=='ACCEPT')blockers.push('NO_OWNER_ACCEPT');
  if((e.store==='MAIN'?staleMain:staleRep).has(e.id))blockers.push('OWNER_DECISION_STALE');
  if(notePending.has(e.store+':'+e.id))blockers.push('OWNER_NOTE_PENDING');
  if(e.store==='MAIN'&&risk.has(e.id)&&!['NOT_APPLICABLE','OWNER_VERIFIED','OWNER_CORRECTED'].includes(risk.get(e.id)))blockers.push('LINGUISTIC_RISK_OPEN');
  if(masterKeys.has(e.headword+'|'+e.kana))blockers.push('DUPLICATES_MASTER');
  const tags=e.store==='MAIN'?rows.get(e.id).sourcePosEvidence:cands.get(e.id).sourcePos;
  // A replacement word's POS comes from the owner-accepted identity change, never from the replaced source entry.
  const p=e.pos||pos.derive(e.headword,tags);
  if(pos.checkVerb(p,e.kana,e.headword))blockers.push('POS_INCONSISTENT');
  const tier=e.store==='REPLACEMENT'?(e.tier==='N3_COMMON'?'tier-n3-common':'tier-n4-core'):'source005-workbook';
  const ref=d?d.sheetId+'#'+d.sheetRow:'';
  const entry={id:vid(FIRST_V+i),jlpt:'N4',japanese:e.headword,kana:e.kana,romaji:e.romaji,pos:p,
   meanings:{'zh-TW':e.meanings['zh-TW'],en:e.meanings.en},baseForm:e.headword,
   tags:['n4','v170','expansion005',e.store==='MAIN'?'source005':'replacement',tier],status:'Reviewed',
   source:'Japanese Engine v1.70 Expansion 005; promoted from '+(e.store==='MAIN'?'the v1.70 Source005 review workbook':'the v1.70 replacement shortlist')+
    ' after owner ratification ('+ref+'); AI-assisted review with owner decisions.',
   confidence:'High',candidateRef:e.id,reviewRef:ref,sourceRef:e.sourceRef,
   ...(e.alsoWritten.length?{alsoWritten:[...e.alsoWritten]}:{}),
   // v1.80 F8-003 (owner decision OD-1, option A): N3-tier words carry a provisional curriculum level; jlpt stays N4.
   ...(tier==='tier-n3-common'?{curriculumLevel:'N3-provisional'}:{})};
  // v1.80: owner-ratified example corrections apply over the effective text (keyed by the planned Master ID).
  const sentence={id:sid(FIRST_S+i),jlpt:'N4',japanese:e.coreExampleJapanese,kana:require('./v180-master-corrections.js').expected(vid(FIRST_V+i),'exampleKana',e.coreExampleKana),
   translations:{'zh-TW':e.coreExampleTranslations['zh-TW'],en:e.coreExampleTranslations.en},
   tags:['n4','contextual','v170','expansion005'],status:'Reviewed',
   source:'Japanese Engine v1.70 Expansion 005 Core Example; owner-ratified ('+ref+').',confidence:'High',grammarLinks:[]};
  const link={sentenceId:sentence.id,vocabularyId:entry.id,role:'primary',surfaceForm:e.headword};
  return {store:e.store,candidateRef:e.id,blockers,entry,sentence,link};
 });
 const ready=records.filter(r=>!r.blockers.length);
 const counts={};for(const r of records)for(const b of r.blockers)counts[b]=(counts[b]||0)+1;
 cache=Object.freeze({schema:SCHEMA,planned:records.length,ready:ready.length,blocked:records.length-ready.length,blockerCounts:counts,
  allReady:records.length===500&&ready.length===500,records,firstId:vid(FIRST_V),lastId:vid(FIRST_V+records.length-1),promotionPerformed:false});
 return cache;
}
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,prepare});
