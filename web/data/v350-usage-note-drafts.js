'use strict';
// v3.50 F35-004 — AI-drafted usage notes from the teaching points in the v3.30 owner notes (v3.50 OD-4 a). Each draft restates
// what the owner wrote on a ratified v3.30 sheet; owner wording is binding. Drafted 2026-12-26 by Claude Opus 5.6
// (claude-opus-5-6). Drafts only: nothing here is learner-facing until the owner ratifies it on a V350-USAGE-SHEET.
// Examples reuse the accepted v3.30 item that the owner's note is about. Wording follows the owner's usage-note corrections:
// usage is typical ("often", "usually"), not a rule; no absolute boundaries between near-synonyms; no "most common"
// rankings; register not restricted too narrowly; no gendered pronouns. Partner words list only words in Master.
// [masterId, type, partner headwords, zh-TW text, English text, source refs, grammar pattern refs]
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-6',date:'2026-12-26'});
const P='V330-PAIR-SHEET-';
const DRAFTS=[
['V001552','CONTRAST',['見つかる'],
 '「ばれる」表示想隱瞞的事被人知道，語氣比較口語：「サプライズの計画がばれないようにする」（不讓驚喜計畫被發現）。說秘密敗露時，「秘密がばれる」比「秘密が見つかる」自然；「見つかる」常用於東西或人被找到、被發現：「プレゼントが見つからないようにする」（注意不要讓禮物被發現）。',
 'ばれる means that something you wanted to hide becomes known, and sounds colloquial: サプライズの計画がばれないようにする (make sure the surprise plan doesn\'t get found out). For a secret coming out, 秘密がばれる is more natural than 秘密が見つかる; 見つかる is often used for a thing or person being found: プレゼントが見つからないようにする (make sure the present isn\'t found).',
 [P+'001#22',P+'002#8'],[]],
['V001124','CONTRAST',['焦げる'],
 '「焼ける」可以表示食物烤好、東西燃燒，也可以表示皮膚曬黑或曬傷：「肌が焼けないようにする」（注意不要讓皮膚曬傷）。要說避免把蛋糕烤焦時，用「焦げない」或「焼けすぎない」比較合適，因為「焼けない」會是「沒有烤好」的意思。',
 '焼ける can mean that food gets baked or something burns, and also that skin gets tanned or sunburned: 肌が焼けないようにする (make sure my skin doesn\'t get sunburned). To talk about not burning a cake, 焦げない or 焼けすぎない fits better, because 焼けない would mean that it does not get baked.',
 [P+'001#24'],[]],
['V001227','PATTERN',[],
 '「温まる」可以用來說房間變暖：「部屋が温まるようにする」（安排讓房間變暖）。說室內等周圍環境變暖時，也常寫成「暖まる」，讀音同樣是「あたたまる」。',
 '温まる can be used for a room getting warm: 部屋が温まるようにする (arrange things so the room warms up). For the warmth of one\'s surroundings, such as a room, 暖まる is also a common spelling, with the same reading, あたたまる.',
 [P+'001#30',P+'001#31'],[]],
['V001563','CONTRAST',['触れる'],
 '「接する」用於人時，表示接觸、互動，不一定是處理什麼問題：「人と接するために、接客の仕事を選びました」（為了能與人接觸，我選擇了需要接待顧客的工作）。用於東西時，表示碰到、接觸到，語氣比「触れる」正式：「危険物に接しないようにする」（注意不要接觸危險物品）。',
 'With people, 接する means having contact or interacting, not necessarily dealing with a problem: 人と接するために、接客の仕事を選びました (to interact with people, I chose a customer-service job). With things, it means coming into contact, and is more formal than 触れる in this sense: 危険物に接しないようにする (make sure not to come into contact with hazardous materials).',
 [P+'003#14',P+'003#16'],[]],
['V005050','PATTERN',[],
 '「生む」不只表示生孩子，也可以表示產生利潤、結果等：「新しい事業が利益を生むようにする」（讓新事業能創造利潤）。',
 '生む is not only about giving birth; it can also mean producing something such as a profit or a result: 新しい事業が利益を生むようにする (make sure the new business generates a profit).',
 [P+'004#15',P+'004#16'],[]],
['V005080','PATTERN',[],
 '「崩す」可以表示弄倒堆起來的東西：「積み木の山を下から崩してみる」（試著從下面把積木堆弄倒）。用於鈔票時，表示把大鈔換成小面額的鈔票或零錢：「千円札を崩すために買い物をする」（為了把一千日圓的紙鈔換成零錢而買東西）。',
 '崩す can mean toppling something that is piled up: 積み木の山を下から崩してみる (try toppling the pile of blocks from the bottom). With banknotes, it means changing a large note into smaller notes or coins: 千円札を崩すために買い物をする (do some shopping to break a thousand-yen note).',
 [P+'004#21',P+'004#22',P+'004#23'],[]],
['V003006','PATTERN',[],
 '「傷」可以指各種傷口，不一定是割傷；例如跌倒時的擦傷也可以說「傷」：「傷が治るようにする」（設法讓傷口癒合）。',
 '傷 can refer to various kinds of wounds, not necessarily a cut; a scrape from a fall, for example, can also be called 傷: 傷が治るようにする (take steps so the wound heals).',
 [P+'001#15'],[]],
['V001404','PATTERN',[],
 '「映える」的主語是看起來好看、亮眼的東西。「写真が映える」說的是照片好看，而不是照片裡的食物好看：「写真が映えるようにする」（讓照片看起來更亮眼）。',
 'The subject of 映える is the thing that looks attractive. 写真が映える says that the photo looks good, rather than the food in it: 写真が映えるようにする (make the photo look visually appealing).',
 [P+'001#40'],[]],
['V005085','CONTRAST',['ほどく'],
 '「解ける」（とける）用於結時，表示結鬆開，重點在結的狀態：「軽く引くだけで結び目が解けるようにする」（讓繩結只要輕輕一拉就能解開）。「ほどく」則表示有人把結解開，常用被動形說明結被人解開了：「結び目がほどかれた」（繩結被解開了）。',
 'With a knot, 解ける (とける) means the knot comes undone, with the focus on the knot itself: 軽く引くだけで結び目が解けるようにする (make it so the knot comes undone with just a light pull). ほどく means that someone unties it, so its passive can say that a person undid the knot: 結び目がほどかれた (the knot had been untied).',
 [P+'004#24',P+'004#25'],[]]];
