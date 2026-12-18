'use strict';
// v2.00 F20-002: complete-entry drafts for the 750 selected words, written by Claude (Opus 5.5) and marked
// AI-drafted (AC-F20-002-07). Nothing here is learner-facing: every entry needs an owner decision (F20-003).
// The text lives in v200-entry-drafts.js; the checks are the v1.90 ones, run against Master V000001–V003000 and
// the v2.00 selection (AC-F20-007-02: shared code, not a copied module).
const SCHEMA='V200-DRAFTS-1';
const LAST_MASTER='V003000';
// Katakana is read as hiragana and the long mark repeats the vowel before it (ボール → booru), as Master writes it.
function romaji(kana){
 const base=require('./v170-effective-entries.js').romaji;
 return kana.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)).split('ー').map(base)
  .reduce((out,part,i)=>i?out+out.slice(-1)+part:part,'');
}
let cached=null;
function prepare(){
 if(cached)return cached;
 const sel=require('./v200-selection.js').prepare(),{drafter,ROWS}=require('./v200-entry-drafts.js');
 const byKey=new Map(ROWS.map(r=>[r[0],r]));
 if(byKey.size!==ROWS.length)throw new Error('Duplicate draft row');
 const selectedKeys=new Set(sel.selected.map(s=>s.headword+'|'+s.kana));
 for(const k of byKey.keys())if(!selectedKeys.has(k))throw new Error('Draft for a word that is not selected: '+k);
 const drafts=[];
 for(const s of sel.selected){
  const r=byKey.get(s.headword+'|'+s.kana);
  if(!r)continue; // not drafted yet
  drafts.push(Object.freeze({order:s.order,entryId:s.entryId,headword:s.headword,kana:s.kana,romaji:romaji(s.kana),pos:r[1],proposedLevel:s.proposedLevel,
   meanings:Object.freeze({en:r[2],'zh-TW':r[3]}),example:Object.freeze({japanese:r[4],kana:r[5],en:r[6],'zh-TW':r[7]}),
   draftSource:'V200_CLAUDE_DRAFT',drafter,aiDrafted:true}));
 }
 cached=Object.freeze({schema:SCHEMA,draftedCount:drafts.length,target:sel.target,drafts:Object.freeze(drafts),learnerFacing:false});
 return cached;
}
let checked=null;
function checks(){
 if(!checked)checked=require('./v190-draft-checks.js').check(prepare().drafts,{
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),selection:require('./v200-selection.js').prepare()});
 return checked;
}
module.exports=Object.freeze({SCHEMA,LAST_MASTER,romaji,prepare,checks});
