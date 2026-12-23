'use strict';
// v3.20 F32-003: dispositions of the owner notes on V320-USAGE-SHEET-001 (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en]; null keeps the draft text in that language.
// 2026-12-23: V320-USAGE-SHEET-001 returned, all 30 ACCEPT with notes. Eleven corrections give their replacement text, applied
// verbatim (tests/v320-usage-notes.test.js checks each text occurs word for word in the note): UN000785, 790, 793, 803, 804,
// 807, 809 and 810 both texts; UN000781, 786 and 796 the Chinese. The other 19 notes confirm or clarify the draft without
// asking for a change (for example UN000795 入れ墨／タトゥー: tendencies, not absolute distinctions, which the draft already
// says), so no wording is completed by Claude and no confirmation sheet is needed.
const REVISIONS=Object.freeze([
 ["UN000781", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to the Chinese (English kept).", "「祖父母」泛指父母雙方的父母；日文在這裡不區分父親那邊或母親那邊，不像中文分成祖父母／外祖父母：「夏休みに、田舎の祖父母の家に遊びに行きます」（暑假我要去鄉下的祖父母家玩）。", null],
 ["UN000782", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000783", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000784", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000785", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「背筋」讀「せすじ」時，指背部的線條或姿勢：「背筋を伸ばして、座ってください」（請挺直背脊坐好）。讀「はいきん」時，指背部的肌肉（背肌），常見於解剖、運動或健身的場合。", "Read せすじ, 背筋 refers to the line of the back or posture: 背筋を伸ばして、座ってください (please sit up straight). Read はいきん, it means the muscles of the back, especially in anatomy, exercise or fitness contexts."],
 ["UN000786", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to the Chinese (English kept).", "「好んで」表示出於喜好、自願地去做，常用在否定句或「わけではない」的句子裡：「好んでこの仕事を選んだわけではありません」（我並不是因為喜歡這份工作才選擇它的）。「好んで」本身沒有「不情願」的意思；否定的意思來自後面的「わけではない」。", null],
 ["UN000787", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000788", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000789", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000790", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「動画」是影片、動態影像，常指網路影片：「料理の作り方を動画で見て覚えました」（我看影片學會了這道菜的做法）。「アニメ」通常指動畫（包括動畫影集與電影）；動畫影片也可以屬於「動画」。", "動画 means a video or moving images, often an online video: 料理の作り方を動画で見て覚えました (I learned how to cook the dish by watching a video). アニメ generally refers to animation, including animated series and films; an animated video can also be called 動画."],
 ["UN000791", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000792", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000793", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「真っ二つ」表示一分為二、完全分成兩半，也可以比喻意見分成兩派：「意見が真っ二つに分かれて、なかなか決まりませんでした」（意見分成兩派，遲遲無法決定）。比喻的用法中，兩邊不一定一樣多。", "真っ二つ means completely split in two; figuratively, opinions can split into two opposing camps: 意見が真っ二つに分かれて、なかなか決まりませんでした (opinions were split into two opposing camps, so it took a long time to reach a decision). Figuratively, the two camps need not be equal in size."],
 ["UN000794", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000795", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000796", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to the Chinese (English kept).", "「万が一」表示「萬一」「以防萬一」，用於可能性不高的情況：「万が一のために、保険に入っておきます」（以防萬一，我會先投保）。和「万一」意思相近。", null],
 ["UN000797", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000798", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000799", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000800", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000801", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000802", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000803", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「報われる」常用在「努力が報われる」（努力得到回報）這個說法裡：「毎日の努力が報われて、試験に合格しました」（每天的努力得到了回報，我通過了考試）。「報われる」是「報いる」的被動形，常用於這類固定搭配；例如過去否定形為「努力が報われなかった」（努力沒有得到回報）。", "報われる is commonly used in 努力が報われる (one's efforts pay off): 毎日の努力が報われて、試験に合格しました (my daily efforts paid off and I passed the exam). 報われる is the passive form of 報いる and is commonly used in fixed collocations; the past negative is 努力が報われなかった (one's efforts did not pay off)."],
 ["UN000804", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「飛び交う」表示許多東西到處飛來飛去，也常用於傳聞或意見交錯：「うわさが飛び交う」（傳言滿天飛）、「会場では、いろいろな意見が飛び交いました」（會場上各種意見此起彼落）。主語通常指多個或反覆出現的事物，不一定有明確的複數標記。", "飛び交う means things flying about; it is also often used of rumours or opinions: うわさが飛び交う (rumours fly around), 会場では、いろいろな意見が飛び交いました (all sorts of opinions were flying around the venue). The subject generally denotes multiple or recurring entities, although Japanese need not mark grammatical plurality."],
 ["UN000805", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000806", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000807", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「書き込む」可以指在筆記本、表格或紙張上寫入資料：「質問があったら、この用紙に書き込んでください」（如果有問題，請寫在這張紙上）；也可以指在網路上留言、發文：「掲示板に書き込む」（在留言板上發文）。可從書寫的對象與情境判斷用法。", "書き込む can mean writing something into a notebook or form: 質問があったら、この用紙に書き込んでください (if you have any questions, please write them on this form). It can also mean posting online: 掲示板に書き込む (post on a message board). The object and context distinguish the senses."],
 ["UN000808", "NO_CHANGE", "Owner accepts on V320-USAGE-SHEET-001; the note confirms or clarifies the draft without asking for a change.", null, null],
 ["UN000809", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「習う」表示向老師或懂得某項技能的人學習、接受指導：「先生にピアノを習っています」（我跟老師學鋼琴）。「練習する」則指反覆練習某項技能，可以自己練習，也可以在老師指導下練習。", "習う means learning from a teacher or someone who knows a skill, often by taking lessons: 先生にピアノを習っています (I take piano lessons from a teacher). 練習する means practising or rehearsing a skill, either independently or with guidance."],
 ["UN000810", "TEXT_REVISED", "Owner correction on V320-USAGE-SHEET-001 applied verbatim to both texts.", "「チケット」是範圍較廣的說法，包括演唱會、電影、入場券和交通票券等。「切符」常用於電車等交通工具的車票，但不限於交通情境；兩者在車票的語境中可能重疊。", "チケット is a broad word for a ticket, including concert, film, admission and transport tickets. 切符 is especially common for railway and other transport tickets, but is not exclusively a transport term; the two can overlap for transport tickets."]
].map(Object.freeze));
module.exports=Object.freeze({REVISIONS});
