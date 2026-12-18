'use strict';
// v2.30 targeted verb-limit review for the 36 verbs added in v2.20 (V003751 onward), which V210-VERB-LIMITS-SHEET-001
// never reviewed. Owner instruction (V230-GRAMMAR-SHEET-003, GP000049-deliberateLimits, 2026-12-11): commission this review
// and, until it is accepted, exclude these verbs from the automatic pools that need a verb limit rather than assume
// eligibility. Until every row is ACCEPTed (and its snapshot still matches), effective() is null and the Grammar Engine
// generates none of these verbs for ために, ようにする, Nに＋受身, つもり, てみる, ことにする, 使役Vてください or ところだ.
// Every verb is listed (unlike v2.10, there is no implicit ALLOW). Columns as v2.10 plus `deliberate`: the pools that need
// an intended, controllable action (つもり, てみる, ことにする, 使役Vてください, ところだ), which for v2.10 verbs are the
// ようにする limit minus the v2.20 default context-free exclusions. Flags are conservative generation defaults for
// context-free drills, not grammatical prohibitions.
// Row: [verb, group, ために, ようにする, ないようにする, passive, deliberate, reason]  A = ALLOW, E = EXCLUDE
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const storeData=require('./v230-owner-verb-limit-decisions.json');
const SCHEMA='V230-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V230-VERB-LIMITS-SHEET-\d{3}$/,FIRST='V003751';
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','deliberate',
 'claude_reason','snapshot','owner_decision','owner_note']);
const GROUPS=Object.freeze({VOLITIONAL:'Controllable action.',NONVOL:'Not normally under the subject\'s control.',HONORIFIC:'Humble or honorific verb.',
 HARMFUL:'Harmful act: kept out of intention, request and trial items.'});
