'use strict';
// v3.00 F30-006 (OD-7 (a)): Help contrasts for the four topics of the newly generated clause patterns. HT000109, HT000115,
// HT000116 and HT000124 say nothing about generation (AC-F30-006-01). Three already state the contrast a drill relies on:
// HT000109 the simile use (天使のようです), HT000116 the 男らしい suffix, HT000124 行かない／行かないわけではない. HT000115 has no
// はずだ／わけだ contrast, so Claude (claude-opus-5-5) drafts one sentence per language, 2026-12-18, appended to the topic; the
// owner decides it on V300-HELP-SHEET-001. Until accepted, the topic keeps its text. わけだ is not a registry pattern: it is
// explained here, not drilled.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-18'});
// [topic, field, current sentence, replacement, reason]
const ROWS=Object.freeze([
 ['HT000115','summaryEn','～はずがない means "there is no way ~".',
  '～はずがない means "there is no way ~". Compare ～わけだ: はずだ usually states what should be true, judging from the evidence, before the speaker has confirmed it (もう着いたはずです); わけだ usually explains something already known by a fact that accounts for it: "that\'s why ~", "no wonder ~" (道が混んでいたから、遅れたわけです).',
  'AC-F30-006-02: the はずだ drills ask for an expectation from a reason. Learners often confuse it with わけだ (a conclusion from known facts). Worded as a tendency (usually), per the owner\'s v2.30 usage corrections.'],
 ['HT000115','summaryZhTW','「～はずがない」表示「不可能～」。',
  '「～はずがない」表示「不可能～」。比較「～わけだ」：「はずだ」通常是根據已有的根據，推斷在還沒確認之前應該如此（もう着いたはずです）；「わけだ」通常是用某個事實來說明已經知道的結果，相當於「難怪～」「所以才～」（道が混んでいたから、遅れたわけです）。',
  'Same contrast in Traditional Chinese; 難怪／所以才 for わけだ.']
].map(([topicId,field,from,to,reason])=>Object.freeze({topicId,field,from,to,reason})));
function base(){return new Map(require('./v230-grammar-browser.js').topics.map(t=>[t.id,t]));}
function rows(){const B=base();for(const r of ROWS){const t=B.get(r.topicId);if(!t||t[r.field].split(r.from).length!==2)throw new Error('Sentence not found once in '+r.topicId+' '+r.field);}return ROWS;}
// Owner decisions 2026-12-18 on V300-HELP-SHEET-001: both rows ACCEPT with correction; the replacements are the owner's
// wording, applied verbatim (typical uses, not a before/after-confirmation rule).
const CHANGED=Object.freeze({
 'HT000115:summaryEn':{kind:'REVISED',row:{to:'～はずがない means “there is no way ~.” Compare ～わけだ: はずだ expresses what the speaker reasonably expects to be true on the basis of information or assumptions (もう着いたはずです, “They should have arrived by now”). わけだ presents a conclusion that follows from a fact or reason, often explaining a known result (道が混んでいたから、遅れたわけです, “That\'s why they were late: the roads were congested”). These are typical uses, not a strict before-versus-after-confirmation rule.'},note:'#1: owner wording.'},
 'HT000115:summaryZhTW':{kind:'REVISED',row:{to:'「～はずがない」表示「不可能～」。比較「～わけだ」：「はずだ」是根據已有的資訊或合理的推測，判斷某件事應該是如此（もう着いたはずです：現在應該已經到了）；「わけだ」則是根據某個事實或理由得出結論，常用來解釋已知的結果，相當於「難怪～」「所以才～」（道が混んでいたから、遅れたわけです：因為路上塞車，所以才遲到）。這是兩者的典型用法，並不是以是否已確認為絕對界線。'},note:'#2: owner wording.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.topicId+':'+r.field,[['V300-HELP-SHEET-001',0,2]],CHANGED));
const sheet=table.create({name:'help',schema:'V300-OWNER-HELP-DECISIONS-1',sheetPrefix:'V300-HELP-SHEET',store:path.join(__dirname,'v300-owner-help-decisions.json'),
 key:r=>r.topicId+':'+r.field,snap:r=>[r.from,r.to],rows,dispositions:DISPOSITIONS,
 columns:[['topic_id',r=>r.topicId],['field',r=>r.field],['current',r=>r.from.trim()],['proposed',r=>r.to.trim()],['claude_reason',r=>r.reason]]});
// Accepted revisions as whole summaries [{id, summaryEn, summaryZhTW}]; [] until accepted.
function revisions(source){const eff=sheet.effective(source);if(!eff)return [];const B=base(),out=new Map();
 for(const r of eff){const t=out.get(r.topicId)||{id:r.topicId,summaryEn:B.get(r.topicId).summaryEn,summaryZhTW:B.get(r.topicId).summaryZhTW};t[r.field]=t[r.field].replace(r.from,r.to);out.set(r.topicId,t);}
 return [...out.values()];}
module.exports=Object.freeze({...sheet,ROWS,CHANGED,DISPOSITIONS,drafter,rows,revisions});
