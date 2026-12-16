'use strict';
// v2.70 F27-001 (AC-F27-001-05) — a drill note on the six base-pattern Help topics HT000010–HT000015: automatic practice
// leaves out some verbs with some patterns, and this is not a statement that the forms are wrong. The wording follows the
// owner's notes on V270-BASE-SHEET-001 ("EXCLUDE means a conservative default drill filter, not ungrammatical") and the
// v2.60 sentence the owner accepted on V260-HELP-SHEET-001. AI-drafted 2026-12-14 by Claude Opus 5.5 (claude-opus-5-5).
// A revision replaces the live summary only after an owner ACCEPT on V270-HELP-SHEET-001; topic IDs, titles, examples
// and links are unchanged. The browser file web/data/v270-help-browser.js carries accepted revisions only.
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const ratification=require('./v170-owner-ratification.js');
const STORE=path.join(__dirname,'v270-owner-help-decisions.json');
const SCHEMA='V270-OWNER-HELP-DECISIONS-1',SHEET=/^V270-HELP-SHEET-\d{3}$/;
const COLUMNS=Object.freeze(['sheet_id','row','topic_id','title','guidance_ref','guidance','before_zh_tw','after_zh_tw','before_en','after_en','snapshot','owner_decision','owner_note']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-14'});
// The owner's guidance this draft follows (V270-BASE-SHEET-001 and V270-CLASS-SHEET-001/002, 2026-12-14), by base pattern.
const GUIDANCE=Object.freeze({
 GP000001:'Owner (V270-BASE-SHEET-001 row 1): EXCLUDE is a conservative default drill filter, not a claim that the form is ungrammatical; requests such as 細部にこだわってください can be natural. Owner (V270-HELP-SHEET-001 row 1): use 非意志動詞（例如晴れる，即不由主體意志直接控制的動詞）/ non-volitional verbs (e.g., 晴れる); make clear that the exclusion applies only to some verbs/senses and that individual KEEP overrides (including こだわる, now drilled per V270-BASE-SHEET-002 row 1) are permitted. The term change is the owner\'s wording; the closing sentence is Claude\'s.',
 GP000002:'Owner (V270-BASE-SHEET-001 row 14): HARMFUL ～ている should use non-endorsing, third-person examples; ある has no ～ている form in this sense.',
 GP000003:'Owner (V270-BASE-SHEET-001 row 3): ～たい is natural for 早く元気になりたい, 成長したい and similar when context supports the sense.',
 GP000004:'Owner (V270-CLASS-SHEET-001 row 15): ～てもいい with a non-volitional verb accepts an outcome; default exclusions are pedagogical.',
 GP000005:'Owner (V270-BASE-SHEET-001 row 5): sense-specific prohibitions such as こぼしてはいけません are natural; exclusions are defaults only.',
 GP000006:'Owner (V270-CLASS-SHEET-001 row 3): 終わらなければなりません is natural with a deadline; excluded patterns are defaults only.'});
// [topicId, guidance key, revised zh-TW summary, revised English summary]
const DRAFTS=Object.freeze([
 // HT000010 was revised 2026-12-15 from the owner's note on V270-HELP-SHEET-001 row 1: the owner's term replacements are
 // applied as given, and the closing sentence on per-verb KEEP exceptions (こだわる is now drilled, V270-BASE-SHEET-002 row 1)
 // is Claude's wording, so the revised row is issued again on V270-HELP-SHEET-002 (its sheet-001 ACCEPT no longer matches).
 ["HT000010","GP000001",
  "動詞先變成て形，再加「ください」，用來提出有禮貌的請求。例：食べる→食べて→食べてください。本教材的自動練習（預設練習題）不會把這個句型用在某些動詞上，例如非意志動詞（例如晴れる，即不由主體意志直接控制的動詞）、表示關係的動詞或描述傷害的動詞。這只是預設練習的篩選，並不表示這些說法不合文法；在適當的語境中，這類句子也可能很自然。這項篩選只適用於部分動詞或部分詞義，個別動詞也可以列為例外而照常練習，例如「こだわる」（細部にこだわってください）。",
  "Attach ください to the te-form to make a polite request: 食べる→食べて→食べてください. Automatic practice in this course (the default drills) does not use this pattern with some verbs, such as non-volitional verbs (e.g., 晴れる), verbs of relation, or verbs that describe harm. This is only a filter on the default drills; it does not mean these forms are ungrammatical. In a suitable context such sentences can be natural. The filter applies only to some verbs or senses, and individual verbs can be kept as exceptions and drilled as usual, such as こだわる (細部にこだわってください)."],
 ["HT000011","GP000002",
  "「～ている」不只有「正在～」。依動詞與情境，可表示進行中的動作、持續／反覆活動，或動作完成後留下的結果狀態。本教材的自動練習不會把「～ている」用在少數動詞上（例如「ある」）；對於描述傷害的動詞，例句只用第三人稱的客觀描述。這只是預設練習的篩選，不是文法上的絕對限制。",
  "～ている is not limited to progressive “be doing.” Depending on the verb and context, it can express an ongoing action, continuing/repeated activity, or a resulting state. Automatic practice in this course leaves out ～ている for a few verbs (such as ある), and for verbs that describe harm it uses only neutral, third-person descriptions. This is a filter on the default drills, not a categorical grammar rule."],
 ["HT000012","GP000003",
  "接在動詞ます形的語幹後，表示說話者想做某事，例如「食べます→食べたい」。它不是動詞本身的單純活用，因此由 Grammar Engine 管理。本教材的自動練習（預設練習題）不會把這個句型用在某些動詞上，例如非自主動詞（晴れる）、表示關係的動詞或描述傷害的動詞。這只是預設練習的篩選，並不表示這些說法不合文法；在適當的語境中，這類句子也可能很自然（早く元気になりたいです）。",
  "Attach たい to the masu-stem to express wanting to do something, e.g. 食べます→食べたい. It is a grammar construction rather than a simple verb conjugation. Automatic practice in this course (the default drills) does not use this pattern with some verbs, such as involuntary verbs (晴れる), verbs of relation, or verbs that describe harm. This is only a filter on the default drills; it does not mean these forms are ungrammatical. In a suitable context such sentences can be natural (早く元気になりたいです)."],
 ["HT000013","GP000004",
  "て形加「もいいです」可表示許可或「做～也可以」。疑問句「～てもいいですか」常用來請求許可。本教材的自動練習（預設練習題）不會把這個句型用在某些動詞上，例如非自主動詞（壊れる）、表示關係的動詞或描述傷害的動詞。這只是預設練習的篩選，並不表示這些說法不合文法；在適當的語境中，這類句子也可能很自然（雨が降ってもいいです）。",
  "Te-form + もいいです expresses permission or that doing something is acceptable. ～てもいいですか is commonly used to ask permission. Automatic practice in this course (the default drills) does not use this pattern with some verbs, such as involuntary verbs (壊れる), verbs of relation, or verbs that describe harm. This is only a filter on the default drills; it does not mean these forms are ungrammatical. In a suitable context such sentences can be natural (雨が降ってもいいです)."],
 ["HT000014","GP000005",
  "て形加「はいけません」表示禁止，即「不可以做～」。與「～てもいいです」的許可形成重要對比。本教材的自動練習（預設練習題）不會把這個句型用在某些動詞上，例如非自主動詞（壊れる）、表示關係的動詞或描述傷害的動詞。這只是預設練習的篩選，並不表示這些說法不合文法；在適當的語境中，這類句子也可能很自然（この機械は壊れてはいけません）。",
  "Te-form + はいけません expresses prohibition: “must not do ~.” It contrasts directly with permission expressed by ～てもいいです. Automatic practice in this course (the default drills) does not use this pattern with some verbs, such as involuntary verbs (壊れる), verbs of relation, or verbs that describe harm. This is only a filter on the default drills; it does not mean these forms are ungrammatical. In a suitable context such sentences can be natural (この機械は壊れてはいけません)."],
 ["HT000015","GP000006",
  "由ない形轉換：把末尾「ない」改為「なければ」，再加「なりません」。表示義務或必要性。例如「行かない→行かなければなりません」。本教材的自動練習（預設練習題）不會把這個句型用在某些動詞上，例如非自主動詞（晴れる）、表示關係的動詞或描述傷害的動詞。這只是預設練習的篩選，並不表示這些說法不合文法；在適當的語境中，這類句子也可能很自然（締め切りまでに終わらなければなりません）。",
  "Transform the ない-form by replacing final ない with なければ and add なりません. It expresses obligation or necessity: 行かない→行かなければなりません. Automatic practice in this course (the default drills) does not use this pattern with some verbs, such as involuntary verbs (晴れる), verbs of relation, or verbs that describe harm. This is only a filter on the default drills; it does not mean these forms are ungrammatical. In a suitable context such sentences can be natural (締め切りまでに終わらなければなりません)."]
].map(Object.freeze));
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// The topic as it stands before this revision (help-topics.js keeps the pre-revision text of revised topics).
function baseTopic(id){const h=require('../help-topics.js'),t=h.getById(id);if(!t)throw new Error('Unknown Help topic: '+id);return {...t,...(h.preRevision[id]||{})};}
function rows(){
 const guide=GUIDANCE;
 return freeze(DRAFTS.map(([id,key,zh,en])=>{const t=baseTopic(id);if(!guide[key])throw new Error('No guidance '+key);
  if(zh===t.summaryZhTW||en===t.summaryEn)throw new Error(id+' revision does not change the text');
  return {topicId:id,title:t.titleJa,guidanceRef:'V270-BASE-SHEET-001:'+key,guidance:guide[key],beforeZhTW:t.summaryZhTW,afterZhTW:zh,beforeEn:t.summaryEn,afterEn:en,drafter};}));
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.topicId,r.beforeZhTW,r.afterZhTW,r.beforeEn,r.afterEn])).digest('hex');
const readStore=source=>source||(fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]});
function validate(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^HT\d{6}$/.test(e.topicId||'')||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')throw new Error('Invalid owner Help decision');
 return e;
}
function history(source){const s=readStore(source);if(s.schema!==SCHEMA||!Array.isArray(s.decisions))throw new Error('Unsupported owner Help store');return freeze(s.decisions.map(e=>validate(JSON.parse(JSON.stringify(e)))));}
function latest(source){const m=new Map();for(const e of history(source))m.set(e.topicId,e);return m;}
// An ACCEPT with a note, or a REVISE, holds until NOTE_DISPOSITIONS records the outcome: 'SHEET#row' → {kind:'NO_CHANGE'} or
// {kind:'TEXT_REVISED', zh, en} (owner replacement text).
// V270-HELP-SHEET-001 returned 2026-12-15, all 6 ACCEPT with a note. Rows 2–6 give exact replacement text, applied here as
// given ([find, replace] pairs on the draft, each found exactly once). Row 1 (HT000010) also asks Claude to make the per-verb
// exceptions clear, so it is redrafted above and goes to V270-HELP-SHEET-002.
const OWNER_REPLACEMENTS=Object.freeze({
 // V270-HELP-SHEET-002 (2026-12-15): HT000010 redraft ACCEPT; the note replaces the duplicated 例如 in zh-TW, English accepted.
 'V270-HELP-SHEET-002#1':{topic:'HT000010',zh:[['例如非意志動詞（例如晴れる，即不由主體意志直接控制的動詞）','例如部分非意志動詞（如晴れる，即不由主體意志直接控制的動詞）']],en:[]},
 'V270-HELP-SHEET-001#2':{topic:'HT000011',zh:[['（例如「ある」）','（例如表示存在的「ある」）']],en:[['(such as ある)','(such as existential ある)']]},
 'V270-HELP-SHEET-001#3':{topic:'HT000012',
  zh:[['表示說話者想做某事','表示想做某事或希望某種結果發生，陳述句通常表達說話者本人的願望'],['非自主動詞（晴れる）','非意志動詞（例如晴れる）']],
  en:[['to express wanting to do something','to express a desire to do something or for an outcome to occur, usually the speaker’s own wish in a statement'],['involuntary verbs (晴れる)','non-volitional verbs (e.g., 晴れる)']]},
 'V270-HELP-SHEET-001#4':{topic:'HT000013',
  zh:[['可表示許可或「做～也可以」','可表示許可，或表示某個結果也可以接受'],['非自主動詞（壊れる）','非意志動詞（例如壊れる）'],['（雨が降ってもいいです）','（例如：雨が降ってもいいです；在不介意下雨的情境中）']],
  en:[['expresses permission or that doing something is acceptable','expresses permission or acceptance of an action or outcome'],['involuntary verbs (壊れる)','non-volitional verbs (e.g., 壊れる)'],['(雨が降ってもいいです)','(e.g., 雨が降ってもいいです, when rain would be an acceptable outcome)']]},
 'V270-HELP-SHEET-001#5':{topic:'HT000014',
  zh:[['例如非自主動詞（壊れる）、表示關係的動詞或描述傷害的動詞。','例如部分非意志動詞（壊れる）或表示關係的動詞。描述傷害的動詞則可用於明確制止傷害的警告或禁止句。'],['（この機械は壊れてはいけません）','（この機械は作業中に壊れてはいけません）']],
  en:[['such as involuntary verbs (壊れる), verbs of relation, or verbs that describe harm.','such as certain non-volitional verbs (e.g., 壊れる) or verbs of relation. Verbs describing harm may be used in clear, non-endorsing warnings or prohibitions.'],['(この機械は壊れてはいけません)','(この機械は作業中に壊れてはいけません)']]},
 'V270-HELP-SHEET-001#6':{topic:'HT000015',
  zh:[['非自主動詞（晴れる）','非意志動詞（例如晴れる）'],['（締め切りまでに終わらなければなりません）','（作業は締め切りまでに終わらなければなりません）']],
  en:[['involuntary verbs (晴れる)','non-volitional verbs (e.g., 晴れる)'],['(締め切りまでに終わらなければなりません)','(作業は締め切りまでに終わらなければなりません)']]}});
