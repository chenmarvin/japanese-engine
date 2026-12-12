'use strict';
// v2.60 F26-001: honorific and humble verbs in the generated patterns (V260-KEIGO-SHEET-001; AC-F26-001-01..05).
// The Grammar Engine kept the 13 verbs of KEIGO_SKIP out of only three patterns (～てくれる, 使役Vてください, ～てほしい); the
// default N5/N4 patterns drilled them like ordinary verbs (いらっしゃりたいです, 致してください). This module lists, for the 15
// honorific and humble Master verbs (KEIGO_SKIP plus なさる and 承る, added in v2.50), every generated pattern they take,
// with Claude's proposal (Opus 5.5, 2026-12-12; AI judgement, decided by the owner on the sheet):
//   - one RULE row per class and pattern: an honorific verb describes someone else's action, a humble verb the speaker's
//     own, so most patterns are decided once for each class;
//   - EXCEPTION rows where one verb differs from its class (くださってください, おいでになってください).
// EXCLUDE means "not a default context-free drill", not "ungrammatical": a form can be natural in context. Nothing here
// changes the engine until every row is accepted (effective() is null until then).
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const ratification=require('./v170-owner-ratification.js');
const STORE=path.join(__dirname,'v260-owner-keigo-decisions.json');
const SCHEMA='V260-OWNER-KEIGO-DECISIONS-1',SHEET=/^V260-KEIGO-SHEET-\d{3}$/;
const COLUMNS=Object.freeze(['sheet_id','row','kind','class','verb','pattern_id','pattern','verbs_affected','current_examples','proposal','claude_reason','snapshot','owner_decision','owner_note']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const CLASS=Object.freeze({
 'いらっしゃる':'HONORIFIC','おいでになる':'HONORIFIC','おっしゃる':'HONORIFIC','くださる':'HONORIFIC','召し上がる':'HONORIFIC','なさる':'HONORIFIC',
 '致す':'HUMBLE','いただく':'HUMBLE','伺う':'HUMBLE','差し上げる':'HUMBLE','拝見する':'HUMBLE','参る':'HUMBLE','申し上げる':'HUMBLE','申す':'HUMBLE','承る':'HUMBLE'});
const K='KEEP',E='EXCLUDE';
// pattern: [honorific proposal, reason, humble proposal, reason]
const RULES=Object.freeze({
 GP000001:[K,'A polite request to a respected person (いらっしゃってください, おっしゃってください).',E,'Asks the listener to perform a humble action, which lowers the listener (伺ってください, 致してください).'],
 GP000002:[K,'Describes a respected person\'s ongoing action or state (先生がいらっしゃっています).',K,'The speaker\'s ongoing action or state (伺っています "I have heard", 拝見しています).'],
 GP000003:[E,'An honorific verb for the speaker\'s own wish raises oneself (いらっしゃりたいです).',K,'The speaker\'s humble wish is natural (伺いたいです, 拝見したいです).'],
 GP000004:[E,'Granting permission to a respected person is impolite as a statement (いらっしゃってもいいです).',E,'As a statement it grants permission to oneself; the natural use is the question 伺ってもよろしいですか, which this drill does not produce.'],
 GP000005:[E,'Forbidding a respected person is impolite (いらっしゃってはいけません).',E,'Forbids the listener a humble action (伺ってはいけません).'],
 GP000006:[E,'Obliging a respected person is not a useful context-free drill (いらっしゃらなければなりません).',K,'The speaker\'s obligation is natural (伺わなければなりません).'],
 GP000014:[K,'A polite negative request (おっしゃらないでください, 召し上がらないでください).',E,'Asks the listener not to perform a humble action (伺わないでください).'],
 GP000024:[K,'Reason clause about a respected person (先生がいらっしゃるので).',K,'Reason clause about the speaker (伺うので).'],
 GP000025:[K,'Time clause (いらっしゃるとき).',K,'Time clause (伺うとき).'],
 GP000035:[K,'Polite clause + が (いらっしゃいますが).',K,'Polite clause + が (申しますが).'],
 GP000036:[K,'て-clause sequence (いらっしゃって).',K,'て-clause sequence (伺って).'],
 GP000011:[K,'After a respected person\'s action (いらっしゃった後で).',K,'After the speaker\'s action (伺った後で).'],
 GP000022:[K,'Conditional (いらっしゃれば).',K,'Conditional (伺えば).'],
 GP000023:[K,'Conditional (いらっしゃったら).',K,'Conditional (伺ったら).'],
 GP000026:[K,'Sequence (いらっしゃってから).',K,'Sequence (伺ってから).'],
 GP000030:[E,'Starting to come or say is unusual with an honorific verb (いらっしゃり始める).',E,'Starting to visit or say is unusual with a humble verb (伺い始める).'],
 GP000031:[K,'Concessive (いらっしゃっても).',K,'Concessive (伺っても).'],
 GP000039:[K,'Occasional events of a respected person (先生もいらっしゃることがある).',K,'Occasional actions of the speaker (伺うことがある).'],
 GP000040:[E,'A conservative default: ～てしまう with an honorific verb is grammatical but needs context (先生が先に帰ってしまわれた); owner clarification, V260-KEIGO-SHEET-001#37.',E,'A conservative default: humble ～てしまう is natural in context (先にいただいてしまいました, 申し上げてしまいました); owner clarification, V260-KEIGO-SHEET-001#38.'],
 GP000044:[E,'Doing in advance is the speaker\'s preparation, not usually said of a respected person (いらっしゃっておく).',K,'The speaker\'s preparation is natural (伺っておく, 申し上げておく).'],
 GP000046:[K,'An arrangement about a respected person (先生がいらっしゃることになる).',K,'An arrangement about the speaker (伺うことになる).'],
 GP000047:[K,'The speaker\'s impression of a respected person (いらっしゃりそうだ).',E,'Conjecture about the speaker\'s own humble action is unusual (伺いそうだ).'],
 GP000048:[E,'A change of ability or habit is an unusual drill with an honorific verb (いらっしゃるようになる).',E,'A change of ability or habit is an unusual drill with a humble verb (伺えるようになる).'],
 GP000052:[K,'Without doing (召し上がらずに).',K,'Without doing (伺わずに).'],
 GP000061:[K,'Just did (いらっしゃったばかりです).',K,'Just did (伺ったばかりです).'],
 GP000067:[K,'Every time (いらっしゃるたびに).',K,'Every time (伺うたびに).']
});
// [verb, pattern, proposal, reason]: where one verb differs from its class rule.
const EXCEPTIONS=Object.freeze([
 ['くださる','GP000001',E,'くださってください stacks two requests; the request is ください itself.'],
 ['くださる','GP000014',E,'くださらないでください is not a natural request.'],
 ['おいでになる','GP000001',E,'The usual request is おいでください; おいでになってください is stiff.'],
 ['召し上がる','GP000030',K,'召し上がり始める (start eating) is natural.']
].map(Object.freeze));
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const grammar=()=>require('../grammar-engine.js'),patterns=()=>require('../grammar-patterns.js');
const limits=()=>require('./v230-verb-limits-browser.js').limits;
function verbs(){
 const M=require('./master-vocabulary.js').entries,out=[];
 for(const [w,c] of Object.entries(CLASS)){const e=M.filter(x=>x.japanese===w&&/^V[123]$/.test(x.pos));if(e.length!==1)throw new Error('Master must hold exactly one verb '+w);out.push({...e[0],keigoClass:c});}
 return out;
}
function patternIds(){const g=grammar();return [...g.GENERATIVE_IDS,...g.V180_IDS,...g.V220_IDS,...g.V210_IDS,...g.V230_IDS,...g.V250_IDS];}
function variantsOf(id){const g=grammar();return g.V210_VARIANTS[id]||g.V220_VARIANTS[id]||g.V230_VARIANTS[id]||g.V250_VARIANTS[id]||[null];}
// Current outputs of a verb for a pattern (every variant it takes), from the live engine with the merged limits.
function outputs(v,id){const g=grammar(),out=[];for(const variant of variantsOf(id)){try{out.push(g.apply(v,id,{limits:limits(),variant,ignoreKeigoDrill:true}).surface);}catch(_){}}return out;}
function rows(){
 const vs=verbs(),out=[];
 for(const id of patternIds()){
  for(const c of ['HONORIFIC','HUMBLE']){
   const takes=vs.filter(v=>v.keigoClass===c).map(v=>({v,o:outputs(v,id)})).filter(x=>x.o.length);
   if(!takes.length)continue;
   const r=RULES[id];if(!r)throw new Error('No proposal for '+id+' ('+c+')');
   const [p,reason]=c==='HONORIFIC'?[r[0],r[1]]:[r[2],r[3]];
   out.push({kind:'RULE',keigoClass:c,verb:'',patternId:id,pattern:patterns().getById(id).patternJa,verbsAffected:takes.map(x=>x.v.japanese),
    examples:takes.slice(0,3).map(x=>x.o[0]),proposal:p,reason});
  }
 }
 for(const [verb,id,p,reason] of EXCEPTIONS){const v=vs.find(x=>x.japanese===verb),o=outputs(v,id);if(!o.length)throw new Error('Exception for a pattern '+verb+' does not take: '+id);
  out.push({kind:'EXCEPTION',keigoClass:v.keigoClass,verb,patternId:id,pattern:patterns().getById(id).patternJa,verbsAffected:[verb],examples:[o[0]],proposal:p,reason});}
 for(const id of Object.keys(RULES))if(!out.some(r=>r.patternId===id))throw new Error('Proposal for a pattern no keigo verb takes: '+id);
 return freeze(out);
}
const keyOf=r=>r.kind+':'+r.keigoClass+':'+(r.verb||'*')+':'+r.patternId;
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([keyOf(r),r.verbsAffected,r.examples,r.proposal])).digest('hex');
const readStore=(source)=>source||(fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]});
function validate(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||typeof e.key!=='string'||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')throw new Error('Invalid owner keigo decision');
 return e;
}
function history(source){const s=readStore(source);if(s.schema!==SCHEMA||!Array.isArray(s.decisions))throw new Error('Unsupported owner keigo store');return freeze(s.decisions.map(e=>validate(JSON.parse(JSON.stringify(e)))));}
function latest(source){const m=new Map();for(const e of history(source))m.set(e.key,e);return m;}
// An ACCEPT with a note, or a REVISE, holds the row until NOTE_DISPOSITIONS records its outcome ('SHEET#row' → final proposal).
// 2026-12-12: V260-KEIGO-SHEET-001 returned, 56 ACCEPT, every row with a note. Every note confirms Claude's proposal and adds
// that EXCLUDE is a drill safeguard, not a grammatical prohibition. Rows 37, 38 (～てしまう) and 43 (～そうだ) are "Accept with
// clarification": ～てしまう does not clash in register (the reasons are corrected; proposals unchanged), and the honorific
// そうだ must use the regular stem (いらっしゃりそう, おっしゃりそう, くださりそう, なさりそう), which the engine already gives.
// Guidance in the notes (いらしてください／お越しください are often more idiomatic; teach 伺ってもよろしいですか separately;
// おできになる for ability) is recorded for later. The proposals are bound row by row (K = KEEP, E = EXCLUDE), so a changed
// row cannot inherit a disposition.
const S1_PROPOSALS='KEKKEKEEEEEKKEKKKKKKKKKKKKKKKKEEKKKKEEEKKKKEEEKKKKKKEEEK';
const NOTE_DISPOSITIONS=Object.freeze(Object.fromEntries([...S1_PROPOSALS].map((c,i)=>['V260-KEIGO-SHEET-001#'+(i+1),Object.freeze({proposal:c==='K'?'KEEP':'EXCLUDE'})])));
function decided(r,d){const e=d.get(keyOf(r));if(!e||e.snapshot!==snapshot(r))return null;
 if(e.decision==='ACCEPT'&&!e.ownerNote)return r.proposal;const x=NOTE_DISPOSITIONS[e.sheetId+'#'+e.sheetRow];if(!x)return null;
 if(e.decision==='ACCEPT'&&x.proposal!==r.proposal)throw new Error('Disposition contradicts an ACCEPT: '+e.sheetId+'#'+e.sheetRow);return x.proposal;}
