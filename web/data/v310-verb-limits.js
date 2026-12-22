'use strict';
// v3.10 F31-005: verb-limit rows for the 14 verbs promoted in v3.10 (V006558–V006843), the same review v2.50–v3.00 gave
// their verbs (V250- to V300-VERB-LIMITS-SHEET-001). Until every row is ACCEPTed (and its snapshot still matches), effective() is
// null and the Grammar Engine generates none of them for ために, ようにする, Nに＋受身, つもり, てみる, ことにする,
// 使役Vてください, ところだ or the v2.50 generators (たびに, 最中に, ているうちに): it refuses verbs after V003750 without a row.
// Once accepted, a row's group also feeds the v2.70 base-pattern table (web/data/v270-base-patterns.js classes()), which the
// v3.10 N5/N4 generators read. Columns, groups and flags as v2.50. Flags are conservative generation defaults for
// context-free drills, not grammatical prohibitions. Drafted by Claude (claude-opus-5-5), 2026-12-22.
// Row: [verb, group, ために, ようにする, ないようにする, passive, deliberate, たびに, 最中に, ているうちに, reason]
// A = ALLOW, E = EXCLUDE
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const fs=require('fs'),path=require('path'),STORE=path.join(__dirname,'v310-owner-verb-limit-decisions.json');
const SCHEMA='V310-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V310-VERB-LIMITS-SHEET-\d{3}$/,FIRST='V006558',LAST='V006843';
const storeData=fs.existsSync(STORE)?require(STORE):{schema:SCHEMA,decisions:[]};
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','deliberate','tabi_ni','saichuu_ni','uchi_ni',
 'claude_reason','snapshot','owner_decision','owner_note']);
const GROUPS=Object.freeze({VOLITIONAL:'Controllable action.',NONVOL:'Not normally under the subject\'s control.',HONORIFIC:'Humble or honorific verb.',
 HARMFUL:'Harmful act: kept out of intention, request and trial items.'});
