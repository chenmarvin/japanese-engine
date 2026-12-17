'use strict';
// v2.90 F29-002 (AC-F29-002-05): HT000078 (間／間に) says the pattern is "not generated for practice", which v2.90 makes untrue
// for the Nの forms. Claude (claude-opus-5-5) drafts the replacement sentence for each language, 2026-12-17, in the shape the
// owner gave for HT000076/077 on V280-HELP-SHEET-001; the owner decides it on V290-HELP-SHEET-001. Until accepted, the topic
// keeps its text. HT000110, HT000114 and HT000125 say nothing about generation, so they are not changed.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-17'});
// [topic, field, current sentence, replacement, reason]
const ROWS=Object.freeze([
 ['HT000078','summaryEn',' This pattern is recognised in sentences but not generated for practice.',
  ' Automatic practice generates only the noun forms (Nの間に, Nの間), using a checked list of period nouns (e.g., 夏休みの間に本を三冊読みました). The clause forms (Vている間に) are recognised in sentences but are not generated automatically.',
  'v2.90 generates GP000043 from the accepted frames F043-1/2 and the PERIOD nouns only; wording follows the owner\'s HT000077 sentence.'],
 ['HT000078','summaryZhTW','這個句型只在句子中辨識，不自動產生練習。',
  '自動練習只產生名詞的用法（Nの間に、Nの間），名詞取自經核對的期間名詞清單（例如：夏休みの間に本を三冊読みました）；子句的用法（Vている間に）只在句子中辨識，不自動產生練習。',
  'Same change in Traditional Chinese, in the owner\'s HT000076 style (自動練習只產生…；…只在句子中辨識).']
].map(([topicId,field,from,to,reason])=>Object.freeze({topicId,field,from,to,reason})));
function base(){return new Map(require('./v210-grammar-browser.js').topics.map(t=>[t.id,t]));}
function rows(){const B=base();for(const r of ROWS){const t=B.get(r.topicId);if(!t||t[r.field].split(r.from).length!==2)throw new Error('Sentence not found once in '+r.topicId+' '+r.field);}return ROWS;}
// Owner decisions 2026-12-17 on V290-HELP-SHEET-001: both rows ACCEPT with correction; the replacements are the owner's
// wording (both the 間 and 間に clause forms, with Vる where appropriate, are outside automatic generation).
const CHANGED=Object.freeze({
 'HT000078:summaryEn':{kind:'REVISED',row:{to:' Automatic practice generates only the noun forms (Nの間に, Nの間), using a checked list of period nouns (e.g., 夏休みの間に本を三冊読みました). The clause forms (e.g., Vている間／間に and Vる間／間に where appropriate) are recognised in sentences but are not generated automatically.'},note:'#1: owner wording.'},
 'HT000078:summaryZhTW':{kind:'REVISED',row:{to:'自動練習只產生名詞的用法（Nの間に、Nの間），名詞取自經核對的期間名詞清單（例如：夏休みの間に本を三冊読みました）；子句的用法（例如：Vている間／間に，以及適用情境下的Vる間／間に）只在句子中辨識，不自動產生練習。'},note:'#2: owner wording.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.topicId+':'+r.field,[['V290-HELP-SHEET-001',0,2]],CHANGED));
const sheet=table.create({name:'help',schema:'V290-OWNER-HELP-DECISIONS-1',sheetPrefix:'V290-HELP-SHEET',store:path.join(__dirname,'v290-owner-help-decisions.json'),
 key:r=>r.topicId+':'+r.field,snap:r=>[r.from,r.to],rows,dispositions:DISPOSITIONS,
 columns:[['topic_id',r=>r.topicId],['field',r=>r.field],['current',r=>r.from.trim()],['proposed',r=>r.to.trim()],['claude_reason',r=>r.reason]]});
// Accepted revisions as whole summaries [{id, summaryEn, summaryZhTW}]; [] until accepted.
function revisions(source){const eff=sheet.effective(source);if(!eff)return [];const B=base(),out=new Map();
 for(const r of eff){const t=out.get(r.topicId)||{id:r.topicId,summaryEn:B.get(r.topicId).summaryEn,summaryZhTW:B.get(r.topicId).summaryZhTW};t[r.field]=t[r.field].replace(r.from,r.to);out.set(r.topicId,t);}
 return [...out.values()];}
module.exports=Object.freeze({...sheet,ROWS,CHANGED,DISPOSITIONS,drafter,rows,revisions});
