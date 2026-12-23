'use strict';
// v3.20 V320-CONFIRM-SHEET-001: wording Claude drafted to carry out an owner note, held until the owner accepts it (binding
// notes; Claude-completed wording is confirmed first). One row: the label the drill shows on the ironic おかげで item
// V320C040 (owner, V320-CONTEXT-SHEET-002#20: "Clearly label ironic おかげで as an exception; せいで is the ordinary
// non-ironic choice for the unwanted outcome, not an interchangeable answer when testing sarcasm"). Until the row is
// accepted, V320C040 is not drilled (HELD); the other 59 clause items are unaffected.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-23'});
const ROWS=Object.freeze([Object.freeze({id:'V320F001',itemId:'V320C040',source:'V320-CONTEXT-SHEET-002#20',
 en:'Ironic おかげで (an exception): here おかげで is used sarcastically for a bad result. For a bad result the ordinary choice is せいで, but the answer to this item is おかげで.',
 zh:'反諷的「おかげで」（例外用法）：這裡的「おかげで」是用來諷刺不好的結果。表示不好的結果一般用「せいで」，但本題的答案是「おかげで」。',
 reason:'Carries out the owner note: the drill names ironic おかげで as an exception and states that せいで is not the expected answer here. Shown with the item\'s hint, after the context and the owner\'s translation.'})]);
const rows=()=>ROWS;
// Owner decision 2026-12-23 on V320-CONFIRM-SHEET-001: ACCEPT with correction. The English label is kept as drafted; the
// Traditional Chinese label is the owner's, applied verbatim (it avoids suggesting that the result itself is mocked).
const OWNER_ZH='反諷的「おかげで」（例外用法）：這裡以反諷的語氣使用「おかげで」，表達對不好的結果的不滿。描述不好的結果時，通常使用「せいで」，但本題練習的是反諷的「おかげで」，因此答案是「おかげで」。';
const CHANGED=Object.freeze({V320F001:{kind:'REVISED',row:Object.freeze({...ROWS[0],zh:OWNER_ZH}),note:'Owner correction (V320-CONFIRM-SHEET-001#1): proposed_label_zh_tw replaced verbatim; proposed_label_en unchanged.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.id,[['V320-CONFIRM-SHEET-001',0,1]],CHANGED));
const sheet=table.create({name:'confirm',schema:'V320-OWNER-CONFIRM-DECISIONS-1',sheetPrefix:'V320-CONFIRM-SHEET',store:path.join(__dirname,'v320-owner-confirm-decisions.json'),
 key:r=>r.id,snap:r=>[r.itemId,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['confirm_id',r=>r.id],['item_id',r=>r.itemId],['source',r=>r.source],['proposed_label_en',r=>r.en],['proposed_label_zh_tw',r=>r.zh],['claude_reason',r=>r.reason]]});
// The accepted labels by item ID ({} until accepted), and the items held back until then.
function labels(source){const eff=sheet.effective(source);return eff?Object.fromEntries(eff.map(r=>[r.itemId,{en:r.en,zh:r.zh}])):{};}
function held(source){const l=labels(source);return ROWS.map(r=>r.itemId).filter(id=>!l[id]);}
module.exports=Object.freeze({...sheet,ROWS,CHANGED,OWNER_ZH,DISPOSITIONS,drafter,rows,labels,held});
