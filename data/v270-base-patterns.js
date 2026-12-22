'use strict';
// v2.70 F27-001: the owner's verb classes in the 6 base patterns (V270-BASE-SHEET-001; AC-F27-001-01..05; OD-1 (a)).
// The base patterns GP000001–GP000006 (～てください, ～ている, ～たい, ～てもいいです, ～てはいけません, ～なければなりません)
// take every verb. The owner's verb-limit sheets (v2.10–v2.60) classify verbs as NONVOL, RELATIONAL and HARMFUL, but those
// classes govern only the later, verb-limited patterns, so 晴れてください, ありたいです and 騙してください are drilled. This
// module lists Claude's proposal (Opus 5.5, 2026-12-14; AI judgement, decided by the owner on the sheet):
//   - one RULE row per class and base pattern. A rule row is keyed by class and pattern only, so a verb that later joins
//     the class (F27-002, owner-accepted) takes the accepted rule; its own sheet row shows that effect (AC-F27-002-02);
//   - EXCEPTION rows where one verb differs from its class rule (分かってください, 痩せたいです, あっています).
// EXCLUDE means "not a default context-free drill", not "ungrammatical" (the owner's v2.60 wording). Nothing here changes
// the engine until every row is accepted (effective() is null until then).
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const ratification=require('./v170-owner-ratification.js');
const STORE=path.join(__dirname,'v270-owner-base-decisions.json');
const SCHEMA='V270-OWNER-BASE-DECISIONS-1',SHEET=/^V270-BASE-SHEET-\d{3}$/;
const COLUMNS=Object.freeze(['sheet_id','row','kind','class','verb','pattern_id','pattern','verbs_affected','current_examples','proposal','claude_reason','snapshot','owner_decision','owner_note']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const BASE=Object.freeze(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006']);
const CLASSES=Object.freeze(['NONVOL','RELATIONAL','HARMFUL']);
const VERB_LIMIT_MODULES=Object.freeze(['v210','v230','v240','v250','v260']);
const K='KEEP',E='EXCLUDE';
// class → pattern → [proposal, reason]
const RULES=Object.freeze({
 NONVOL:{
  GP000001:[E,'A request to do something the listener does not control (晴れてください, 消えてください, 困ってください).'],
  GP000002:[K,'A state or result is natural (晴れています, 困っています, 疲れています).'],
  GP000003:[E,'A wish for an event outside one\'s control is an odd drill (晴れたいです, ありたいです, 困りたいです).'],
  GP000004:[E,'Permission for something the subject does not control (降ってもいいです, 消えてもいいです).'],
  GP000005:[E,'Forbidding something the subject does not control (降ってはいけません, 疲れてはいけません).'],
  GP000006:[E,'An obligation to undergo an event is an odd drill (晴れなければなりません, 困らなければなりません).']},
 RELATIONAL:{
  GP000001:[E,'These verbs state a relation, not an action someone can be asked to do (関してください, 属してください).'],
  GP000002:[K,'The relation as a state is natural (属しています, 適しています, 恵まれています).'],
  GP000003:[E,'A wish for a relation is an odd drill (関したいです, 属したいです).'],
  GP000004:[E,'Permission for a relation is an odd drill (関してもいいです).'],
  GP000005:[E,'Forbidding a relation is an odd drill (関してはいけません).'],
  GP000006:[E,'An obligation to stand in a relation is an odd drill (関しなければなりません).']},
 HARMFUL:{
  GP000001:[E,'A request to harm someone is not a useful drill (騙してください, 脅してください).'],
  GP000002:[K,'Describing the act is natural (騙しています, からかっています).'],
  GP000003:[E,'A wish to harm someone is not a useful drill (騙したいです, 傷つけたいです).'],
  GP000004:[E,'Permission to harm someone is not a useful drill (騙してもいいです).'],
  GP000005:[K,'A prohibition is exactly the useful sentence (騙してはいけません, 人を傷つけてはいけません).'],
  GP000006:[E,'An obligation to harm someone is not a useful drill (騙さなければなりません).']}
});
// [verb, pattern, proposal, reason]: where one verb differs from its class rule.
const EXCEPTIONS=Object.freeze([
 ['分かる','GP000001',K,'分かってください (please understand) is a common request.'],
 ['気づく','GP000001',K,'気づいてください (please notice) is a natural request.'],
 ['ある','GP000002',E,'ある has no ～ている form in this sense; あっています is wrong as a drill.'],
 ['要る','GP000002',E,'要る has no ～ている form in this sense; 要っています is wrong as a drill.'],
 ['分かる','GP000003',K,'分かりたいです (I want to understand) is natural.'],
 ['痩せる','GP000003',K,'痩せたいです is a very common wish.'],
 ['治る','GP000003',K,'早く治りたいです is a natural wish.'],
 ['受かる','GP000003',K,'試験に受かりたいです is a natural wish.'],
 ['間に合う','GP000003',K,'終電に間に合いたいです is natural.'],
 ['出会う','GP000003',K,'いい人に出会いたいです is a natural wish.'],
 ['知り合う','GP000003',K,'もっと多くの人と知り合いたいです is natural.'],
 ['恋する','GP000003',K,'恋したいです is a common wish.'],
 ['立ち直る','GP000003',K,'早く立ち直りたいです is natural.'],
 ['もてる','GP000003',K,'もてたいです is a common colloquial wish.'],
 ['目立つ','GP000003',K,'目立ちたいです / 目立ちたくないです are natural.'],
 ['得する','GP000003',K,'得したいです is natural (the owner flagged only 損したいです).'],
 ['盛り上がる','GP000003',K,'パーティーで盛り上がりたいです is natural.'],
 ['汚れる','GP000004',K,'汚れてもいいです (I don\'t mind it getting dirty) is common.'],
 ['間違う','GP000004',K,'間違ってもいいです (it is fine to make mistakes) is common.'],
 ['慌てる','GP000005',K,'慌ててはいけません is a natural warning.'],
 ['怠ける','GP000005',K,'怠けてはいけません is a natural warning.'],
 ['見落とす','GP000005',K,'見落としてはいけません is a natural warning.'],
 ['見逃す','GP000005',K,'見逃してはいけません is a natural warning.'],
 ['乗り遅れる','GP000005',K,'終電に乗り遅れてはいけません is natural.'],
 ['寝過ごす','GP000005',K,'寝過ごしてはいけません is natural.'],
 ['ある','GP000006',K,'なければなりません (must have, must exist) is common: 資格がなければなりません.'],
 ['できる','GP000006',K,'できなければなりません (must be able to) is common.'],
 ['分かる','GP000006',K,'分からなければなりません is natural.'],
 ['間に合う','GP000006',K,'間に合わなければなりません is natural.'],
 ['受かる','GP000006',K,'試験に受からなければなりません is natural.'],
 ['関する','GP000002',E,'に関する / に関して are the usual forms; 関しています is not a useful drill.'],
 ['対する','GP000002',E,'に対する / に対して are the usual forms; 対しています is not a useful drill.'],
 ['決する','GP000002',E,'決しています is not a useful drill.'],
 ['限る','GP000002',E,'に限る / に限って are the usual forms; 限っています is not a useful drill.'],
 ['役に立つ','GP000003',K,'人の役に立ちたいです is a common wish.'],
 ['役立つ','GP000003',K,'社会に役立ちたいです is natural.'],
 ['反する','GP000005',K,'規則に反してはいけません is a natural prohibition.'],
 ['役に立つ','GP000006',K,'役に立たなければなりません is natural.']
].map(Object.freeze));
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const grammar=()=>require('../grammar-engine.js'),patterns=()=>require('../grammar-patterns.js');
// Owner classes from the verb-limit sheets (and, once accepted, the F27-002 classes passed in as `extra`: Master ID →
// class, or {group, keep} where keep lists base patterns the owner keeps for that verb against its class rule).
function classes(extra){
 const m=new Map();for(const mod of VERB_LIMIT_MODULES)for(const r of require('./'+mod+'-verb-limits.js').rows())m.set(r.masterId,r.group);
 // v2.70 verbs (V270-VERB-LIMITS-SHEET) count only once every row is accepted, so a draft group never changes the table;
 // an accepted owner group change (OWNER_GROUP) wins over the drafted one.
 {const v=require('./v270-verb-limits.js');if(v.effective())for(const r of v.rows())m.set(r.masterId,v.OWNER_GROUP.get(r.verb)||r.group);}
 // v2.90 verbs (V290-VERB-LIMITS-SHEET) likewise, only once every row is accepted.
 {const v=require('./v290-verb-limits.js');if(v.effective())for(const r of v.rows())m.set(r.masterId,v.OWNER_GROUP.get(r.verb)||r.group);}
 // v3.00 verbs (V300-VERB-LIMITS-SHEET) likewise, only once every row is accepted.
 {const v=require('./v300-verb-limits.js');if(v.effective())for(const r of v.rows())m.set(r.masterId,v.OWNER_GROUP.get(r.verb)||r.group);}
 // v3.10 verbs (V310-VERB-LIMITS-SHEET) likewise, only once every row is accepted.
 {const v=require('./v310-verb-limits.js');if(v.effective())for(const r of v.rows())m.set(r.masterId,v.OWNER_GROUP.get(r.verb)||r.group);}
 for(const [id,g] of Object.entries(extra||{}))m.set(id,typeof g==='string'?g:g.group);
 return m;
}
function verbs(extra){
 const cls=classes(extra),by=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])),out=[];
 for(const [id,g] of cls)if(CLASSES.includes(g)){const e=by.get(id);if(!e)throw new Error('Unknown Master verb '+id);out.push({...e,verbClass:g});}
 return out.sort((a,b)=>a.id<b.id?-1:1);
}
// Current base output of a verb for a pattern, from the live engine without this table.
function output(v,id){try{return grammar().apply(v,id,{ignoreBaseClass:true}).surface;}catch(_){return null;}}
function rows(extra){
 const vs=verbs(extra),out=[];
 for(const c of CLASSES)for(const id of BASE){
  const takes=vs.filter(v=>v.verbClass===c).map(v=>({v,o:output(v,id)})).filter(x=>x.o);
  const [p,reason]=RULES[c][id];
  out.push({kind:'RULE',verbClass:c,verb:'',patternId:id,pattern:patterns().getById(id).patternJa,verbsAffected:takes.map(x=>x.v.japanese),
   examples:takes.slice(0,4).map(x=>x.o),proposal:p,reason});
 }
 for(const [verb,id,p,reason] of EXCEPTIONS){
  const v=vs.filter(x=>x.japanese===verb);if(v.length!==1)throw new Error('Exception verb must be one classified verb: '+verb);
  const o=output(v[0],id);if(!o)throw new Error('Exception for a pattern '+verb+' does not take: '+id);
  if(RULES[v[0].verbClass][id][0]===p)throw new Error('Exception repeats its class rule: '+verb+' '+id);
  out.push({kind:'EXCEPTION',verbClass:v[0].verbClass,verb,patternId:id,pattern:patterns().getById(id).patternJa,verbsAffected:[verb],examples:[o],proposal:p,reason});
 }
 return freeze(out);
}
const keyOf=r=>r.kind+':'+r.verbClass+':'+(r.verb||'*')+':'+r.patternId;
// A rule's snapshot covers its class, pattern and proposal, not the verb list, so verbs accepted into a class later take it.
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify(r.kind==='RULE'?[keyOf(r),r.proposal]:[keyOf(r),r.examples,r.proposal])).digest('hex');
const readStore=(source)=>source||(fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]});
function validate(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||typeof e.key!=='string'||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')throw new Error('Invalid owner base-pattern decision');
 return e;
}
function history(source){const s=readStore(source);if(s.schema!==SCHEMA||!Array.isArray(s.decisions))throw new Error('Unsupported owner base-pattern store');return freeze(s.decisions.map(e=>validate(JSON.parse(JSON.stringify(e)))));}
function latest(source){const m=new Map();for(const e of history(source))m.set(e.key,e);return m;}
// An ACCEPT with a note, or a REVISE, holds the row until NOTE_DISPOSITIONS records its outcome ('SHEET#row' → {proposal}).
// V270-BASE-SHEET-001 (all 56 ACCEPT with a note, 2026-12-14): every note accepts the proposal as it stands and says that
// EXCLUDE is a default for context-free drills, not a grammatical ban (recorded for the Help text, AC-F27-001-05). Notes
// that suggest further exceptions (こだわる, 見逃す, 育つ, 遅れる, こぼす, 接する …) do not change these rows: they are new
// rows, proposed on V270-BASE-SHEET-002 (ADDITIONS below), and apply only once accepted.
const S1_PROPOSALS='EKEEEEEKEEEEEKEEKEKKEEKKKKKKKKKKKKKKKKKKKKKKKKKKEEEEKKKK'; // rows 1–56 as issued: K = KEEP, E = EXCLUDE
const NOTE_DISPOSITIONS=Object.freeze(Object.fromEntries([...S1_PROPOSALS].map((c,i)=>['V270-BASE-SHEET-001#'+(i+1),Object.freeze({proposal:c==='K'?'KEEP':'EXCLUDE'})])));
// V270-BASE-SHEET-002: exceptions suggested by the owner's notes on V270-BASE-SHEET-001 (rows 1, 3, 5, 7, 9, 12), each with
// Claude's proposal. They are added to the accepted table one by one: an accepted ADDITION applies (KEEP removes the
// pattern from the verb's exclusions, EXCLUDE adds it); an open one leaves the sheet-001 result, which is the conservative
// default. 成長する, 転ぶ, 油断する and 満たす are VOLITIONAL (every base drill already kept); 遅れる already keeps ～てはいけません.
// Row: [verb, pattern, proposal, reason]
const ADDITIONS=Object.freeze([
 ['こだわる','GP000001',K,'Your note: 細部にこだわってください is a natural request.'],
 ['見逃す','GP000001',K,'Your note: どうか見逃してください (please let it pass) is a natural request.'],
 ['転がる','GP000001',E,'Owner correction (V270-BASE-SHEET-002 row 3): 転がる normally means roll or tumble (床の上を転がってください in an exercise); an ordinary instruction to lie down is ここで横になってください. Not taught as "lie down". Keep the default.'],
 ['願う','GP000001',E,'Owner clarification (row 4): 願ってください is grammatical and natural when the wished-for outcome is supplied or understood (みんなの幸せを願ってください); keep the context-free default.'],
 ['接する','GP000001',K,'Your note: お客様に丁寧に接してください is a natural instruction.'],
 ['達する','GP000001',E,'Owner clarification (row 6): a specified target and a controllable action can make 達してください meaningful; not a ban. Keep the conservative context-free default.'],
 ['発する','GP000001',E,'Owner clarification (row 7): 発してください is valid but formal and normally needs context (異常があったら警報を発してください); keep the default.'],
 ['限る','GP000001',E,'Owner clarification (row 8): the default covers the relational ～に限る sense; for restricting something, 回答は要点に限ってください is natural, so 限ってください is not inherently unnatural. Keep the default.'],
 ['育つ','GP000003',K,'Your note: 大きく育ちたいです is a natural wish.'],
 ['助かる','GP000003',E,'Owner clarification (row 10): 早く助かりたい and 何とか助かりたい are valid wishes in danger or illness; grammaticality is not controllability. Keep the default drill.'],
 ['儲かる','GP000003',K,'Your note: 儲かりたいです is a common (casual) wish.'],
 ['接する','GP000003',K,'Your note: 人に接したい; 子どもと接したいです is a natural wish.'],
 ['達する','GP000003',K,'Your note: 目標に達したいです is a natural goal.'],
 ['降る','GP000004',E,'Owner clarification (row 14): 雨が降ってもいいです accepts an outcome, not permission to the rain; it needs an explicit subject and context. Keep the bare default.'],
 ['こぼす','GP000005',K,'Your note: こぼしてはいけません is a natural caution.'],
 ['失う','GP000005',K,'Your note: 希望を失ってはいけません is a natural admonition.'],
 ['壊れる','GP000005',E,'Owner clarification (row 17): この機械は作業中に壊れてはいけません is grammatical as a requirement in such a setting; keep the conservative default.'],
 ['達する','GP000006',K,'Your note: 基準に達しなければなりません is a natural requirement.']]);
