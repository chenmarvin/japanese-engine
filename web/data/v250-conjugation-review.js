'use strict';
// v2.50 F25-001 / F25-002 / OD-9: owner review of the conjugation changes, on V250-CONJUGATION-SHEET-NNN.
// Section A: the corrected ます forms and imperative of the honorific v5aru verbs (AC-F25-001-05).
// Section B: full paradigms for the verb classes the engine now supports (AC-F25-002-01 to 04).
// Section C: OD-9 questions: Claude's proposed applicability (restricted / not-applicable, with aligned ja / zh-TW / en
// notes) for other forms of the honorific verbs, and 恋する's potential. A form is changed only if its row is accepted.
// Every row carries a snapshot of the engine output it shows; a row whose output changes must be re-exported.
// Decisions: ACCEPT, or REVISE with owner_note (the note is binding and is disposed before anything is applied).
// AI-drafted by Claude (claude-opus-5-5), 2026-12-12. Nothing here is learner-facing until accepted (RG-01).
const crypto=require('crypto'),path=require('path'),fs=require('fs');
const cj=require('../conjugation-engine.js'),ratification=require('./v170-owner-ratification.js');
const SCHEMA='V250-OWNER-CONJUGATION-DECISIONS-1',SHEET=/^V250-CONJUGATION-SHEET-\d{3}$/;
const STORE=path.join(__dirname,'v250-owner-conjugation-decisions.json');
const DECISIONS=['ACCEPT','REVISE'],AMBIGUOUS=['YES','OK','Y','APPROVE','APPROVED','AGREE','REJECT','DEFER'];
const COLUMNS=Object.freeze(['sheet_id','row','section','item','verb','kana','forms','v240_output','proposed','proposed_state','note_ja','note_zh_tw','note_en','claude_reason','snapshot','owner_decision','owner_note']);
const freeze=Object.freeze;
const LABEL={CF002:'polite non-past',CF004:'polite non-past negative',CF006:'polite past',CF008:'polite past negative',CF010:'potential',CF011:'passive',CF012:'causative',CF013:'causative-passive',CF014:'volitional',CF015:'imperative',CF017:'prohibition'};
// Verb records. The three Master verbs are read from Master; なさる and the class verbs are records as F25-005 will draft them.
const RECORDS=freeze({
 'いらっしゃる':{masterId:'V000644'},'おっしゃる':{masterId:'V000685'},'くださる':{masterId:'V000769'},
 'なさる':{japanese:'なさる',kana:'なさる',pos:'V1'},
 '連れて行く':{japanese:'連れて行く',kana:'つれていく',pos:'V1'},'連れてくる':{japanese:'連れてくる',kana:'つれてくる',pos:'V3'},
 'やってくる':{japanese:'やってくる',kana:'やってくる',pos:'V3'},'恋する':{japanese:'恋する',kana:'こいする',pos:'V3'}});
function record(verb){const r=RECORDS[verb];if(r.masterId){const m=require('./master-vocabulary.js').entries.find(e=>e.id===r.masterId);if(!m||m.japanese!==verb)throw new Error(r.masterId+' is not '+verb);return m;}return {id:'PENDING-'+verb,...r};}
// What the v2.40 engine gave (for the sheet's v240_output column; the snapshot covers the live engine output).
const V240={
 'いらっしゃる':'いらっしゃります / いらっしゃりません / いらっしゃりました / いらっしゃりませんでした / いらっしゃれ',
 'おっしゃる':'おっしゃります / おっしゃりません / おっしゃりました / おっしゃりませんでした / おっしゃれ',
 'くださる':'くださります / くださりません / くださりました / くださりませんでした / くだされ',
 'なさる':'(not a Master word; the v2.40 engine would give なさります … なされ)',
 '連れて行く':'(skipped in v2.40: the engine gave 連れて行いて / 連れて行いた)',
 '連れてくる':'(skipped in v2.40: くる compounds were not supported)',
 'やってくる':'(skipped in v2.40: くる compounds were not supported)',
 '恋する':'(skipped in v2.40: one-kanji する verb with a native reading, not checked)'};
