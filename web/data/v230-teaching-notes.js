'use strict';
// v2.30 F23-004 (OD-6, AC-F23-004-01): every owner note on the v2.10 and v2.20 sheets, classified by Claude. Sources: v2.10
// usage, usage-confirmation, grammar, grammar-confirmation and verb-limit sheets; v2.20 vocabulary, confirmation, grammar
// and grammar-confirmation sheets. (The v2.10 grammar-selection notes were binding pattern corrections, applied in F23-001.)
// Classes:
//  TEACHING            asks to teach, distinguish, contrast or mention something: drafted as a v2.30 usage note
//  SPELLING_DECISION   a headword, alternate-spelling or headword-note decision, applied at v2.20 promotion
//  APPLIED_CORRECTION  a correction to the entry's meaning or example, applied (its explanation justifies the change)
//  CONFIRMS_DRAFT      the note only confirms the draft (and, on vocabulary sheets, the provisional level)
//  APPLIED_REVISION    a note on a grammar, usage or confirmation item, applied to that item through its revision table
//  GENERATION_DECISION a verb-limit decision, applied to generation
// Notes that a broad keyword scan flags but that are not TEACHING are listed on V230-TEACHING-SCAN-SHEET-001, so the owner
// can ask for any of them to be drafted.
const drafts=require('./v230-usage-note-drafts.js');
const STORES=[
 ['v220-owner-review-decisions.json','vocabulary',e=>e.headword+' '+e.entryId],
 ['v220-owner-confirm-decisions.json','confirmation',e=>e.sourceRef],
 ['v220-owner-grammar-decisions.json','grammar',e=>e.itemId],
 ['v220-owner-grammar-confirm-decisions.json','grammar-confirmation',e=>e.itemId],
 ['v210-owner-usage-decisions.json','usage',e=>e.usageId+' '+e.masterId],
 ['v210-owner-usage-confirm-decisions.json','usage-confirmation',e=>e.usageId],
 ['v210-owner-grammar-decisions.json','grammar',e=>e.itemId],
 ['v210-owner-grammar-confirm-decisions.json','grammar-confirmation',e=>e.itemId],
 ['v210-owner-verb-limit-decisions.json','verb-limit',e=>e.masterId],
];
const BOILERPLATE=[/Owner:\s*/g,/Accept( with correction)?;?/g,/Headword, reading, romani[sz]ation, POS, bilingual meanings and example are appropriate; retain as drafted\.?/g,
 /Confirm N[345] (as a )?provisional( curriculum level)?[^.;]*[.;]?/g,/N[345] provisional confirmed\.?/g,/Retain N[345] provisional\.?/g,/retain as drafted\.?/gi];
// The broad scan (OD-6): wording that may carry teaching guidance.
const SCAN=/distinct|distinguish|separate|versus|\bvs\b|teach|contrast|mention|common|usual|often|fixed|polite|formal|colloquial|casual|register|written|spoken|do not|does not|not (?:a|an|the)\b|imply|differ|homophone|same reading|rather than|instead|used (?:in|with|for|as)|collocat|construction|nuance|sense|prefer|primary|kana|spelling|literary|dialect|honorific|humble|respectful|context|confus|avoid|note that|also means|can also/i;
const SPELLING=/alternate_spelling|headword_note|spelling|primary|search[- ]only|ateji|kana (?:headword|display)|learner-facing kana|learner-facing spelling/i;
// Owner corrections on V230-TEACHING-SCAN-SHEET-001 (2026-12-11), binding: くり is a spelling decision, not an applied
// correction; the パーセント note confirmed an already-correct example; the 欲しい note (Nが欲しい vs Vてほしい) is
// instructional and is cross-linked to GP000063 / HT000122 through a usage note (UN000640).
const OWNER_RECLASSIFIED=Object.freeze({'V220-REVIEW-SHEET-007#38':'SPELLING_DECISION','V220-REVIEW-SHEET-014#19':'CONFIRMS_DRAFT','V220-REVIEW-SHEET-009#23':'TEACHING'});
let cache=null;
function residual(note){let r=note;for(const b of BOILERPLATE)r=r.replace(b,' ');return r.replace(/\s+/g,' ').trim();}
function prepare(){
 if(cache)return cache;
 const teaching=new Map();for(const d of drafts.DRAFTS)for(const ref of d[5])teaching.set(ref,d[0]);
 const notes=[];
 for(const [file,kind,word] of STORES)for(const e of require('./'+file).decisions){
  const ref=e.sheetId+'#'+e.sheetRow,note=e.ownerNote||'',rest=residual(note);let cls;
  if(teaching.has(ref))cls='TEACHING';
  else if(OWNER_RECLASSIFIED[ref])cls=OWNER_RECLASSIFIED[ref];
  else if(kind==='verb-limit')cls='GENERATION_DECISION';
  else if(kind!=='vocabulary')cls='APPLIED_REVISION';
  else if(!rest)cls='CONFIRMS_DRAFT';
  else if(SPELLING.test(rest))cls='SPELLING_DECISION';
  else cls='APPLIED_CORRECTION';
  notes.push(Object.freeze({ref,kind,word:word(e),note,class:cls,flagged:SCAN.test(rest),usageFor:teaching.get(ref)||null}));
 }
 const refs=new Set(notes.map(n=>n.ref));for(const r of teaching.keys())if(!refs.has(r))throw new Error('Usage-note source is not an owner note: '+r);
 const counts={};for(const n of notes)counts[n.class]=(counts[n.class]||0)+1;
 for(const [r,c] of Object.entries(OWNER_RECLASSIFIED)){const n=notes.find(x=>x.ref===r);if(!n||n.class!==c)throw new Error('Owner reclassification not applied: '+r);}
 // The scan sheet listed the notes as classified before the owner's reclassification (snapshot-bound rows).
 const before=n=>OWNER_RECLASSIFIED[n.ref]?{...n,class:n.ref==='V220-REVIEW-SHEET-007#38'||n.ref==='V220-REVIEW-SHEET-014#19'?'APPLIED_CORRECTION':'SPELLING_DECISION'}:n;
 cache=Object.freeze({notes:Object.freeze(notes),counts:Object.freeze(counts),scanList:Object.freeze(notes.filter(n=>n.flagged&&n.kind==='vocabulary'&&(n.class!=='TEACHING'||OWNER_RECLASSIFIED[n.ref])).map(before))});
 return cache;
}
const REASON={SPELLING_DECISION:'Spelling or headword decision; applied at v2.20 promotion (alsoWritten, searchSpellings or the headword note).',
 APPLIED_CORRECTION:'Correction to the meaning or example, applied; the note explains the change rather than asking for teaching.'};
module.exports=Object.freeze({STORES,SCAN,REASON,OWNER_RECLASSIFIED,residual,prepare});