// V270-BASE-SHEET-002 returned 2026-12-15: all 18 ACCEPT with a note. Every note accepts the proposal as issued (rows 3, 4, 6,
// 7, 8, 10, 14 and 17 keep EXCLUDE as the context-free default and say the form is grammatical in context; row 3 corrects
// the rationale, applied above with the other reasons the notes clarify; a reason is not part of a row's snapshot).
// Row 8's "a sense-specific override can be used" and row 11's 儲ける remark are optional and change nothing.
const S2_PROPOSALS='KKEEKEEEKEKKKEKKEK'; // rows 1–18 as issued
const ADDITION_DISPOSITIONS=Object.freeze(Object.fromEntries([...S2_PROPOSALS].map((c,i)=>['V270-BASE-SHEET-002#'+(i+1),Object.freeze({proposal:c==='K'?'KEEP':'EXCLUDE'})])));
function classesLive(){return require('./v270-verb-classes.js').effective();}
function additionRows(extra=classesLive()){
 const vs=verbs(extra);
 return freeze(ADDITIONS.map(([verb,id,p,reason])=>{
  const v=vs.filter(x=>x.japanese===verb);if(v.length!==1)throw new Error('Addition verb must be one classified verb: '+verb);
  const o=output(v[0],id);if(!o)throw new Error('Addition for a pattern '+verb+' does not take: '+id);
  return {kind:'ADDITION',verbClass:v[0].verbClass,verb,masterId:v[0].id,patternId:id,pattern:patterns().getById(id).patternJa,verbsAffected:[verb],examples:[o],proposal:p,reason};
 }));
}
function decidedAddition(r,d){const e=d.get(keyOf(r));if(!e||e.snapshot!==snapshot(r))return null;
 if(e.decision==='ACCEPT'&&!e.ownerNote)return r.proposal;const x=ADDITION_DISPOSITIONS[e.sheetId+'#'+e.sheetRow];if(!x)return null;
 if(e.decision==='ACCEPT'&&x.proposal!==r.proposal)throw new Error('Disposition contradicts an ACCEPT: '+e.sheetId+'#'+e.sheetRow);return x.proposal;}
