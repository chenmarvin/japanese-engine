'use strict';
// Effective v1.70 entries after every owner decision: ratified draft -> owner REVISE overlay -> binding note
// text -> owner-accepted identity change. Also the slot ledger for the 2,000 target. Read-only: no draft,
// AI report, source or Master file is changed and nothing is promoted.
const notes=require('./v170-owner-note-changes.js');
const identityDecisions=require('./v170-owner-identity-decisions.js');
const CHANGES=require('./v170-owner-identity-changes.js');
const TYPES=Object.freeze(['DISPLAY_KANA','RESPELL','REPLACE_WORD','DROP']);
const KANA=/^[぀-ヿー]+$/u;
const BASE={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',
 さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',
 だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',
 ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',
 や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n'};
function romaji(kana){
 let out='';
 for(let i=0;i<kana.length;i++){
  const ch=kana[i],next=kana[i+1];
  if(ch==='っ'){const r=romaji(kana.slice(i+1,i+2));out+=r[0]==='c'?'t':r[0];continue;}
  if('ゃゅょ'.includes(next)&&next){const b=BASE[ch],v={ゃ:'a',ゅ:'u',ょ:'o'}[next];out+=/^(shi|chi|ji)$/.test(b)?b.slice(0,-1)+v:b.slice(0,-1)+'y'+v;i++;continue;}
  if(!(ch in BASE))throw new Error('Unmapped kana '+ch+' in '+kana);
  out+=BASE[ch];
 }
 return out;
}
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function validateChange(key,ch){
 if(!ch||!TYPES.includes(ch.type))throw new Error('Invalid identity change '+key);
 if(ch.type==='DISPLAY_KANA'&&(!KANA.test(ch.headword||'')||!Array.isArray(ch.alsoWritten)||!ch.alsoWritten.length))throw new Error('DISPLAY_KANA needs a kana headword and also-written spellings: '+key);
 if(ch.type==='REPLACE_WORD'){
  for(const f of ['headword','kana','romaji'])if(typeof ch[f]!=='string'||!ch[f])throw new Error('REPLACE_WORD missing '+f+': '+key);
  for(const f of ['en','zh','ja','ka','xen','xzh'])if(!ch.c?.[f])throw new Error('REPLACE_WORD needs full bilingual content ('+f+'): '+key);
  if(!require('./v170-promotion-pos.js').CONTROLLED.includes(ch.pos))throw new Error('REPLACE_WORD needs a controlled POS: '+key);
 }
 if(ch.kana&&!KANA.test(ch.kana))throw new Error('Identity kana must be kana: '+key);
 if(ch.romaji&&ch.kana&&romaji(ch.kana)!==ch.romaji)throw new Error('Identity romaji does not match kana: '+key+' '+ch.romaji+' vs '+romaji(ch.kana));
 if(ch.type==='DROP'&&(typeof ch.reason!=='string'||!ch.reason.trim()))throw new Error('DROP needs a reason: '+key);
 for(const [k,v] of Object.entries(ch.c||{})){
  if(!Object.hasOwn(notes.FIELDS,k)||typeof v!=='string'||!v.trim())throw new Error('Invalid identity text change '+k+' in '+key);
  if(k==='ka'&&!/^[぀-ヿー 、。？！]+$/u.test(v))throw new Error('Identity example kana must be kana only: '+key);
 }
}
// Owner-accepted identity changes that are implemented, keyed by note key.
function accepted(identityStore,table=CHANGES){
 const decided=identityDecisions.latest(identityStore),noteRecords=notes.prepare(undefined,undefined,undefined,identityStore).records;
 const byKey=new Map(noteRecords.map(r=>[r.key,r]));
 for(const [key,ch] of Object.entries(table)){
  validateChange(key,ch);
  const n=byKey.get(key);
  if(!n||!['IDENTITY_PENDING','IDENTITY_CONFIRMED'].includes(n.disposition))throw new Error('Identity change without an identity note: '+key);
  if(!['ACCEPT','REVISE'].includes(decided.get(key)?.decision))throw new Error('Identity change without an owner ACCEPT/REVISE: '+key);
 }
 const out=new Map();
 for(const [key,ch] of Object.entries(table))out.set(key,{...ch,store:byKey.get(key).store,id:byKey.get(key).id});
 return out;
}
// The editorial packet takes ~10 s to prepare and is immutable within a process, so it is computed once.
let packetCache=null;
function packetRecords(){return packetCache||(packetCache=require('./v170-ai-editorial-packet.js').prepare().records);}
function baseMain(){
 const records=packetRecords();
 const revisions=new Map(require('./v170-owner-applied-revisions.js').prepare(records).revisions.map(r=>[r.selectionId,r.after]));
 return records.map(r=>{const d={...r.currentDraft,...(revisions.get(r.selectionId)||{})};
  return {store:'MAIN',id:r.selectionId,sourceRef:r.sourceRef,originalHeadword:r.identity?.currentHeadword||d.canonicalHeadword,
   originalKana:d.correctedKana||r.identity?.currentKana||r.identity?.sourceKana||'',romaji:d.romaji,draft:d};});
}
function baseReplacements(){
 return require('./v170-replacement-review.js').prepare().records.map(r=>({store:'REPLACEMENT',id:r.replacementId,rank:r.rank,tier:r.tier,
  sourceRef:r.sourceRef,originalHeadword:r.draft.japanese,originalKana:r.draft.kana,romaji:r.draft.romaji,draft:r.draft}));
}
let defaultCache=null;
const prefixCache=new Map();
function prepare({identityStore,table=CHANGES,excludeNotePrefix=''}={}){
 const plain=identityStore===undefined&&table===CHANGES;
 if(plain&&!excludeNotePrefix&&defaultCache)return defaultCache;
 if(plain&&excludeNotePrefix&&prefixCache.has(excludeNotePrefix))return prefixCache.get(excludeNotePrefix);
 // v2.70 F27-005: the default result is shared between test processes through the disk cache (prepare-disk-cache.js).
 const result=plain&&!excludeNotePrefix&&typeof __filename==='string'?require('./prepare-disk-cache.js').cached(__filename,'v170-effective-entries',()=>compute(identityStore,table,excludeNotePrefix))
  :compute(identityStore,table,excludeNotePrefix);
 if(plain&&!excludeNotePrefix)defaultCache=result;
 if(plain&&excludeNotePrefix)prefixCache.set(excludeNotePrefix,result);
 return result;
}
function compute(identityStore,table,excludeNotePrefix=''){
 const noteResult=notes.prepare(undefined,undefined,undefined,identityStore);
 const text={MAIN:notes.changesById('MAIN',noteResult,excludeNotePrefix),REPLACEMENT:notes.changesById('REPLACEMENT',noteResult,excludeNotePrefix)};
 const identity=new Map();for(const [key,ch] of accepted(identityStore,table))if(!(excludeNotePrefix&&key.startsWith(excludeNotePrefix)))identity.set(ch.store+':'+ch.id,{key,...ch});
 const build=b=>{
  let d=notes.applyChanges(b.draft,text[b.store].get(b.id)?.changes);
  const ch=identity.get(b.store+':'+b.id);
  let headword=b.originalHeadword,kana=b.originalKana,rom=b.romaji,alsoWritten=[],status='ACTIVE';
  if(ch){
   d=notes.applyChanges(d,ch.c);
   if(ch.type==='DROP')status='DROPPED';
   if(ch.type==='DISPLAY_KANA'){alsoWritten=[...ch.alsoWritten];headword=ch.headword;}
   if(ch.type==='RESPELL'){headword=ch.headword||headword;kana=ch.kana||kana;rom=ch.romaji||rom;alsoWritten=[...(ch.alsoWritten||[])];}
   if(ch.type==='REPLACE_WORD'){headword=ch.headword;kana=ch.kana;rom=ch.romaji;}
  }
  return {store:b.store,id:b.id,sourceRef:b.sourceRef,status,headword,kana,romaji:rom,alsoWritten,
   meanings:{...d.meanings},coreExampleJapanese:d.coreExampleJapanese,coreExampleKana:d.coreExampleKana,
   coreExampleTranslations:{...d.coreExampleTranslations},originalHeadword:b.originalHeadword,originalKana:b.originalKana,
   ...(ch&&ch.type==='REPLACE_WORD'?{pos:ch.pos}:{}),
   identityChange:ch?{key:ch.key,type:ch.type,...(ch.linkTo?{linkTo:ch.linkTo}:{}),...(ch.note||ch.reason?{note:ch.note||ch.reason}:{})}:null,
   ...(b.rank?{rank:b.rank,tier:b.tier}:{}),eligibleForPromotion:false};
 };
 const main=baseMain().map(build),replacements=baseReplacements().map(build);
 return freeze({schema:'V170-EFFECTIVE-ENTRIES-1',main,replacements,slots:ledger(main,replacements),promotionPerformed:false});
}
// Slot ledger: 500 new words on top of the 1,500 approved. Main entries that are alternate spellings or
// dropped do not add vocabulary; accepted, active replacements fill those slots in candidate-rank order.
function ledger(main,replacements){
 const altSource=require('./v170-alternate-spellings-source.js');
 const alt=new Set(altSource.prepare({masterEntries:require('./v170-master-baseline.js').entries,packetRecords:packetRecords(),
  ownerDecisions:require('./v170-owner-editorial-decisions.js').latest(),identityLinks:identityLinks()}).links.map(l=>l.selectionId));
 const replacementDecisions=new Map(require('./v170-replacement-review.js').latest().map(e=>[e.replacementId,e.decision]));
 // Exact duplicates of an approved Master word (same headword and reading, e.g. 机/客/極める) are already
 // vocabulary: owner-accepted content, but no new word and no slot.
 const masterKeys=new Set(require('./v170-master-baseline.js').entries.map(m=>m.japanese+'|'+m.kana));
 const exactDuplicate=e=>masterKeys.has(e.headword+'|'+e.kana);
 const mainNew=main.filter(e=>e.status==='ACTIVE'&&!alt.has(e.id)&&!exactDuplicate(e));
 const pool=replacements.filter(e=>e.status==='ACTIVE'&&!exactDuplicate(e)&&replacementDecisions.get(e.id)==='ACCEPT').sort((a,b)=>a.rank-b.rank);
 const needed=500-mainNew.length,assigned=pool.slice(0,Math.max(0,needed));
 return {target:2000,approvedBaseline:1500,mainNewWords:mainNew.length,mainAlternateSpellings:main.filter(e=>e.status==='ACTIVE'&&alt.has(e.id)).length,
  mainDropped:main.filter(e=>e.status==='DROPPED').length,
  mainExactMasterDuplicates:main.filter(e=>e.status==='ACTIVE'&&!alt.has(e.id)&&exactDuplicate(e)).map(e=>e.id),replacementSlotsNeeded:needed,acceptedReplacementsAvailable:pool.length,
  replacementsAssigned:assigned.length,replacementSurplus:pool.length-assigned.length,shortfall:Math.max(0,needed-pool.length),
  assignedReplacementIds:assigned.map(e=>e.id),reserveReplacementIds:pool.slice(assigned.length).map(e=>e.id),
  newWordsTotal:mainNew.length+assigned.length};
}
// Owner-scoped also-written links created by DROP changes (e.g. 才 -> 歳 for the age counter only).
function identityLinks(identityStore,table=CHANGES){
 const out=[];
 for(const [key,ch] of accepted(identityStore,table))if(ch.type==='DROP'&&ch.linkTo)out.push({masterId:ch.linkTo.masterId,selectionId:ch.id,note:ch.linkTo.note,ownerDecision:key});
 return out;
}
module.exports=Object.freeze({TYPES,romaji,prepare,identityLinks,accepted,packetRecords});
