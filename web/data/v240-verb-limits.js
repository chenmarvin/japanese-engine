'use strict';
// v2.40 F24-005: targeted verb-limit review for the 128 verbs added in v2.40 (V004501 onward), the same review v2.30 gave
// the v2.20 verbs (V230-VERB-LIMITS-SHEET-001). Until every row is ACCEPTed (and its snapshot still matches), effective()
// is null and the Grammar Engine generates none of these verbs for ために, ようにする, Nに＋受身, つもり, てみる, ことにする,
// 使役Vてください or ところだ (its existing refusal of verbs after V003750 without a row). Columns, groups and flags as
// v2.30; flags are conservative generation defaults for context-free drills, not grammatical prohibitions.
// The verbs come from the v2.40 effective entries with the IDs promotion assigns (V004500 + order); once promoted, the IDs
// are checked against Master.
// Row: [verb, group, ために, ようにする, ないようにする, passive, deliberate, reason]  A = ALLOW, E = EXCLUDE
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const fs=require('fs'),path=require('path'),STORE=path.join(__dirname,'v240-owner-verb-limit-decisions.json');
const SCHEMA='V240-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V240-VERB-LIMITS-SHEET-\d{3}$/,FIRST='V004501',LAST='V005250';
const storeData=fs.existsSync(STORE)?require(STORE):{schema:SCHEMA,decisions:[]};
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','deliberate',
 'claude_reason','snapshot','owner_decision','owner_note']);
const GROUPS=Object.freeze({VOLITIONAL:'Controllable action.',NONVOL:'Not normally under the subject\'s control.',HONORIFIC:'Humble or honorific verb.',
 HARMFUL:'Harmful act: kept out of intention, request and trial items.'});
