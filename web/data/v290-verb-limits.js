'use strict';
// v2.90 F29-004: verb-limit rows for the 24 verbs promoted in v2.90 (V006145–V006412), the same review v2.50–v2.70 gave their
// verbs (V250-/V260-/V270-VERB-LIMITS-SHEET-001). Until every row is ACCEPTed (and its snapshot still matches), effective() is
// null and the Grammar Engine generates none of them for ために, ようにする, Nに＋受身, つもり, てみる, ことにする,
// 使役Vてください, ところだ or the v2.50 generators (たびに, 最中に, ているうちに): it refuses verbs after V003750 without a row.
// Once accepted, a row's group also feeds the v2.70 base-pattern table (web/data/v270-base-patterns.js classes()). Columns,
// groups and flags as v2.50. Flags are conservative generation defaults for context-free drills, not grammatical
// prohibitions. Drafted by Claude (claude-opus-5-5), 2026-12-17.
// Row: [verb, group, ために, ようにする, ないようにする, passive, deliberate, たびに, 最中に, ているうちに, reason]
// A = ALLOW, E = EXCLUDE
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const fs=require('fs'),path=require('path'),STORE=path.join(__dirname,'v290-owner-verb-limit-decisions.json');
const SCHEMA='V290-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V290-VERB-LIMITS-SHEET-\d{3}$/,FIRST='V006145',LAST='V006412';
const storeData=fs.existsSync(STORE)?require(STORE):{schema:SCHEMA,decisions:[]};
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','deliberate','tabi_ni','saichuu_ni','uchi_ni',
 'claude_reason','snapshot','owner_decision','owner_note']);
const GROUPS=Object.freeze({VOLITIONAL:'Controllable action.',NONVOL:'Not normally under the subject\'s control.',HONORIFIC:'Humble or honorific verb.',
 HARMFUL:'Harmful act: kept out of intention, request and trial items.'});
