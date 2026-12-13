'use strict';
// v2.60 F26-005 (AC-F26-005-02): owner review of 損する and 得する, form by form, on V260-CONJUGATION-SHEET-NNN, as
// 恋する was reviewed in v2.50 (v250-conjugation-review.js; same rules and code).
// Section B: the full paradigm the engine now gives. Both are one-kanji Sino-Japanese する verbs (JMdict vs-i 損する,
// vs-s 得する); the engine lists them in NOUN_SURU_SINO, so the potential is 損できる／得できる instead of the one-kanji rule's
// 損せられる／得せられる. Neither is a Master word, so no existing output changes.
// Section C: Claude's proposed restricted / not-applicable states for forms that are well formed but not useful
// context-free drills, with aligned ja / zh-TW / en notes. A state applies only once its row is accepted.
// Decisions: ACCEPT, or REVISE with owner_note. AI-drafted by Claude (claude-opus-5-5), 2026-12-13.
const crypto=require('crypto'),path=require('path'),fs=require('fs');
const cj=require('../conjugation-engine.js'),ratification=require('./v170-owner-ratification.js');
const SCHEMA='V260-OWNER-CONJUGATION-DECISIONS-1',SHEET=/^V260-CONJUGATION-SHEET-\d{3}$/;
const STORE=path.join(__dirname,'v260-owner-conjugation-decisions.json');
const DECISIONS=['ACCEPT','REVISE'],AMBIGUOUS=['YES','OK','Y','APPROVE','APPROVED','AGREE','REJECT','DEFER'];
const COLUMNS=Object.freeze(['sheet_id','row','section','item','verb','kana','forms','v250_output','proposed','proposed_state','note_ja','note_zh_tw','note_en','claude_reason','snapshot','owner_decision','owner_note']);
const freeze=Object.freeze;
const LABEL={CF010:'potential',CF011:'passive',CF012:'causative',CF013:'causative-passive',CF014:'volitional',CF015:'imperative',CF017:'prohibition'};
// The verbs as F26-005 drafts them (v260-entry-drafts.js).
const RECORDS=freeze({'損する':{japanese:'損する',kana:'そんする',pos:'V3'},'得する':{japanese:'得する',kana:'とくする',pos:'V3'}});
const record=verb=>({id:'PENDING-'+verb,...RECORDS[verb]});
const V250={'損する':'(skipped in v2.50; the one-kanji rule gave the potential 損せられる)','得する':'(skipped in v2.50; the one-kanji rule gave the potential 得せられる)'};
const B_REASON={
 '損する':'One-kanji Sino-Japanese する verb that behaves as noun + する (損をする): every form like ～する, and the potential 損できる (AC-F26-005-02). JMdict class vs-i.',
 '得する':'One-kanji Sino-Japanese する verb that behaves as noun + する (得をする): every form like ～する, and the potential 得できる. JMdict class vs-s; the older negative 得さない is not taught (modern 得しない).'};
