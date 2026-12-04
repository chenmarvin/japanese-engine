'use strict';
// v1.90 F9-001: N3 candidate evidence from Source006 (owner decisions OD-2 and OD-5, 2026-12-04).
// One candidate per JMdict entry, ranked by JMdict frequency markers. The 20 accepted v1.70 reserve words come first.
// This is evidence and ordering only: learner-judgement selection, drafting and owner review follow in F9-002/F9-003.
const source=require('./v190-source-snapshot-006.js');
const SCHEMA='V190-N3-CANDIDATES-1';
// Same register exclusions as v1.70 replacement selection (AC-F9-001-04).
const EXCLUDED_MISC=Object.freeze(['arch','obs','rare','vulg','sl','X','derog','poet']);
// Search-only forms are not shown to dictionary users, so they never become headwords.
const SEARCH_ONLY=Object.freeze(['sK','sk']);
const COMMON=Object.freeze(['news1','ichi1','spec1','spec2','gai1']);
const norm=s=>String(s).normalize('NFKC').trim();
const key=(j,k)=>norm(j)+'|'+norm(k);
// Frequency band: nf01–nf48 (JMdict newspaper frequency, 500 words per band), then 49 for news1/ichi1 without an nf
// rank, 50 for spec/gai only, 51 otherwise. Lower is more frequent.
function band(pri){
 const nf=pri.map(p=>/^nf(\d\d)$/.exec(p)).filter(Boolean).map(m=>Number(m[1]));
 if(nf.length)return Math.min(...nf);
 if(pri.some(p=>p==='news1'||p==='ichi1'))return 49;
 if(pri.some(p=>COMMON.includes(p)))return 50;
 return 51;
}
const strength=pri=>COMMON.filter(p=>pri.includes(p)).length;
let cached=null;
function prepare(){
 if(cached)return cached;
 // Frozen against Master as released at v1.80.0 (V000001–V002000, original headwords), so later corrections and the
 // v1.90 promotion itself never change the candidate evidence or the recorded selection.
 const identity=require('./v190-zh-tw-corrections.js').identityById||{};
 const master=require('./master-vocabulary.js').entries.filter(e=>Number(e.id.slice(1))<=2000)
  .map(e=>identity[e.id]&&identity[e.id].field==='headword'?{...e,japanese:identity[e.id].from,baseForm:identity[e.id].from}:e);
 if(master.length!==2000)throw new Error('v1.80 Master baseline must have 2,000 records');
 const alternates=require('./v170-alternate-spellings.js').byMaster;
 const effective=require('./v170-effective-entries.js').prepare();
 const masterKeys=new Set();
 for(const e of master){
  masterKeys.add(key(e.japanese,e.kana));
  for(const s of e.alsoWritten||[])masterKeys.add(key(typeof s==='string'?s:s.spelling,e.kana));
  for(const s of alternates[e.id]||[])masterKeys.add(key(s.spelling,e.kana));
  // A Master する-verb (勉強する) is the same word as its JMdict noun entry (勉強).
  if(e.pos==='V3'&&/する$/.test(e.japanese)&&/する$/.test(e.kana)&&e.japanese.length>2)masterKeys.add(key(e.japanese.slice(0,-2),e.kana.slice(0,-2)));
 }
 const dropped=new Set([...effective.main,...effective.replacements].filter(r=>r.status==='DROPPED').map(r=>key(r.headword,r.kana)));
 const assigned=new Set(effective.slots.assignedReplacementIds);
 const reserveEntries=effective.replacements.filter(r=>r.status==='ACTIVE'&&!assigned.has(r.id));
 const reserveIds=new Set(reserveEntries.map(r=>String(r.sourceRef).replace(/^Source005:/,'')));
 const counts={sourcePairs:0,masterEntry:0,numeral:0,v170Dropped:0,registerExcluded:0,searchOnlyForm:0,v170Reserve:0,ranked:0};
 // Group pairs by JMdict entry; an entry with any pair already in Master is the same word (AC-F9-001-03).
 const byEntry=new Map();
 for(const r of source.records()){counts.sourcePairs++;if(!byEntry.has(r.entryId))byEntry.set(r.entryId,[]);byEntry.get(r.entryId).push(r);}
 const ranked=[];
 for(const [entryId,rows] of byEntry){
  if(rows.some(r=>masterKeys.has(key(r.japanese,r.kana)))){counts.masterEntry++;continue;}
  if(rows.some(r=>dropped.has(key(r.japanese,r.kana)))){counts.v170Dropped++;continue;}
  if(reserveIds.has(entryId)){counts.v170Reserve++;continue;}
  // Numbers and dates written with digits (１月, ７０) are not vocabulary items.
  if(rows.every(r=>/[0-9０-９]/.test(r.japanese))){counts.numeral++;continue;}
  if(rows[0].misc.some(m=>EXCLUDED_MISC.includes(m))){counts.registerExcluded++;continue;}
  const shown=rows.filter(r=>!r.kanjiInfo.some(x=>SEARCH_ONLY.includes(x))&&!r.readingInfo.some(x=>SEARCH_ONLY.includes(x)));
  if(!shown.length){counts.searchOnlyForm++;continue;}
  // Digit spellings (１月) never become the headword when the entry has another spelling (一月).
  const words=shown.filter(r=>!/[0-9０-９]/.test(r.japanese));
  if(!words.length){counts.numeral++;continue;}
  // Best pair of the entry: lowest band, then more common markers, then source order.
  const scored=words.map((r,i)=>({r,i,b:band([...r.kanjiPriority,...r.readingPriority]),s:strength([...r.kanjiPriority,...r.readingPriority])}));
  scored.sort((a,b)=>a.b-b.b||b.s-a.s||a.i-b.i);
  const best=scored[0];
  ranked.push(Object.freeze({entryId,japanese:best.r.japanese,kana:best.r.kana,band:best.b,commonMarkers:best.s,
   priority:Object.freeze([...best.r.kanjiPriority,...best.r.readingPriority]),pos:best.r.pos,misc:best.r.misc,field:best.r.field,
   otherSpellings:Object.freeze(words.filter(r=>r!==best.r).map(r=>r.japanese+'【'+r.kana+'】'))}));
 }
 ranked.sort((a,b)=>a.band-b.band||b.commonMarkers-a.commonMarkers||Number(a.entryId)-Number(b.entryId));
 counts.ranked=ranked.length;
 const reserve=reserveEntries.map(r=>Object.freeze({replacementId:r.id,entryId:String(r.sourceRef).replace(/^Source005:/,''),japanese:r.headword,kana:r.kana,
  inSource006:byEntry.has(String(r.sourceRef).replace(/^Source005:/,''))}));
 cached=Object.freeze({schema:SCHEMA,sourceSnapshotId:source.snapshotId,sourceRecordsSha256:source.recordsSha256,jmdictCreated:source.jmdictCreated,
  excludedMisc:EXCLUDED_MISC,counts:Object.freeze(counts),reserve:Object.freeze(reserve),ranked:Object.freeze(ranked),
  bandCounts:Object.freeze(ranked.reduce((m,r)=>(m[r.band]=(m[r.band]||0)+1,m),{})),
  selectionPerformed:false,reviewPerformed:false,promotionAllowed:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,EXCLUDED_MISC,SEARCH_ONLY,band,prepare});