function decided(r,d){const e=d.get(keyOf(r));if(!e||e.snapshot!==snapshot(r))return null;
 if(e.decision==='ACCEPT'&&!e.ownerNote)return r.proposal;const x=NOTE_DISPOSITIONS[e.sheetId+'#'+e.sheetRow];if(!x)return null;
 if(e.decision==='ACCEPT'&&x.proposal!==r.proposal)throw new Error('Disposition contradicts an ACCEPT: '+e.sheetId+'#'+e.sheetRow);return x.proposal;}
function status(source){const d=latest(source),all=rows(),ok=all.filter(r=>decided(r,d)).length;return {rows:all.length,decided:ok,pending:all.length-ok,open:ok!==all.length};}
// Master ID → base pattern IDs excluded as default drills; null while any row is open. An exception overrides its rule.
function effective(source,extra){
 const d=latest(source),all=rows(extra);if(all.some(r=>!decided(r,d)))return null;
 const out={},adds=extra?additionRows(extra):[];
 for(const v of verbs(extra)){const s=new Set();
  for(const id of BASE){const r=all.find(x=>x.kind==='RULE'&&x.verbClass===v.verbClass&&x.patternId===id);if(decided(r,d)===E&&output(v,id))s.add(id);}
  for(const r of all.filter(r=>r.kind==='EXCEPTION'&&r.verb===v.japanese)){if(decided(r,d)===E)s.add(r.patternId);else s.delete(r.patternId);}
  const x=extra&&extra[v.id];if(x&&typeof x==='object')for(const id of x.keep||[])s.delete(id);
  for(const r of adds.filter(r=>r.masterId===v.id)){const x=decidedAddition(r,d);if(x===E)s.add(r.patternId);else if(x===K)s.delete(r.patternId);}
  // Owner base KEEP overrides recorded on the v2.70 verb-limit sheet (お世話になる ～たい), live once that sheet is accepted.
  {const vl=require('./v270-verb-limits.js');if(vl.effective())for(const id of vl.BASE_KEEP.get(v.japanese)||[])if(v.id>=vl.FIRST)s.delete(id);}
  {const vl=require('./v290-verb-limits.js');if(vl.effective())for(const id of vl.BASE_KEEP.get(v.japanese)||[])if(v.id>=vl.FIRST)s.delete(id);}
  {const vl=require('./v300-verb-limits.js');if(vl.effective())for(const id of vl.BASE_KEEP.get(v.japanese)||[])if(v.id>=vl.FIRST)s.delete(id);}
  {const vl=require('./v310-verb-limits.js');if(vl.effective())for(const id of vl.BASE_KEEP.get(v.japanese)||[])if(v.id>=vl.FIRST)s.delete(id);}
  if(s.size)out[v.id]=[...s].sort();}
 // v2.90 owner base exclusions outside the class rules (V290-VERB-LIMITS-SHEET-001: かむ V006305, the 鼻をかむ sense, whose
 // base drills cannot supply 鼻を), live once that sheet is accepted.
 {const vl=require('./v290-verb-limits.js');if(vl.effective())for(const [id,ids] of vl.BASE_EXCLUDE)out[id]=[...new Set([...(out[id]||[]),...ids])].sort();}
 {const vl=require('./v300-verb-limits.js');if(vl.effective())for(const [id,ids] of vl.BASE_EXCLUDE)out[id]=[...new Set([...(out[id]||[]),...ids])].sort();}
 {const vl=require('./v310-verb-limits.js');if(vl.effective())for(const [id,ids] of vl.BASE_EXCLUDE)out[id]=[...new Set([...(out[id]||[]),...ids])].sort();}
 return freeze(out);
}
function prepareSheet({number=1,source}={}){
 const id='V270-BASE-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=[...rows().filter(r=>!decided(r,d)),...additionRows().filter(r=>!decidedAddition(r,d))].map((r,n)=>freeze({sheet_id:id,row:String(n+1),kind:r.kind,class:r.verbClass,verb:r.verb,pattern_id:r.patternId,pattern:r.pattern,
  verbs_affected:r.kind==='RULE'?r.verbsAffected.length+' verbs: '+r.verbsAffected.join('、'):r.verbsAffected.join('、'),current_examples:r.examples.join('、'),
  proposal:r.proposal,claude_reason:r.reason,snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows:list,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=ratification.parseCsv(csvText);
 if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map([...rows(),...additionRows()].map(r=>[keyOf(r),r])),prior=history(source),entries=[],seen=new Set();let id=null;
 t.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V270 base-pattern sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
module.exports=Object.freeze({SCHEMA,STORE,COLUMNS,BASE,CLASSES,RULES,EXCEPTIONS,ADDITIONS,ADDITION_DISPOSITIONS,additionRows,NOTE_DISPOSITIONS,classes,verbs,output,rows,snapshot,keyOf,history,latest,status,effective,prepareSheet,importSheet});