const A_REASON={
 'いらっしゃる':'Honorific v5aru verb: い before ます and in the imperative (いらっしゃいませ, いらっしゃい). Other forms stay regular, including the ～たい／～ながら stem いらっしゃり. Polite ので／が in grammar change with it (いらっしゃいますので).',
 'おっしゃる':'Honorific v5aru verb: い before ます and in the imperative. Other forms stay regular, including おっしゃりながら. Polite ので／が in grammar change with it.',
 'くださる':'Honorific v5aru verb: い before ます; the imperative is ください, the form learners already know from ～てください. Other forms stay regular, including くださり. Polite ので／が in grammar change with it.',
 'なさる':'Recorded verb (OD-3) in the same class: なさいます, なさい. It enters Master only through the v2.50 vocabulary sheets.'};
const B_REASON={
 '連れて行く':'行く compound: 行って／行った like 行く (AC-F25-002-01). Every other form is regular godan く.',
 '連れてくる':'くる compound: every form like 来る after て (AC-F25-002-02): 連れてこない, 連れてきます, 連れてこい, 連れてくれば. Potential and passive are both 連れてこられる, as for 来る.',
 'やってくる':'くる compound, written in kana: every form like くる after やって.',
 '恋する':'する verb: every form like ～する. Its potential follows the one-kanji サ変 rule (恋せられる, as for 決する and 達する); section C asks how to show it (AC-F25-002-04).'};
