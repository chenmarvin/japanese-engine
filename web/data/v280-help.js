'use strict';
// v2.80 F28-004: HT000076 (Nによって) and HT000077 (てある) say the pattern is "not generated for practice", which v2.80 makes
// untrue for the accepted uses. Claude (claude-opus-5-5) drafts the replacement sentence for each language, 2026-12-15;
// the owner decides it on V280-HELP-SHEET-001. Until accepted, the topic keeps its text (help-topics.js reads the accepted
// revisions from web/data/v280-help-browser.js). Only these sentences change; IDs, titles, examples and links do not.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-15'});
// [topic, field, current sentence, replacement, reason]
const ROWS=Object.freeze([
 ['HT000076','summaryEn',' This pattern is recognised in sentences but not generated for practice.',
  ' Practice generates only the "depending on" use (Nによって違います, Nによります) from a checked list of nouns; the other uses are recognised in sentences.',
  'v2.80 generates GP000041 from the accepted frames F041-1/2 and the VARIES_BY nouns only.'],
 ['HT000076','summaryZhTW','這個句型只在句子中辨識，不用來自動產生練習。',
  '練習只自動產生「依～而不同」的用法（Nによって違います、Nによります），名詞取自核對過的清單；其他用法只在句子中辨識。',
  'Same change in Traditional Chinese.'],
 ['HT000077','summaryEn',' Because it needs to know whether a verb is transitive, this pattern is recognised in sentences but not generated for practice.',
  ' Practice generates it only for a checked list of transitive verbs, each with a natural object (窓が開けてあります); other verbs are recognised in sentences.',
  'v2.80 generates GP000042 only for the 37 accepted てある verbs (付ける is drilled as つける).'],
 ['HT000077','summaryZhTW','這個句型需要知道動詞是不是他動詞，所以只在句子中辨識，不自動產生練習。',
  '練習只針對一份核對過的他動詞清單自動產生，每個動詞配一個自然的受詞（窓が開けてあります）；其他動詞只在句子中辨識。',
  'Same change in Traditional Chinese.']
].map(([topicId,field,from,to,reason])=>Object.freeze({topicId,field,from,to,reason})));
function base(){return new Map(require('./v210-grammar-browser.js').topics.map(t=>[t.id,t]));}
function rows(){const B=base();for(const r of ROWS){const t=B.get(r.topicId);if(!t||t[r.field].split(r.from).length!==2)throw new Error('Sentence not found once in '+r.topicId+' '+r.field);}return ROWS;}
// Owner decisions 2026-12-16 on V280-HELP-SHEET-001: all 4 ACCEPT with notes. Row 1 is confirmed as drafted; rows 2–4 are
// replaced by the owner's wording (the に-marked noun is the affected noun marked by が; 要看～ names the Nによります frame).
const CHANGED=Object.freeze({
 'HT000076:summaryZhTW':{kind:'REVISED',row:{to:'自動練習只產生『依～而不同／要看～』的用法（Nによって違います、Nによります），名詞取自經核對的清單；其他用法只在句子中辨識。'},note:'#2: owner wording.'},
 'HT000077:summaryEn':{kind:'REVISED',row:{to:' Automatic practice generates this result-state pattern only for a checked list of transitive verbs, each paired with an appropriate affected noun marked by が (e.g., 窓が開けてあります). Other grammatically valid uses are recognised in sentences but are not generated automatically.'},note:'#3: owner wording.'},
 'HT000077:summaryZhTW':{kind:'REVISED',row:{to:'自動練習只使用經核對的他動詞清單，每個動詞搭配一個自然的、受到動作影響的名詞；在此結果狀態句型中，該名詞以『が』標示（例如：窓が開けてあります）。其他合乎文法的用例只在句子中辨識，不自動產生練習。'},note:'#4: owner wording.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.topicId+':'+r.field,[['V280-HELP-SHEET-001',0,4]],CHANGED));
const sheet=table.create({name:'help',schema:'V280-OWNER-HELP-DECISIONS-1',sheetPrefix:'V280-HELP-SHEET',store:path.join(__dirname,'v280-owner-help-decisions.json'),
 key:r=>r.topicId+':'+r.field,snap:r=>[r.from,r.to],rows,dispositions:DISPOSITIONS,
 columns:[['topic_id',r=>r.topicId],['field',r=>r.field],['current',r=>r.from.trim()],['proposed',r=>r.to.trim()],['claude_reason',r=>r.reason]]});
// Accepted revisions as whole summaries [{id, summaryEn, summaryZhTW}], for web/data/v280-help-browser.js; [] until accepted.
function revisions(source){const eff=sheet.effective(source);if(!eff)return [];const B=base(),out=new Map();
 for(const r of eff){const t=out.get(r.topicId)||{id:r.topicId,summaryEn:B.get(r.topicId).summaryEn,summaryZhTW:B.get(r.topicId).summaryZhTW};t[r.field]=t[r.field].replace(r.from,r.to);out.set(r.topicId,t);}
 return [...out.values()];}
module.exports=Object.freeze({...sheet,ROWS,CHANGED,DISPOSITIONS,drafter,rows,revisions});
