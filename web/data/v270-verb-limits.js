'use strict';
// v2.70 F27-003: verb-limit rows for the 3 verbs promoted in v2.70 (V005745–V005994): 持ち上げる, 変える and お世話になる,
// the same review v2.50 and v2.60 gave their verbs (V250-/V260-VERB-LIMITS-SHEET-001). Until every row is ACCEPTed (and its
// snapshot still matches), effective() is null and the Grammar Engine generates none of them for ために, ようにする,
// Nに＋受身, つもり, てみる, ことにする, 使役Vてください, ところだ or the v2.50 generators (たびに, 最中に, ているうちに): it
// refuses verbs after V003750 without a row. Once accepted, a row's group also feeds the v2.70 base-pattern table
// (web/data/v270-base-patterns.js classes()). Columns, groups and flags as v2.50. Flags are conservative generation defaults
// for context-free drills, not grammatical prohibitions. Drafted by Claude (claude-opus-5-5), 2026-12-15.
// Row: [verb, group, ために, ようにする, ないようにする, passive, deliberate, たびに, 最中に, ているうちに, reason]
// A = ALLOW, E = EXCLUDE
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const fs=require('fs'),path=require('path'),STORE=path.join(__dirname,'v270-owner-verb-limit-decisions.json');
const SCHEMA='V270-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V270-VERB-LIMITS-SHEET-\d{3}$/,FIRST='V005745',LAST='V005994';
const storeData=fs.existsSync(STORE)?require(STORE):{schema:SCHEMA,decisions:[]};
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','deliberate','tabi_ni','saichuu_ni','uchi_ni',
 'claude_reason','snapshot','owner_decision','owner_note']);
const GROUPS=Object.freeze({VOLITIONAL:'Controllable action.',NONVOL:'Not normally under the subject\'s control.',HONORIFIC:'Humble or honorific verb.',
 HARMFUL:'Harmful act: kept out of intention, request and trial items.'});
const LIMITS=Object.freeze([
 ['持ち上げる','VOLITIONAL','A','A','A','A','A','A','A','A','A controllable physical action: 持ち上げるために, 膝を曲げて持ち上げるようにする, 一人で持ち上げないようにする, 持ち上げてみる, 持ち上げるたびに, 持ち上げている最中に, 何度も持ち上げているうちに are all natural. Passive 持ち上げられる is natural (also "be flattered", a separate sense).'],
 ['変える','VOLITIONAL','A','A','A','A','A','A','A','A','A controllable action: 習慣を変えるために, 変えるようにする, 設定を変えないようにする, 変えてみる, 髪型を変えるたびに, 設定を変えている最中に, 何度も変えているうちに are natural. Passive 変えられる is natural, though the same form is also the potential.'],
 ['お世話になる','NONVOL','E','E','A','E','E','A','E','A','Being cared for or helped is not an action the subject performs, so the context-free drills use the NONVOL defaults. This is a teaching filter, not a claim that the excluded forms are ungrammatical: お世話になることにする and お世話になるつもり are natural where arrangements are chosen, and context can make positive ようにする and other excluded constructions possible. 人にお世話にならないようにする, お世話になるたびに and 長くお世話になっているうちに are natural drills. The generic passive drill (お世話になられる, which may read as honorific) stays out. Base drills: ～たい is kept by the owner (これからもこちらでお世話になりたいです) and ～ています stays (いつもお世話になっています); ～てください, ～てもいいです, ～てはいけません and ～なければなりません keep the NONVOL default (しばらくお世話になってもいいですか is natural in context).']
].map(Object.freeze));
const F={A:'ALLOW',E:'EXCLUDE'};
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const VERB=['V1','V2','V3'],vid=n=>'V'+String(n).padStart(6,'0');
// The new verbs: Master V005745–V005994, which must agree with the v2.70 effective entries (all 250 accepted, contiguous).
// Computed once per process: the effective entries and Master do not change while it runs, and classes() in
// v270-base-patterns.js reads these rows on every call (rebuilding the effective entries each time cost seconds per test).
let verbsCache=null;
function masterVerbs(){if(!verbsCache)verbsCache=freeze(computeVerbs());return verbsCache;}
function computeVerbs(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id>=FIRST&&e.id<=LAST);
 const eff=require('./v270-effective-entries.js').prepare().entries;
 if(eff.length!==250||eff.some((e,i)=>e.order!==i+1))throw new Error('v2.70 effective entries are not complete');
 const planned=eff.filter(e=>VERB.includes(e.pos)).map(e=>({id:vid(5744+e.order),japanese:e.headword,kana:e.kana,pos:e.pos}));
 if(master.length){const m=new Map(master.map(e=>[e.id,e]));for(const p of planned){const x=m.get(p.id);if(!x||x.japanese!==p.japanese||x.kana!==p.kana)throw new Error('Master '+p.id+' does not match the planned verb '+p.japanese);}}
 return planned;
}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 const out=LIMITS.map(([verb,group,t,y,n,p,d,tb,sc,uc,reason])=>{const e=by.get(verb);if(!e)throw new Error('Not a v2.70 verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi:F[t],youNiSuru:F[y],youNiSuruNegative:F[n],passive:F[p],deliberate:F[d],tabiNi:F[tb],saichuuNi:F[sc],uchiNi:F[uc],reason:(GROUPS[group]+' '+reason).trim()};});
 if(out.length!==by.size||new Set(out.map(r=>r.masterId)).size!==out.length)throw new Error('Every v2.70 verb needs exactly one row');
 return out;
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.masterId,r.verb,r.group,r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive,r.deliberate,r.tabiNi,r.saichuuNi,r.uchiNi])).digest('hex');
function validateEntry(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^V\d{6}$/.test(e.masterId||'')||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')
  throw new Error('Invalid owner verb-limit decision');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner verb-limit store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.masterId,e);return m;}
