'use strict';
// v3.10 F31-007 (OD-6 (a)): Help contrasts for the topics of the 14 newly generated N5/N4 patterns. Every topic was checked for
// the contrast its drill relies on (AC-F31-007-01). Most already state it: HT000086 まだ～ていません vs まだ～ませんでした,
// HT000087 けれども vs が／けど, HT000089 Nをください vs ～てください, HT000090 どうして vs なぜ／なんで, HT000094 そんなに vs あまり,
// HT000100 として vs としては, HT000101 と思う vs と思っている, HT000105, HT000106 and HT000107. Three lack one, so Claude
// (claude-opus-5-5) drafts one sentence per language, 2026-12-21, appended after the topic's last sentence: HT000018 (もう +
// negative "no longer", まだ + affirmative "still"), HT000084 (あまり vs そんなに vs なかなか) and HT000095 (なかなか vs あまり
// and そんなに). The owner decides them on V310-HELP-SHEET-001. No Help ID changes; until accepted, a topic keeps its text.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-21'});
// [topic, field, current last sentence, appended sentence, reason]
const ROWS=Object.freeze([
 ['HT000018','summaryEn','They form a useful completion-state contrast.',
  ' The other two combinations mean something else: もう + a negative usually means "no longer" (もう行きません, "I won\'t go any more"), and まだ + an affirmative means "still" (まだ雨が降っています, "It is still raining").',
  'The もう～ました and まだ～ていません drills pair もう with a past affirmative and まだ with a negative; learners often reverse the pairing. Worded as a tendency (usually).'],
 ['HT000018','summaryZhTW','兩者常形成時間／完成狀態的對比。',
  '另外兩種組合意思不同：「もう＋否定」通常表示「已經不～了」（もう行きません：我不會再去了）；「まだ＋肯定」表示「還在～」「仍然～」（まだ雨が降っています：還在下雨）。',
  'Same contrast in Traditional Chinese.'],
 ['HT000084','summaryEn','not every affirmative use of あまり becomes あまりに.',
  ' Compare そんなに～ない, "not that ~", which usually refers to a degree already mentioned or expected (see そんなに～ない), and なかなか～ない, which usually says that something does not happen as readily as expected (see なかなか～ない).',
  'The three adverb + negative drills (あまり, そんなに, なかなか) share the same negative forms; this sentence names what each adds. HT000094 already compares そんなに with あまり.'],
 ['HT000084','summaryZhTW','不是所有接肯定句的「あまり」都會變成「あまりに」。',
  '比較「そんなに～ない」（沒有那麼～），通常指前面提到或預期的程度（參看「そんなに～ない」）；「なかなか～ない」（怎麼也不～），通常表示事情不像預期那麼容易實現（參看「なかなか～ない」）。',
  'Same contrast in Traditional Chinese.'],
 ['HT000095','summaryEn','With a positive predicate, なかなか means "quite ~" or "rather ~" (なかなかおいしい).',
  ' Compare あまり～ない, a low degree or frequency (あまり食べない, "doesn\'t eat much"), and そんなに～ない, not to the degree in question: なかなか食べない usually means "won\'t eat, though we expect it to".',
  'Same verb, three adverbs: the contrast shows what the なかなか drill asks for.'],
 ['HT000095','summaryZhTW','注意「なかなか」接肯定句時，意思是「相當～」「挺～的」（なかなかおいしい）。',
  '比較「あまり～ない」（程度或頻率不高：あまり食べない「不太吃」）和「そんなに～ない」（沒有到那種程度）：「なかなか食べない」通常表示「遲遲不肯吃」。',
  'Same contrast in Traditional Chinese.']
].map(([topicId,field,from,add,reason])=>Object.freeze({topicId,field,from,to:from+add,reason})));
// The topic text before any accepted revision (help-topics.js applies the v3.10 revisions once they are accepted).
function base(){const H=require('../help-topics.js');return new Map(H.topics.map(t=>[t.id,H.preRevision[t.id]?{...t,...H.preRevision[t.id]}:t]));}
function rows(){const B=base();for(const r of ROWS){const t=B.get(r.topicId);if(!t||t[r.field].split(r.from).length!==2)throw new Error('Sentence not found once in '+r.topicId+' '+r.field);}return ROWS;}
// Owner decisions 2026-12-21 on V310-HELP-SHEET-001: all 6 ACCEPT. Row 1 is accepted as drafted; rows 2–6 are the owner's
// wording, applied verbatim (不再～ added; a degree "mentioned, demonstrated or expected in context"; なかなか食べない as a
// delay, possibly reluctance, not necessarily a refusal).
const CHANGED=Object.freeze({
 'HT000018:summaryZhTW':{kind:'REVISED',row:{to:'兩者常形成時間／完成狀態的對比。另外兩種組合意思不同：「もう＋否定」通常表示「已經不～了」或「不再～」（もう行きません：我不會再去了）；「まだ＋肯定」表示「還在～」「仍然～」（まだ雨が降っています：還在下雨）。'},note:'#2: owner wording.'},
 'HT000084:summaryEn':{kind:'REVISED',row:{to:'not every affirmative use of あまり becomes あまりに. Compare そんなに～ない, “not that ~,” which usually refers to a degree mentioned, demonstrated or expected in context (see そんなに～ない), and なかなか～ない, which usually says that something does not happen as readily as expected (see なかなか～ない).'},note:'#3: owner wording.'},
 'HT000084:summaryZhTW':{kind:'REVISED',row:{to:'不是所有接肯定句的「あまり」都會變成「あまりに」。比較「そんなに～ない」（沒有那麼～），通常指前面提到、情境中顯示或預期的程度（參看「そんなに～ない」）；「なかなか～ない」（遲遲不～、不容易～），通常表示事情不像預期那麼容易實現（參看「なかなか～ない」）。'},note:'#4: owner wording.'},
 'HT000095:summaryEn':{kind:'REVISED',row:{to:'With a positive predicate, なかなか means “quite ~” or “rather ~” (なかなかおいしい). Compare あまり～ない, a low degree or frequency (あまり食べない, “doesn\'t eat much / often”), and そんなに～ない, not to the degree in question. なかなか食べない usually means “doesn\'t readily start eating” or “does not start eating for some time despite the expectation”; it may imply reluctance, but does not necessarily mean deliberately refusing to eat.'},note:'#5: owner wording.'},
 'HT000095:summaryZhTW':{kind:'REVISED',row:{to:'注意「なかなか」接肯定句時，意思是「相當～」「挺～的」（なかなかおいしい）。比較「あまり～ない」（程度或頻率不高：あまり食べない「吃得不多／不常吃」）和「そんなに～ない」（沒有到那種程度）。「なかなか食べない」通常表示「到了該吃的時候卻遲遲沒吃」或「不容易開始吃」，有時可表示不情願，但不一定是刻意拒絕。'},note:'#6: owner wording.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.topicId+':'+r.field,[['V310-HELP-SHEET-001',0,6]],CHANGED));
const sheet=table.create({name:'help',schema:'V310-OWNER-HELP-DECISIONS-1',sheetPrefix:'V310-HELP-SHEET',store:path.join(__dirname,'v310-owner-help-decisions.json'),
 key:r=>r.topicId+':'+r.field,snap:r=>[r.from,r.to],rows,dispositions:DISPOSITIONS,
 columns:[['topic_id',r=>r.topicId],['field',r=>r.field],['current',r=>r.from.trim()],['proposed',r=>r.to.trim()],['claude_reason',r=>r.reason]]});
// Accepted revisions as whole summaries [{id, summaryEn, summaryZhTW}]; [] until accepted.
function revisions(source){const eff=sheet.effective(source);if(!eff)return [];const B=base(),out=new Map();
 for(const r of eff){const t=out.get(r.topicId)||{id:r.topicId,summaryEn:B.get(r.topicId).summaryEn,summaryZhTW:B.get(r.topicId).summaryZhTW};t[r.field]=t[r.field].replace(r.from,r.to);out.set(r.topicId,t);}
 return [...out.values()];}
module.exports=Object.freeze({...sheet,ROWS,CHANGED,DISPOSITIONS,drafter,rows,revisions});
