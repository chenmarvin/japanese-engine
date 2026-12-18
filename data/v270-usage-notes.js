'use strict';
// v2.70 F27-004 — usage notes from the guidance recorded in v2.60 (AC-F27-004-01..03; OD-5 a). AI drafts
// (v270-usage-note-drafts.js) become learner-facing only after an owner ACCEPT on a V270-USAGE-SHEET. IDs continue from
// UN000656 in draft order; UN000001–UN000655 are unchanged. Shared logic: usage-note-pipeline.js.
// Guidance pool: the 91 V260-HEADWORD-SHEET notes (v260-headwords.js guidance()), the V260-KEIGO-SHEET-001 notes that
// name something to teach, and the 損する／得する notes of the V260 review and conjugation sheets. Every pool note is
// either drafted or carries a recorded reason (AC-F27-004-03).
const fs=require('fs'),path=require('path');
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v270-usage-note-drafts.js');
const STORE=path.join(__dirname,'v270-owner-usage-decisions.json');
const storeData=fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:'V270-OWNER-USAGE-DECISIONS-1',decisions:[]};
const FIRST_ID=656,LAST_MASTER='V005744';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
// Keigo-sheet rows with teaching guidance, and the Master words each may be drafted on.
const KEIGO_GUIDANCE=Object.freeze({1:['V000644','V000669'],3:['V000644'],8:['V000646','V001018'],19:['V000644'],45:['V000593','V005254'],55:['V000669','V000644']});
const DEFAULT_REASON='Confirms the headword display or a gloss already applied in v2.60 (F26-002); no separate teaching point.';
let cache=null;
function prepare(){
 if(cache)return cache;
 const master=masterEntries(),byId=new Map(master.map(e=>[e.id,e]));
 const head=require('./v260-headwords.js').guidance().map(n=>({ref:n.ref,masterIds:[n.masterId],note:n.note,label:'v2.60 headword guidance'}));
 const ks=JSON.parse(fs.readFileSync(path.join(__dirname,'v260-owner-keigo-decisions.json'),'utf8')).decisions;
 const keigo=Object.entries(KEIGO_GUIDANCE).map(([row,ids])=>{const e=ks.find(x=>x.sheetId==='V260-KEIGO-SHEET-001'&&x.sheetRow===Number(row));if(!e||!e.ownerNote)throw new Error('Keigo guidance row missing: '+row);
  return {ref:'V260-KEIGO-SHEET-001#'+row,masterIds:ids,note:e.ownerNote,label:'v2.60 keigo guidance'};});
 const rv=JSON.parse(fs.readFileSync(path.join(__dirname,'v260-owner-review-decisions.json'),'utf8')).decisions;
 const cj=JSON.parse(fs.readFileSync(path.join(__dirname,'v260-owner-conjugation-decisions.json'),'utf8')).decisions;
 const pick=(list,sheet,row,ids,label)=>{const e=list.find(x=>x.sheetId===sheet&&x.sheetRow===row);if(!e||!e.ownerNote)throw new Error('Guidance row missing: '+sheet+'#'+row);return {ref:sheet+'#'+row,masterIds:ids,note:e.ownerNote,label};};
 const words=[pick(rv,'V260-REVIEW-SHEET-001',3,['V005743'],'v2.60 review guidance'),pick(rv,'V260-REVIEW-SHEET-001',4,['V005744','V005743'],'v2.60 review guidance'),
  pick(cj,'V260-CONJUGATION-SHEET-001',3,['V005743'],'v2.60 conjugation guidance')];
 const guidance=[...head,...keigo,...words],byRef=new Map(guidance.map(n=>[n.ref,n]));
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en,refs],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!pipeline.TYPES.includes(type)||type==='CROSS_REFERENCE')throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=refs.map(r=>{const n=byRef.get(r);if(!n)throw new Error('Not a v2.60 guidance note: '+r);if(!n.masterIds.includes(masterId))throw new Error(r+' is not about '+e.japanese);return n;});
  for(const n of sources)covered.add(n.ref);
  const {links,unresolved}=pipeline.resolvePartners(master,masterId,partners);
  unresolvedPartners.push(...unresolved);
  return {usageId:'UN'+String(FIRST_ID+i).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:links,
   zhTW:zh,en,sourceNoteKeys:sources.map(n=>n.ref),sourceNotes:sources.map(n=>'['+n.label+', '+n.ref+'] '+n.note),drafter:drafts.drafter};
 });
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 for(const k of Object.keys(drafts.NOT_DRAFTED))if(!byRef.has(k))throw new Error('Not-drafted reason for a note outside the pool: '+k);
 const reasons=guidance.filter(n=>!covered.has(n.ref)).map(n=>({ref:n.ref,reason:drafts.NOT_DRAFTED[n.ref]||(n.label==='v2.60 headword guidance'?DEFAULT_REASON:null)}));
 const unaccounted=reasons.filter(r=>!r.reason).map(r=>r.ref);
 if(unaccounted.length)throw new Error('Guidance without a draft or reason: '+unaccounted.join(', '));
 cache=freeze({schema:'V270-USAGE-NOTES-1',guidanceNotes:guidance.length,covered:covered.size,notDrafted:reasons.length,accounted:covered.size+reasons.length,
  undrafted:0,notDraftedReasons:reasons,records,unresolvedPartners});
 return cache;
}
// Owner notes on V270-USAGE-SHEET-001 (all 16 ACCEPT with a note, 2026-12-14): 14 confirm the draft; 釣り and 開く take the
// owner's wording.
const REVISIONS=Object.freeze([
 ["UN000656", "NO_CHANGE", "Owner accepts; 先生がいらっしゃいます can mean comes or goes by context; おいでください suits some relationships.", null, null],
 ["UN000657", "NO_CHANGE", "Owner clarification: 伺う humbles the speaker or the in-group toward the listener; contextual humble permission statements are possible.", null, null],
 ["UN000658", "NO_CHANGE", "Owner accepts; おできになる is the established honorific; neutral polite forms can also suffice.", null, null],
 ["UN000659", "NO_CHANGE", "Owner accepts; 損する可能性がある (possibility) is not equivalent to 損できる (ability).", null, null],
 ["UN000660", "NO_CHANGE", "Owner accepts the 見る／～てみる distinction as drafted.", null, null],
 ["UN000661", "NO_CHANGE", "Owner clarification: kana for the auxiliary is a tendency, not an absolute rule; ～て行く can be real movement (食べて行く).", null, null],
 ["UN000662", "NO_CHANGE", "Owner clarification: ～てくる can mean movement toward a reference point; actual movement may be written ～て来る.", null, null],
 ["UN000663", "NO_CHANGE", "Owner accepts the 置く／～ておく distinction as drafted.", null, null],
 ["UN000664", "NO_CHANGE", "Owner accepts; optional clarification on adjective stems (高すぎる, 静かすぎる), no change to the note.", null, null],
 ["UN000665", "NO_CHANGE", "Owner accepts; ～やすい can also mean a tendency (壊れやすい); the examples stay.", null, null],
 ["UN000666", "NO_CHANGE", "Owner accepts; context decides the spelling of やめる／とめる／辞める.", null, null],
 ["UN000667", "NO_CHANGE", "Owner accepts; 点ける is typical for lights; one kanji is not forced for every sense.", null, null],
 ["UN000668", "TEXT_REVISED", "Owner correction: お is not what tells the senses apart; 釣り alone can mean change (owner wording replaces the last sentence).", "「釣り」是釣魚：「週末は川へ釣りに行きます」。付錢後找回的零錢是「お釣り」：「お釣りは100円です」。找零也可說『釣り』；『お釣り』更常見於付款情境，兩義主要依語境區分。", "釣り is fishing: 週末は川へ釣りに行きます. The change you get back after paying is お釣り: お釣りは100円です. 釣り can also mean change; お釣り is common in payment contexts. The context distinguishes the meanings."],
 ["UN000669", "NO_CHANGE", "Owner accepts; 恐れがある and おそれがある are both standard.", null, null],
 ["UN000670", "TEXT_REVISED", "Owner correction: ひらく can be intransitive too (花が開く); the note no longer draws an exclusive transitive/intransitive line (owner wording).", "「開く」讀「ひらく」時可表示打開、展開或舉辦（本を開く、会議を開く、花が開く）；讀「あく」時常指門、店等處於打開或開始營業的狀態（ドアが開く）。漢字相同，須依讀音與語境區分。", "Read ひらく, 開く can mean to open, unfold or hold an event (本を開く, 会議を開く, 花が開く). Read あく, it often means a door opens or a shop opens for business (ドアが開く). Both readings can be intransitive; context determines the reading."],
 ["UN000671", "NO_CHANGE", "Owner accepts; independent いたす written in kana remains valid.", null, null]
]);
const api=pipeline.create({version:'V270',prepare,store:storeData,revisionTable:REVISIONS,masterEntries});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,STORE,REVISIONS,prepare});