function status(source){const d=latest(source),all=rows(),ok=all.filter(r=>decided(r,d)).length;return {rows:all.length,decided:ok,pending:all.length-ok,open:ok!==all.length};}
// Verb → pattern IDs excluded as default drills; null while any row is open. An exception row overrides its class rule.
function effective(source){
 const d=latest(source),all=rows();if(all.some(r=>!decided(r,d)))return null;
 const out={};
 for(const v of verbs()){const s=new Set();
  for(const r of all.filter(r=>r.kind==='RULE'&&r.keigoClass===v.keigoClass&&r.verbsAffected.includes(v.japanese)))if(decided(r,d)===E)s.add(r.patternId);
  for(const r of all.filter(r=>r.kind==='EXCEPTION'&&r.verb===v.japanese)){if(decided(r,d)===E)s.add(r.patternId);else s.delete(r.patternId);}
  out[v.japanese]=[...s].sort();}
 return freeze(out);
}
function prepareSheet({number=1,source}={}){
 const id='V260-KEIGO-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=rows().filter(r=>!decided(r,d)).map((r,n)=>freeze({sheet_id:id,row:String(n+1),kind:r.kind,class:r.keigoClass,verb:r.verb,pattern_id:r.patternId,pattern:r.pattern,
  verbs_affected:r.verbsAffected.join('、'),current_examples:r.examples.join('、'),proposal:r.proposal,claude_reason:r.reason,snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows:list,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=ratification.parseCsv(csvText);
 if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[keyOf(r),r])),prior=history(source),entries=[],seen=new Set();let id=null;
 t.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V260 keigo sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  const key=r.kind+':'+r.class+':'+(r.verb||'*')+':'+r.pattern_id,x=live.get(key);
  if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+': row changed since export; re-export');
  if(seen.has(key))throw new Error('Sheet line '+line+': duplicate row');seen.add(key);
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT or REVISE');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT or REVISE');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validate({sheetId:id,sheetRow:Number(r.row),key,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,STORE,COLUMNS,CLASS,RULES,EXCEPTIONS,NOTE_DISPOSITIONS,verbs,outputs,rows,snapshot,keyOf,history,latest,status,effective,prepareSheet,importSheet});