// An ACCEPT with a note is binding: the row counts as confirmed only once NOTE_DISPOSITIONS records that the note confirms
// it; a note asking for a change is applied through OWNER_REVISIONS / OWNER_CONTEXT / OWNER_GROUP, so the confirmed snapshot
// stays on the sheet's values (as v2.50 and v2.60).
// V270-VERB-LIMITS-SHEET-001 (2026-12-15): all 3 ACCEPT with notes; group and all eight flags as drafted.
//   持ち上げる, 変える: notes confirm; 持ち上げられる／変えられる are passive or potential by context (the flatter sense of
//     持ち上げる is separate; do not confuse 変える with intransitive 変わる). Recorded; no flag change.
//   お世話になる: NONVOL and the flags retained. Correction applied to the reason below (a context-free teaching filter, not
//     grammatical impossibility; お世話になることにする／つもり are natural where arrangements are chosen). The note adds an
//     explicit base-drill KEEP for GP000003 (お世話になりたいです): BASE_KEEP, applied by v270-base-patterns.js effective().
//     ～ています stays (NONVOL keeps GP000002); しばらくお世話になってもいいですか is natural in context; the generic passive
//     drill お世話になられる stays out (passive EXCLUDE).
const NOTE_DISPOSITIONS=Object.freeze(new Set(['持ち上げる','変える','お世話になる']));
// Owner base-pattern KEEP overrides for these verbs (verb → base pattern IDs drilled despite the group rule).
const BASE_KEEP=Object.freeze(new Map([['お世話になる',Object.freeze(['GP000003'])]]));
const OWNER_CONTEXT=Object.freeze([]);
const OWNER_REVISIONS=Object.freeze([]);
const OWNER_GROUP=Object.freeze(new Map());
const DISPOSED_SHEET='V270-VERB-LIMITS-SHEET-001';
const confirmed=(r,d)=>{const e=d.get(r.masterId);return !!e&&e.decision==='ACCEPT'&&e.snapshot===snapshot(r)&&(!e.ownerNote||(e.sheetId===DISPOSED_SHEET&&NOTE_DISPOSITIONS.has(r.verb)));};
function status(source=storeData){const d=latest(source),all=rows(),ok=all.filter(r=>confirmed(r,d)).length;return {listed:all.length,confirmed:ok,pending:all.length-ok,open:ok!==all.length};}
// Rows for the engine's limits table (merged with the v2.10 table); null while any row is unconfirmed.
function effective(source=storeData){
 if(!history(source).length)return null; // no owner decision yet: nothing can be confirmed (and rows() is not built)
 if(status(source).open)return null;const out={};
 const ctx=new Map(OWNER_CONTEXT),revisions=new Map(OWNER_REVISIONS);
 for(const r of rows()){const x={tameNi:r.tameNi,youNiSuru:r.youNiSuru,youNiSuruNegative:r.youNiSuruNegative,passive:r.passive,deliberate:r.deliberate,
  causativeRequest:r.deliberate,tabiNi:r.tabiNi,saichuuNi:r.saichuuNi,uchiNi:r.uchiNi};for(const f of ctx.get(r.verb)||[])x[f]='CONTEXT';
  const rev=revisions.get(r.verb)||{};Object.assign(x,rev);if('deliberate' in rev)x.causativeRequest=rev.deliberate;out[r.masterId]=x;}
 return freeze(out);
}
function prepareSheet({number=1,source=storeData}={}){
 const id='V270-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=rows().filter(r=>!confirmed(r,d)).map((r,n)=>freeze({sheet_id:id,row:String(n+1),master_id:r.masterId,verb:r.verb,kana:r.kana,group:r.group,
  tame_ni:r.tameNi,you_ni_suru:r.youNiSuru,nai_you_ni_suru:r.youNiSuruNegative,passive:r.passive,deliberate:r.deliberate,tabi_ni:r.tabiNi,saichuu_ni:r.saichuuNi,uchi_ni:r.uchiNi,claude_reason:r.reason,
  snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows:list,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source=storeData}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[r.masterId,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V270 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.master_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.master_id);
  const x=live.get(r.master_id);if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.verb+'): row changed since export; re-export');
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT or REVISE');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT or REVISE');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),masterId:r.master_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',
   reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,COLUMNS,FIRST,STORE,LIMITS,OWNER_CONTEXT,OWNER_REVISIONS,OWNER_GROUP,BASE_KEEP,rows,snapshot,history,latest,status,effective,prepareSheet,importSheet});