function replaceOnce(text,pairs,where){return pairs.reduce((t,[a,b])=>{if(t.split(a).length!==2)throw new Error(where+': owner replacement target not found exactly once: '+a);return t.replace(a,()=>b);},text);}
const NOTE_DISPOSITIONS=Object.freeze(Object.fromEntries(Object.entries(OWNER_REPLACEMENTS).map(([k,x])=>{const d=DRAFTS.find(r=>r[0]===x.topic);
 return [k,Object.freeze({kind:'TEXT_REVISED',topic:x.topic,zh:replaceOnce(d[2],x.zh,k),en:replaceOnce(d[3],x.en,k)})];})));
// Later owner decisions, applied after the sheet dispositions. v2.80 F28-001 (owner, 2026-12-15, asked about the
// HT000012/013/015 wording and answered "Both"): 「例如非意志動詞（例如X）」 → 「例如部分非意志動詞（如X）」, the wording
// the owner gave for HT000010 on V270-HELP-SHEET-002. Only zh-TW changes; the English is unchanged.
const LATER_DECISIONS=Object.freeze([
 Object.freeze({ref:'OWNER-2026-12-15:F28-001',topic:'HT000012',zh:Object.freeze([['例如非意志動詞（例如晴れる）','例如部分非意志動詞（如晴れる）']])}),
 Object.freeze({ref:'OWNER-2026-12-15:F28-001',topic:'HT000013',zh:Object.freeze([['例如非意志動詞（例如壊れる）','例如部分非意志動詞（如壊れる）']])}),
 Object.freeze({ref:'OWNER-2026-12-15:F28-001',topic:'HT000015',zh:Object.freeze([['例如非意志動詞（例如晴れる）','例如部分非意志動詞（如晴れる）']])})]);
