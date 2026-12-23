'use strict';
// v3.20 F32-004 (OD-4 (a)): the Help topics of GP000043, 055 and 066 checked for the contrasts the clause drills rely on
// (AC-F32-004-01). All three already state them: HT000078 間 (throughout) vs 間に (within the period), HT000114 おかげで with
// a good result, ironic with a bad one, and ～せいで for a bad result, HT000125 せいで vs おかげで. What the clause items make
// out of date is HT000078's last two sentences, which say the clause forms are not drilled; Claude (claude-opus-5-5) drafts a
// replacement in each language, 2026-12-22. The owner decides them on V320-HELP-SHEET-001. No Help ID changes; until
// accepted (and until the clause items are live), the topic keeps its text.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-22'});
// [topic, field, current text, proposed text, reason]
const ROWS=Object.freeze([
 ['HT000078','summaryEn',
  'Automatic practice generates only the noun forms (Nの間に, Nの間), using a checked list of period nouns (e.g., 夏休みの間に本を三冊読みました). The clause forms (e.g., Vている間／間に and Vる間／間に where appropriate) are recognised in sentences but are not generated automatically.',
  'Automatic practice generates the noun forms (Nの間に, Nの間) from a checked list of period nouns (e.g., 夏休みの間に本を三冊読みました). Practice and the N3 setting also drill Vている間に and Vている間 with checked example sentences (e.g., 私が出かけている間に、友だちから電話がありました). Other clause forms, such as Vる間／間に, are recognised in sentences but are not drilled.',
  'The v3.20 clause items (V320-CONTEXT-SHEET-001) make "only the noun forms" untrue once live. The 間 vs 間に contrast earlier in the topic is already what the drill relies on, so it is kept as it is.'],
 ['HT000078','summaryZhTW',
  '自動練習只產生名詞的用法（Nの間に、Nの間），名詞取自經核對的期間名詞清單（例如：夏休みの間に本を三冊読みました）；子句的用法（例如：Vている間／間に，以及適用情境下的Vる間／間に）只在句子中辨識，不自動產生練習。',
  '自動練習產生名詞的用法（Nの間に、Nの間），名詞取自經核對的期間名詞清單（例如：夏休みの間に本を三冊読みました）。練習與N3設定也用經核對的例句練習「Vている間に」和「Vている間」（例如：私が出かけている間に、友だちから電話がありました）；其他子句用法（例如Vる間／間に）只在句子中辨識，不另外練習。',
  'Same change in Traditional Chinese.']
].map(([topicId,field,from,to,reason])=>Object.freeze({topicId,field,from,to,reason})));
// The topic text as currently served (with any earlier accepted revisions).
function base(){const H=require('../help-topics.js');return new Map(H.topics.map(t=>[t.id,t]));}
// Once the accepted revision is live (help-topics.js), the served text holds the proposed or owner text instead.
function rows(){const B=base(),live=new Set(Object.values(CHANGED).map(c=>c.row.to));
 for(const r of ROWS){const t=B.get(r.topicId),n=x=>t?t[r.field].split(x).length-1:0;
  if(!t||!(n(r.from)===1||n(r.to)===1||[...live].some(x=>n(x)===1)))throw new Error('Text not found once in '+r.topicId+' '+r.field);}
 return ROWS;}
// Owner decisions 2026-12-22 on V320-HELP-SHEET-001: both ACCEPT. Row 1 (English) is accepted as drafted; row 2 is the
// owner's Traditional Chinese, applied verbatim. Both are published only together with the accepted clause items and the
// verified Practice / N3 integration (owner, rows 1 and 2): revisions() feeds Help only once the items are wired.
const CHANGED=Object.freeze({
 'HT000078:summaryZhTW':{kind:'REVISED',row:{to:'自動練習會從經核對的期間名詞清單產生名詞用法（Nの間に、Nの間）的練習（例如：夏休みの間に本を三冊読みました）。練習與 N3 設定也會使用經核對的例句練習「Vている間に」和「Vている間」（例如：私が出かけている間に、友だちから電話がありました）；其他子句用法（例如適用情境下的 Vる間／間に）只在句子中辨識，不另外練習。'},note:'#2: owner wording.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.topicId+':'+r.field,[['V320-HELP-SHEET-001',0,2]],CHANGED));
const sheet=table.create({name:'help',schema:'V320-OWNER-HELP-DECISIONS-1',sheetPrefix:'V320-HELP-SHEET',store:path.join(__dirname,'v320-owner-help-decisions.json'),
 key:r=>r.topicId+':'+r.field,snap:r=>[r.from,r.to],rows,dispositions:DISPOSITIONS,
 columns:[['topic_id',r=>r.topicId],['field',r=>r.field],['current',r=>r.from],['proposed',r=>r.to],['claude_reason',r=>r.reason]]});
// Accepted revisions as whole summaries [{id, summaryEn, summaryZhTW}]; [] until accepted.
function revisions(source){const eff=sheet.effective(source);if(!eff)return [];const B=base(),out=new Map();
 for(const r of eff){const t=out.get(r.topicId)||{id:r.topicId,summaryEn:B.get(r.topicId).summaryEn,summaryZhTW:B.get(r.topicId).summaryZhTW};t[r.field]=t[r.field].replace(r.from,r.to);out.set(r.topicId,t);}
 return [...out.values()];}
module.exports=Object.freeze({...sheet,ROWS,CHANGED,DISPOSITIONS,drafter,rows,revisions});