// Section C: [verb, form, state, ja, zh-TW, en, reason]
const C=[
 ['損する','CF010','restricted','「損できる」は形としてはありますが、「損をすることができる」という意味で使う場面はほとんどありません。','「損できる」在形式上存在，但幾乎沒有表示「能夠吃虧」的使用場合。','損できる exists as a form, but there is almost no occasion to say that someone can lose out.','Well formed; not a useful context-free drill.'],
 ['得する','CF010','restricted','「得できる」は話し言葉で使われますが、書き言葉では「得をすることができる」が一般的です。','「得できる」用於口語；書面語多用「得をすることができる」。','得できる is used in speech; writing more often says 得をすることができる.','Common in advertising and speech; shown, not drilled context-free.'],
 ['損する','CF011','not-applicable','「損される」は通常使いません。人に損をさせられた場合は「損をさせられる」と言います。','「損される」通常不使用；被別人害得吃虧時說「損をさせられる」。','損される is not normally used; to say someone made you lose out, use 損をさせられる.','An intransitive use; the passive has no ordinary meaning.'],
 ['得する','CF011','not-applicable','「得される」は通常使いません。','「得される」通常不使用。','得される is not normally used.','As 損する.'],
 ['得する','CF013','restricted','「得させられる」はほとんど使いません。','「得させられる」幾乎不使用。','得させられる is hardly ever used.','Being made to gain is not a normal thing to say; 損させられる (being made to lose out) stays applicable.'],
 ['損する','CF014','restricted','「損しよう」は自分から損をするつもりを表すため、ふつうは使いません。「いくら損しようと」などの形では使われます。','「損しよう」表示自己打算吃虧，一般不使用；但可用於「いくら損しようと」等句型。','損しよう would mean deciding to lose out, so it is rarely used, except in forms such as いくら損しようと.','得しよう (let us get a good deal) stays applicable.'],
 ['損する','CF015','restricted','「損しろ」は命令としてはふつう使いません。','「損しろ」一般不作為命令使用。','損しろ is not normally used as a command.','Ordering someone to lose out is not a normal drill.'],
 ['得する','CF015','restricted','「得しろ」は命令としてはふつう使いません。','「得しろ」一般不作為命令使用。','得しろ is not normally used as a command.','As 損する.'],
 ['得する','CF017','restricted','「得するな」はふつう使いません。','「得するな」一般不使用。','得するな is not normally used.','Telling someone not to gain is not a normal drill; 損するな (don\'t lose out) stays applicable.']
];
function formsOf(verb,ids){const f=Object.fromEntries(cj.generate(record(verb)).map(x=>[x.id,x]));return ids.map(id=>f[id].surface+(f[id].reading&&f[id].reading!==f[id].surface?'（'+f[id].reading+'）':'')).join(' / ');}
const ALL=['CF001','CF002','CF003','CF004','CF005','CF006','CF007','CF008','CF009','CF010','CF011','CF012','CF013','CF014','CF015','CF016','CF017'];
function rows(){
 const out=[];
 for(const verb of ['損する','得する'])out.push({section:'B',item:verb+':paradigm',verb,kana:RECORDS[verb].kana,forms:'CF001–CF017',v250:V250[verb],proposed:formsOf(verb,ALL),state:'applicable',ja:'',zh:'',en:'',reason:B_REASON[verb]});
 for(const [verb,form,state,ja,zh,en,reason] of C)out.push({section:'C',item:verb+':'+form,verb,kana:RECORDS[verb].kana,forms:form+' '+LABEL[form],v250:'applicable (no note)',proposed:formsOf(verb,[form]),state,ja,zh,en,reason});
 return freeze(out.map(freeze));
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.item,r.proposed,r.state,r.ja,r.zh,r.en])).digest('hex');
function history(source){if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unexpected conjugation decision store');return source.decisions;}
const storeData=fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]};
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.item,e);return m;}
// Notes on REVISE (or on ACCEPT) are disposed here, keyed 'SHEET-ID:item', before a row counts as confirmed (kinds as
// v2.50: CONFIRMED, TEXT_REVISED, FORM_CORRECTED).
// 2026-12-13: V260-CONJUGATION-SHEET-001 returned, 11 ACCEPT, every row with a note.
const S1='V260-CONJUGATION-SHEET-001:';
const NOTE_DISPOSITIONS=freeze(new Map([
 [S1+'損する:paradigm',{kind:'CONFIRMED',summary:'The regular modern する pattern (cf. 損をする) is right. Base paradigm only: the individual states (rows 3, 5, 8, 9) govern practice; do not drill every form without context.'}],
 [S1+'得する:paradigm',{kind:'CONFIRMED',summary:'Modern する pattern (得しない, 得すれば, 得できる) is right. Owner: do not label 得さない as an established older variant without evidence (the row reason said so; it is not learner-facing and is withdrawn here). Rows 4, 6, 7, 10, 11 govern practice.'}],
 [S1+'損する:CF010',{kind:'CONFIRMED',summary:'Restricted. Guidance: for the possibility of loss prefer 損する可能性がある; 損をすることができる only when intentional loss is meant.'}],
 [S1+'得する:CF010',{kind:'TEXT_REVISED',summary:'Restricted kept; the owner replaces the notes (no categorical spoken/written claim).',
  ja:'「得できる」は可能形として作れますが、文脈に応じて「得をすることができる」や「得をする」などの表現も自然です。',
  zh:'「得できる」在形式上可作為可能形，但依語境也可自然地使用「得をすることができる」或「得をする」等表達。',
  en:'得できる can be formed as a potential; depending on the context, 得をすることができる or 得をする may be more natural.'}],
 [S1+'損する:CF011',{kind:'CONFIRMED',summary:'Not applicable as an ordinary direct-passive drill; a pedagogical exclusion, not a ban on contextual indirect passives. 損をさせられる and 損させられる both convey being made to lose.'}],
 [S1+'得する:CF011',{kind:'CONFIRMED',summary:'Not applicable as an ordinary direct-passive drill; indirect passives and honorific ～される can occur in specific contexts.'}],
 [S1+'得する:CF013',{kind:'CONFIRMED',summary:'Restricted; kept for recognition; distinguish from the causative 得させる.'}],
 [S1+'損する:CF014',{kind:'CONFIRMED',summary:'Restricted; valid in concessive (いくら損しようと) and deliberate-sacrifice contexts.'}],
 [S1+'損する:CF015',{kind:'CONFIRMED',summary:'Restricted; grammatical but usually pragmatically odd.'}],
 [S1+'得する:CF015',{kind:'CONFIRMED',summary:'Restricted. Guidance: an incentive may use 得をしよう or お得に買おう (not literal equivalents).'}],
 [S1+'得する:CF017',{kind:'CONFIRMED',summary:'Restricted; 損するな is the more natural ordinary warning.'}]
].map(([k,v])=>[k,freeze(v)])));
const disposition=(e,r)=>e?NOTE_DISPOSITIONS.get(e.sheetId+':'+r.item):undefined;
// A row is confirmed when the owner decided it, any note is disposed, and the row still shows what was issued, or, for a
// FORM_CORRECTED row, exactly the corrected output.
const confirmed=(r,d)=>{const e=d.get(r.item);if(!e)return false;const x=disposition(e,r);if(e.ownerNote&&!x)return false;if(e.decision!=='ACCEPT'&&!x)return false;
 return x&&x.kind==='FORM_CORRECTED'?r.proposed===x.proposed:e.snapshot===snapshot(r);};
