'use strict';
// v3.60 F36-003/004: short additions to five Help topics, each after one sentence of the current text. F36-005 proposed none
// (docs/reviews/v360-help-check.md). Claude (claude-opus-5-6) drafts them, 2026-12-26, from the owner notes named in each reason;
// the owner decides them on V360-HELP-SHEET-001. No Help ID changes; until accepted, a topic keeps its text.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-6',date:'2026-12-26'});
const YOUNI='V330-PAIR-SHEET-001#1, -002#3, -002#26: ようにする arranges the conditions; it does not directly command the event. The topic says "arranging conditions" but not what this means for an event outside the speaker\'s control. The example follows the accepted item V330P043.';
const UKEMI='V330-PAIR-SHEET-004#12, #13: the affected-person passive, and translating it naturally. The topic has an example (弟にケーキを食べられました) but does not explain why を stays. Both examples and their translations are the accepted items V330P133 and V330P132.';
const KANA='Kanji review notes, 2026-12-26: ';
// [topic, field, current sentence, addition, reason]
const ROWS=Object.freeze([
 ['HT000080','summaryEn','It can also mean arranging conditions so that a particular result occurs or is prevented (よく聞こえるようにする).',
  ' With an event the speaker cannot control directly, such as 目が覚める (to wake up), it describes arranging the conditions so that the event occurs, not directly commanding the event (目覚ましをセットして、五時に目が覚めるようにする: to set an alarm so as to wake up at five).',YOUNI],
 ['HT000080','summaryZhTW','也可表示安排條件使某個結果發生或不發生（よく聞こえるようにする）。',
  '如果是說話者無法直接控制的事，例如「目が覚める」（醒來），「ようにする」表示安排條件讓這件事發生，而不是直接控制這件事（目覚ましをセットして、五時に目が覚めるようにする：設定鬧鐘，讓自己五點醒來）。','Same point in Traditional Chinese.'],
 ['HT000073','summaryEn','in which the subject is troubled by someone\'s action or by an event, even with intransitive verbs (雨に降られた, 子供に泣かれた).',
  ' When someone\'s action affects a person\'s body, belongings or affairs, the person affected is often the subject (frequently left unstated), and the thing keeps を: 手を離された (someone let go of my hand), 話題をそらされた (the other person changed the subject on me). Translate the meaning naturally, for example with an active sentence, rather than word for word.',UKEMI],
 ['HT000073','summaryZhTW','主語因為別人的動作或某件事而受到困擾，連不及物動詞也能用（雨に降られた、子供に泣かれた）。',
  '別人的動作影響到某人的身體、物品或相關的事情時，常以受影響的人當主語（經常省略），該事物仍用「を」標示：手を離された（對方放開了我的手）、話題をそらされた（對方把話題岔開了）。翻譯時應自然表達意思，例如改用主動句，不必逐字直譯。','Same point in Traditional Chinese.'],
 ['HT000011','summaryEn','it can express an ongoing action, continuing/repeated activity, or a resulting state.',
  ' The いる in ～ている is normally written in kana; 居る is a spelling of the full verb いる (to be, to exist).',KANA+'UNIT-KANJI-SHEET-002#2 (居る is for the existential verb; auxiliary ～ている is written in kana). Units shows 居る for いる.'],
 ['HT000011','summaryZhTW','可表示進行中的動作、持續／反覆活動，或動作完成後留下的結果狀態。',
  '「～ている」的「いる」通常寫成假名；「居る」是表示存在的動詞「いる」本身的寫法。','Same point in Traditional Chinese.'],
 ['HT000075','summaryEn','In casual speech it often contracts to ～ちゃう or ～じゃう (忘れちゃった, 飲んじゃった).',
  ' The しまう in ～てしまう is normally written in kana; 仕舞う is a spelling of the full verb しまう (to put away, to finish).',KANA+'UNIT-KANJI-SHEET-002#101 and UNIT-KANJI-CONFIRM-SHEET-001#6 (auxiliary ～てしまう is conventionally kana). Units shows 仕舞う for しまう.'],
 ['HT000075','summaryZhTW','口語常縮成「～ちゃう」「～じゃう」（忘れちゃった、飲んじゃった）。',
  '「～てしまう」的「しまう」通常寫成假名；「仕舞う」是動詞「しまう」（收起來、結束）本身的寫法。','Same point in Traditional Chinese.'],
 ['HT000093','summaryEn','～てくださる is the respectful form.',
  ' After the te-form, くれる, あげる, もらう, くださる and いただく are normally written in kana (教えていただく), even where the full verb may be written in kanji (頂く, 下さる).',KANA+'UNIT-KANJI-SHEET-002#3, #34, #41, #70 and UNIT-KANJI-CONFIRM-SHEET-001#2 cover あげる, いただく, くださる and もらう. くれる is Claude\'s addition: no note mentions it.'],
 ['HT000093','summaryZhTW','更尊敬的說法是「～てくださる」。',
  '接在て形後面的「くれる」「あげる」「もらう」「くださる」「いただく」通常寫成假名（教えていただく），即使動詞本身可以寫成漢字（頂く、下さる）。','Same point in Traditional Chinese.']
].map(([topicId,field,from,add,reason])=>Object.freeze({topicId,field,from,to:from+add,reason})));
// The text the drafts were written against: the topic with its earlier accepted revision, if any (HT000011 has one from v2.70),
// in the order help-topics.js applies them, and without this release's own.
const EARLIER=Object.freeze(['v320','v260','v270','v280','v290','v300','v310']);
function base(){const H=require('../help-topics.js'),R=EARLIER.flatMap(v=>require('./'+v+'-help-browser.js').revisions);
 return new Map(H.topics.map(t=>{const r=R.find(x=>x.id===t.id);
  return [t.id,{...t,...(H.preRevision[t.id]||{}),...(r?{summaryEn:r.summaryEn,summaryZhTW:r.summaryZhTW}:{})}];}));}
