'use strict';
// v2.20 F22-002: complete-entry drafts for the 750 selected words, written by Claude (Opus 5.5) and marked AI-drafted
// (AC-F22-002-08). Nothing here is learner-facing: every entry needs an owner decision (F22-003).
// The text lives in v220-entry-drafts.js; the checks are the shared v1.90 ones (v190-draft-checks.js), run against
// Master V000001–V003750 and the v2.20 selection, with readings compared as hiragana (AC-F22-007-02: shared code).
// Romaji (AC-F22-002-03) follows the Master convention, as v2.00's romaji() does: katakana is read as hiragana, the long
// mark repeats the vowel before it (カード → kaado, メートル → meetoru) and っ doubles the next consonant. v2.00's function
// has no small vowels; Master writes them as one syllable (フォーク → fooku, パーティー → paatii), so ファ → fa,
// ティ → ti, ディ → di, ウェ → we, チェ → che, フィ → fi, ヴ → vu. For kana without small vowels the result equals v2.00's.
const SCHEMA='V220-DRAFTS-1';
const LAST_MASTER='V003750';
const base=require('./v170-effective-entries.js').romaji;
function romaji(kana){
 const h=String(kana).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
 const tokens=[];
 for(let i=0;i<h.length;i++){
  const ch=h[i],next=h[i+1];
  if(ch==='ー'||ch==='っ'){tokens.push(ch);continue;}
  if(next&&'ぁぃぅぇぉ'.includes(next)){
   const v={ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o'}[next],c=ch==='う'?'w':ch==='ゔ'?'v':base(ch).replace(/[aiueo]$/,'');
   tokens.push(c+v);i++;continue;
  }
  if(ch==='ゔ'){tokens.push('vu');continue;}
  if(next&&'ゃゅょ'.includes(next)){tokens.push(base(ch+next));i++;continue;}
  tokens.push(base(ch));
 }
 let out='';
 tokens.forEach((t,i)=>{
  if(t==='ー'){out+=out.slice(-1);return;}
  if(t==='っ'){const n=tokens[i+1]||'';out+=n[0]==='c'?'t':n[0]||'';return;}
  out+=t;
 });
 return out;
}
let cached=null;
function prepare(){
 if(cached)return cached;
 const sel=require('./v220-selection.js').prepare(),{drafter,ROWS}=require('./v220-entry-drafts.js');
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
   origin:s.origin,draftSource:'V220_CLAUDE_DRAFT',drafter,aiDrafted:true}));
 }
 cached=Object.freeze({schema:SCHEMA,draftedCount:drafts.length,target:sel.target,drafts:Object.freeze(drafts),learnerFacing:false});
 return cached;
}
let checked=null;
function checks(){
 if(!checked)checked=require('./v190-draft-checks.js').check(prepare().drafts,{foldKana:true,
  master:require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),selection:require('./v220-selection.js').prepare()});
 return checked;
}
module.exports=Object.freeze({SCHEMA,LAST_MASTER,romaji,prepare,checks});
