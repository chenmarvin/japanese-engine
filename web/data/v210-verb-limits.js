'use strict';
// v2.10 F21-002 — verb limits for the three N3 patterns whose owner notes forbid generation with incompatible verbs
// (V210-GRAMMAR-SELECTION-SHEET-001): GP000037 ～ために (purpose: a goal the person controls), GP000045 ～ようにする
// (deliberate effort or habit) and GP000038 Nに＋受身 (no incompatible argument structures; 雨に降られた is fine).
// Master does not record volitionality, so Claude drafted the list below (owner decision 2026-12-07: reviewed exclusion
// list). Verbs not listed are allowed for all three. Until the owner ACCEPTs every row on V210-VERB-LIMITS-SHEET-nnn,
// these three patterns are not generated for any verb; a REVISE row keeps them closed until the row is redrafted.
// Row: [verb, group, ために, ようにする (affirmative), ないようにする (negative), passive]  ALLOW | EXCLUDE
// Groups: NONVOL (not volitional or not controllable), HONORIFIC (honorific/humble verbs), RELATIONAL (relational/stative).
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const storeData=require('./v210-owner-verb-limit-decisions.json');
const SCHEMA='V210-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V210-VERB-LIMITS-SHEET-\d{3}$/;
const PATTERNS=Object.freeze({tameNi:'GP000037',youNiSuru:'GP000045',youNiSuruNegative:'GP000045',passive:'GP000038'});
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','claude_reason',
 'snapshot','owner_decision','owner_note']);
const REASONS=Object.freeze({NONVOL:'Not volitional or not under the subject\'s control, so not a purpose (ために) or a deliberate effort (ようにする).',
 HONORIFIC:'Honorific or humble verb: keep out of generated drills for these patterns.',RELATIONAL:'Relational or stative verb (関する, 恵まれる …): these patterns do not fit.'});
