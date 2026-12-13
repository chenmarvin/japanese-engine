'use strict';
// v2.60 F26-005 (AC-F26-005-04): complete-entry draft text for the 4 recorded words, written by Claude (Opus 5.5).
// Drafts only: every entry reaches learners only after an owner decision on V260-REVIEW-SHEET-001.
// Row: ['headword|kana', POS, meaning en, meaning zh-TW, example Japanese, example kana, example en, example zh-TW]
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-13'});
const ROWS=[
["夏バテ|なつばて", "N", "summer fatigue; feeling run-down from the heat (loss of energy or appetite); (suru) to be worn out by the summer heat", "苦夏；因夏天炎熱而疲倦、沒精神或食慾不振", "暑い日が続いて、夏バテしてしまいました。", "あつい ひが つづいて、なつバテ して しまいました。", "After days of heat, I've been worn out by the summer.", "炎熱的日子一直持續，我被熱得沒精神了。"],
["とんかつ|とんかつ", "N", "tonkatsu; breaded deep-fried pork cutlet", "炸豬排", "お昼にとんかつ定食を食べました。", "おひるに とんかつていしょくを たべました。", "I had a tonkatsu set meal for lunch.", "午餐吃了炸豬排定食。"],
["損する|そんする", "V3", "to lose (money or an advantage); to lose out; to suffer a loss", "吃虧；虧損；賠錢", "安いと思って買ったら、かえって損しました。", "やすいと おもって かったら、かえって そん しました。", "I bought it thinking it was cheap, but I actually lost out.", "以為便宜就買了，結果反而吃虧了。"],
["得する|とくする", "V3", "to gain; to profit; to get a good deal; to benefit", "划算；佔便宜；獲益", "まとめて買うと、百円得します。", "まとめて かうと、ひゃくえん とく します。", "If you buy them together, you save 100 yen.", "一起買的話，可以省一百日圓。"]
];
module.exports=Object.freeze({drafter,ROWS:Object.freeze(ROWS.map(Object.freeze))});