// Applied to the text the sheets produced where it holds the phrase (a simulated draft-only import does not);
// tests/v280-help-wording.test.js requires the live text of all three topics to change.
function later(id,zh){return LATER_DECISIONS.filter(x=>x.topic===id&&x.zh.every(([f])=>zh.includes(f))).reduce((t,x)=>replaceOnce(t,x.zh,x.ref+' '+id),zh);}
function outcome(r,d){const e=d.get(r.topicId);if(!e||e.snapshot!==snapshot(r))return null;
 if(e.decision==='REJECT')return {kind:'REJECTED'};
 if(e.decision==='ACCEPT'&&!e.ownerNote)return {kind:'ACCEPTED',zh:r.afterZhTW,en:r.afterEn};
 const x=NOTE_DISPOSITIONS[e.sheetId+'#'+e.sheetRow];if(!x)return null;if(x.topic&&x.topic!==r.topicId)throw new Error('Disposition for another topic: '+e.sheetId+'#'+e.sheetRow);
 return x.kind==='TEXT_REVISED'?{kind:'ACCEPTED',zh:x.zh,en:x.en}:x.kind==='NO_CHANGE'?{kind:'ACCEPTED',zh:r.afterZhTW,en:r.afterEn}:{kind:'REJECTED'};}
function status(source){const d=latest(source),all=rows(),o=all.map(r=>outcome(r,d));return {rows:all.length,decided:o.filter(Boolean).length,pending:o.filter(x=>!x).length,
 accepted:o.filter(x=>x&&x.kind==='ACCEPTED').length,rejected:o.filter(x=>x&&x.kind==='REJECTED').length};}