const LIMITS=Object.freeze([
 ['考え直す','VOLITIONAL','A','A','A','A','A','A','A','A','A deliberate mental action: 計画を考え直すために, よく考え直すようにする, 考え直さないようにする, 考え直される, 考え直してみる, 考え直すたびに, 考え直している最中に and 考え直しているうちに are natural.'],
 ['うまくいく','NONVOL','E','E','E','E','E','A','E','A','An outcome, not an action the subject performs. うまくいくたびに and うまくいっているうちに are natural drills. うまくいくために is common in speech but is the non-volitional ために that learners should meet as ように; ようにする, passive, trial and 最中に are not natural context-free drills.'],
 ['持ってくる','VOLITIONAL','A','A','A','A','A','A','E','E','A controllable action (conjugates like 来る): 持ってくるために, 必ず持ってくるようにする, 忘れずに…／持ってこないようにする, 持ってこられる (passive or potential by context), 持ってきてみる and 持ってくるたびに are natural. 持ってきている is resultative ("has brought"), so 最中に and ているうちに are excluded.'],
 ['手に入る','NONVOL','E','E','A','E','E','A','E','E','"To come into one\'s possession": not an action. 子どもの手に入らないようにする and 手に入るたびに are natural; 手に入っている is a result state, so 最中に and ているうちに are excluded.'],
 ['手に入れる','VOLITIONAL','A','A','A','A','A','A','E','E','A controllable action: チケットを手に入れるために, 手に入れるようにする, 手に入れないようにする, 手に入れられる (passive or potential by context), 手に入れてみる and 手に入れるたびに are natural. Obtaining is momentary, so 最中に and ているうちに are excluded.'],
 ['なじむ','NONVOL','E','E','E','E','E','E','E','E','Gradually fitting in is a change, not an action. The natural uses are 職場になじむ, なじんできた and …ているうちになじむ (with another verb in the ている clause), none of which these patterns drill; every flag is excluded.'],
 ['年をとる','NONVOL','E','E','E','E','E','A','E','E','Ageing is not controllable. 年をとるたびに is natural; 年をとらないようにする is not a realistic intention, and the other patterns do not fit.'],
 ['はがれる','NONVOL','E','E','A','E','E','A','E','E','An intransitive change of state (paint, a sticker). はがれないようにする and はがれるたびに are natural; はがれている is a result state, so 最中に and ているうちに are excluded.'],
 ['ついていく','VOLITIONAL','A','A','A','E','A','A','E','E','Following or keeping up (conjugates like 行く): 授業についていくために, ついていくようにする, ついていかないようにする, ついていってみる and ついていくたびに are natural. The passive ついていかれる is not a natural drill; ついていっている is resultative, so 最中に and ているうちに are excluded.'],
 ['付く','NONVOL','E','E','A','E','E','A','E','E','Something becomes attached (a stain, a habit). 汚れが付かないようにする and 付くたびに are natural; 付いている is a result state, so 最中に and ているうちに are excluded.'],
 ['閉じ込める','HARMFUL','E','E','A','A','E','E','E','E','Shutting a person or animal in is kept out of intention, request and trial items (the HARMFUL defaults). 閉じ込めないようにする and the passive 閉じ込められる (エレベーターに閉じ込められた) are natural. Non-harmful uses (熱を閉じ込める) exist but need context.'],
 ['立ち上げる','VOLITIONAL','A','A','A','A','A','A','A','A','Starting a company or project, or booting a computer: 会社を立ち上げるために, 立ち上げるようにする, 立ち上げないようにする, 立ち上げられる, 立ち上げてみる, 立ち上げるたびに, 立ち上げている最中に and 立ち上げているうちに are natural.'],
 ['気がつく','NONVOL','E','E','E','E','E','A','E','E','Noticing is not under the subject\'s control. 気がつくたびに is natural; 気がつかないようにする and the other patterns are not natural context-free drills.'],
 ['貼り付ける','VOLITIONAL','A','A','A','A','A','A','A','A','A controllable action (also copy-and-paste): 貼り付けるために, 貼り付けるようにする, 貼り付けないようにする, 貼り付けられる, 貼り付けてみる, 貼り付けるたびに, 貼り付けている最中に and 貼り付けているうちに are natural.'],
 ['追いかける','VOLITIONAL','A','A','A','A','A','A','A','A','A controllable action: 夢を追いかけるために, 追いかけるようにする, 追いかけないようにする, 犬に追いかけられる, 追いかけてみる, 追いかけるたびに, 追いかけている最中に and 追いかけているうちに are natural.'],
 ['かむ','VOLITIONAL','A','A','A','A','A','A','A','A','This entry (V006305) is かむ "to blow one\'s nose" (鼻をかむ), not 噛む (bite, chew; V000731). Natural with 鼻を: 鼻をかむためにティッシュを用意する, 必要なときは鼻をかむようにする, 強く鼻をかまないようにする, 鼻をかんでみる, 鼻をかむたびに, 鼻をかんでいる最中に, 何度も鼻をかんでいるうちに. かまれる／犬にかまれた belong to the bite sense, so passive is excluded. Owner correction (V290-VERB-LIMITS-SHEET-001): drills need explicit 鼻を, which the automatic generators cannot supply, so the other flags are CONTEXT and the base drills are excluded rather than teach the wrong sense.'],
 ['思いやる','VOLITIONAL','E','A','E','E','E','E','E','E','An attitude more than a single action: 相手を思いやるようにする is the natural drill. 思いやるために, 思いやらないようにする, 思いやられる (also "to be a cause for worry", a separate sense), 思いやってみる, たびに, 最中に and ているうちに are not natural context-free drills.'],
 ['身につける','VOLITIONAL','A','A','A','E','A','A','E','E','Acquiring a skill or wearing something: 技術を身につけるために, 身につけるようにする, 身につけないようにする, 身につけてみる and 身につけるたびに are natural. 身につけられる reads as the potential, so passive is excluded; 身につけている is a result state, so 最中に and ているうちに are excluded.'],
 ['ついてくる','VOLITIONAL','E','E','E','E','E','A','E','E','Someone else comes along toward the speaker (conjugates like 来る), so the speaker-centred drills (ために, ようにする, trial) and the adversative passive ついてこられる are not natural context-free drills. ついてくるたびに is natural; ついてきている is resultative, so 最中に and ているうちに are excluded.'],
 ['顔を出す','VOLITIONAL','A','A','A','E','A','A','E','E','Showing up briefly: 挨拶に顔を出すために, なるべく顔を出すようにする, 顔を出さないようにする, 顔を出してみる and 顔を出すたびに are natural. The passive is not natural; 顔を出している is resultative, so 最中に and ているうちに are excluded.'],
 ['目が覚める','NONVOL','E','E','E','E','E','A','E','E','Waking up is not controlled. 夜中に目が覚めるたびに is natural; the intention, trial and progressive patterns are not.'],
 ['ご覧になる','HONORIFIC','E','E','E','E','E','E','E','E','Honorific 見る; not drilled in these patterns (as なさる). Base drills: as for いらっしゃる (V260-KEIGO-SHEET-001), Claude proposes keeping ご覧になってください and ご覧になっています and excluding ～たい, ～てもいいです, ～てはいけません, ～なければなりません, ～始める, ～てしまう, ～ておく and ～ようになる (ご覧になりたいです, ご覧にならなければなりません are not natural drills). Applied with this row once accepted.'],
 ['並べ替える','VOLITIONAL','A','A','A','A','A','A','A','A','A controllable action: 並べ替えるために, 並べ替えるようにする, 並べ替えないようにする, 並べ替えられる, 並べ替えてみる, 並べ替えるたびに, 並べ替えている最中に and 並べ替えているうちに are natural.'],
 ['様子を見る','VOLITIONAL','A','A','E','E','E','A','E','A','Waiting to see how things go, or checking on someone: 様子を見るために, 毎日様子を見るようにする, 様子を見るたびに and 様子を見ているうちに are natural. 様子を見ないようにする, the passive, 様子を見てみる (redundant) and 最中に are not natural drills.'],
].map(Object.freeze));
const F={A:'ALLOW',E:'EXCLUDE'};
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const VERB=['V1','V2','V3'],vid=n=>'V'+String(n).padStart(6,'0');
// The new verbs: Master V006145–V006412, which must agree with the v2.90 effective entries (all 268 accepted, contiguous).
// Computed once per process: the effective entries and Master do not change while it runs, and classes() in
// v270-base-patterns.js reads these rows on every call (rebuilding the effective entries each time cost seconds per test).
let verbsCache=null;
function masterVerbs(){if(!verbsCache)verbsCache=freeze(computeVerbs());return verbsCache;}
function computeVerbs(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id>=FIRST&&e.id<=LAST);
 const eff=require('./v290-effective-entries.js').prepare().entries;
 if(eff.length!==268||eff.some((e,i)=>e.order!==i+1))throw new Error('v2.90 effective entries are not complete');
 const planned=eff.filter(e=>VERB.includes(e.pos)).map(e=>({id:vid(6144+e.order),japanese:e.headword,kana:e.kana,pos:e.pos}));
 if(master.length){const m=new Map(master.map(e=>[e.id,e]));for(const p of planned){const x=m.get(p.id);if(!x||x.japanese!==p.japanese||x.kana!==p.kana)throw new Error('Master '+p.id+' does not match the planned verb '+p.japanese);}}
 return planned;
}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 const out=LIMITS.map(([verb,group,t,y,n,p,d,tb,sc,uc,reason])=>{const e=by.get(verb);if(!e)throw new Error('Not a v2.90 verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi:F[t],youNiSuru:F[y],youNiSuruNegative:F[n],passive:F[p],deliberate:F[d],tabiNi:F[tb],saichuuNi:F[sc],uchiNi:F[uc],reason:(GROUPS[group]+' '+reason).trim()};});
 if(out.length!==by.size||new Set(out.map(r=>r.masterId)).size!==out.length)throw new Error('Every v2.90 verb needs exactly one row');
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
// V290-VERB-LIMITS-SHEET-001 (2026-12-17): all 24 ACCEPT with notes; every group as drafted. Dispositions:
//   Notes that confirm the row (examples and context advice only): 考え直す, 持ってくる (passive only with clear context;
//     ALLOW kept as accepted), 年をとる, 閉じ込める, 立ち上げる, 貼り付ける, 追いかける, 身につける, 顔を出す, 並べ替える.
//   "ALLOW … if context cannot be guaranteed, retain EXCLUDE for automatic drills" → CONTEXT (owner-reviewed examples only;
//     the engine generates only ALLOW), as V210/V230/V240 OWNER_CONTEXT: うまくいく ようにする; 手に入る ようにする;
//     手に入れる passive (passive vs potential); なじむ ために, ようにする; はがれる ようにする; ついていく 最中に, ているうちに;
//     付く ようにする; 気がつく ようにする, ないようにする; 思いやる ために, trial; ついてくる ようにする, ないようにする;
//     目が覚める ようにする, ないようにする; 様子を見る 最中に.
//   Unconditional corrections (OWNER_REVISIONS): 様子を見る trial ALLOW (もう少し様子を見てみる is natural); かむ passive EXCLUDE.
//   かむ (V006305) is 鼻をかむ, not 噛む: reason replaced; every drill needs explicit 鼻を, which the generators cannot supply, so
//     its ALLOW flags (and 使役Vてください) are CONTEXT and its base drills GP000001–006 are excluded (BASE_EXCLUDE).
//   ご覧になる: HONORIFIC and the proposed base-drill limits accepted (KEIGO_DRILL_PROPOSAL, now in the engine's keigo table);
//     the note asks that ご覧ください be taught alongside ご覧になってください (guidance for a later usage note).
const NOTE_DISPOSITIONS=Object.freeze(new Set(['考え直す','うまくいく','持ってくる','手に入る','手に入れる','なじむ','年をとる','はがれる','ついていく','付く',
 '閉じ込める','立ち上げる','気がつく','貼り付ける','追いかける','かむ','思いやる','身につける','ついてくる','顔を出す','目が覚める','ご覧になる','並べ替える','様子を見る']));
// Owner base-pattern KEEP overrides for these verbs (verb → base pattern IDs drilled despite the group rule).
const BASE_KEEP=Object.freeze(new Map());
// Owner base-pattern exclusions for a verb outside the class rules (Master ID → base pattern IDs), live once accepted.
const BASE_EXCLUDE=Object.freeze(new Map([['V006305',Object.freeze(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006'])]]));
// Accepted on the ご覧になる row: base drills kept out for the honorific verb (GP IDs).
const KEIGO_DRILL_PROPOSAL=Object.freeze({'ご覧になる':Object.freeze(['GP000003','GP000004','GP000005','GP000006','GP000030','GP000040','GP000044','GP000048'])});
const OWNER_CONTEXT=Object.freeze([
 ['うまくいく',['youNiSuru']],['手に入る',['youNiSuru']],['手に入れる',['passive']],['なじむ',['tameNi','youNiSuru']],['はがれる',['youNiSuru']],
 ['ついていく',['saichuuNi','uchiNi']],['付く',['youNiSuru']],['気がつく',['youNiSuru','youNiSuruNegative']],['思いやる',['tameNi','deliberate','causativeRequest']],
 ['ついてくる',['youNiSuru','youNiSuruNegative']],['目が覚める',['youNiSuru','youNiSuruNegative']],['様子を見る',['saichuuNi']],
 ['かむ',['tameNi','youNiSuru','youNiSuruNegative','deliberate','causativeRequest','tabiNi','saichuuNi','uchiNi']]].map(Object.freeze));
const OWNER_REVISIONS=Object.freeze([['様子を見る',{deliberate:'ALLOW'}],['かむ',{passive:'EXCLUDE'}]].map(Object.freeze));
const OWNER_GROUP=Object.freeze(new Map());
const DISPOSED_SHEET='V290-VERB-LIMITS-SHEET-001';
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
 const id='V290-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V290 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