const REASONS=Object.freeze({
 CONFIRMED:'Confirms the v3.30 item in the standard wording; no teaching point.',
 PUBLISHED:'About the text of a v3.30 usage note that is already live.',
 GLOSS:'Corrects the wording of a translation in a v3.30 item, applied in the accepted item; no Japanese teaching point beyond the Master meaning.',
 CONTEXT:'Corrects or confirms the sentence or context of a v3.30 item, applied in the accepted item; no word-level teaching point.',
 DRILL:'A decision not to drill the item: a filter, not a grammar rule.',
 GRAMMAR:'A point about a grammar pattern or form, not about the word; listed for a later Help check.',
 EXISTING:'The word already has a usage note from an earlier release that makes this point; earlier notes are not changed.'});
// Notes in the owner's standard confirmation wording, and the usage-sheet notes, get their reason from the pipeline.
const NOT_DRAFTED=Object.freeze({
 [P+'001#1']:'GRAMMAR: ようにする arranges conditions for an event',[P+'001#2']:'CONTEXT: 時期 in the context line',[P+'001#6']:'GLOSS: 數量一致',
 [P+'001#16']:'GLOSS: 冰得夠涼',[P+'001#25']:'CONTEXT: a neutral example of ～ために',[P+'001#27']:'GLOSS: 把水煮開',[P+'001#36']:'GLOSS: 煙霧瀰漫, as in the Master meaning of 煙る',
 [P+'002#3']:'GRAMMAR: ようにする with the involuntary 目が覚める',[P+'002#14']:'GLOSS: 晾乾',[P+'002#21']:'GLOSS: the omitted subject',[P+'002#23']:'GLOSS: 去除污漬',
 [P+'002#26']:'GRAMMAR: ようにする is an effort, not guaranteed control',[P+'002#31']:'GLOSS: 關心這個議題',[P+'002#38']:'GLOSS: 慶祝活動',
 [P+'003#1']:'GLOSS: 支撐好',[P+'003#10']:'GLOSS: 註冊人數',[P+'003#19']:'CONTEXT: 使う added so that 初めて is clear',[P+'003#30']:'DRILL: V330P110 rejected',
 [P+'003#32']:'CONTEXT: bowling sentence replaced',[P+'003#35']:'CONTEXT: deliberate configuration confirmed',[P+'003#39']:'GLOSS: 用黏著劑黏在一起',[P+'003#40']:'EXISTING: UN000685 こだわる',
 [P+'004#1']:'EXISTING: UN000685 こだわる',[P+'004#2']:'CONTEXT: the antecedent of その変化',[P+'004#5']:'GLOSS: baseball wording',[P+'004#7']:'GLOSS: 滾了過去',
 [P+'004#10']:'GLOSS: 兌現約定',[P+'004#12']:'GRAMMAR: affected-person passive, 話題をそらされた',[P+'004#13']:'GRAMMAR: affected-person passive, 手を離された',
 [P+'004#18']:'CONTEXT: sentence replaced with a backpack',[P+'004#20']:'CONTEXT: かばん kept throughout',[P+'004#28']:'CONTEXT: the meat is tender, not the stew',
 [P+'004#29']:'CONTEXT: a noun phrase, not a full sentence',[P+'004#30']:'GLOSS: 放生',[P+'004#31']:'GRAMMAR: ようにする as a deliberate practice',
 [P+'004#38']:'GLOSS: 收留過夜',[P+'004#39']:'GLOSS: 輕柔的音樂'});
module.exports=Object.freeze({drafter,DRAFTS:Object.freeze(DRAFTS.map(Object.freeze)),REASONS,NOT_DRAFTED});
