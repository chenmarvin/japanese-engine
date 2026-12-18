'use strict';
// v3.00 F30-004 (AC-F30-004-04): verb-limit rows for the 20 verbs promoted in v3.00 (V006413–V006557), the same review
// v2.50–v2.90 gave their verbs (V250-/V260-/V270-/V290-VERB-LIMITS-SHEET-001). Until every row is ACCEPTed (and its snapshot still matches), effective() is
// null and the Grammar Engine generates none of them for ために, ようにする, Nに＋受身, つもり, てみる, ことにする,
// 使役Vてください, ところだ or the v2.50 generators (たびに, 最中に, ているうちに): it refuses verbs after V003750 without a row.
// Once accepted, a row's group also feeds the v2.70 base-pattern table (web/data/v270-base-patterns.js classes()). Columns,
// groups and flags as v2.50. Flags are conservative generation defaults for context-free drills, not grammatical
// prohibitions. Drafted by Claude (claude-opus-5-5), 2026-12-18.
// Row: [verb, group, ために, ようにする, ないようにする, passive, deliberate, たびに, 最中に, ているうちに, reason]
// A = ALLOW, E = EXCLUDE
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const fs=require('fs'),path=require('path'),STORE=path.join(__dirname,'v300-owner-verb-limit-decisions.json');
const SCHEMA='V300-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V300-VERB-LIMITS-SHEET-\d{3}$/,FIRST='V006413',LAST='V006557';
const storeData=fs.existsSync(STORE)?require(STORE):{schema:SCHEMA,decisions:[]};
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','deliberate','tabi_ni','saichuu_ni','uchi_ni',
 'claude_reason','snapshot','owner_decision','owner_note']);
const GROUPS=Object.freeze({VOLITIONAL:'Controllable action.',NONVOL:'Not normally under the subject\'s control.',HONORIFIC:'Humble or honorific verb.',
 HARMFUL:'Harmful act: kept out of intention, request and trial items.'});