// Section C: [verb, form, state, ja, zh-TW, en, reason]
const C=[
 ['いらっしゃる','CF010','restricted','「いらっしゃれる」は話し言葉で使われますが、改まった場面では「お越しになれる」「来られる」などが一般的です。','「いらっしゃれる」用於口語，正式場合多用「お越しになれる」「来られる」等說法。','いらっしゃれる occurs in speech, but formal Japanese usually says お越しになれる or 来られる.','Heard in speech; not a form to drill as standard.'],
 ['いらっしゃる','CF011','not-applicable','「いらっしゃられる」は尊敬語にさらに「られる」を重ねた二重敬語とされ、学習形としては扱いません。','「いらっしゃられる」是在尊敬語上再加「られる」的雙重敬語，不作為學習形式。','いらっしゃられる stacks the honorific られる on an honorific verb (a double honorific) and is not taught as a learning form.','Double honorific; usually called incorrect.'],
 ['いらっしゃる','CF012','not-applicable','尊敬語「いらっしゃる」の使役形は通常使いません。','尊敬語「いらっしゃる」通常不使用使役形。','The honorific いらっしゃる is not normally used in the causative.','Causing a respected person to act is not expressed with the honorific verb.'],
 ['いらっしゃる','CF013','not-applicable','尊敬語「いらっしゃる」の使役受身形は通常使いません。','尊敬語「いらっしゃる」通常不使用使役被動形。','The honorific いらっしゃる is not normally used in the causative-passive.','As the causative.'],
 ['いらっしゃる','CF014','restricted','「いらっしゃろう」は古風で、日常では「いらっしゃるでしょう」を使います。','「いらっしゃろう」較古雅，日常多用「いらっしゃるでしょう」。','いらっしゃろう is old-fashioned; everyday Japanese uses いらっしゃるでしょう.','Rare in modern speech.'],
 ['いらっしゃる','CF017','not-applicable','尊敬語に禁止の「な」をつけた「いらっしゃるな」は通常使いません。','在尊敬語後加表禁止的「な」（いらっしゃるな）通常不使用。','Adding the prohibitive な to an honorific verb (いらっしゃるな) is not normally done.','Honorific and blunt prohibition clash.'],
 ['おっしゃる','CF010','restricted','「おっしゃれる」は使われることがありますが、限られた言い方です。','「おっしゃれる」雖有人使用，但用法有限。','おっしゃれる is sometimes used, but it is a limited form.','Occurs, mostly in the negative; not a standard drill form.'],
 ['おっしゃる','CF011','restricted','「おっしゃられる」はよく耳にしますが、二重敬語とされることが多く、「おっしゃる」で十分です。','「おっしゃられる」雖常聽到，但多被視為雙重敬語，用「おっしゃる」即可。','おっしゃられる is often heard, but it is usually called a double honorific; おっしゃる is enough.','Common in speech but widely judged a double honorific, so shown with a note rather than hidden.'],
 ['おっしゃる','CF012','not-applicable','尊敬語「おっしゃる」の使役形は通常使いません。','尊敬語「おっしゃる」通常不使用使役形。','The honorific おっしゃる is not normally used in the causative.','As いらっしゃる.'],
 ['おっしゃる','CF013','not-applicable','尊敬語「おっしゃる」の使役受身形は通常使いません。','尊敬語「おっしゃる」通常不使用使役被動形。','The honorific おっしゃる is not normally used in the causative-passive.','As いらっしゃる.'],
 ['おっしゃる','CF014','restricted','「おっしゃろう」は古風で、日常では「おっしゃるでしょう」を使います。','「おっしゃろう」較古雅，日常多用「おっしゃるでしょう」。','おっしゃろう is old-fashioned; everyday Japanese uses おっしゃるでしょう.','Rare in modern speech.'],
 ['おっしゃる','CF015','restricted','「おっしゃい」は目上の人が目下に言う古風な言い方で、日常ではあまり使いません。','「おっしゃい」是長輩對晚輩說的古雅說法，日常很少使用。','おっしゃい is an old-fashioned form a senior uses to a junior; it is rare in everyday speech.','Correct form (section A), but not everyday; いらっしゃい, ください and なさい stay applicable.'],
 ['おっしゃる','CF017','not-applicable','尊敬語に禁止の「な」をつけた「おっしゃるな」は通常使いません。','在尊敬語後加表禁止的「な」（おっしゃるな）通常不使用。','Adding the prohibitive な to an honorific verb (おっしゃるな) is not normally done.','As いらっしゃる.'],
 ['くださる','CF010','not-applicable','「くださる」の可能形は通常使いません。','「くださる」通常不使用可能形。','くださる is not normally used in the potential.','くだされる is archaic.'],
 ['くださる','CF011','not-applicable','「くださる」の受身形は通常使いません。','「くださる」通常不使用被動形。','くださる is not normally used in the passive.','Giving verbs take もらう／いただく instead.'],
 ['くださる','CF012','not-applicable','「くださる」の使役形は通常使いません。','「くださる」通常不使用使役形。','くださる is not normally used in the causative.','As いらっしゃる.'],
 ['くださる','CF013','not-applicable','「くださる」の使役受身形は通常使いません。','「くださる」通常不使用使役被動形。','くださる is not normally used in the causative-passive.','As いらっしゃる.'],
 ['くださる','CF014','restricted','「くださろう」は古風で、日常では「くださるでしょう」を使います。','「くださろう」較古雅，日常多用「くださるでしょう」。','くださろう is old-fashioned; everyday Japanese uses くださるでしょう.','Rare in modern speech.'],
 ['くださる','CF017','not-applicable','尊敬語に禁止の「な」をつけた「くださるな」は通常使いません。','在尊敬語後加表禁止的「な」（くださるな）通常不使用。','Adding the prohibitive な to an honorific verb (くださるな) is not normally done.','As いらっしゃる.'],
 ['なさる','CF010','restricted','「なされる」は主に「なす」の受身形として使われ、「なさる」の可能の意味では限られます。','「なされる」主要作為「なす」的被動形使用，作為「なさる」的可能形用法有限。','なされる is mainly used as the passive of なす; as the potential of なさる it is limited.','Ambiguous with なす.'],
 ['なさる','CF011','not-applicable','「なさられる」は尊敬語にさらに「られる」を重ねた二重敬語とされ、学習形としては扱いません。','「なさられる」是在尊敬語上再加「られる」的雙重敬語，不作為學習形式。','なさられる stacks the honorific られる on an honorific verb (a double honorific) and is not taught as a learning form.','Double honorific.'],
 ['なさる','CF012','not-applicable','尊敬語「なさる」の使役形は通常使いません。','尊敬語「なさる」通常不使用使役形。','The honorific なさる is not normally used in the causative.','As いらっしゃる.'],
 ['なさる','CF013','not-applicable','尊敬語「なさる」の使役受身形は通常使いません。','尊敬語「なさる」通常不使用使役被動形。','The honorific なさる is not normally used in the causative-passive.','As いらっしゃる.'],
 ['なさる','CF014','restricted','「なさろう」は古風で、日常では「なさるでしょう」を使います。','「なさろう」較古雅，日常多用「なさるでしょう」。','なさろう is old-fashioned; everyday Japanese uses なさるでしょう.','Rare in modern speech.'],
 ['なさる','CF017','restricted','「なさるな」は古風な言い方で、日常では「なさらないでください」が一般的です。','「なさるな」是較古雅的說法，日常多用「なさらないでください」。','なさるな is old-fashioned; everyday Japanese usually says なさらないでください.','Occurs in set phrases (無理をなさるな), but dated.'],
 ['恋する','CF010','restricted','「恋せられる」は古風で、日常では「恋することができる」が一般的です。','「恋せられる」較古雅，日常多用「恋することができる」。','恋せられる is old-fashioned; everyday Japanese usually says 恋することができる.','The one-kanji サ変 rule gives 恋せられる, but 恋 is a native (kun) reading; marked restricted with the everyday alternative, as 決する／達する are.']];