const LIMITS=Object.freeze([
 ['振り回す','VOLITIONAL','E','E','A','A','E','E','E','E','Swinging something around: 傘を振り回さないようにする and the passive 振り回される (literal, or figurative: 人に振り回される, being jerked around) are natural, and the passive is the common N3 use. ために, ようにする, trial items, たびに, 最中に and ているうちに are not natural context-free drills.'],
 ['手渡す','VOLITIONAL','A','A','E','A','A','E','E','E','A controllable action: 書類を手渡すために会う, 直接手渡すようにする, 卒業証書を手渡される and 手渡すことにする／手渡してみる are natural. Owner (2026-12-22): ないようにする fits "a context-validated restriction on recipients or delivery method, e.g. 書類を本人以外には手渡さないようにする"; "手渡すたびに緊張する can be natural with repeated delivery context, but retain temporal EXCLUDE defaults for generic drilling."'],
 ['打ち切る','VOLITIONAL','E','E','E','A','E','E','E','E','Ending something that was under way, usually by a decision: the passive 番組が打ち切られる／交渉が打ち切られる is the common use. 打ち切ることにする is natural, but 打ち切ってみる is not, so the trial group is excluded; ために, ようにする, the negative intention, たびに, 最中に and ているうちに are not natural context-free drills.'],
 ['振り込む','VOLITIONAL','A','A','A','A','E','A','E','E','Transferring money: 家賃を振り込むために銀行へ行く, 期日までに振り込むようにする, 確認せずに振り込まないようにする (a common fraud warning), 給料が振り込まれる and 振り込むたびに手数料がかかる are natural. Trial items, 最中に and ているうちに are not natural drills.'],
 ['薄れる','NONVOL','E','E','A','E','E','E','E','E','Fading happens by itself. 記憶が薄れないようにする is natural (e.g. writing a diary so a memory does not fade); the other patterns are not default drills. Owner (2026-12-22): "薄れる is intransitive, so EXCLUDE the ordinary direct-passive drill rather than claiming that no passive-related construction is possible in any context."'],
 ['膨らます','VOLITIONAL','E','E','E','E','A','E','A','E','Inflating something: 風船を膨らましてみる and 風船を膨らましている最中に割れた are natural. ために, ようにする, the negative intention, the passive, たびに and ているうちに are not natural context-free drills. (膨らませる is a common alternative form; it is a separate word and is not drilled here.)'],
 ['休まる','NONVOL','E','E','E','E','E','E','E','E','Feeling rested is not an action. The natural uses need a subject such as 心 or 気 (心が休まる, 気が休まらない), which the generators cannot supply, so every flag is excluded. The plain forms stay in Morphology practice.'],
 ['出遅れる','NONVOL','E','E','A','E','E','E','E','E','Being late off the mark is not normally intended. 出遅れないようにする is natural; the other patterns are not default drills. Owner (2026-12-22): "Direct passive is not a normal drill for this intransitive verb; do not claim all indirect passive or honorific contexts are impossible."'],
 ['書き込む','VOLITIONAL','A','A','A','A','A','E','A','E','A controllable action: 掲示板に書き込むために登録する, 予定を手帳に書き込むようにする, 個人情報を書き込まないようにする, 悪口が書き込まれる, 書き込んでみる and 書き込んでいる最中に are natural. Owner (2026-12-22): たびに and ているうちに work "when a repeatable writing task or sustained writing context is explicit (掲示板に書き込むたびに通知が届く／日記に出来事を書き込んでいるうちに気持ちが落ち着いた)".'],
 ['報われる','NONVOL','E','E','E','E','E','E','E','E','Already passive in form (報いる → 報われる); the natural use is 努力が報われる, with a subject the generators cannot supply. None of these patterns is a natural context-free drill, so every flag is excluded. The plain forms stay in Morphology practice.'],
 ['積み込む','VOLITIONAL','A','A','E','A','A','E','A','E','A controllable action: 荷物を積み込むために車を止める, 重い物から積み込むようにする, トラックに積み込まれる, 積み込むことにする and 積み込んでいる最中に雨が降ってきた are natural. 積み込まないようにする, たびに and ているうちに are not natural drills.'],
 ['結びつく','NONVOL','E','E','A','E','E','E','E','E','Being linked to a result is not an action (努力が結果に結びつく). 事故に結びつかないようにする is natural; the other patterns are not default drills. Owner (2026-12-22): "結びつく is intransitive; ordinary direct-passive EXCLUDE does not imply every contextual indirect passive or honorific is impossible."'],
 ['投げ出す','VOLITIONAL','E','E','A','A','E','E','E','E','Throwing out, or abandoning a task: 途中で投げ出さないようにする and 車から投げ出される are natural. ために, ようにする, trial items, たびに, 最中に and ているうちに are not natural context-free drills.'],
 ['飛び交う','NONVOL','E','E','E','E','E','E','E','E','Things flying about, or rumours going around (うわさが飛び交う), need a plural subject the generators cannot supply, so every flag is excluded. The plain forms stay in Morphology practice.']].map(Object.freeze));