const LIMITS=Object.freeze([
 ['見慣れる','NONVOL','E','E','E','E','E','E','E','E','Becoming used to the sight of something happens through repeated seeing; it is not an action. The natural uses are attributive (見慣れた景色, 見慣れない人), which these patterns do not drill, so every flag is excluded.'],
 ['抱き合う','VOLITIONAL','E','E','E','E','E','A','A','E','A reciprocal action that needs two people as the subject, which the generators cannot supply. With an explicit reciprocal subject, 二人は抱き合うたびに安心した／二人が抱き合っている最中に友人が現れた are natural; ために, ようにする, the passive (no reciprocal passive) and trial items are not natural context-free drills.'],
 ['見分ける','VOLITIONAL','A','A','E','E','A','E','E','E','A controllable judgement: 本物を見分けるために, 見分けるようにする and 見分けてみる are natural. 見分けないようにする is not a realistic intention; 見分けられる reads as the potential, so the passive is excluded; たびに, 最中に and ているうちに are not natural drills.'],
 ['積み重ねる','VOLITIONAL','A','A','A','A','A','A','A','A','A controllable action, literal or figurative: 経験を積み重ねるために, 積み重ねるようにする, 箱を積み重ねないようにする, 積み重ねられた本, 積み重ねてみる, 積み重ねるたびに, 積み重ねている最中に and 積み重ねているうちに are natural.'],
 ['走り回る','VOLITIONAL','A','E','A','E','E','E','A','A','A controllable action: 走り回るために広い公園へ行く, 廊下を走り回らないようにする, 走り回っている最中に and 走り回っているうちに are natural. 走り回るようにする, the passive and trial items are not natural context-free drills.'],
 ['逃す','NONVOL','E','E','A','E','E','A','E','E','Missing a chance is not something one sets out to do. チャンスを逃さないようにする and 逃すたびに後悔する are natural; the other patterns are not.'],
 ['読み返す','VOLITIONAL','A','A','E','A','A','A','A','A','A controllable action: 後でメールを読み返すために、下書きを保存した, 送る前に読み返すようにする, 読み返される, 読み返してみる, 読み返すたびに, 読み返している最中に and 読み返しているうちに are natural. 読み返さないようにする is not a realistic intention.'],
 ['吹き飛ぶ','NONVOL','E','E','A','E','E','E','E','E','Being blown away is not controlled. 帽子が吹き飛ばないようにする is natural; the other patterns are not.'],
 ['挟まる','NONVOL','E','E','A','E','E','E','E','E','Getting caught is not controlled. ドアに挟まらないようにする is natural; the other patterns are not.'],
 ['吐き出す','VOLITIONAL','A','A','E','E','A','E','E','E','Breathing out or letting feelings out: ストレスを吐き出すために, 息をゆっくり吐き出すようにする and 吐き出してみる are natural. 吐き出さないようにする, the passive, たびに, 最中に and ているうちに are not natural context-free drills.'],
 ['聞き取る','VOLITIONAL','A','A','E','E','A','E','E','E','Listening to catch what is said: よく聞き取るために前に座る, 聞き取るようにする and 聞き取ってみる are natural. 聞き取れる is potential, whereas 聞き取られる is the V1 passive (not the same form); the passive is excluded because passive reception is a less natural default for this listening sense, not because the forms coincide; 聞き取らないようにする, たびに, 最中に and ているうちに are not natural drills.'],
 ['詰め込む','VOLITIONAL','A','E','A','A','A','E','A','E','A controllable action: 荷物を詰め込むために, 詰め込まないようにする, 満員電車に詰め込まれる, 詰め込んでみる and 詰め込んでいる最中に are natural. 詰め込むようにする, たびに and ているうちに are not natural drills.'],
 ['上回る','NONVOL','E','E','A','E','E','E','E','E','A comparison of amounts, not an action. 予算を上回らないようにする is natural; the other patterns are not.'],
 ['澄ます','VOLITIONAL','E','E','E','E','E','E','E','E','The common use is 耳を澄ます, which the generators cannot supply (as かむ needed 鼻を in v2.90); the other senses (水を澄ます, 澄ました顔) are not context-free drills either, so every flag is excluded. The plain forms stay in Morphology practice.'],
 ['助け合う','VOLITIONAL','E','A','E','E','E','E','E','E','A reciprocal action: お互いに助け合うようにする is the natural drill. ために, the negative intention, the passive (no reciprocal passive), trial items, たびに, 最中に and ているうちに are not natural context-free drills.'],
 ['生き残る','VOLITIONAL','A','E','E','E','E','E','E','E','Survival is partly an effort: 生き残るために is very natural. ようにする, the negative intention, the passive, trial items, たびに, 最中に and ているうちに are not.'],
 ['送り返す','VOLITIONAL','A','A','E','A','A','E','E','E','A controllable action: 送り返すために箱を用意する, すぐに送り返すようにする, 送り返される and 送り返してみる are natural. 送り返さないようにする, たびに, 最中に and ているうちに are not natural drills.'],
 ['焦がす','NONVOL','E','E','A','E','E','A','E','E','Burning food is usually accidental, although the verb is transitive. 焦がさないようにする and 焦がすたびに are natural; the other patterns are not.'],
 ['ゆする','VOLITIONAL','E','E','A','A','A','E','E','A','Shaking or rocking (the entry is 揺する, not 強請る "to extort", which is not drilled): 強くゆすらないようにする, ゆすられて目が覚める, ゆすってみる and ゆすっているうちに眠る are natural. ために, ようにする, たびに and 最中に are not natural drills.'],
 ['とかす','VOLITIONAL','E','E','E','E','E','E','E','E','Combing needs 髪を, which the generators cannot supply, and the kana form is identical to 溶かす (V004750), so a context-free drill is ambiguous; every flag is excluded. The plain forms stay in Morphology practice.']
].map(Object.freeze));
const F={A:'ALLOW',E:'EXCLUDE'};
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const VERB=['V1','V2','V3'],vid=n=>'V'+String(n).padStart(6,'0');
// The new verbs: Master V006413–V006557, which must agree with the v3.00 effective entries (all 145 accepted, contiguous).
// Computed once per process: the effective entries and Master do not change while it runs, and classes() in
// v270-base-patterns.js reads these rows on every call (rebuilding the effective entries each time cost seconds per test).
let verbsCache=null;
function masterVerbs(){if(!verbsCache)verbsCache=freeze(computeVerbs());return verbsCache;}
function computeVerbs(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id>=FIRST&&e.id<=LAST);
 const eff=require('./v300-effective-entries.js').prepare().entries;
 if(eff.length!==145||eff.some((e,i)=>e.order!==i+1))throw new Error('v3.00 effective entries are not complete');
 const planned=eff.filter(e=>VERB.includes(e.pos)).map(e=>({id:vid(6412+e.order),japanese:e.headword,kana:e.kana,pos:e.pos}));
 if(master.length){const m=new Map(master.map(e=>[e.id,e]));for(const p of planned){const x=m.get(p.id);if(!x||x.japanese!==p.japanese||x.kana!==p.kana)throw new Error('Master '+p.id+' does not match the planned verb '+p.japanese);}}
 return planned;
}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 const out=LIMITS.map(([verb,group,t,y,n,p,d,tb,sc,uc,reason])=>{const e=by.get(verb);if(!e)throw new Error('Not a v3.00 verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi:F[t],youNiSuru:F[y],youNiSuruNegative:F[n],passive:F[p],deliberate:F[d],tabiNi:F[tb],saichuuNi:F[sc],uchiNi:F[uc],reason:(GROUPS[group]+' '+reason).trim()};});
 if(out.length!==by.size||new Set(out.map(r=>r.masterId)).size!==out.length)throw new Error('Every v3.00 verb needs exactly one row');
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
// stays on the sheet's values (as v2.50–v2.90).
// V300-VERB-LIMITS-SHEET-001 (2026-12-18): all 20 ACCEPT with notes; every group as drafted; no unconditional flag change.
//   Notes that confirm the row (examples and clarifications only): 見慣れる, 見分ける, 積み重ねる, 逃す, 聞き取る, 澄ます, 生き残る,
//     焦がす, とかす (澄ます and とかす: curated drills with 耳を／髪を are possible later; morphology stays on the right Master ID).
//   "ALLOW only with … context; if the generator cannot ensure it, retain EXCLUDE for automatic drills" → CONTEXT (owner-reviewed
//     examples only; the engine generates only ALLOW), as v2.90 OWNER_CONTEXT. The generators supply no reciprocal participants,
//     so 抱き合う's drafted たびに／最中に and 助け合う's drafted ようにする are CONTEXT as the notes require.
//   Reason corrections in the owner's words: 抱き合う (会うたびに drills 会う), 読み返す (ために example), 聞き取る (聞き取られる is not 聞き取れる).
const NOTE_DISPOSITIONS=Object.freeze(new Set(['見慣れる','抱き合う','見分ける','積み重ねる','走り回る','逃す','読み返す','吹き飛ぶ','挟まる','吐き出す',
 '聞き取る','詰め込む','上回る','澄ます','助け合う','生き残る','送り返す','焦がす','ゆする','とかす']));
// Owner base-pattern KEEP overrides for these verbs (verb → base pattern IDs drilled despite the group rule).
const BASE_KEEP=Object.freeze(new Map());
// Owner base-pattern exclusions for a verb outside the class rules (Master ID → base pattern IDs), live once accepted.
// Owner decision 2026-12-18 ("Exclude both"): 澄ます (耳を澄ます) and とかす (髪をとかす; same reading as 溶かす) get no base drills,
// which cannot supply the object, as かむ (V006305) in v2.90.
const BASE_EXCLUDE=Object.freeze(new Map([['V006511',Object.freeze(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006'])],
 ['V006540',Object.freeze(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006'])]]));
const KEIGO_DRILL_PROPOSAL=Object.freeze({});
const OWNER_CONTEXT=Object.freeze([
 ['抱き合う',['tabiNi','saichuuNi']],['走り回る',['youNiSuru','deliberate','causativeRequest','tabiNi']],['読み返す',['youNiSuruNegative']],
 ['吹き飛ぶ',['youNiSuru','tabiNi']],['挟まる',['tabiNi']],['吐き出す',['youNiSuruNegative','tabiNi','saichuuNi','uchiNi']],
 ['詰め込む',['youNiSuru','tabiNi','uchiNi']],['上回る',['tameNi','youNiSuru','tabiNi']],['助け合う',['tameNi','youNiSuru','uchiNi']],
 ['送り返す',['youNiSuruNegative','tabiNi','saichuuNi','uchiNi']],['ゆする',['youNiSuru','tabiNi','saichuuNi']]].map(Object.freeze));
const OWNER_REVISIONS=Object.freeze([]);
const OWNER_GROUP=Object.freeze(new Map());
const DISPOSED_SHEET='V300-VERB-LIMITS-SHEET-001';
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
 const id='V300-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V300 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