function formsOf(verb,ids){const f=Object.fromEntries(cj.generate(record(verb)).map(x=>[x.id,x]));return ids.map(id=>f[id].surface+(f[id].reading&&f[id].reading!==f[id].surface?'（'+f[id].reading+'）':'')).join(' / ');}
const A_FORMS=['CF002','CF004','CF006','CF008','CF015'],ALL=['CF001','CF002','CF003','CF004','CF005','CF006','CF007','CF008','CF009','CF010','CF011','CF012','CF013','CF014','CF015','CF016','CF017'];
function rows(){
 const out=[];
 for(const verb of ['いらっしゃる','おっしゃる','くださる','なさる'])out.push({section:'A',item:verb+':masu-imperative',verb,kana:record(verb).kana,forms:A_FORMS.join(' '),v240:V240[verb],proposed:formsOf(verb,A_FORMS),state:'applicable',ja:'',zh:'',en:'',reason:A_REASON[verb]});
 for(const verb of ['連れて行く','連れてくる','やってくる','恋する'])out.push({section:'B',item:verb+':paradigm',verb,kana:record(verb).kana,forms:'CF001–CF017',v240:V240[verb],proposed:formsOf(verb,ALL),state:'applicable',ja:'',zh:'',en:'',reason:B_REASON[verb]});
 for(const [verb,form,state,ja,zh,en,reason] of C)out.push({section:'C',item:verb+':'+form,verb,kana:record(verb).kana,forms:form+' '+LABEL[form],v240:'applicable (no note)',proposed:formsOf(verb,[form]),state,ja,zh,en,reason});
 return freeze(out.map(freeze));
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.item,r.proposed,r.state,r.ja,r.zh,r.en])).digest('hex');
function history(source){if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unexpected conjugation decision store');return source.decisions;}
const storeData=fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]};
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.item,e);return m;}
// Notes on REVISE (or on ACCEPT) are disposed here, keyed 'SHEET-ID:item', before a row counts as confirmed.
const NOTE_DISPOSITIONS=freeze(new Map());
const confirmed=(r,d)=>{const e=d.get(r.item);return !!e&&e.snapshot===snapshot(r)&&(e.decision==='ACCEPT'||NOTE_DISPOSITIONS.has(e.sheetId+':'+r.item))&&(!e.ownerNote||NOTE_DISPOSITIONS.has(e.sheetId+':'+r.item));};
function status(source=storeData){const d=latest(source),all=rows(),ok=all.filter(r=>confirmed(r,d)).length;return freeze({listed:all.length,confirmed:ok,pending:all.length-ok,open:ok!==all.length});}
// Applicability overrides from accepted section C rows: {headword:{CFnnn:[state, ja, zh-TW, en]}}.
function acceptedOverrides(source=storeData){const d=latest(source),out={};for(const r of rows())if(r.section==='C'&&confirmed(r,d))(out[r.verb]||(out[r.verb]={}))[r.item.split(':')[1]]=freeze([r.state,r.ja,r.zh,r.en]);return freeze(out);}
function prepareSheet({number=1,source=storeData}={}){
 const id='V250-CONJUGATION-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=rows().filter(r=>!confirmed(r,d)).map((r,n)=>freeze({sheet_id:id,row:String(n+1),section:r.section,item:r.item,verb:r.verb,kana:r.kana,forms:r.forms,v240_output:r.v240,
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V250 conjugation sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