function status(source=storeData){const d=latest(source),all=rows(),ok=all.filter(r=>confirmed(r,d)).length;return freeze({listed:all.length,confirmed:ok,pending:all.length-ok,open:ok!==all.length});}
// Applicability overrides from confirmed section C rows: {headword:{CFnnn:[state, ja, zh-TW, en]}}, owner text where revised.
function acceptedOverrides(source=storeData){const d=latest(source),out={};for(const r of rows()){if(r.section!=='C'||!confirmed(r,d))continue;const x=disposition(d.get(r.item),r)||{};
 (out[r.verb]||(out[r.verb]={}))[r.item.split(':')[1]]=freeze([x.state||r.state,x.ja||r.ja,x.zh||r.zh,x.en||r.en]);}return freeze(out);}
function prepareSheet({number=1,source=storeData}={}){
 const id='V260-CONJUGATION-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=rows().filter(r=>!confirmed(r,d)).map((r,n)=>freeze({sheet_id:id,row:String(n+1),section:r.section,item:r.item,verb:r.verb,kana:r.kana,forms:r.forms,v250_output:r.v250,
  proposed:r.proposed,proposed_state:r.state,note_ja:r.ja,note_zh_tw:r.zh,note_en:r.en,claude_reason:r.reason,snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows:list,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source=storeData}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[r.item,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V260 conjugation sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.item))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.item);
  const x=live.get(r.item);if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.item+'): row changed since export; re-export');
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT or REVISE');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT or REVISE');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(freeze({sheetId:id,sheetRow:Number(r.row),item:r.item,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=freeze({SCHEMA,COLUMNS,STORE,RECORDS,NOTE_DISPOSITIONS,rows,snapshot,history,latest,status,acceptedOverrides,prepareSheet,importSheet});
