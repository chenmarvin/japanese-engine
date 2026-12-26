'use strict';
// v3.50 F35-004: dispositions of the owner notes on V350-USAGE-SHEET-001 (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en]; null keeps the draft text in that language.
// 2026-12-26: V350-USAGE-SHEET-001 returned, all 9 ACCEPT with notes; four notes carry the owner's texts, applied verbatim.
const REVISIONS=Object.freeze([
 ["UN000817",'NO_CHANGE',"Owner confirms: colloquial ばれる versus 見つかる; keep the kana.",null,null],
 ["UN000818",'TEXT_REVISED',"Owner zh and en: 焦げない versus 焼けすぎない; 焼けない depends on subject and context.",
  "「焼ける」可以表示食物烤好、東西燃燒，也可以表示皮膚曬黑或曬傷：「肌が焼けないようにする」（注意不要讓皮膚曬黑或曬傷）。要避免蛋糕烤焦，可用「焦げない」；要避免烤得太久或太過頭，可用「焼けすぎない」。「ケーキが焼けない」也可能表示蛋糕烤不熟，因此在這個情境中不夠明確。",
  "焼ける can mean that food gets baked or something burns, and also that skin gets tanned or sunburned: 肌が焼けないようにする (make sure my skin doesn't get tanned or sunburned). To avoid scorching a cake, use 焦げない; to avoid overbaking it, use 焼けすぎない. ケーキが焼けない can also mean that the cake does not bake properly, so it is less clear in this context."],
 ["UN000819",'NO_CHANGE',"Owner confirms both spellings; keep the spelling and example.",null,null],
 ["UN000820",'NO_CHANGE',"Owner confirms: the difference from 触れる is contextual, not an absolute register rule.",null,null],
 ["UN000821",'TEXT_REVISED',"Owner zh and en: the non-birth sense, and 産む as the common alternative for childbirth.",
  "「生む」可以表示生出、產生或創造，例如產生利潤、結果等：「新しい事業が利益を生むようにする」（讓新事業能創造利潤）。表示分娩、生孩子時，也常寫成「産む」，讀音同樣是「うむ」。",
  "生む can mean to produce or generate something, such as a profit or a result: 新しい事業が利益を生むようにする (make sure the new business generates a profit). When referring specifically to giving birth, 産む is also commonly used; both are read うむ."],
 ["UN000822",'NO_CHANGE',"Owner confirms the physical and cash-change senses.",null,null],
 ["UN000823",'NO_CHANGE',"Owner confirms: not limited to a cut.",null,null],
 ["UN000824",'TEXT_REVISED',"Owner zh and en: the photo as subject, without implying that the food cannot look attractive.",
  "「映える」的主語是顯得好看、亮眼的事物。「写真が映える」表示照片本身很亮眼；照片裡的食物也可能是讓照片亮眼的原因：「写真が映えるようにする」（讓照片看起來更亮眼）。",
  "The subject of 映える is the thing that looks visually appealing or stands out. 写真が映える describes how striking the photo itself looks; attractive food in the photo may contribute to that effect: 写真が映えるようにする (make the photo look visually appealing)."],
 ["UN000825",'TEXT_REVISED',"Owner zh and en: intransitive 解ける versus transitive ほどく.",
  "「解ける」（とける）是自動詞，用於繩結時，表示繩結鬆開或解開，重點在繩結的狀態變化：「軽く引くだけで結び目が解けるようにする」（讓繩結只要輕輕一拉就能解開）。「ほどく」則是他動詞，表示把繩結解開；其被動形可表示繩結被解開了：「結び目がほどかれた」（繩結被解開了）。",
  "解ける (とける) is intransitive: with a knot, it means that the knot comes undone, focusing on the change of state itself: 軽く引くだけで結び目が解けるようにする (make it so the knot comes undone with just a light pull). ほどく is transitive and means to untie the knot; its passive can express that the knot was untied: 結び目がほどかれた (the knot was untied)."]].map(Object.freeze));
module.exports=Object.freeze({REVISIONS});
