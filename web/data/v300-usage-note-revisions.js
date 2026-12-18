'use strict';
// v3.00 F30-005: dispositions of the owner notes on V300-USAGE-SHEET-001 (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en]; null keeps the draft text in that language.
// 2026-12-18: V300-USAGE-SHEET-001 returned, all 35 ACCEPT with notes. Ten corrections give their replacement text, applied
// verbatim: UN000730, 732, 735, 736, 741, 744, 745, 749 and 754 both texts; UN000755 the Chinese. Three clarifications need
// wording that Claude completed (UN000725 いつか past use, UN000734 宅急便 as Yamato Transport's service, UN000747 ご覧になる
// for the respected person's action); they are listed in CONFIRM and stay hidden until the owner ACCEPTs them on
// V300-USAGE-CONFIRM-SHEET-001 (v300-usage-confirm.js). The other 22 notes confirm the draft.
const REVISIONS=Object.freeze([
 ['UN000721','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000722','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000723','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000724','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000725','TEXT_REVISED',"Claude completion of the owner clarification on V300-USAGE-SHEET-001: いつか can also refer to an indefinite time in the past.",
  "「いつか」（總有一天、某一天；也可以指過去的某個時候）通常寫成假名：「いつか行きたい」（總有一天想去）、「いつかどこかで会いましたね」（我們以前好像在哪裡見過吧）。「五日」也念「いつか」，意思是「五號」或「五天」：「五日に会いましょう」（五號見吧）。看上下文分辨。",
  "いつか (someday, at some point; it can also mean some time in the past) is usually written in kana: いつか行きたい (I want to go someday); いつかどこかで会いましたね (we've met somewhere before, haven't we?). 五日 is also read いつか, meaning \"the fifth (of the month)\" or \"five days\": 五日に会いましょう (let's meet on the 5th). Context tells them apart."],
 ['UN000726','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000727','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000728','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000729','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000730','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「持ってくる」是把東西帶到說話者這邊或語境中的基準地點（帶來），「持っていく」是帶往別處（帶去）：「明日、辞書を持ってきてください」（明天請把字典帶來）、「傘を持っていきます」（我帶傘去）。「くる」的部分照「来る」的不規則變化：持ってきます、持ってこない。",
  "持ってくる means bringing something toward the speaker or another relevant reference point; 持っていく means taking it onward or to another place: 明日、辞書を持ってきてください (please bring a dictionary tomorrow); 傘を持っていきます (I'll take an umbrella). The くる part conjugates like irregular 来る: 持ってきます, 持ってこない."],
 ['UN000731','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000732','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「賞味期限」是「最佳食用期限」，指食品未開封並依標示方式保存時，可維持預期品質的期限。「消費期限」是「安全食用期限」，指食品未開封並依標示方式保存時，可安全食用的期限。超過賞味期限不代表食品一定不能吃，但也不能因此保證食用安全。",
  "賞味期限 is a best-before date, indicating how long an unopened food retains its expected quality when stored as instructed. 消費期限 is a use-by date, indicating how long an unopened food can be safely kept under the specified storage conditions. A best-before date passing does not by itself establish that food is unsafe; it is not a guarantee of safety either."],
 ['UN000733','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000734','TEXT_REVISED',"Owner correction on V300-USAGE-CONFIRM-SHEET-001 applied verbatim to the Chinese (avoids the categorical 才適合; English kept as confirmed), after Claude completion of the owner clarification on V300-USAGE-SHEET-001: 宅急便 is Yamato Transport's named service, not merely a former name; name Yamato when referring to its service; keep 宅配便 generic.",
  "「宅配便」是一般說法，指把包裹送到府上的宅配服務。「宅急便」是大和運輸（ヤマト運輸）宅配服務的名稱（商標）。日常會話裡有時會用「宅急便」泛指宅配，但在正式用語中，「宅急便」宜用於特指大和運輸的服務；泛指宅配或提到其他公司時，一般用「宅配便」。",
  "宅配便 is the general word for a home-delivery parcel service. 宅急便 is the name of Yamato Transport's delivery service (a trademark). In everyday speech people often use 宅急便 for home delivery in general, but it fits best when referring to Yamato's service; for home delivery in general, or for other companies, 宅配便 is usual."],
 ['UN000735','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「はがれる」是自動詞，表示原本貼著的東西脫落、剝落：「ポスターがはがれた」（海報脫落了），不強調是什麼原因造成的。「はがす」是他動詞，表示有人撕下、揭下：「シールをはがす」（撕下貼紙）。漢字可寫成「剥がれる」「剥がす」。",
  "はがれる is intransitive: something stuck on comes off or peels away (ポスターがはがれた, the poster came off). It does not itself specify what caused it to come off. はがす is transitive: someone peels or removes it (シールをはがす, peel off a sticker). The kanji spellings are 剥がれる and 剥がす."],
 ['UN000736','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「ついていく」是跟著別人走、跟著去；「ついてくる」是跟著來、跟過來，方向取決於說話者或語境中的視點：「ガイドについていきます」（跟著導遊走）、「犬がついてきました」（狗跟著我過來了）。「いく」的部分照「行く」變化（ついていって、ついていった），「くる」的部分照「来る」變化（ついてきて、ついてこない）。",
  "ついていく means to follow or go along with someone onward; ついてくる means to follow or come along toward the speaker or relevant viewpoint: ガイドについていきます (I'll follow the guide); 犬がついてきました (the dog followed me). The いく part conjugates like 行く (ついていって, ついていった), and the くる part like 来る (ついてきて, ついてこない)."],
 ['UN000737','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000738','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000739','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000740','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000741','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「ううん」是口語的否定回答，意思是「不、不是」；「うん」是肯定的「嗯、對」。兩者的發音長度及語調不同。中文的「嗯嗯」通常表示同意，所以不適合翻譯作否定回答的「ううん」。「ううん……」也可以表示思考或猶豫。",
  "ううん is a casual “no”; うん is a casual “yes.” They differ in sound length as well as intonation. Chinese 嗯嗯 usually signals agreement, so it is not a good translation of the negative answer ううん. ううん… can also be a thinking or hesitating sound."],
 ['UN000742','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000743','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000744','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「目が覚める」表示「醒來、清醒過來」：「朝六時に目が覚めた」（早上六點醒了）。「目を覚ます」通常也表示自己醒來；要叫醒別人，一般用「起こす」：「子どもを起こす」（叫小孩起床）。「起きる」依語境可以表示醒來或起床；醒了不一定就已經起床。",
  "目が覚める means to wake up or become awake: 朝六時に目が覚めた (I woke up at six). 目を覚ます also commonly means to wake up (literally, awaken oneself); to wake another person, use 起こす: 子どもを起こす (wake the child up). 起きる can mean either wake up or get up, depending on context. Waking up does not necessarily mean getting out of bed."],
 ['UN000745','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「めっちゃ」是很口語的說法，意思是「非常、超」：「めっちゃおいしい」（超好吃）。適合朋友間的輕鬆對話或非正式訊息；正式商務對話或文章則可用較中性的「とても」。也常說成「めちゃ」。",
  "めっちゃ is very casual, meaning “really” or “super”: めっちゃおいしい (super tasty). It suits relaxed conversation and informal messages with friends. In formal business speech or writing, use a neutral expression such as とても. めちゃ is another casual variant."],
 ['UN000746','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000747','TEXT_REVISED',"Claude completion of the owner clarification on V300-USAGE-SHEET-001: teach that ご覧になる is used for the respected other person's action (not one's own), and ご覧ください is the usual request.",
  "「ご覧になる」是「見る」的尊敬語，用在自己尊敬的人的動作，不用在自己的動作上：「先生はもうこの資料をご覧になりましたか」（老師已經看過這份資料了嗎？）。請對方看的時候，通常說簡潔的「ご覧ください」（請看）；「ご覧になってください」文法上也對，但比較少用。",
  "ご覧になる is the honorific of 見る, used for the action of someone you respect, not for your own: 先生はもうこの資料をご覧になりましたか (Has the teacher already looked at these materials?). To ask someone to look, the usual concise request is ご覧ください (please look); ご覧になってください is grammatical but less common."],
 ['UN000748','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000749','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「よっぽど」是「よほど」的口語說法，用來加強程度（相當、非常）：「よっぽど疲れていたんだね」（一定是累壞了吧）。搭配「～のほうがいい」也可強調偏好：「家で休むほうがよっぽどいい」（我寧可在家休息）。正式場合較常用「よほど」。",
  "よっぽど is the conversational form of よほど, used to emphasize degree (“very,” “considerably”): よっぽど疲れていたんだね (you must have been really tired). With ～のほうがいい it can emphasize a preference: 家で休むほうがよっぽどいい (I'd much rather rest at home). よほど is the more neutral form in formal contexts."],
 ['UN000750','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000751','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000752','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000753','NO_CHANGE',"Owner accepts on V300-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000754','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim.",
  "「予習」是上課前先預習將要學的內容；「復習」是複習已經學過的內容，常在課後進行。兩個詞常一起用：「予習と復習が大切です」（預習和複習都很重要）。",
  "予習 means studying or preparing material before a lesson; 復習 means reviewing material already learned, often after a lesson. They often appear together: 予習と復習が大切です (both preparation and review are important)."],
 ['UN000755','TEXT_REVISED',"Owner correction on V300-USAGE-SHEET-001 applied verbatim (Chinese only; English kept).",
  "「雷」可以指雷聲，也可以指閃電或雷電現象，要看上下文：「雷が鳴る」（打雷）、「雷が落ちる」（落雷、雷擊）。打雷不一定伴隨下雨。",
  null]
].map(Object.freeze));
const CONFIRM=Object.freeze(['UN000725','UN000734','UN000747']);
// 2026-12-18: V300-USAGE-CONFIRM-SHEET-001 returned, all 3 ACCEPT. UN000734 was accepted with a correction to the Chinese,
// applied verbatim above (the English is kept). CONFIRMED_PROPOSAL keeps the wording the owner confirmed on the sheet, so
// the recorded ACCEPT still matches its snapshot; the owner's correction needs no further confirmation (owner wording).
const CONFIRMED_PROPOSAL=Object.freeze({UN000734:Object.freeze({sheetId:'V300-USAGE-CONFIRM-SHEET-001',zhTW:"「宅配便」是一般說法，指把包裹送到府上的宅配服務。「宅急便」是大和運輸（ヤマト運輸）宅配服務的名稱（商標）。日常會話裡常有人用「宅急便」泛指宅配，但特指大和運輸的服務時才適合用「宅急便」；泛指宅配或提到其他公司時，一般用「宅配便」。",en:"宅配便 is the general word for a home-delivery parcel service. 宅急便 is the name of Yamato Transport's delivery service (a trademark). In everyday speech people often use 宅急便 for home delivery in general, but it fits best when referring to Yamato's service; for home delivery in general, or for other companies, 宅配便 is usual."})});
module.exports=Object.freeze({REVISIONS,CONFIRM,CONFIRMED_PROPOSAL});