const F={A:'ALLOW',E:'EXCLUDE'};
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const VERB=['V1','V2','V3'],vid=n=>'V'+String(n).padStart(6,'0');
// The new verbs: Master V006558–V006843, which must agree with the v3.10 effective entries (all 286 accepted, contiguous).
// Computed once per process: the effective entries and Master do not change while it runs, and classes() in
// v270-base-patterns.js reads these rows on every call (rebuilding the effective entries each time cost seconds per test).
let verbsCache=null;
function masterVerbs(){if(!verbsCache)verbsCache=freeze(computeVerbs());return verbsCache;}
function computeVerbs(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id>=FIRST&&e.id<=LAST);
 const eff=require('./v310-effective-entries.js').prepare().entries;
 if(eff.length!==286||eff.some((e,i)=>e.order!==i+1))throw new Error('v3.10 effective entries are not complete');
 const planned=eff.filter(e=>VERB.includes(e.pos)).map(e=>({id:vid(6557+e.order),japanese:e.headword,kana:e.kana,pos:e.pos}));
 if(master.length){const m=new Map(master.map(e=>[e.id,e]));for(const p of planned){const x=m.get(p.id);if(!x||x.japanese!==p.japanese||x.kana!==p.kana)throw new Error('Master '+p.id+' does not match the planned verb '+p.japanese);}}
 return planned;
}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 const out=LIMITS.map(([verb,group,t,y,n,p,d,tb,sc,uc,reason])=>{const e=by.get(verb);if(!e)throw new Error('Not a v3.10 verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi:F[t],youNiSuru:F[y],youNiSuruNegative:F[n],passive:F[p],deliberate:F[d],tabiNi:F[tb],saichuuNi:F[sc],uchiNi:F[uc],reason:(GROUPS[group]+' '+reason).trim()};});
 if(out.length!==by.size||new Set(out.map(r=>r.masterId)).size!==out.length)throw new Error('Every v3.10 verb needs exactly one row');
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
// stays on the sheet's values (as v2.50–v3.00).
// V310-VERB-LIMITS-SHEET-001 (2026-12-22): all 14 ACCEPT with notes; every group as drafted; no unconditional flag change.
//   Notes that confirm the row (examples and clarifications only): 振り回す, 薄れる, 休まる, 報われる, 結びつく, 投げ出す, 飛び交う
//     (curated contexts they mention, such as 振り回すたびに or 気が休まるようにする, are not generated).
//   "ALLOW only with … context; if the generator cannot ensure it, retain EXCLUDE for automatic generation" → CONTEXT
//     (owner-reviewed examples only; the engine generates only ALLOW), as v3.00 OWNER_CONTEXT: 手渡す, 打ち切る, 振り込む,
//     膨らます (including the passive 膨らまされる, "ALLOW with a clear patient and agent"), 出遅れる, 書き込む, 積み込む.
//   Reason clauses the owner called too broad (手渡す, 薄れる, 出遅れる, 結びつく, 書き込む) are replaced with the owner's words.
const NOTE_DISPOSITIONS=Object.freeze(new Set(['振り回す','手渡す','打ち切る','振り込む','薄れる','膨らます','休まる','出遅れる','書き込む',
 '報われる','積み込む','結びつく','投げ出す','飛び交う']));
// Owner base-pattern KEEP overrides for these verbs (verb → base pattern IDs drilled despite the group rule).
const BASE_KEEP=Object.freeze(new Map());
// Owner base-pattern exclusions for a verb outside the class rules (Master ID → base pattern IDs), live once accepted.
const BASE_EXCLUDE=Object.freeze(new Map());
const KEIGO_DRILL_PROPOSAL=Object.freeze({});
const OWNER_CONTEXT=Object.freeze([
 ['手渡す',['youNiSuruNegative']],['打ち切る',['youNiSuruNegative']],['振り込む',['deliberate','causativeRequest']],
 ['膨らます',['tameNi','youNiSuru','passive','tabiNi','uchiNi']],['出遅れる',['tabiNi']],['書き込む',['tabiNi','uchiNi']],
 ['積み込む',['youNiSuruNegative','tabiNi','uchiNi']]].map(Object.freeze));
const OWNER_REVISIONS=Object.freeze([]);
const OWNER_GROUP=Object.freeze(new Map());
const DISPOSED_SHEET='V310-VERB-LIMITS-SHEET-001';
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
 const id='V310-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V310 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
module.exports=Object.freeze({SCHEMA,COLUMNS,FIRST,STORE,LIMITS,KEIGO_DRILL_PROPOSAL,BASE_EXCLUDE,OWNER_CONTEXT,OWNER_REVISIONS,OWNER_GROUP,BASE_KEEP,rows,snapshot,history,latest,status,effective,prepareSheet,importSheet});