const LIMITS=Object.freeze([
 ['追い出す','VOLITIONAL','A','A','E','A','A','追い出さないようにする is unusual as a drill.'],
 ['倒す','VOLITIONAL','E','E','A','A','E','Often accidental (コップを倒す), so only the negative ようにする and the passive are drilled.'],
 ['頑張る','VOLITIONAL','A','A','E','E','A','Intransitive; 頑張らないようにする is unusual as a drill.'],
 ['枯れる','NONVOL','E','E','A','E','E','枯れないようにする (keep the plants from withering) is natural.'],
 ['診る','VOLITIONAL','A','A','E','E','A','The passive 診られる is rare; 診てもらう is the usual form.'],
 ['つながる','NONVOL','E','E','E','E','E','A result (電話がつながる); the action is つなぐ.'],
 ['戻す','VOLITIONAL','A','A','E','A','A','戻さないようにする is unusual as a drill.'],
 ['占める','NONVOL','E','E','E','E','E','Describes a share or position (半分を占める), not an action.'],
 ['計る','VOLITIONAL','A','A','E','A','A',''],
 ['気をつける','VOLITIONAL','E','A','E','E','A','Fixed expression: 気をつけるようにする is natural; 気をつけるために and its passive are not.'],
 ['継ぐ','VOLITIONAL','A','A','E','A','A',''],
 ['どく','VOLITIONAL','A','A','E','E','A','Intransitive.'],
 ['現れる','NONVOL','E','E','E','E','E','An event, not an action.'],
 ['呼び出す','VOLITIONAL','A','A','E','A','A',''],
 ['刺さる','NONVOL','E','E','A','E','E','刺さらないようにする (keep it from sticking in) is natural.'],
 ['旅立つ','VOLITIONAL','A','A','E','E','A','Intransitive.'],
 ['替える','VOLITIONAL','A','A','E','E','A','The passive 替えられる is also the potential form.'],
 ['挟む','VOLITIONAL','A','A','A','A','A','Deliberate (パンにハムを挟む) and accidental (ドアに指を挟む) senses; 挟まないようにする is natural.'],
 ['吹き出す','NONVOL','E','E','A','E','E','Usually involuntary (思わず吹き出す); 吹き出さないようにする is natural.'],
 ['雇う','VOLITIONAL','A','A','E','A','A',''],
 ['似合う','NONVOL','E','E','E','E','E','A state, not an action.'],
 ['弱まる','NONVOL','E','E','E','E','E','An event; the action is 弱める.'],
 ['巡る','VOLITIONAL','A','A','E','E','A','The passive is not natural in a drill.'],
 ['盛り上げる','VOLITIONAL','A','A','E','E','A','The passive 盛り上げられる is also the potential form.'],
 ['弾む','NONVOL','E','E','E','E','E','An event (ボールが弾む, 話が弾む).'],
 ['通り過ぎる','VOLITIONAL','A','A','A','E','A','通り過ぎないようにする (not miss one\'s stop) is natural.'],
 ['くたびれる','NONVOL','E','E','A','E','E','くたびれないようにする is natural.'],
 ['くっつく','NONVOL','E','E','A','E','E','An event; くっつかないようにする is natural. The action is くっつける.'],
 ['くっつける','VOLITIONAL','A','A','A','E','A','くっつけないようにする is natural; the passive is also the potential form.'],
 ['防ぐ','VOLITIONAL','A','A','E','A','A',''],
 ['迷う','NONVOL','E','E','A','E','E','迷わないようにする (try not to get lost) is natural.'],
 ['こだわる','NONVOL','E','E','A','E','E','A disposition; こだわらないようにする (try not to fuss) is natural.'],
 ['溶かす','VOLITIONAL','A','A','E','A','A',''],
 ['弱める','VOLITIONAL','A','A','E','E','A','The passive 弱められる is also the potential form.'],
 ['飛ばす','VOLITIONAL','A','A','A','A','A','飛ばさないようにする (not let it blow away; not speed) and 飛ばされる are natural.'],
 ['捕る','VOLITIONAL','A','A','E','A','A',''],
 ['飽きる','NONVOL','E','E','A','E','E','飽きないようにする is natural.'],
 ['捉える','VOLITIONAL','A','A','E','E','A','The passive 捉えられる is also the potential form.'],
 ['染める','VOLITIONAL','A','A','E','E','A','The passive 染められる is also the potential form.'],
 ['鍛える','VOLITIONAL','A','A','E','E','A','The passive 鍛えられる is also the potential form.'],
 ['見渡す','VOLITIONAL','A','A','E','E','A','The passive is not natural in a drill.'],
 ['済ます','VOLITIONAL','A','A','E','E','A',''],
 ['占う','VOLITIONAL','A','A','E','E','A','占ってもらう is the usual form; the passive is not drilled.'],
 ['打ち上げる','VOLITIONAL','A','A','E','E','A','The passive 打ち上げられる is also the potential form.'],
 ['濁る','NONVOL','E','E','A','E','E','濁らないようにする is natural.'],
 ['転がす','VOLITIONAL','A','A','A','E','A','転がさないようにする is natural.'],
 ['怒鳴る','HARMFUL','E','E','A','A','E','怒鳴らないようにする (try not to yell) and 怒鳴られる are natural.'],
 ['与える','VOLITIONAL','A','A','A','A','A','影響を与えないようにする and 与えられる are natural.'],
 ['埋まる','NONVOL','E','E','E','E','E','An event; the action is 埋める.'],
 ['整う','NONVOL','E','E','E','E','E','A result; the action is 整える.'],
 ['飛び降りる','HARMFUL','E','E','A','E','E','Can suggest a dangerous jump: only 飛び降りないようにする is drilled.'],
 ['漏らす','VOLITIONAL','E','E','A','E','E','Often accidental (秘密を漏らす); only 漏らさないようにする is drilled.'],
 ['越す','VOLITIONAL','A','A','E','E','A',''],
 ['果たす','VOLITIONAL','A','A','E','E','A',''],
 ['去る','VOLITIONAL','A','A','E','E','A','The time sense (夏が去る) is not drilled.'],
 ['狂う','NONVOL','E','E','A','E','E','予定が狂わないようにする is natural.'],
 ['似る','NONVOL','E','E','E','E','E','A state, not an action.'],
 ['盛り上がる','NONVOL','E','E','E','E','E','An event; the action is 盛り上げる.'],
 ['存じる','HONORIFIC','E','E','E','E','E','Humble 知る / 思う; not drilled in these patterns.'],
 ['逃げ出す','VOLITIONAL','A','A','E','E','A',''],
 ['泊まる','VOLITIONAL','A','A','E','E','A',''],
 ['並ぶ','VOLITIONAL','A','A','E','E','A',''],
 ['縫う','VOLITIONAL','A','A','E','A','A',''],
 ['冷める','NONVOL','E','E','A','E','E','冷めないようにする is natural.'],
 ['折り返す','VOLITIONAL','A','A','E','E','A',''],
 ['張り出す','VOLITIONAL','A','A','E','A','A','The passive 張り出される (results were posted) is natural.'],
 ['そらす','VOLITIONAL','A','A','A','E','A','目をそらさないようにする is natural.'],
 ['飛び上がる','NONVOL','E','E','E','E','E','Usually a reaction (うれしくて飛び上がる).'],
 ['閉じこもる','NONVOL','E','E','A','E','E','閉じこもらないようにする is natural; as a purpose or plan it is not.'],
 ['離す','VOLITIONAL','A','A','A','E','A','手を離さないようにする is natural.'],
 ['凹む','NONVOL','E','E','A','E','E','凹まないようにする is natural.'],
 ['生む','NONVOL','E','E','E','E','E','Giving birth or producing a result is not drilled as an intended action. 生まれる is both the regular passive-shaped form of 生む and an established intransitive verb (be born; arise) (owner correction, V240-VERB-LIMITS-SHEET-001 row 72).'],
 ['替わる','NONVOL','E','E','E','E','E','An event; the action is 替える.'],
 ['過ごす','VOLITIONAL','A','A','E','E','A',''],
 ['願う','NONVOL','E','E','E','E','E','A wish, not a controllable action in a drill.'],
 ['縮む','NONVOL','E','E','A','E','E','縮まないようにする is natural.'],
 ['照らす','VOLITIONAL','A','A','E','E','A','With a person as subject (ライトで道を照らす).'],
 ['照る','NONVOL','E','E','E','E','E','Weather.'],
 ['可愛がる','VOLITIONAL','A','A','E','A','A',''],
 ['突っ込む','VOLITIONAL','E','E','A','E','E','Often accidental (車が壁に突っ込む); only 突っ込まないようにする is drilled.'],
 ['崩す','VOLITIONAL','E','E','A','A','E','Often accidental (体調を崩す), so only the negative ようにする and the passive are drilled.'],
 ['解く','VOLITIONAL','A','A','E','A','A',''],
 ['ほどく','VOLITIONAL','A','A','E','E','A',''],
 ['解ける','NONVOL','E','E','E','E','E','A result; the action is 解く.'],
 ['ほどける','NONVOL','E','E','A','E','E','ほどけないようにする (keep the laces from coming undone) is natural.'],
 ['つまむ','VOLITIONAL','A','A','E','E','A',''],
 ['巻く','VOLITIONAL','A','A','E','A','A',''],
 ['くつろぐ','VOLITIONAL','A','A','E','E','A','Intransitive.'],
 ['凍る','NONVOL','E','E','A','E','E','凍らないようにする is natural.'],
 ['長引く','NONVOL','E','E','A','E','E','長引かないようにする is natural.'],
 ['傷つける','HARMFUL','E','E','A','A','E','傷つけないようにする and 傷つけられる are natural.'],
 ['凝る','NONVOL','E','E','A','E','E','肩が凝らないようにする is natural; the hobby sense is not drilled.'],
 ['詰める','VOLITIONAL','A','A','E','E','A','The passive 詰められる is also the potential form.'],
 ['耕す','VOLITIONAL','A','A','E','A','A',''],
 ['急かす','VOLITIONAL','A','A','A','A','A','急かさないようにする and 急かされる are natural.'],
 ['作り上げる','VOLITIONAL','A','A','E','E','A','The passive is also the potential form.'],
 ['求める','VOLITIONAL','A','A','E','A','A','The passive 求められる is natural.'],
 ['煮込む','VOLITIONAL','A','A','E','E','A',''],
 ['汲む','VOLITIONAL','A','A','E','E','A',''],
 ['ねだる','VOLITIONAL','A','A','A','A','A','ねだらないようにする and ねだられる are natural.'],
 ['逃がす','VOLITIONAL','E','E','A','A','E','Often accidental (チャンスを逃がす), so only the negative ようにする and the passive are drilled.'],
 ['怖がる','NONVOL','E','E','A','E','E','A feeling; 怖がらないようにする is natural.'],
 ['目覚める','NONVOL','E','E','E','E','E','An event, not an action.'],
 ['練る','VOLITIONAL','A','A','E','E','A',''],
 ['香る','NONVOL','E','E','E','E','E','A property, not an action.'],
 ['基づく','NONVOL','E','E','E','E','E','A relation (事実に基づく), not an action.'],
 ['話しかける','VOLITIONAL','A','A','A','A','A','話しかけないようにする and 話しかけられる are natural.'],
 ['敬う','VOLITIONAL','A','A','E','A','A',''],
 ['見捨てる','HARMFUL','E','E','A','A','E','見捨てないようにする and 見捨てられる are natural.'],
 ['つなぐ','VOLITIONAL','A','A','E','A','A',''],
 ['差し出す','VOLITIONAL','A','A','E','A','A',''],
 ['実る','NONVOL','E','E','E','E','E','An event, not an action.'],
 ['申し出る','VOLITIONAL','A','A','E','E','A',''],
 ['酔っ払う','NONVOL','E','E','A','E','E','酔っ払わないようにする is natural.'],
 ['なる','NONVOL','E','E','E','E','E','Needs a complement (〜になる); context-free drills would be unnatural.'],
 ['誓う','VOLITIONAL','A','A','E','E','A',''],
 ['めくる','VOLITIONAL','A','A','E','E','A',''],
 ['泊める','VOLITIONAL','A','A','E','E','A','The passive 泊められる is also the potential form.'],
 ['犯す','HARMFUL','E','E','A','E','E','ミスを犯さないようにする is natural; the passive is excluded because of its sexual-violence sense.'],
 ['和らげる','VOLITIONAL','A','A','E','E','A','The passive is also the potential form.'],
 ['話し込む','NONVOL','E','E','A','E','E','話し込まないようにする is natural; as a purpose or plan it is not.'],
 ['偏る','NONVOL','E','E','A','E','E','食事が偏らないようにする is natural.'],
 ['またぐ','VOLITIONAL','A','A','E','E','A',''],
 ['混じる','NONVOL','E','E','A','E','E','混じらないようにする is natural.'],
 ['競う','VOLITIONAL','A','A','E','E','A',''],
 ['見せる','VOLITIONAL','A','A','A','A','A','見せないようにする and 見せられる are natural.'],
 ['腰掛ける','VOLITIONAL','A','A','E','E','A',''],
 ['ごまかす','HARMFUL','E','E','A','A','E','ごまかさないようにする and ごまかされる are natural.'],
].map(Object.freeze));
const F={A:'ALLOW',E:'EXCLUDE'};
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const VERB=['V1','V2','V3'],vid=n=>'V'+String(n).padStart(6,'0');
// The new verbs with their planned IDs. Before promotion: the effective entries (all 750 accepted, contiguous orders);
// after promotion: Master V004501–V005250, which must agree.
// Computed once per process (as in v270-verb-limits.js, v2.80 F28-007): the effective entries and Master do not change
// while it runs, and v270-base-patterns.js classes() reads these rows on every call.
let verbsCache=null;
function masterVerbs(){if(!verbsCache)verbsCache=freeze(computeVerbs());return verbsCache;}
function computeVerbs(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id>=FIRST&&e.id<=LAST);
 const eff=require('./v240-effective-entries.js').prepare().entries;
 if(eff.length!==750||eff.some((e,i)=>e.order!==i+1))throw new Error('v2.40 effective entries are not complete');
 const planned=eff.filter(e=>VERB.includes(e.pos)).map(e=>({id:vid(4500+e.order),japanese:e.headword,kana:e.kana,pos:e.pos}));
 if(master.length){const m=new Map(master.map(e=>[e.id,e]));for(const p of planned){const x=m.get(p.id);if(!x||x.japanese!==p.japanese||x.kana!==p.kana)throw new Error('Master '+p.id+' does not match the planned verb '+p.japanese);}}
 return planned;
}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 const out=LIMITS.map(([verb,group,t,y,n,p,d,reason])=>{const e=by.get(verb);if(!e)throw new Error('Not a v2.40 verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi:F[t],youNiSuru:F[y],youNiSuruNegative:F[n],passive:F[p],deliberate:F[d],reason:(GROUPS[group]+' '+reason).trim()};});
 if(out.length!==by.size)throw new Error('Every v2.40 verb needs a row');
 return out;
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.masterId,r.verb,r.group,r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive,r.deliberate])).digest('hex');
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
// it ('SHEET-ID:masterId'); a note asking for a change is applied through OWNER_CONTEXT (as v2.30), not by redrafting the row,
// so the confirmed snapshot stays on the sheet's values.
// V240-VERB-LIMITS-SHEET-001 (2026-12-12): all 128 rows ACCEPT with notes, all disposed here.
//   - 91 notes confirm the row as drafted; many add prompt guidance (benign, sense-appropriate contexts; neutral reporting for
//     the harm-sensitive verbs; explicit passive cues; 診てもらう / 占ってもらう / 泊めてもらう as the idiomatic forms) or say
//     that an EXCLUDE is a conservative drill default, not a grammatical ban. Recorded; no change.
//   - 37 "Accept with correction" notes. 36 ask for ALLOW "only" with a context-validated (sense-specific) template and
//     EXCLUDE otherwise: no such template exists, so those fields are CONTEXT (owner-reviewed examples only; not generated),
//     as v2.30 did. 生む (72) also corrects the reason (生まれる is both the passive-shaped form of 生む and a verb of its own):
//     the reason above is corrected. こだわる (32) keeps NONVOL with its ようにする and deliberate pools CONTEXT; 閉じこもる (69)
//     keeps NONVOL and its flags: both notes allow VOLITIONAL only for a separately specified intentional sense, which this
//     table cannot hold.
const NOTE_DISPOSITIONS=Object.freeze(new Set(LIMITS.map(r=>r[0])));
const OWNER_CONTEXT=Object.freeze([
 ['倒す',['tameNi','youNiSuru','deliberate']],
 ['つながる',['youNiSuru','youNiSuruNegative']],
 ['替える',['passive']],
 ['盛り上げる',['passive']],
 ['くっつく',['youNiSuru']],
 ['くっつける',['passive']],
 ['こだわる',['youNiSuru','deliberate']],
 ['弱める',['passive']],
 ['捉える',['passive']],
 ['染める',['passive']],
 ['鍛える',['passive']],
 ['打ち上げる',['passive']],
 ['転がす',['passive']],
 ['整う',['youNiSuru']],
 ['漏らす',['passive']],
 ['果たす',['passive']],
 ['盛り上がる',['youNiSuru']],
 ['そらす',['passive']],
 ['離す',['passive']],
 ['生む',['tameNi','youNiSuru','deliberate']],
 ['照らす',['passive']],
 ['突っ込む',['tameNi','youNiSuru','deliberate']],
 ['崩す',['tameNi','youNiSuru','deliberate']],
 ['ほどく',['passive']],
 ['解ける',['youNiSuru']],
 ['詰める',['passive']],
 ['作り上げる',['passive']],
 ['煮込む',['passive']],
 ['汲む',['passive']],
 ['逃がす',['tameNi','youNiSuru','deliberate']],
 ['練る',['passive']],
 ['なる',['tameNi','youNiSuru','youNiSuruNegative']],
 ['めくる',['passive']],
 ['泊める',['passive']],
 ['和らげる',['passive']],
 ['混じる',['youNiSuru']]
].map(Object.freeze));
const DISPOSED_SHEET='V240-VERB-LIMITS-SHEET-001';
const confirmed=(r,d)=>{const e=d.get(r.masterId);return !!e&&e.decision==='ACCEPT'&&e.snapshot===snapshot(r)&&(!e.ownerNote||(e.sheetId===DISPOSED_SHEET&&NOTE_DISPOSITIONS.has(r.verb)));};
function status(source=storeData){const d=latest(source),all=rows(),ok=all.filter(r=>confirmed(r,d)).length;return {listed:all.length,confirmed:ok,pending:all.length-ok,open:ok!==all.length};}
// Rows for the engine's limits table (merged with the v2.10 table); null while any row is unconfirmed.
function effective(source=storeData){
 if(status(source).open)return null;const out={};
 const ctx=new Map(OWNER_CONTEXT);
 for(const r of rows()){const x={tameNi:r.tameNi,youNiSuru:r.youNiSuru,youNiSuruNegative:r.youNiSuruNegative,passive:r.passive,deliberate:r.deliberate,
  causativeRequest:r.deliberate};for(const f of ctx.get(r.verb)||[])x[f]='CONTEXT';out[r.masterId]=x;}
 return freeze(out);
}
function prepareSheet({number=1,source=storeData}={}){
 const id='V240-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=rows().filter(r=>!confirmed(r,d)).map((r,n)=>freeze({sheet_id:id,row:String(n+1),master_id:r.masterId,verb:r.verb,kana:r.kana,group:r.group,
  tame_ni:r.tameNi,you_ni_suru:r.youNiSuru,nai_you_ni_suru:r.youNiSuruNegative,passive:r.passive,deliberate:r.deliberate,claude_reason:r.reason,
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V240 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
module.exports=Object.freeze({SCHEMA,COLUMNS,FIRST,STORE,LIMITS,OWNER_CONTEXT,rows,snapshot,history,latest,status,effective,prepareSheet,importSheet});
