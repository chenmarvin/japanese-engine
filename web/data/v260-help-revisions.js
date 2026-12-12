'use strict';
// v2.60 F26-004 — revised Help text for the four v2.50 generators (AC-F26-004-01..03), following the owner's grammar
// guidance on V250-GRAMMAR-SHEET-001 (web/data/v250-grammar-revisions.js GUIDANCE). AI-drafted 2026-12-12 by Claude
// Opus 5.5 (claude-opus-5-5). A revision replaces the live summary only after an owner ACCEPT on V260-HELP-SHEET-001;
// topic IDs, titles, examples and links are unchanged. The browser file web/data/v260-help-browser.js carries accepted
// revisions only; web/help-topics.js applies them.
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const ratification=require('./v170-owner-ratification.js');
const STORE=path.join(__dirname,'v260-owner-help-decisions.json');
const SCHEMA='V260-OWNER-HELP-DECISIONS-1',SHEET=/^V260-HELP-SHEET-\d{3}$/;
const COLUMNS=Object.freeze(['sheet_id','row','topic_id','title','guidance_ref','guidance','before_zh_tw','after_zh_tw','before_en','after_en','snapshot','owner_decision','owner_note']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-12'});
// [topicId, guidance key, revised zh-TW summary, revised English summary]
const DRAFTS=Object.freeze([
['HT000117','GP000058-uchiNiLimit',
 '「～うちに」有兩種用法。一是「Vているうちに」等，表示在某個動作或狀態持續的期間，不知不覺發生了變化：「長く使っているうちに、ねじが緩んできました」「話しているうちに、気分が楽になりました」。二是「趁～的時候（做）」：在情況改變之前先做某事。這時常用「Vないうちに」，表示趁某個情況還沒發生：「暗くならないうちに帰りましょう」（趁天還沒黑回家吧）；也可用形容詞或名詞：「若いうちに、外国へ行ってみたい」。接續：動詞辭書形、ている形、ない形，い形容詞，な形容詞加「な」，名詞加「の」（元気なうちに、夏休みのうちに）。本教材的自動練習只產生「Vているうちに」，而且只用部分動詞；這是練習上的安排，不代表其他動詞不能這樣用。',
 '～うちに has two uses. First, with Vているうちに and similar forms, a change happens while an action or state continues: 長く使っているうちに、ねじが緩んできました; 話しているうちに、気分が楽になりました. Second, "while ~": doing something before the situation changes. Here Vないうちに is common, meaning before something happens: 暗くならないうちに帰りましょう ("let\'s go home before it gets dark"). Adjectives and nouns are also used: 若いうちに、外国へ行ってみたい. It follows the dictionary, ている or ない form of a verb, an i-adjective, a な-adjective with な, or a noun with の (元気なうちに, 夏休みのうちに). Automatic practice in this course generates only Vているうちに, and only with some verbs; this is a practice choice, not a rule that other verbs cannot be used this way.'],
['HT000121','GP000062-baHodoLimit',
 '「～ば～ほど」表示一方的程度增加，另一方也跟著變化：「越～越～」（練習すればするほど上手になります）。同一個詞要說兩次：先用條件形「～ば」，再用辭書形加「ほど」（読めば読むほど、高ければ高いほど）。な形容詞用「～なら～なほど」（静かなら静かなほど）。後句必須表示隨之而來的變化或程度，例如「上手になる」「面白くなる」「いい」；只是接著發生的事不能用這個句型。練習時以這個完整的重複句型為目標；不過前半也可以省略，只用「～ほど」表示同樣的意思（練習するほど上手になる），所以並不是每個表示比例的「ほど」都必須重複。本教材的自動練習只用一份固定的動詞清單，並不表示所有動詞都能自然地用在這個句型。',
 '～ば～ほど means "the more ~, the more ~": as one thing increases, another changes with it (練習すればするほど上手になります). The same word appears twice: first in the ば conditional, then in the dictionary form + ほど (読めば読むほど, 高ければ高いほど). な-adjectives use ～なら～なほど (静かなら静かなほど). The second clause must express a corresponding change or degree, such as 上手になる, 面白くなる or いい; an event that merely follows does not fit this pattern. Practice targets this full repeated form, but the first half can also be left out, with ～ほど alone giving the same meaning (練習するほど上手になる), so repetition is not required in every proportional ほど expression. Automatic practice in this course uses a fixed list of verbs; this does not mean every verb fits the pattern naturally.'],
['HT000126','GP000067-tabiniGenerate',
 '「動詞辭書形／名詞の＋たびに」表示「每次～（都）…」：每當某件事發生，另一件事也總是跟著發生（この写真を見るたびに、子供のころを思い出します）。用在反覆發生的事，不用在只發生一次的事。和「～とき」不同，「たびに」強調每一次都一樣。本教材的自動練習不會讓某些動詞單獨出現在這個句型；這是為了避免沒有語境的不自然練習，不代表這些形式在任何語境中都不正確。',
 'A dictionary-form verb or Nの + たびに means "every time ~": whenever one thing happens, the other always happens too (この写真を見るたびに、子供のころを思い出します). It is used for repeated occasions, not for a single event. Unlike ～とき, たびに stresses that it is the same every time. Automatic practice in this course leaves some verbs out of this pattern; this guards against unnatural drills without context and is not a claim that those forms are wrong in every context.'],
['HT000127','GP000068-saichuuGenerate',
 '「動詞ている形／名詞の＋最中に」表示某個動作或事情正在進行的時候：「正在～的時候」「～到一半的時候」（会議の最中に、電話がかかってきました）。後句常是意外打斷進行中動作的事。比「～ているときに」更強調「正好在進行中」。本教材的自動練習不使用某些表示移動或非自主的動詞；這類動詞在適當的語境中也可能自然地使用，所以這不是文法上的絕對限制。',
 'A ている-form verb or Nの + 最中に means "right in the middle of ~": an action or event is in full progress (会議の最中に、電話がかかってきました). The main clause is often something unexpected that interrupts it. It stresses "right in the middle" more than ～ているときに. Automatic practice in this course leaves out some verbs of movement and some involuntary verbs; such verbs can occur naturally in a suitable context, so this is not a categorical grammar rule.']
].map(Object.freeze));
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// The live (pre-revision) topic: help-topics.js without the v2.60 overlay.
function baseTopic(id){const t=require('./v230-grammar-browser.js').topics.find(x=>x.id===id);if(!t)throw new Error('Not a v2.30 Help topic: '+id);return t;}
function rows(){
 const guide=require('./v250-grammar-revisions.js').GUIDANCE;
 return freeze(DRAFTS.map(([id,key,zh,en])=>{const t=baseTopic(id);if(!guide[key])throw new Error('No v2.50 grammar guidance '+key);
  if(zh===t.summaryZhTW||en===t.summaryEn)throw new Error(id+' revision does not change the text');
  return {topicId:id,title:t.titleJa,guidanceRef:'V250-GRAMMAR-SHEET-001:'+key,guidance:guide[key],beforeZhTW:t.summaryZhTW,afterZhTW:zh,beforeEn:t.summaryEn,afterEn:en,drafter};}));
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
// 2026-12-12: V260-HELP-SHEET-001 returned, 4 ACCEPT, every row with a note. Owner added sentences are applied as given; where a
// note asks for a clarification without wording, Claude wrote the text to the note.
const NOTE_DISPOSITIONS=Object.freeze({
 'V260-HELP-SHEET-001#1':Object.freeze({kind:'TEXT_REVISED',summary:'Owner: make the overlap explicit; Vているうちに can also mean doing something within a time window (日本に住んでいるうちに京都へ行きたい). Claude\'s wording to the note.',
  zh:'「～うちに」有兩種用法。一是「Vているうちに」等，表示在某個動作或狀態持續的期間，不知不覺發生了變化：「長く使っているうちに、ねじが緩んできました」「話しているうちに、気分が楽になりました」。二是「趁～的時候（做）」：在情況改變之前先做某事。這時常用「Vないうちに」，表示趁某個情況還沒發生：「暗くならないうちに帰りましょう」（趁天還沒黑回家吧）；也可用形容詞或名詞：「若いうちに、外国へ行ってみたい」。兩種用法也會重疊：「Vているうちに」也可以表示趁某段期間做某事：「日本に住んでいるうちに京都へ行きたい」（想趁住在日本的時候去京都）。接續：動詞辭書形、ている形、ない形，い形容詞，な形容詞加「な」，名詞加「の」（元気なうちに、夏休みのうちに）。本教材的自動練習只產生「Vているうちに」，而且只用部分動詞；這是練習上的安排，不代表其他動詞不能這樣用。',
  en:'～うちに has two uses. First, with Vているうちに and similar forms, a change happens while an action or state continues: 長く使っているうちに、ねじが緩んできました; 話しているうちに、気分が楽になりました. Second, "while ~": doing something before the situation changes. Here Vないうちに is common, meaning before something happens: 暗くならないうちに帰りましょう ("let\'s go home before it gets dark"). Adjectives and nouns are also used: 若いうちに、外国へ行ってみたい. The two uses overlap: Vているうちに can also mean doing something within a period of time: 日本に住んでいるうちに京都へ行きたい ("I want to visit Kyoto while I live in Japan"). It follows the dictionary, ている or ない form of a verb, an i-adjective, a な-adjective with な, or a noun with の (元気なうちに, 夏休みのうちに). Automatic practice in this course generates only Vているうちに, and only with some verbs; this is a practice choice, not a rule that other verbs cannot be used this way.'}),
 'V260-HELP-SHEET-001#2':Object.freeze({kind:'TEXT_REVISED',summary:'Owner clarification: with a noun + する verb the second occurrence repeats just する (owner wording, added).',
  zh:'「～ば～ほど」表示一方的程度增加，另一方也跟著變化：「越～越～」（練習すればするほど上手になります）。同一個詞要說兩次：先用條件形「～ば」，再用辭書形加「ほど」（読めば読むほど、高ければ高いほど）。する複合動詞通常第二次只重複「する」，例如「練習すればするほど」。な形容詞用「～なら～なほど」（静かなら静かなほど）。後句必須表示隨之而來的變化或程度，例如「上手になる」「面白くなる」「いい」；只是接著發生的事不能用這個句型。練習時以這個完整的重複句型為目標；不過前半也可以省略，只用「～ほど」表示同樣的意思（練習するほど上手になる），所以並不是每個表示比例的「ほど」都必須重複。本教材的自動練習只用一份固定的動詞清單，並不表示所有動詞都能自然地用在這個句型。',
  en:'～ば～ほど means "the more ~, the more ~": as one thing increases, another changes with it (練習すればするほど上手になります). The same word appears twice: first in the ば conditional, then in the dictionary form + ほど (読めば読むほど, 高ければ高いほど). With a noun + する verb, the second occurrence normally repeats just する, as in 練習すればするほど. な-adjectives use ～なら～なほど (静かなら静かなほど). The second clause must express a corresponding change or degree, such as 上手になる, 面白くなる or いい; an event that merely follows does not fit this pattern. Practice targets this full repeated form, but the first half can also be left out, with ～ほど alone giving the same meaning (練習するほど上手になる), so repetition is not required in every proportional ほど expression. Automatic practice in this course uses a fixed list of verbs; this does not mean every verb fits the pattern naturally.'}),
 'V260-HELP-SHEET-001#3':Object.freeze({kind:'TEXT_REVISED',summary:'Owner: たびに stresses recurrence of the relationship, not an identical result each time (会うたびに印象が変わる). Claude\'s wording to the note replaces "the same every time".',
  zh:'「動詞辭書形／名詞の＋たびに」表示「每次～（都）…」：每當某件事發生，另一件事也總是跟著發生（この写真を見るたびに、子供のころを思い出します）。用在反覆發生的事，不用在只發生一次的事。和「～とき」不同，「たびに」強調每次發生時都會伴隨後面的事；結果不一定每次相同，例如「会うたびに印象が変わる」（每次見面印象都不一樣）。本教材的自動練習不會讓某些動詞單獨出現在這個句型；這是為了避免沒有語境的不自然練習，不代表這些形式在任何語境中都不正確。',
  en:'A dictionary-form verb or Nの + たびに means "every time ~": whenever one thing happens, the other always happens too (この写真を見るたびに、子供のころを思い出します). It is used for repeated occasions, not for a single event. Unlike ～とき, たびに stresses that the relationship recurs on each occasion; the result need not be identical each time, as in 会うたびに印象が変わる (my impression changes every time we meet). Automatic practice in this course leaves some verbs out of this pattern; this guards against unnatural drills without context and is not a claim that those forms are wrong in every context.'}),
 'V260-HELP-SHEET-001#4':Object.freeze({kind:'NO_CHANGE',summary:'Owner accepts both languages; the explanations distinguish generation safeguards from grammar rules.'})
});
function outcome(r,d){const e=d.get(r.topicId);if(!e||e.snapshot!==snapshot(r))return null;
 if(e.decision==='REJECT')return {kind:'REJECTED'};
 if(e.decision==='ACCEPT'&&!e.ownerNote)return {kind:'ACCEPTED',zh:r.afterZhTW,en:r.afterEn};
 const x=NOTE_DISPOSITIONS[e.sheetId+'#'+e.sheetRow];if(!x)return null;
 return x.kind==='TEXT_REVISED'?{kind:'ACCEPTED',zh:x.zh,en:x.en}:x.kind==='NO_CHANGE'?{kind:'ACCEPTED',zh:r.afterZhTW,en:r.afterEn}:{kind:'REJECTED'};}
function status(source){const d=latest(source),all=rows(),o=all.map(r=>outcome(r,d));return {rows:all.length,decided:o.filter(Boolean).length,pending:o.filter(x=>!x).length,
 accepted:o.filter(x=>x&&x.kind==='ACCEPTED').length,rejected:o.filter(x=>x&&x.kind==='REJECTED').length};}
function accepted(source){const d=latest(source);return freeze(rows().map(r=>[r,outcome(r,d)]).filter(([,o])=>o&&o.kind==='ACCEPTED').map(([r,o])=>({id:r.topicId,summaryZhTW:o.zh,summaryEn:o.en})));}
function renderBrowser(source,by='scripts/v260-help-revisions.js'){
 const data={schema:'V260-HELP-BROWSER-1',revisions:accepted(source)};
 return "'use strict';\n// Generated by "+by+" from owner-accepted v2.60 Help revisions (F26-004). Do not edit.\n(function(root){const data="+JSON.stringify(data)+
  ";if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseV260HelpRevisions=data;})(typeof globalThis!=='undefined'?globalThis:this);\n";
}
function prepareSheet({number=1,source}={}){
 const id='V260-HELP-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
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
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V260 Help sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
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
module.exports=Object.freeze({SCHEMA,STORE,COLUMNS,DRAFTS,NOTE_DISPOSITIONS,drafter,rows,snapshot,history,latest,status,accepted,renderBrowser,prepareSheet,importSheet});
