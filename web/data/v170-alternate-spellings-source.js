'use strict';
// Owner-accepted v1.70 entries that duplicate an approved Master word become alternate
// spellings on that word (owner direction 2026-11-04) instead of new vocabulary entries.
// A link is made only for an AI duplicate-slot rejection (REJECT_CANDIDATE) to a Master ID the assessment
// cites with matching kana: shared kana alone never proves the same word (記者／汽車, 各／書く).
// Several cited IDs are narrowed by the rules below; anything still ambiguous stays unresolved.
const SCHEMA='V170-MASTER-ALTERNATE-SPELLINGS-1';
const STATUS='OWNER_ACCEPTED_PROVISIONAL';
function freeze(v){if(v&&typeof v==='object'){for(const c of Object.values(v))freeze(c);Object.freeze(v);}return v;}
function note(english){const m=/\(([^)]*(spelling|glyph|character|orthography|usage)[^)]*)\)/i.exec(english||'');return m?m[1]:'';}
const STOP=new Set(['to','a','an','the','of','be','or','and','one','thing','things','spelling','variant','historical','glyph','character','archaic','unusual','uncommon','rare','kanji','literary','usage','polite','with','in','on','for']);
function words(text){return new Set(String(text||'').replace(/\([^)]*\)/g,' ').toLowerCase().split(/[^a-z]+/).filter(w=>w.length>2&&!STOP.has(w)));}
function shares(a,b){const x=words(a);return [...words(b)].some(w=>x.has(w));}
function prepare({masterEntries,packetRecords,ownerDecisions,identityLinks=[]}){
 const master=new Map(masterEntries.map(e=>[e.id,e]));
 const records=new Map(packetRecords.map(r=>[r.selectionId,r]));
 const links=[],unresolved=[],ownerChoice=[];
 for(const d of ownerDecisions){
  if(d.decision!=='ACCEPT')continue;
  const r=records.get(d.selectionId);
  if(!r)throw new Error('Owner decision for unknown entry '+d.selectionId);
  const spelling=r.identity.currentHeadword,kana=r.identity.currentKana;
  const sameKana=masterEntries.filter(e=>e.kana===kana);
  if(!sameKana.length)continue; // a new word, not a duplicate
  // Owner override: owner_note "alt: <approved headword>" makes this an alternate spelling of that word.
  const alt=/^\s*alt\s*[:：]\s*(\S+)/i.exec(d.ownerNote||'');
  if(alt){
   const target=sameKana.filter(e=>e.japanese===alt[1]||e.id===alt[1]);
   if(target.length!==1){unresolved.push({selectionId:r.selectionId,spelling,kana,candidates:sameKana.map(e=>e.id),reason:'OWNER_ALT_TARGET_NOT_FOUND'});continue;}
   if(target[0].japanese!==spelling)links.push({masterId:target[0].id,masterHeadword:target[0].japanese,kana,spelling,note:note(r.currentDraft?.meanings?.en),
    selectionId:r.selectionId,sourceRef:r.sourceRef,ownerDecision:d.sheetId+'#'+d.sheetRow,basis:'OWNER_NOTE_ALT',status:STATUS});
   continue;
  }
  const text=JSON.stringify(r.fullEntryAssessment);
  const cited=[...new Set(text.match(/V\d{6}/g)||[])].filter(id=>master.get(id)?.kana===kana);
  // Several cited, in order: an explicit "matches/overlapping Master … Vnnnnnn" phrase; the first ID the
  // rationale names (曳く "overlapping Master 引く V000254 rather than 弾く"); a unique candidate whose English
  // meaning shares a content word with the entry's (齒 "tooth" → 歯, not 葉 "leaf").
  const explicit=[...new Set([...text.matchAll(/(?:match(?:es|ing)?|overlap(?:s|ping)?) Master [^ "]+ (V\d{6})/g)].map(x=>x[1]))].filter(id=>cited.includes(id));
  const first=(r.fullEntryAssessment.rationale||'').match(/V\d{6}/g)?.find(id=>cited.includes(id));
  const meaningMatch=(cited.length?cited:sameKana.map(e=>e.id)).filter(id=>shares(master.get(id).meanings?.en,r.currentDraft?.meanings?.en));
  const [masterId,basis]=cited.length===1?[cited[0],'AI_CITED_MASTER_ID']:explicit.length===1?[explicit[0],'AI_EXPLICIT_MATCH_PHRASE']:
   first?[first,'AI_RATIONALE_FIRST_CITED_MASTER_ID']:cited.length>1&&meaningMatch.length===1?[meaningMatch[0],'CITED_ID_ENGLISH_MEANING_MATCH']:[];
  // A citation alone is not identity: DEFER assessments cite same-kana Master words to say they differ
  // (各 vs 書く, 今秋 vs 今週), and shared English words are too weak a signal. Auto-link only the AI's
  // explicit duplicate-slot rejections; other entries with an explicit match phrase go to the owner.
  if(r.primaryAIRecommendation!=='REJECT_CANDIDATE'){
   if(explicit.length)ownerChoice.push({selectionId:r.selectionId,spelling,kana,possibleMasterIds:explicit,reason:'AI_MATCH_PHRASE_ON_NON_DUPLICATE_RECOMMENDATION'});
   continue; // treated as a possible new word until the owner says otherwise
  }
  if(!masterId){unresolved.push({selectionId:r.selectionId,spelling,kana,candidates:sameKana.map(e=>e.id),reason:cited.length?'MULTIPLE_CITED_MASTER_IDS':'NO_CITED_MASTER_ID'});continue;}
  const target=master.get(masterId);
  if(target.japanese===spelling)continue; // identical to the approved headword; nothing to add
  links.push({masterId,masterHeadword:target.japanese,kana,spelling,note:note(r.currentDraft?.meanings?.en),
   selectionId:r.selectionId,sourceRef:r.sourceRef,ownerDecision:d.sheetId+'#'+d.sheetRow,
   basis,status:STATUS});
 }
 links.sort((a,b)=>a.masterId.localeCompare(b.masterId)||a.spelling.localeCompare(b.spelling));
 // Owner-accepted identity changes (V170-IDENTITY-SHEET) may link a dropped entry to a Master word with an owner-scoped note.
 for(const l of identityLinks){
  const target=master.get(l.masterId),r=records.get(l.selectionId);
  if(!target||!r)throw new Error('Identity link to unknown Master word or entry: '+l.ownerDecision);
  if(links.some(x=>x.selectionId===l.selectionId))throw new Error('Entry already linked: '+l.selectionId);
  links.push({masterId:target.id,masterHeadword:target.japanese,kana:r.identity.currentKana,spelling:r.identity.currentHeadword,note:l.note,
   selectionId:l.selectionId,ownerDecision:l.ownerDecision,source:'OWNER_IDENTITY_DECISION'});
 }
 const byMaster={};
 for(const l of links)(byMaster[l.masterId]||(byMaster[l.masterId]=[])).push({spelling:l.spelling,note:l.note,selectionId:l.selectionId,ownerDecision:l.ownerDecision});
 return freeze({schema:SCHEMA,status:STATUS,linkCount:links.length,masterWordCount:Object.keys(byMaster).length,
  links,byMaster,unresolved,ownerChoice,newVocabularyEntries:0,masterEntriesChanged:0,promotionPerformed:false});
}
// ownerDecisions may be passed explicitly (the import CLI passes the store it just wrote; require() caches the old file).
function current(ownerDecisions=require('./v170-owner-editorial-decisions.js').latest()){
 return prepare({masterEntries:require('./v170-master-baseline.js').entries,
  packetRecords:require('./v170-effective-entries.js').packetRecords(),ownerDecisions,
  identityLinks:require('./v170-effective-entries.js').identityLinks()});
}
// Browser file: alternate spellings keyed by Master ID; generated, never edited by hand.
function renderBrowser(result){
 const data={schema:result.schema,status:result.status,byMaster:result.byMaster};
 return "// Generated by scripts/v170-generate-alternate-spellings.js from owner decisions; do not edit.\n"+
  "(function(root,data){if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseV170AlternateSpellings=data;})"+
  "(typeof globalThis!=='undefined'?globalThis:this,Object.freeze("+JSON.stringify(data)+"));\n";
}
module.exports=Object.freeze({SCHEMA,STATUS,prepare,current,renderBrowser});
