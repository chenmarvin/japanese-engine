'use strict';
// v2.20 F22-001 — candidate ordering by the v2.10 study method (AC-F22-001-01 .. 05). Uses the frozen Source006 ranking
// from v1.90 (v190-n3-candidates.js) unchanged; no new source snapshot. Pool: the ranked candidates from position 6,110
// (the first position v2.00 did not judge), minus every Master word (V000001–V003750: headword, ratified or recorded
// alternate spelling, any spelling of the same JMdict entry, or the same word written in kana, as 素晴らしい =
// すばらしい V000889) and minus every candidate an owner already decided in v1.70, v1.90 or v2.00 (rejected, deferred,
// or accepted but not in Master = dropped), with counts for each exclusion.
// Order (OD-2 (a), owner decision 2026-12-09, amended the same day): every band-49 candidate (news1/ichi1 without a
// newspaper-frequency rank: mostly everyday loanwords) is also ichi1 and ranks after the ichi1 words that have a rank, so
// literal (a) would fill the 750 words before band 49 begins. The owner chose to interleave: two ranked ichi1
// candidates, then one band-49 candidate, each group in its existing order; when one group runs out, the rest of the
// other follows. Ranked candidates without ichi1 are not used.
// The v2.10 study's AI judgements are attached as draft evidence where they cover a candidate (AC-F22-001-04); they
// are not owner decisions. Evidence and ordering only: selection (F22-002), review (F22-003) and promotion follow.
const SCHEMA='V220-CANDIDATES-1',FIRST_POSITION=6110,LAST_MASTER='V003750';
const SOURCE006_RECORDS_SHA256='ca60f1074294f91dd90cfebba7b799af3db4fbd825a0ee245f6fa0c5036473ea';
const norm=s=>String(s).normalize('NFKC').trim();
// Master writes the reading of a katakana word in hiragana (ナイフ / ないふ), Source006 in katakana: readings are
// compared as hiragana, so a loanword already in Master is excluded (fix 2026-12-10).
const hira=s=>norm(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const key=(j,k)=>norm(j)+'|'+hira(k);
const KANA=/^[ぁ-ゟ゠-ヿー]+$/;
// Same word as a kana-written Master headword, without JMdict's uk marker: checked by hand among the candidates whose
// kana equals such a headword (Claude Opus 5.5, 2026-12-09; AI judgement, shown to the owner with the F22-002 sheets).
// The other same-kana candidates (同, 擦る, 賭ける, 総, 添う, 入る, 亡くす) are different words and stay, flagged.
const SAME_WORD_IN_KANA=Object.freeze({'1397300':'V000889','1364360':'V001086','1603550':'V001082','1467620':'V001004'});
let cached=null;
function masterIndex(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
 if(master.length!==3750)throw new Error('v2.10 Master baseline must have 3,750 records');
 const alternates=require('./v170-alternate-spellings.js').byMaster,pairs=new Map(),kanaWritten=new Map();
 const add=(j,k,id)=>{if(!pairs.has(key(j,k)))pairs.set(key(j,k),id);};
 for(const e of master){
  add(e.japanese,e.kana,e.id);
  for(const s of e.alsoWritten||[])add(typeof s==='string'?s:s.spelling,e.kana,e.id);
  for(const s of alternates[e.id]||[])add(s.spelling,e.kana,e.id);
  if(e.pos==='V3'&&/する$/.test(e.japanese)&&/する$/.test(e.kana)&&e.japanese.length>2)add(e.japanese.slice(0,-2),e.kana.slice(0,-2),e.id);
  if(KANA.test(norm(e.japanese))&&hira(e.japanese)===hira(e.kana)&&!kanaWritten.has(hira(e.kana)))kanaWritten.set(hira(e.kana),e.id);
 }
 return {pairs,kanaWritten};
}
// JMdict entry IDs an owner decided before v2.20, with the outcome.
function priorDecisions(){
 const out=new Map();
 const set=(entryId,release,decision)=>{if(!out.has(entryId))out.set(entryId,{release,decision});};
 for(const d of require('./v170-owner-editorial-decisions.json').decisions){const m=/^Source005:(\d+)$/.exec(d.sourceRef||'');if(m)set(m[1],'v1.70',d.decision);}
 for(const d of require('./v170-owner-replacement-decisions.json').decisions){const m=/^Source005:(\d+)$/.exec(d.sourceRef||'');if(m)set(m[1],'v1.70',d.decision);}
 for(const d of require('./v190-owner-review-decisions.json').decisions)set(d.entryId,'v1.90',d.decision);
 for(const d of require('./v200-owner-review-decisions.json').decisions)set(d.entryId,'v2.00',d.decision);
 return out;
}
function studyJudgements(){
 // The v2.10 study keeps its judgement table private; read it from the module source so the study stays unchanged.
 const src=require('fs').readFileSync(require('path').join(__dirname,'v210-selection-study.js'),'utf8'),m=new Map();
 for(const x of src.matchAll(/^\["(\d+)","([^"]+)","([^"]+)","(S[345]|[HJPDCNMX])"\],?$/gm))m.set(x[1],{headword:x[2],kana:x[3],code:x[4]});
 return m;
}
function prepare(){
 if(cached)return cached;
 const source=require('./v190-source-snapshot-006.js'),cand=require('./v190-n3-candidates.js').prepare();
 if(source.recordsSha256!==SOURCE006_RECORDS_SHA256||cand.sourceRecordsSha256!==SOURCE006_RECORDS_SHA256)throw new Error('Source006 changed');
 const {pairs:mk,kanaWritten}=masterIndex(),prior=priorDecisions(),study=studyJudgements();
 const entryPairs=new Map();for(const r of source.records())(entryPairs.get(r.entryId)||entryPairs.set(r.entryId,[]).get(r.entryId)).push(r);
 const counts={ranked:cand.ranked.length,firstPosition:FIRST_POSITION,fromFirstPosition:0,masterSameSpelling:0,masterSameEntry:0,masterKanaWritten:0,
  priorRejected:0,priorDeferred:0,priorAcceptedNotInMaster:0,notInOrdering:0,ichi1Ranked:0,band49:0,pool:0};
 const masterRefs=[],priorRefs=[],ichi1=[],band49=[],unused=[];
 cand.ranked.forEach((r,position)=>{
  if(position<FIRST_POSITION)return;counts.fromFirstPosition++;
  const same=mk.get(key(r.japanese,r.kana));
  if(same){counts.masterSameSpelling++;masterRefs.push({position,entryId:r.entryId,japanese:r.japanese,kana:r.kana,masterId:same,rule:'SAME_SPELLING'});return;}
  const other=(entryPairs.get(r.entryId)||[]).map(p=>mk.get(key(p.japanese,p.kana))).find(Boolean);
  if(other){counts.masterSameEntry++;masterRefs.push({position,entryId:r.entryId,japanese:r.japanese,kana:r.kana,masterId:other,rule:'SAME_ENTRY'});return;}
  // The same word in kana: the candidate's JMdict entry is marked "usually kana" (uk) and Master holds that kana as a
  // kana-written headword (素晴らしい → すばらしい V000889). Without uk, a kana match is a homophone (射る / いる) and stays
  // in the pool, flagged for the same-kana check in F22-002 (AC-F22-002-06).
  const uk=(entryPairs.get(r.entryId)||[]).some(p=>(p.misc||[]).includes('uk'))||(r.misc||[]).includes('uk');
  const kw=(uk&&kanaWritten.get(hira(r.kana)))||(SAME_WORD_IN_KANA[r.entryId]===kanaWritten.get(hira(r.kana))&&SAME_WORD_IN_KANA[r.entryId]);
  if(kw){counts.masterKanaWritten++;masterRefs.push({position,entryId:r.entryId,japanese:r.japanese,kana:r.kana,masterId:kw,rule:'KANA_WRITTEN'});return;}
  const p=prior.get(r.entryId);
  if(p){const k=p.decision==='REJECT'?'priorRejected':p.decision==='DEFER'?'priorDeferred':'priorAcceptedNotInMaster';counts[k]++;
   priorRefs.push({position,entryId:r.entryId,japanese:r.japanese,kana:r.kana,release:p.release,decision:p.decision});return;}
  const isIchi1=r.priority.includes('ichi1'),isBand49=r.band===49;
  // v2.60 F26-006: the ranked candidates without ichi1 are kept, in rank order, as the unused group the source study
  // samples (`unused`). Additive only: `candidates` and `counts` are unchanged.
  if(!isIchi1){counts.notInOrdering++;unused.push({position,entryId:r.entryId,japanese:r.japanese,kana:r.kana,pos:r.pos,band:r.band,
   priority:[...new Set(r.priority)],usuallyKana:uk,sameKanaMaster:kanaWritten.get(hira(r.kana))||null});return;}
  const j=study.get(r.entryId),sameKana=kanaWritten.get(hira(r.kana))||null;
  const c={position,entryId:r.entryId,japanese:r.japanese,kana:r.kana,pos:r.pos,band:r.band,priority:[...new Set(r.priority)],usuallyKana:uk,sameKanaMaster:sameKana,
   otherSpellings:r.otherSpellings||[],group:isBand49?'BAND49':'ICHI1_RANKED',
   study:j&&j.headword===r.japanese&&j.kana===r.kana?{code:j.code,by:'AI',model:'claude-opus-5-5',date:'2026-12-07'}:null};
  (isBand49?band49:ichi1).push(c);
 });
 counts.ichi1Ranked=ichi1.length;counts.band49=band49.length;
 const merged=[];for(let a=0,b=0;a<ichi1.length||b<band49.length;){for(let n=0;n<2&&a<ichi1.length;n++)merged.push(ichi1[a++]);if(b<band49.length)merged.push(band49[b++]);}
 const ordered=merged.map((c,i)=>({order:i+1,...c}));counts.pool=ordered.length;
 counts.studyJudged=ordered.filter(c=>c.study).length;
 // Kana-headword candidates for OD-3: "usually kana" entries keep their kana form as the headword if selected.
 counts.usuallyKana=ordered.filter(c=>c.usuallyKana).length;
 const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 cached=freeze({schema:SCHEMA,sourceSnapshotId:cand.sourceSnapshotId,sourceRecordsSha256:cand.sourceRecordsSha256,firstPosition:FIRST_POSITION,
  lastMaster:LAST_MASTER,ordering:'OD-2 (a) as amended 2026-12-09: two ranked ichi1 candidates, then one band-49 candidate, each in its existing order',
  counts,excludedMaster:masterRefs,excludedPrior:priorRefs,candidates:ordered,unused,
  selectionPerformed:false,reviewPerformed:false,promotionAllowed:false,learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,FIRST_POSITION,LAST_MASTER,SOURCE006_RECORDS_SHA256,prepare});