const LIMITS=Object.freeze([
 ["分かる","NONVOL","EXCLUDE","ALLOW","ALLOW","EXCLUDE"],
 ["ある","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["晴れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["要る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["消える","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["咲く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["降る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","ALLOW"],
 ["困る","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["閉まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["疲れる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["生まれる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["かかる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["曇る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["違う","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["できる","NONVOL","EXCLUDE","ALLOW","ALLOW","EXCLUDE"],
 ["聞こえる","NONVOL","EXCLUDE","ALLOW","ALLOW","EXCLUDE"],
 ["決まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["暮れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["空く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["過ぎる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["倒れる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","ALLOW"],
 ["足りる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["続く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["直る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["治る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["冷える","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["光る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["増える","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["太る","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["降り出す","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["見える","NONVOL","EXCLUDE","ALLOW","ALLOW","EXCLUDE"],
 ["見つかる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["焼ける","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["痩せる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["止む","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["揺れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["汚れる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["沸く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["割れる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["相次ぐ","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["温まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["傷む","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["浮かび上がる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["青ざめる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["荒れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["異なる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["育つ","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["引きつる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["引き締まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["引っかかる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["煙る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["遠ざかる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["改まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["隔たる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["叶う","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["緩む","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["陥る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["かけ離れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["映える","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["栄える","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["延びる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["外れる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["覚める","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["果てる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["溢れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["しおれる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["萎える","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["ぼやける","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["ばれる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["ばてる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["ずれる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["起こる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["飢える","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["欠ける","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["経つ","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["済む","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["渇く","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["乾く","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["映る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["破れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["焦げる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["伝わる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["転がる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["浮かぶ","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["売れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["取れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["重なる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["震える","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["輝く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["響く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["広まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["高まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["散る","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["弱る","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["傷つく","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["傾く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["静まる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["崩れる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["片付く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["落ち込む","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["慌てる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["驚く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["怯える","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["間違う","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["失う","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["気づく","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["思いつく","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["浮く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["生き返る","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["折れる","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["落ちる","NONVOL","EXCLUDE","EXCLUDE","ALLOW","EXCLUDE"],
 ["間に合う","NONVOL","EXCLUDE","ALLOW","ALLOW","EXCLUDE"],
 ["見かける","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["届く","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["出会う","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["知り合う","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["化ける","NONVOL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["致す","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["いただく","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["いらっしゃる","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["伺う","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["おいでになる","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["おっしゃる","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["くださる","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["差し上げる","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["参る","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["召し上がる","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["申し上げる","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["申す","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["拝見する","HONORIFIC","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["関する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["対する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["属する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["適する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["反する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["達する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["決する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["発する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["接する","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["引かれる","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["救われる","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["恵まれる","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["役立つ","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["役に立つ","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
 ["限る","RELATIONAL","EXCLUDE","EXCLUDE","EXCLUDE","EXCLUDE"],
].map(Object.freeze));
// Owner corrections on V210-VERB-LIMITS-SHEET-001 (2026-12-07): 76 rows were "Accept with correction", setting a flag to
// ALLOW with the condition "ALLOW is for context-validated examples/templates only; if unsupported, retain EXCLUDE for
// automatic generation". They are recorded as CONTEXT: usable in owner-reviewed example sentences, never generated
// automatically from a bare verb. Applied on top of the reviewed draft above, so the recorded snapshots stay valid.
// Row: [verb, [fields set to CONTEXT]]
const OWNER_CONTEXT=Object.freeze([
 ["消える",["youNiSuru"]],
 ["咲く",["youNiSuru"]],
 ["閉まる",["youNiSuru","youNiSuruNegative"]],
 ["かかる",["youNiSuruNegative"]],
 ["違う",["youNiSuruNegative"]],
 ["決まる",["youNiSuru"]],
 ["空く",["youNiSuru","youNiSuruNegative"]],
 ["過ぎる",["youNiSuruNegative"]],
 ["足りる",["youNiSuru"]],
 ["続く",["youNiSuru","youNiSuruNegative"]],
 ["直る",["youNiSuru"]],
 ["治る",["youNiSuru"]],
 ["冷える",["youNiSuru"]],
 ["光る",["youNiSuru","youNiSuruNegative"]],
 ["増える",["youNiSuru","youNiSuruNegative"]],
 ["見つかる",["youNiSuru","youNiSuruNegative"]],
 ["焼ける",["youNiSuru","youNiSuruNegative"]],
 ["痩せる",["tameNi"]],
 ["揺れる",["youNiSuruNegative"]],
 ["沸く",["youNiSuru","youNiSuruNegative"]],
 ["相次ぐ",["youNiSuruNegative"]],
 ["温まる",["youNiSuru","youNiSuruNegative"]],
 ["浮かび上がる",["youNiSuru"]],
 ["荒れる",["youNiSuruNegative"]],
 ["育つ",["youNiSuru"]],
 ["引っかかる",["youNiSuruNegative"]],
 ["煙る",["youNiSuruNegative"]],
 ["叶う",["youNiSuru"]],
 ["緩む",["youNiSuruNegative"]],
 ["陥る",["youNiSuruNegative"]],
 ["映える",["youNiSuru"]],
 ["栄える",["youNiSuru"]],
 ["延びる",["youNiSuruNegative"]],
 ["覚める",["youNiSuru"]],
 ["溢れる",["youNiSuruNegative"]],
 ["しおれる",["youNiSuruNegative"]],
 ["萎える",["youNiSuruNegative"]],
 ["ぼやける",["youNiSuruNegative"]],
 ["ばれる",["youNiSuruNegative"]],
 ["ばてる",["youNiSuruNegative"]],
 ["ずれる",["youNiSuruNegative"]],
 ["起こる",["youNiSuruNegative"]],
 ["欠ける",["youNiSuruNegative"]],
 ["済む",["youNiSuru"]],
 ["乾く",["youNiSuru"]],
 ["映る",["youNiSuru","youNiSuruNegative"]],
 ["破れる",["youNiSuruNegative"]],
 ["伝わる",["youNiSuru","youNiSuruNegative"]],
 ["転がる",["youNiSuru","youNiSuruNegative"]],
 ["売れる",["youNiSuru"]],
 ["取れる",["youNiSuru","youNiSuruNegative"]],
 ["重なる",["youNiSuruNegative"]],
 ["震える",["youNiSuruNegative"]],
 ["輝く",["youNiSuru"]],
 ["響く",["youNiSuruNegative"]],
 ["広まる",["youNiSuru","youNiSuruNegative"]],
 ["高まる",["youNiSuru"]],
 ["傾く",["youNiSuruNegative"]],
 ["静まる",["youNiSuru"]],
 ["片付く",["youNiSuru"]],
 ["驚く",["youNiSuruNegative"]],
 ["怯える",["youNiSuruNegative"]],
 ["気づく",["youNiSuru","youNiSuruNegative"]],
 ["浮く",["youNiSuru","youNiSuruNegative"]],
 ["折れる",["youNiSuruNegative"]],
 ["届く",["youNiSuru","youNiSuruNegative"]],
 ["出会う",["tameNi"]],
 ["知り合う",["tameNi"]],
 ["適する",["youNiSuru"]],
 ["反する",["youNiSuruNegative"]],
 ["達する",["tameNi","youNiSuru","youNiSuruNegative"]],
 ["発する",["tameNi","youNiSuru","youNiSuruNegative"]],
 ["接する",["tameNi","youNiSuru","youNiSuruNegative"]],
 ["役立つ",["youNiSuru"]],
 ["役に立つ",["tameNi","youNiSuru"]],
 ["限る",["tameNi","youNiSuru","youNiSuruNegative"]],
].map(Object.freeze));
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Bound to Master as released at v2.10 (V000001–V003750); later promotions must not change v2.10 results.
function masterVerbs(){return require('./master-vocabulary.js').entries.filter(e=>e.id<='V003750'&&['V1','V2','V3'].includes(e.pos));}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 return LIMITS.map(([verb,group,tameNi,youNiSuru,youNiSuruNegative,passive])=>{const e=by.get(verb);if(!e)throw new Error('Not a Master verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi,youNiSuru,youNiSuruNegative,passive};});
}
function note(r){
 let s=REASONS[r.group];
 if(r.group==='NONVOL'){const a=[];if(r.youNiSuru==='ALLOW')a.push('「'+r.verb+'ようにする」 works as "make it so that ~"');
  if(r.youNiSuruNegative==='ALLOW'&&r.youNiSuru!=='ALLOW')a.push('the negative works for an event one can act to avoid');
  if(r.passive==='ALLOW')a.push('the adverse passive is natural (雨に降られた)');else a.push('no natural passive with an agent');
  const t=a.join('; ');s+=' '+t[0].toUpperCase()+t.slice(1)+'.';}
 return s;
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.masterId,r.verb,r.group,r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive])).digest('hex');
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
const confirmed=(r,d)=>{const e=d.get(r.masterId);return !!e&&e.decision==='ACCEPT'&&e.snapshot===snapshot(r);};
function status(source=storeData){
 const d=latest(source),all=rows(),ok=all.filter(r=>confirmed(r,d)).length;
 return {listed:all.length,confirmed:ok,pending:all.length-ok,open:ok!==all.length,verbs:masterVerbs().length};
}
// The generation table the Grammar Engine consumes: null while any row is unconfirmed (the three patterns stay closed).
// Values: ALLOW (generated), EXCLUDE (not generated), CONTEXT (owner-reviewed examples only; not generated).
function effective(source=storeData){
 if(status(source).open)return null;
 const ctx=new Map(OWNER_CONTEXT.map(([v,f])=>[v,f])),out={};
 for(const r of rows()){const x={tameNi:r.tameNi,youNiSuru:r.youNiSuru,youNiSuruNegative:r.youNiSuruNegative,passive:r.passive};
  for(const f of ctx.get(r.verb)||[]){if(x[f]==='ALLOW')throw new Error('Owner correction on an ALLOW flag: '+r.verb+' '+f);x[f]='CONTEXT';}
  out[r.masterId]=x;}
 return freeze(out);
}
function prepareSheet({number=1,source=storeData}={}){
 const id='V210-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=rows().filter(r=>!confirmed(r,d)).map((r,n)=>freeze({sheet_id:id,row:String(n+1),master_id:r.masterId,verb:r.verb,kana:r.kana,group:r.group,
  tame_ni:r.tameNi,you_ni_suru:r.youNiSuru,nai_you_ni_suru:r.youNiSuruNegative,passive:r.passive,claude_reason:note(r),snapshot:'sha256:'+snapshot(r),
  owner_decision:'',owner_note:''}));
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V210 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
module.exports=Object.freeze({SCHEMA,COLUMNS,PATTERNS,LIMITS,OWNER_CONTEXT,rows,snapshot,history,latest,status,effective,prepareSheet,importSheet});