const LIMITS=Object.freeze([
 ['通す','VOLITIONAL','A','A','A','A','A',''],
 ['呼びかける','VOLITIONAL','A','A','A','A','A',''],
 ['深まる','NONVOL','E','E','E','E','E','理解が深まるようにする is possible as "make it so that", but a context-free drill would read as the subject deepening on purpose.'],
 ['積む','VOLITIONAL','A','A','A','A','A',''],
 ['燃える','NONVOL','E','E','E','E','E','An event, not an action (ゴミが燃える).'],
 ['保つ','VOLITIONAL','A','A','A','A','A',''],
 ['問い合わせる','VOLITIONAL','A','A','A','A','A',''],
 ['余る','NONVOL','E','E','A','E','E','余らないようにする (act so that nothing is left over) is natural.'],
 ['追いつく','VOLITIONAL','A','A','E','A','A','追いつかないようにする is unusual as a drill.'],
 ['写る','NONVOL','E','E','A','E','E','写らないようにする (keep out of the photo) is natural.'],
 ['乗り越える','VOLITIONAL','A','A','E','A','A','The passive 乗り越えられる is also the potential form.'],
 ['建つ','NONVOL','E','E','E','E','E','An event; the action is 建てる.'],
 ['詰まる','NONVOL','E','E','A','E','E','詰まらないようにする (keep it from clogging) is natural.'],
 ['悩む','NONVOL','E','E','A','E','E','悩まないようにする (try not to worry) is natural; worrying is not an intended action.'],
 ['膨らむ','NONVOL','E','E','E','E','E','An event; the action is 膨らませる.'],
 ['乱れる','NONVOL','E','E','A','E','E','乱れないようにする (keep it from getting messy) is natural.'],
 ['励ます','VOLITIONAL','A','A','E','A','A',''],
 ['壊す','VOLITIONAL','E','E','A','A','E','Often accidental (おなかを壊す, 時計を壊す), so only the negative ようにする and the passive are drilled.'],
 ['おる','HONORIFIC','E','E','E','E','E','Humble いる (おります); not drilled in these patterns.'],
 ['引っ張る','VOLITIONAL','A','A','A','A','A',''],
 ['吸い込む','VOLITIONAL','A','A','A','E','A','吸い込まれる usually means "be drawn in", not an agent passive.'],
 ['減らす','VOLITIONAL','A','A','A','A','A',''],
 ['減る','NONVOL','E','E','A','E','E','An event; 減らないようにする (keep it from decreasing) is natural. The action is 減らす.'],
 ['告げる','VOLITIONAL','A','A','A','A','A',''],
 ['削る','VOLITIONAL','A','A','A','A','A',''],
 ['受け継ぐ','VOLITIONAL','A','A','E','A','A',''],
 ['助ける','VOLITIONAL','A','A','E','A','A','助けないようにする is unusual as a drill.'],
 ['抜け出す','VOLITIONAL','A','A','E','E','A',''],
 ['炒める','VOLITIONAL','A','A','E','A','A',''],
 ['欲しがる','NONVOL','E','E','E','E','E','Describes another person\'s apparent desire, not an intended action.'],
 ['間に合わせる','VOLITIONAL','A','A','E','E','A','Its causative (間に合わせさせる) is distinct, so 使役Vてください is unambiguous.'],
 ['壊れる','NONVOL','E','E','A','E','E','壊れないようにする (keep it from breaking) is natural.'],
 ['脅す','HARMFUL','E','E','E','A','E','The passive 脅される is natural.'],
 ['生み出す','VOLITIONAL','A','A','E','A','A',''],
 ['眺める','VOLITIONAL','A','A','E','E','A','The passive 眺められる is also the potential form.'],
 ['蒸す','VOLITIONAL','A','A','E','A','A','The weather sense (今日は蒸す) is not drilled.'],
].map(Object.freeze));
const F={A:'ALLOW',E:'EXCLUDE'};
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
function masterVerbs(){return require('./master-vocabulary.js').entries.filter(e=>e.id>=FIRST&&e.id<='V004500'&&['V1','V2','V3'].includes(e.pos));}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 const out=LIMITS.map(([verb,group,t,y,n,p,d,reason])=>{const e=by.get(verb);if(!e)throw new Error('Not a v2.20 Master verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi:F[t],youNiSuru:F[y],youNiSuruNegative:F[n],passive:F[p],deliberate:F[d],reason:(GROUPS[group]+' '+reason).trim()};});
 if(out.length!==by.size)throw new Error('Every v2.20 verb needs a row');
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
// it ('SHEET-ID:masterId'); a note asking for a change is applied by redrafting the row, which changes its snapshot.
// V230-VERB-LIMITS-SHEET-001 (2026-12-11): all 36 rows ACCEPT with notes. 31 notes confirm the row as drafted (several add
// prompt guidance: sense-appropriate objects, explicit passive cues; the 受身 prompt names the passive form, which is the
// cue that keeps 乗り越えられる, 助けられる, 告げられる and 炒められる apart from the potential). Five notes change the result,
// applied in OWNER_CONTEXT below rather than by redrafting the row, so the confirmed snapshot stays on the sheet's values.
const NOTE_DISPOSITIONS=Object.freeze(new Set(LIMITS.map(r=>r[0]).map(v=>'V230-VERB-LIMITS-SHEET-001:'+{通す:'V003751',呼びかける:'V003752',深まる:'V003795',積む:'V003802',燃える:'V003815',保つ:'V003829',
 問い合わせる:'V003840',余る:'V003849',追いつく:'V003863',写る:'V003913',乗り越える:'V003927',建つ:'V004004',詰まる:'V004025',悩む:'V004074',膨らむ:'V004084',乱れる:'V004094',
 励ます:'V004098',壊す:'V004120',おる:'V004216',引っ張る:'V004226',吸い込む:'V004246',減らす:'V004253',減る:'V004254',告げる:'V004261',削る:'V004268',受け継ぐ:'V004276',
 助ける:'V004283',抜け出す:'V004316',炒める:'V004343',欲しがる:'V004355',間に合わせる:'V004356',壊れる:'V004363',脅す:'V004373',生み出す:'V004391',眺める:'V004406',蒸す:'V004495'}[v])));
// Owner corrections (binding): ALLOW only with a context-validated template, otherwise EXCLUDE for context-free generation.
// No such template exists, so they are CONTEXT (owner-reviewed examples only; not generated), as in v2.10.
// 深まる, 燃える, 膨らむ: ようにする / ないようにする (理解が深まるようにする, 紙が燃えないようにする, 袋が膨らまないようにする).
// 吸い込む: passive (掃除機にほこりが吸い込まれた). 間に合わせる: 使役Vてください only with natural target-specific prompts
// (causativeRequest; the other deliberate pools keep ALLOW).
const OWNER_CONTEXT=Object.freeze([['深まる',['youNiSuru','youNiSuruNegative']],['燃える',['youNiSuru','youNiSuruNegative']],['膨らむ',['youNiSuru','youNiSuruNegative']],
 ['吸い込む',['passive']],['間に合わせる',['causativeRequest']]].map(Object.freeze));
const confirmed=(r,d)=>{const e=d.get(r.masterId);return !!e&&e.decision==='ACCEPT'&&e.snapshot===snapshot(r)&&(!e.ownerNote||NOTE_DISPOSITIONS.has(e.sheetId+':'+e.masterId));};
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
 const id='V230-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V230 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
module.exports=Object.freeze({SCHEMA,COLUMNS,FIRST,LIMITS,OWNER_CONTEXT,rows,snapshot,history,latest,status,effective,prepareSheet,importSheet});