function rows(){const B=base();for(const r of ROWS){const t=B.get(r.topicId);if(!t||t[r.field].split(r.from).length!==2)throw new Error('Sentence not found once in '+r.topicId+' '+r.field);}return ROWS;}
// Owner decisions 2026-12-27 on V360-HELP-SHEET-001: 10 ACCEPT, all with notes. Rows 7 and 8 (HT000075) are confirmed as drafted;
// the other eight carry the owner's replacement for the addition, applied verbatim (the note's explanation is not Help text).
const OWNER_TEXT=Object.freeze({
 'HT000080:summaryEn':" With an event that cannot be controlled directly, such as 目が覚める (to wake up), ～ようにする describes taking steps or arranging conditions to bring about (or prevent) the event; it does not imply direct control or guarantee the result (目覚ましをセットして、五時に目が覚めるようにする: set an alarm so that I wake up at five).",
 'HT000080:summaryZhTW':"如果是無法直接控制的事件，例如「目が覚める」（醒來），「～ようにする」表示採取措施或安排條件，促使事件發生（或避免發生），並不表示能直接控制事件或保證結果（目覚ましをセットして、五時に目が覚めるようにする：設定鬧鐘，讓自己五點醒來）。",
 'HT000073:summaryEn':" In the affected-person passive, a person's body, belongings or affairs may be affected by someone else's action. The affected person is the subject (often omitted), while the original direct object of the transitive verb remains marked with を: 手を離された (someone let go of my hand), 話題をそらされた (the other person changed the subject on me). Translate the meaning naturally, using an active sentence if appropriate, rather than translating word for word.",
 'HT000073:summaryZhTW':"在受影響者的被動句中，別人的動作可能影響到某人的身體、物品或與其相關的事情。受影響的人是主語（常被省略），而原本他動詞的直接受詞仍以「を」標示：手を離された（對方放開了我的手）、話題をそらされた（對方把話題岔開了）。翻譯時應自然傳達意思，必要時可譯成主動句，不必逐字直譯。",
 'HT000011:summaryEn':" The auxiliary verb いる in ～ている is normally written in kana. The independent verb いる, meaning to be present or exist (typically for people and animals), may also be written 居る.",
 'HT000011:summaryZhTW':"「～ている」中的補助動詞「いる」通常寫成假名。表示存在（通常用於人或動物）的獨立動詞「いる」，也可以寫成「居る」。",
 'HT000093:summaryEn':" When used as benefactive auxiliary verbs following a te-form, くれる, あげる, もらう, くださる and いただく are normally written in kana (e.g. 教えていただく), even though their independent verbs may have kanji spellings (e.g. 頂く, 下さる).",
 'HT000093:summaryZhTW':"「くれる」「あげる」「もらう」「くださる」「いただく」接在動詞て形後、作為表示授受關係的補助動詞時，通常寫成假名（例如：教えていただく）；即使這些動詞獨立使用時可以寫成漢字（例如：頂く、下さる），補助動詞的用法仍以假名為主。"});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(ROWS,r=>r.topicId+':'+r.field,[['V360-HELP-SHEET-001',0,10]],
 Object.fromEntries(ROWS.filter(r=>OWNER_TEXT[r.topicId+':'+r.field]).map(r=>[r.topicId+':'+r.field,{kind:'REVISED',row:{to:r.from+OWNER_TEXT[r.topicId+':'+r.field]},note:'Owner wording.'}]))));
const sheet=table.create({name:'help',schema:'V360-OWNER-HELP-DECISIONS-1',sheetPrefix:'V360-HELP-SHEET',store:path.join(__dirname,'v360-owner-help-decisions.json'),
 key:r=>r.topicId+':'+r.field,snap:r=>[r.from,r.to],rows,dispositions:DISPOSITIONS,
 columns:[['topic_id',r=>r.topicId],['topic',r=>base().get(r.topicId).titleJa],['field',r=>r.field],['current',r=>r.from],['proposed_addition',r=>r.to.slice(r.from.length).trim()],['claude_reason',r=>r.reason]]});
// Accepted additions as whole summaries [{id, summaryEn, summaryZhTW}]; [] until every row is decided. A topic accepted in one
// language only is refused: both languages must say the same.
function revisions(source){const eff=sheet.effective(source);if(!eff)return [];const B=base(),out=new Map(),n={};
 for(const r of eff){const b=B.get(r.topicId),t=out.get(r.topicId)||{id:r.topicId,summaryEn:b.summaryEn,summaryZhTW:b.summaryZhTW};
  t[r.field]=t[r.field].split(r.from).join(r.to);out.set(r.topicId,t);n[r.topicId]=(n[r.topicId]||0)+1;}
 for(const id of Object.keys(n))if(n[id]!==2)throw new Error(id+' is accepted in one language only');
 return [...out.values()];}
module.exports=Object.freeze({...sheet,ROWS,OWNER_TEXT,DISPOSITIONS,drafter,rows,base,revisions});
