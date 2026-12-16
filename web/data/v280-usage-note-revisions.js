'use strict';
// v2.80 F28-006: dispositions of the owner notes on V280-USAGE-SHEET-001 (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en].
// 2026-12-16: V280-USAGE-SHEET-001 returned, all 25 ACCEPT with notes. Owner replacement text is applied verbatim:
// UN000675 (開く) and UN000686 (ぶつかる) whole texts; UN000689 (だけど) whole texts; UN000682 (滑る) and UN000696
// (ネガティブ) the exact substitutions the notes give. Four notes ask for a change without giving the wording; Claude wrote it
// and it waits on V280-USAGE-CONFIRM-SHEET-001 (CONFIRM): UN000672 (変わる not "by itself"), UN000673 (儲かる not
// restricted to businesses), UN000676 (要っている as default usage, not a blanket rule), UN000680 ("praise someone up"
// reworded; the note's literal substitution would repeat "flatter"). The other notes confirm the draft.
const drafts=require('./v280-usage-note-drafts.js').DRAFTS;
const FIRST=672,text=id=>{const d=drafts[Number(id.slice(2))-FIRST];if(!d)throw new Error('No draft '+id);return {zh:d[3],en:d[4]};};
// Exact substitution: each `from` must occur exactly once in the draft text.
const sub=(s,pairs)=>pairs.reduce((t,[a,b])=>{if(t.split(a).length!==2)throw new Error('Substitution not unique: '+a);return t.replace(a,b);},s);
const REVISIONS=Object.freeze([
 ['UN000672','TEXT_REVISED','Owner clarification: 変わる describes a subject undergoing a change, not necessarily without an external cause (Claude wording; V280-USAGE-CONFIRM-SHEET-001).',
  sub(text('UN000672').zh,[['表示「（自己）改變」','表示主語發生變化（不論原因為何）']]),
  sub(text('UN000672').en,[['intransitive, "to change" by itself','intransitive; the subject undergoes the change, whatever the cause']])],
 ['UN000673','TEXT_REVISED','Owner clarification: 儲かる can have a person as topic in context; the contrast is not an absolute business/person division (Claude wording; V280-USAGE-CONFIRM-SHEET-001).',
  sub(text('UN000673').zh,[['表示「（生意、事情）賺錢、有利可圖」','表示「賺錢、有利可圖」，主語通常是生意或事情，依上下文也可以是人'],['表示「（人）賺錢」','表示「（某人）賺錢」']]),
  sub(text('UN000673').en,[['a business or deal is profitable','something turns a profit (usually a business or deal; in context, also a person)'],['a person makes money','someone makes money']])],
 ['UN000674','NO_CHANGE','Owner accepts; 転がる can describe lying sprawled or lying about in other contexts, but not the default polite instruction to lie down.',null,null],
 ['UN000675','TEXT_REVISED','Owner replacement text applied verbatim: change of state (開く) versus resulting state (開いています).',
  '「開く（あく）」是自動詞，表示門、窗或店等打開、開門，而不是「開著」本身：「ドアが開く」（門打開）、「店は十時に開きます」（店家十點開門）。「開ける（あける）」是他動詞：「窓を開ける」（打開窗戶）。「開いています」（開著）描述結果狀態；「開けてあります」表示有人刻意打開並保持這個狀態。',
  '開く (あく) is intransitive and describes opening: ドアが開く (the door opens), 店は十時に開きます (the shop opens at ten). 開ける (あける) is transitive: 窓を開ける (open the window). 開いています describes the open state; 開けてあります indicates that someone deliberately opened it and left it open.'],
 ['UN000676','TEXT_REVISED','Owner clarification: state the 要っている exclusion as default learner usage, not a blanket claim (Claude wording; V280-USAGE-CONFIRM-SHEET-001).',
  sub(text('UN000676').zh,[['所以不說「要っている」；要用「要ります」或「必要です」。','所以一般標準用法說「要ります」或「必要です」，而不說「要っている」。']]),
  sub(text('UN000676').en,[['so 要っている is not used; say 要ります or 必要です.','so in ordinary standard usage learners say 要ります or 必要です rather than 要っている.']])],
 ['UN000677','NO_CHANGE','Owner accepts the existential pattern and the distinction from 合っています.',null,null],
 ['UN000678','NO_CHANGE','Owner accepts the permission versus accepting-an-outcome distinction and all three examples.',null,null],
 ['UN000679','NO_CHANGE','Owner accepts; the interview example fits a context where the speaker hopes to join or continue an arrangement; なられる may be honorific.',null,null],
 ['UN000680','TEXT_REVISED','Owner correction: replace the awkward "praise someone up" (Claude wording, since the literal substitution would repeat "flatter"; V280-USAGE-CONFIRM-SHEET-001).',
  null,sub(text('UN000680').en,[['to flatter or praise someone up','to praise or flatter someone']])],
 ['UN000681','TEXT_REVISED','Owner correction applied verbatim: 滑る means slip or slide and does not necessarily imply falling (転ぶ).',
  sub(text('UN000681').zh,[['（在雪路上滑倒）','（在雪地路面上打滑）']]),null],
 ['UN000682','NO_CHANGE','Owner accepts the accidental-loss versus intentional-elimination contrast, including 無くす.',null,null],
 ['UN000683','NO_CHANGE','Owner accepts the ～による／によって and 寄る contrast.',null,null],
 ['UN000684','NO_CHANGE','Owner accepts the two senses of 見逃す.',null,null],
 ['UN000685','NO_CHANGE','Owner accepts the negative and positive uses of こだわる.',null,null],
 ['UN000686','TEXT_REVISED','Owner replacement text applied verbatim: the deliberate reading is sense-specific (正面からぶつかる, not 壁にぶつかる).',
  '「ぶつかる」常表示不小心「撞到、碰撞」：「自転車が車にぶつかる」（腳踏車撞到車）。它也有比喻用法：「壁にぶつかる」（碰壁、遇到瓶頸）通常是非刻意地遭遇困難；「正面からぶつかる」（正面迎戰、直接面對）則可以表示刻意面對或挑戰。',
  'ぶつかる often means to bump into or collide with something by accident: 自転車が車にぶつかる (a bicycle hits a car). In figurative use, 壁にぶつかる (run into a difficulty) generally describes an encountered obstacle, while 正面からぶつかる (take something on head-on) can describe deliberate confrontation.'],
 ['UN000687','NO_CHANGE','Owner accepts; さけ and しゃけ are both common; distinct from 酒.',null,null],
 ['UN000688','NO_CHANGE','Owner accepts the register of おやじ and 父 in formal reference.',null,null],
 ['UN000689','TEXT_REVISED','Owner replacement text applied verbatim: しかし in formal writing, ですが in polite conversation or polite-style writing.',
  '「だけど」是口語接續詞，表示「但是、可是」，常放在句首：「行きたい。だけど時間がない」（想去，可是沒時間）。比「しかし」隨意；正式文章通常用「しかし」，禮貌會話也可用「ですが」。',
  'だけど is a conversational conjunction meaning “but”, often at the start of a sentence: 行きたい。だけど時間がない (I want to go, but I have no time). It is less formal than しかし; use しかし in formal writing, and ですが in polite conversation or writing in polite style.'],
 ['UN000690','NO_CHANGE','Owner accepts the connotation of 安物 and the neutral alternatives.',null,null],
 ['UN000691','NO_CHANGE','Owner accepts the two senses of スナック.',null,null],
 ['UN000692','NO_CHANGE','Owner accepts; 大學T is appropriate Taiwan vocabulary.',null,null],
 ['UN000693','NO_CHANGE','Owner accepts the cream puff versus shoe cream contrast.',null,null],
 ['UN000694','NO_CHANGE','Owner accepts; serving with rice is common in Japan, not required by definition ("usually" stays).',null,null],
 ['UN000695','NO_CHANGE','Owner accepts the drugstore versus dispensing pharmacy distinction.',null,null],
 ['UN000696','TEXT_REVISED','Owner correction applied verbatim: 悲觀的 added; 攝影中的負片 for the photographic negative.',
  sub(text('UN000696').zh,[['表示「負面的、消極的」','表示「負面的、消極的、悲觀的」'],['攝影底片的意思','攝影中的負片']]),null]
]);
// Usage IDs whose wording Claude completed; they stay hidden until the owner ACCEPTs them on a V280-USAGE-CONFIRM-SHEET.
const CONFIRM=Object.freeze(['UN000672','UN000673','UN000676','UN000680']);
module.exports=Object.freeze({REVISIONS,CONFIRM});
