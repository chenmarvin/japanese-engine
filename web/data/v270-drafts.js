'use strict';
// v2.70 F27-003: complete-entry drafts for the 250 selected words, written by Claude (Opus 5.5) and marked AI-drafted
// (AC-F27-003-03). Nothing here is learner-facing: every entry needs an owner decision on a V270 review sheet.
// The text lives in v270-entry-drafts.js. The checks are the shared v1.90 ones (v190-draft-checks.js), run against the
// live Master V000001–V005744 and the v2.70 selection, with readings compared as hiragana and mixed-script headwords
// (生ビール, セーラー服) compared as in v2.60; the romaji is v2.20's, shared rather than copied.
const SCHEMA='V270-DRAFTS-1';
const LAST_MASTER='V005744';
const romaji=require('./v220-drafts.js').romaji;
let cached=null;
function prepare(){
 if(cached)return cached;
 const sel=require('./v270-selection.js').prepare(),{drafter,ROWS}=require('./v270-entry-drafts.js');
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
   alternateSpelling:s.alternateSpelling,searchSpelling:s.searchSpelling,headwordRule:s.headwordRule,headwordNote:s.headwordNote,levelReason:s.levelReason,
   origin:'SPEC1_GAI1',draftSource:'V270_CLAUDE_DRAFT',drafter,aiDrafted:true}));
 }
 cached=Object.freeze({schema:SCHEMA,draftedCount:drafts.length,target:sel.target,drafts:Object.freeze(drafts),learnerFacing:false});
 return cached;
}
let checked=null;
function checks(){
 if(!checked)checked=require('./v190-draft-checks.js').check(prepare().drafts,{foldKana:true,mixedScript:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),selection:require('./v270-selection.js').prepare()});
 return checked;
}
module.exports=Object.freeze({SCHEMA,LAST_MASTER,romaji,prepare,checks});
