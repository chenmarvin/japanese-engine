'use strict';
// v2.00 F20-001: N3 candidate continuation (AC-F20-001-01 .. 04). Uses the frozen Source006 ranking from v1.90
// (v190-n3-candidates.js) unchanged, so both N3 expansions rest on the same evidence. Order (OD-6): the v1.90
// overflow words first, then ranked candidates after the 2,000 that v1.90 judged. Entries already in Master as
// released at v1.90 (V000001–V003000, headword or ratified alternate spelling) are excluded, with counts.
// Evidence and ordering only: selection (F20-002), owner review (F20-003) and promotion (F20-004) follow.
const SCHEMA='V200-N3-CANDIDATES-1';
const LAST_MASTER='V003000';
const norm=s=>String(s).normalize('NFKC').trim();
const key=(j,k)=>norm(j)+'|'+norm(k);
let cached=null;
function masterKeys(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
 if(master.length!==3000)throw new Error('v1.90 Master baseline must have 3,000 records');
 const alternates=require('./v170-alternate-spellings.js').byMaster,keys=new Set();
 for(const e of master){
  keys.add(key(e.japanese,e.kana));
  for(const s of e.alsoWritten||[])keys.add(key(typeof s==='string'?s:s.spelling,e.kana));
  for(const s of alternates[e.id]||[])keys.add(key(s.spelling,e.kana));
  if(e.pos==='V3'&&/する$/.test(e.japanese)&&/する$/.test(e.kana)&&e.japanese.length>2)keys.add(key(e.japanese.slice(0,-2),e.kana.slice(0,-2)));
 }
 return keys;
}
function prepare(){
 if(cached)return cached;
 const source=require('./v190-source-snapshot-006.js');
 const cand=require('./v190-n3-candidates.js').prepare(),sel=require('./v190-selection.js').prepare();
 if(cand.sourceRecordsSha256!==source.recordsSha256)throw new Error('Source006 changed');
 const keys=masterKeys();
 // Every pair of a JMdict entry, so a word in Master under any spelling of the entry is excluded.
 const pairs=new Map();for(const r of source.records())(pairs.get(r.entryId)||pairs.set(r.entryId,[]).get(r.entryId)).push(r);
 const inMaster=entryId=>(pairs.get(entryId)||[]).some(r=>keys.has(key(r.japanese,r.kana)));
 const counts={v190Judged:sel.judgedCount,overflow:0,overflowInMaster:0,remainingRanked:0,rankedInMaster:0};
 const overflow=[];
 for(const o of sel.overflow){if(inMaster(o.entryId)){counts.overflowInMaster++;continue;}overflow.push(Object.freeze({...o,origin:'V190_OVERFLOW'}));}
 counts.overflow=overflow.length;
 const ranked=[];
 cand.ranked.forEach((r,index)=>{
  if(index<sel.judgedCount)return;
  if(inMaster(r.entryId)){counts.rankedInMaster++;return;}
  ranked.push(Object.freeze({...r,index}));
 });
 counts.remainingRanked=ranked.length;
 cached=Object.freeze({schema:SCHEMA,sourceSnapshotId:cand.sourceSnapshotId,sourceRecordsSha256:cand.sourceRecordsSha256,
  firstIndex:sel.judgedCount,counts:Object.freeze(counts),overflow:Object.freeze(overflow),ranked:Object.freeze(ranked),
  selectionPerformed:false,reviewPerformed:false,promotionAllowed:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,LAST_MASTER,prepare});