function accepted(source){const d=latest(source);return freeze(rows().map(r=>[r,outcome(r,d)]).filter(([,o])=>o&&o.kind==='ACCEPTED').map(([r,o])=>({id:r.topicId,summaryZhTW:later(r.topicId,o.zh),summaryEn:o.en})));}
function renderBrowser(source,by='scripts/v270-help-revisions.js'){
 const data={schema:'V270-HELP-BROWSER-1',revisions:accepted(source)};
 return "'use strict';\n// Generated by "+by+" from owner-accepted v2.70 Help revisions (F27-001). Do not edit.\n(function(root){const data="+JSON.stringify(data)+
  ";if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseV270HelpRevisions=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";
}
function prepareSheet({number=1,source}={}){
 const id='V270-HELP-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 return freeze({sheetId:id,approvalImplied:false,rows:rows().filter(r=>!outcome(r,d)).map((r,n)=>({sheet_id:id,row:String(n+1),topic_id:r.topicId,title:r.title,guidance_ref:r.guidanceRef,
  guidance:r.guidance,before_zh_tw:r.beforeZhTW,after_zh_tw:r.afterZhTW,before_en:r.beforeEn,after_en:r.afterEn,snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}))});
}
function importSheet(csvText,{reviewDate,source}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=ratification.parseCsv(csvText);
 if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[r.topicId,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 t.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V270 Help sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  const x=live.get(r.topic_id);if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+': row changed since export; re-export');
  if(seen.has(r.topic_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.topic_id);
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REVISE or REJECT');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE or REJECT');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validate({sheetId:id,sheetRow:Number(r.row),topicId:r.topic_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,STORE,COLUMNS,DRAFTS,GUIDANCE,OWNER_REPLACEMENTS,LATER_DECISIONS,NOTE_DISPOSITIONS,drafter,rows,snapshot,history,latest,status,accepted,renderBrowser,prepareSheet,importSheet});
