'use strict';
// v2.30 F23-004: dispositions of the owner notes on V230-USAGE-SHEET-nnn (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en].
// 2026-12-11: V230-USAGE-SHEET-001/002 returned, all 51 ACCEPT with notes. 15 "Accept with correction" notes give
// replacement Chinese and English, applied verbatim; the closing sentence of each English replacement is addressed to the
// drafter ("Avoid …", "Include …") and is left out of the learner text, as in v2.10. The other 36 notes confirm the draft.
// The UN000616 instruction "Include both common senses in the source vocabulary" asks for a Master meaning change for デモ:
// recorded for a later release (OD-8), not applied here.
const REVISIONS=Object.freeze([
 ["UN000589","NO_CHANGE","Owner confirmed: Correct transitive/intransitive pairing and natural collocation 目を通す; Japanese text in the usage note is intentional."],
 ["UN000590","NO_CHANGE","Owner confirmed: Correct distinction between solving an exercise and replying to an inquiry."],
 ["UN000591","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Avoid an absolute prohibition on context-dependent elliptical use.\")","「アイロン」主要指熨斗這個工具。燙衣服常說「アイロンをかける」或「アイロン掛け」：「シャツにアイロンをかける」。單獨使用時通常指工具；在口語語境中也可省略動作的表達。","アイロン primarily means an iron (the tool). Ironing is commonly expressed with アイロンをかける or アイロン掛け: シャツにアイロンをかける. The bare noun normally refers to the tool, although the activity can be understood from context."],
 ["UN000592","NO_CHANGE","Owner confirmed: Correct homophone distinction 学期／楽器."],
 ["UN000593","NO_CHANGE","Owner confirmed: Correct ordinary contrast between clip-on earrings and pierced earrings; the qualifiers avoid treating the distinction as exclusive."],
 ["UN000594","NO_CHANGE","Owner confirmed: Correct 鉢／八／蜂 homophones and natural flowerpot collocation."],
 ["UN000595","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Do not imply that はんげつ excludes the duration sense.\")","「半月」讀「はんげつ」時可指半圓形的月亮：「空に半月が出ている」。表示半個月的時間時，也可讀「はんげつ」，另有常見讀法「はんつき」：「半月ほど休む」。","半月 can be read はんげつ for a half-moon: 空に半月が出ている. For a period of half a month, both はんげつ and はんつき are possible: 半月ほど休む."],
 ["UN000596","NO_CHANGE","Owner confirmed: Correct distinction between the eye noun and ordinal suffix ～目."],
 ["UN000597","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Include uncles by marriage; match the parallel entry 叔母.\")","「叔父」是父母的弟弟，或父母妹妹的丈夫；「伯父」是父母的哥哥，或父母姊姊的丈夫。兩者都讀「おじ」。日語不以這兩種寫法區分父方或母方，因此中文可依親屬關係譯為叔叔、伯父、舅舅、姑丈或姨丈等。","叔父 is a younger brother of either parent or the husband of a parent’s younger sister. 伯父 is an elder brother of either parent or the husband of a parent’s elder sister. Both are read おじ; these spellings distinguish the older or younger sibling relationship, not the paternal or maternal side."],
 ["UN000598","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Do not equate all professional cleaning with dry cleaning.\")","「クリーニング」指專業洗衣服務，包括乾洗或其他專業清洗方式：「スーツをクリーニングに出す」。提供這類服務的店稱為「クリーニング店」。","クリーニング means professional laundry or dry-cleaning services: スーツをクリーニングに出す. A shop providing these services is a クリーニング店."],
 ["UN000599","NO_CHANGE","Owner confirmed: Correct 硬貨／効果 homophone contrast."],
 ["UN000600","NO_CHANGE","Owner confirmed: Correct distinctions among 写る, 映る and 移る; retain examples."],
 ["UN000601","NO_CHANGE","Owner confirmed: Correct typical spelling distinction, rather than an absolute rule; retain examples."],
 ["UN000602","NO_CHANGE","Owner confirmed: Correct 賞品／商品 distinction."],
 ["UN000603","NO_CHANGE","Owner confirmed: Correct menstruation and physiological senses; distinct from 整理."],
 ["UN000604","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Correct the claim that Chinese 答案 necessarily means a correct answer.\")","「答案」指考試時寫下的作答，或寫有作答內容的答案卷：「答案を提出する」。印著題目的紙是「問題用紙」。中文的「答案」可指回答或解答，不一定正確；日語一般說「答え」，正確答案則說「正解」。","答案 refers to written examination answers or the completed answer sheet: 答案を提出する. The question paper is 問題用紙. Chinese 答案 can mean an answer or solution, not necessarily a correct one; Japanese 答え means an answer and 正解 means the correct answer."],
 ["UN000605","NO_CHANGE","Owner confirmed: Correct 不快／深い distinction and natural collocation."],
 ["UN000606","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"The noun does not inherently require a long duration; preserve the reading nuance.\")","「年月」可讀「としつき」或「ねんげつ」，表示年與月、經過的歲月：「長い年月」可讀「ながいとしつき」或「ながいねんげつ」。「ねんげつ」也常用於表示日期中的年份與月份，如「発行年月」。","年月 can be read としつき or ねんげつ and means years and months or the passage of time: 長い年月 can take either reading. ねんげつ is also commonly used for the year and month of a date, as in 発行年月."],
 ["UN000607","NO_CHANGE","Owner confirmed: Correct 建つ／建てる pair and distinction from 立つ and 経つ."],
 ["UN000608","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Distinguish medicines from the broader medical system.\")","「漢方薬」是日本漢方醫學所使用的藥物；漢方醫學源於中醫，並在日本發展出自己的體系。它不等同於所有中醫藥，這個詞指的是漢方體系中的藥物。","漢方薬 refers to medicines used in Kampo, a Japanese medical tradition derived from Chinese medicine and developed in Japan. The term is not a general synonym for all traditional Chinese medicines."],
 ["UN000609","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Express a normal usage preference, not an absolute exclusion.\")","「スター」指明星、名人，如「映画スター」，也可指星形符號。天上的星星一般說「星」，而不是「スター」。","スター means a celebrity or star, as in 映画スター, and can also refer to a star-shaped mark. The ordinary word for a celestial star is 星."],
 ["UN000610","NO_CHANGE","Owner confirmed: Correct 上京／状況 distinction; going to Tokyo does not require permanent relocation."],
 ["UN000611","NO_CHANGE","Owner confirmed: Correct public bathhouse meaning and homophone distinctions."],
 ["UN000612","NO_CHANGE","Owner confirmed: Correct regional rainy-season contrast with 雨季."],
 ["UN000613","NO_CHANGE","Owner confirmed: Correct 見当／検討 contrast and natural 見当がつく expressions."],
 ["UN000614","NO_CHANGE","Owner confirmed: Correct distinction between facial tissue and toilet paper."],
 ["UN000615","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Keep the terminology distinction without an oversimplified claim that sterilization is merely stronger disinfection.\")","「消毒」表示消毒，如「傷口を消毒する」；「滅菌」則指滅菌。兩者是不同的術語，不可混用。","消毒 means disinfection, as in 傷口を消毒する. 滅菌 means sterilization. These are distinct terms and should not be used interchangeably."],
 ["UN000616","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Include both common senses in the source vocabulary.\")","「デモ」可指示威遊行（「デモンストレーション」的簡稱）：「デモに参加する」。也可指產品或軟體的示範展示，例如「製品のデモ」。它和「でも」（但是；即使等）是不同的詞。","デモ is short for デモンストレーション and can mean a protest demonstration (デモに参加する) or a product/software demonstration (製品のデモ). It is distinct from でも (but; even, etc.)."],
 ["UN000617","NO_CHANGE","Owner confirmed: Correct 日向 sunny-spot reading; ひゅうが is a proper-name reading, not the meaning of this entry."],
 ["UN000618","NO_CHANGE","Owner confirmed: Correct 粘土／年度 distinction."],
 ["UN000619","NO_CHANGE","Owner confirmed: Correct contrast between reverse-side/inside-out and upside-down."],
 ["UN000620","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Limit the register statement to standard Japanese; do not incorrectly exclude dialect usage.\")","「おる」在標準日語的鄭重語境中是「いる」的謙讓語（丁重語），常以「おります」表示自己或己方的人在某處：「父は今、家におります」。尊敬對方的在場情況時通常用「いらっしゃる」。部分方言中的「おる」也可作一般的「いる」。同音的「折る」（折斷、折疊）是不同的詞。","In formal standard Japanese, おる is the humble or deferential counterpart of いる, often used as おります for oneself or one’s own side: 父は今、家におります. Use いらっしゃる when showing respect to the person being described. In some dialects おる is also an ordinary equivalent of いる. 折る (to break or fold) is a different homophone."],
 ["UN000621","NO_CHANGE","Owner confirmed: Correct 縁起／演技 distinction and common collocations."],
 ["UN000622","NO_CHANGE","Owner confirmed: Correct godan intransitive 減る, transitive 減らす, and ichidan 経る. Examples illustrate grammatical case marking, not a recommendation about weight."],
 ["UN000623","NO_CHANGE","Owner confirmed: Correct charity-sale contrast with flea market."],
 ["UN000624","NO_CHANGE","Owner confirmed: Correct 刃／歯／葉 homophone distinctions."],
 ["UN000625","NO_CHANGE","Owner confirmed: Appropriate informal-register warning for both people and objects."],
 ["UN000626","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"The clothing sense need not be restricted to full-length trousers.\")","「パンツ」可指內褲，也可指外穿的褲子，要看上下文：「このパンツにはポケットが四つあります」（此處指外穿的褲子）。外穿的褲子也常說「ズボン」。","パンツ can mean underpants or outer trousers, depending on context: このパンツにはポケットが四つあります (here, outer trousers). Trousers are also commonly called ズボン."],
 ["UN000627","NO_CHANGE","Owner confirmed: Correct typical biscuit/cracker distinction; not a rigid product taxonomy."],
 ["UN000628","NO_CHANGE","Owner confirmed: Correct cooking verb 炒める versus 痛める."],
 ["UN000629","NO_CHANGE","Owner confirmed: Correct 叔母／伯母 distinction, including aunts by marriage."],
 ["UN000630","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Avoid presenting 欲しい as applicable exclusively to the speaker.\")","「欲しがる」是五段動詞，通常表示從他人言行或表現看得出來的欲望：「子供が新しいおもちゃを欲しがっている」。直接表達自己想要某物時常用い形容詞「欲しい」：「新しいおもちゃが欲しい」。也可用「欲しい」向對方詢問想要什麼。","欲しがる is a godan verb normally used for somebody else’s apparent desire: 子供が新しいおもちゃを欲しがっている. Use the i-adjective 欲しい to express your own desire directly: 新しいおもちゃが欲しい. 欲しい can also be used in questions about the listener’s wishes."],
 ["UN000631","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Include full-body garments; 着る is not restricted to the upper body.\")","穿「ブラウス」用「着る」：「ブラウスを着る」。日語的「穿」依衣物種類選用動詞：上衣和整件式衣服（例如洋裝）一般用「着る」，裙子、褲子和鞋子一般用「はく」（スカートをはく）。","Use 着る for putting on a ブラウス: ブラウスを着る. Japanese uses different verbs for wearing different garments: 着る for upper-body and full-body clothing (such as dresses), and はく for skirts, trousers and shoes (スカートをはく)."],
 ["UN000632","NO_CHANGE","Owner confirmed: Correct conventional formal apologies; retain both examples."],
 ["UN000633","NO_CHANGE","Owner confirmed: Correct common お坊さん form and register distinction."],
 ["UN000634","NO_CHANGE","Owner confirmed: Correct 陽気／容器 contrast and na-adjective construction."],
 ["UN000635","NO_CHANGE","Owner confirmed: Correct scarf and vehicle exhaust senses."],
 ["UN000636","NO_CHANGE","Owner confirmed: Correct false-friend warning for マンション."],
 ["UN000637","NO_CHANGE","Owner confirmed: Correct compound/prefix usage; both examples are natural."],
 ["UN000638","TEXT_REVISED","Owner replacement text applied verbatim (drafter instruction left out: \"Restrict the abbreviation claim to length measurements.\")","表示長度時，「ミリ」常是「ミリメートル」（毫米、公釐）的簡稱：「五ミリ」。當作單位前綴時表示千分之一，如「ミリグラム」。","In length measurements, ミリ is commonly short for ミリメートル (millimetre): 五ミリ. As a unit prefix it means one thousandth, as in ミリグラム."],
 ["UN000639","NO_CHANGE","Owner confirmed: Correct grammatical observation: 痩せるために is possible as a purpose clause. Retain source restriction to context-validated examples/templates only; do not relax other generation flags. The example is language instruction, not health or weight-loss advice."],
 // V230-USAGE-SHEET-003 (2026-12-11): ACCEPT with clarification; Claude completed the wording (CONFIRM).
 ["UN000640", "TEXT_REVISED", "Claude completed the wording from the owner note; applies after V230-USAGE-CONFIRM-SHEET-001: Vてほしい also wishes for an event or state (早く春になってほしい); link to GP000063 / HT000122 (already in grammarRefs).", "「欲しい」是い形容詞，「Nが欲しい」表示想要某樣東西：「新しい靴が欲しい」。希望別人做某件事，或希望某種狀態、事情發生時，用「Vてほしい」，這時一般寫成假名「ほしい」：「手伝ってほしい」「早く春になってほしい」。「～てほしい」的用法請看相關的文法說明。", "欲しい is an i-adjective: Nが欲しい means wanting a thing: 新しい靴が欲しい. To wish that someone does something, or that an event or state comes about, use Vてほしい, which is conventionally written in kana as ほしい: 手伝ってほしい, 早く春になってほしい. See the grammar topic on ～てほしい."]
]);
const CONFIRM=Object.freeze(['UN000640']);
const EFFECTIVE=REVISIONS;
module.exports=Object.freeze({REVISIONS,CONFIRM,EFFECTIVE});
