'use strict';
// v1.90 F9-002: complete-entry drafts for the 1,000 selected words, written by Claude (Opus 5.5) and marked
// AI-drafted (AC-F9-002-06). Nothing here is learner-facing: every entry needs an owner decision (F9-003).
// Reserve words (OD-5) reuse their owner-accepted v1.70 text, with a v1.90 part of speech added; they are
// reviewed again like every other word.
// Row: ['headword|kana', POS, meaning en, meaning zh-TW, example Japanese, example kana, example en, example zh-TW]
const SCHEMA='V190-DRAFTS-1';
const RESERVE_POS=Object.freeze({'当時':'N','年中':'ADV','半日':'N','不注意':'A-na','不自由':'A-na','辺り':'N','無口':'A-na','明確':'A-na',
 '冷静':'A-na','利口':'A-na','少々':'ADV','所々':'N','久々':'A-na','別々':'A-na','むしろ':'ADV','割に':'ADV','大げさ':'A-na','心から':'ADV',
 '中でも':'ADV','今すぐ':'ADV'});
const ROWS=[
// Batch 001 (orders 21–40)
["委員|いいん","N","committee member","委員","彼はクラスの委員に選ばれました。","かれは クラスの いいんに えらばれました。","He was chosen as a class committee member.","他被選為班級委員。"],
["医療|いりょう","N","medical care; medical treatment","醫療","この町では医療が足りていません。","この まちでは いりょうが たりて いません。","There is not enough medical care in this town.","這個城鎮的醫療資源不足。"],
["一月|いちがつ","N","January","一月","一月はとても寒いです。","いちがつは とても さむいです。","January is very cold.","一月非常冷。"],
["右|みぎ","N","right (direction); right side","右；右邊","駅は右にあります。","えきは みぎに あります。","The station is on the right.","車站在右邊。"],
["影響|えいきょう","N","influence; effect","影響","天気は気分に影響を与えます。","てんきは きぶんに えいきょうを あたえます。","The weather affects our mood.","天氣會影響心情。"],
["価格|かかく","N","price","價格","野菜の価格が上がりました。","やさいの かかくが あがりました。","The price of vegetables has gone up.","蔬菜的價格上漲了。"],
["可能|かのう","A-na","possible","可能的；可以做到的","明日までに終わらせることは可能です。","あしたまでに おわらせる ことは かのうです。","It is possible to finish it by tomorrow.","明天之前完成是可能的。"],
["過去|かこ","N","the past","過去","過去のことは忘れましょう。","かこの ことは わすれましょう。","Let's forget about the past.","過去的事就忘了吧。"],
["会員|かいいん","N","member (of a club or organization)","會員","私はこのジムの会員です。","わたしは この ジムの かいいんです。","I am a member of this gym.","我是這家健身房的會員。"],
["会長|かいちょう","N","chairman; president (of a society or company)","會長；董事長","会長が会議で話しました。","かいちょうが かいぎで はなしました。","The chairman spoke at the meeting.","會長在會議上發言了。"],
["解決|かいけつ","N","solution; settlement; (suru) to solve, to be solved","解決","その問題はすぐに解決しました。","その もんだいは すぐに かいけつしました。","That problem was solved right away.","那個問題很快就解決了。"],
["回復|かいふく","N","recovery; (suru) to recover","恢復；康復","父の病気は少しずつ回復しています。","ちちの びょうきは すこしずつ かいふくして います。","My father is gradually recovering from his illness.","父親的病正在慢慢好轉。"],
["海外|かいがい","N","overseas; abroad","海外；國外","来年、海外で働きたいです。","らいねん、かいがいで はたらきたいです。","I want to work abroad next year.","明年我想去國外工作。"],
["開発|かいはつ","N","development; (suru) to develop","開發","この会社は新しい薬を開発しています。","この かいしゃは あたらしい くすりを かいはつして います。","This company is developing a new medicine.","這家公司正在開發新藥。"],
["拡大|かくだい","N","expansion; enlargement; (suru) to expand, to enlarge","擴大；放大","写真を拡大して見ました。","しゃしんを かくだいして みました。","I enlarged the photo and looked at it.","我把照片放大來看。"],
["患者|かんじゃ","N","patient (medical)","患者；病人","病院には患者がたくさんいました。","びょういんには かんじゃが たくさん いました。","There were many patients at the hospital.","醫院裡有很多病人。"],
["環境|かんきょう","N","environment; surroundings","環境","静かな環境で勉強したいです。","しずかな かんきょうで べんきょうしたいです。","I want to study in a quiet environment.","我想在安靜的環境裡讀書。"],
["監督|かんとく","N","director (of a film); manager (of a sports team); supervision","導演；教練；監督","その映画の監督はとても有名です。","その えいがの かんとくは とても ゆうめいです。","The director of that film is very famous.","那部電影的導演非常有名。"],
["管理|かんり","N","management; control; (suru) to manage","管理","父はマンションの管理をしています。","ちちは マンションの かんりを して います。","My father manages an apartment building.","父親負責管理公寓大樓。"],
["関心|かんしん","N","interest; concern","關心；興趣","若い人は政治に関心がありますか。","わかい ひとは せいじに かんしんが ありますか。","Are young people interested in politics?","年輕人對政治有興趣嗎？"],
// Batch 002 (orders 41–80)
["顔|かお","N","face","臉","顔を洗ってから朝ご飯を食べます。","かおを あらってから あさごはんを たべます。","I wash my face and then eat breakfast.","洗完臉後吃早餐。"],
["企業|きぎょう","N","company; enterprise","企業；公司","兄は大きな企業で働いています。","あには おおきな きぎょうで はたらいて います。","My older brother works for a large company.","哥哥在一家大企業工作。"],
["危機|きき","N","crisis","危機","その会社は危機を乗り越えました。","その かいしゃは ききを のりこえました。","That company overcame the crisis.","那家公司度過了危機。"],
["基本|きほん","N","basics; foundation","基本；基礎","まず基本をしっかり覚えましょう。","まず きほんを しっかり おぼえましょう。","First, let's learn the basics well.","首先把基本功好好記住吧。"],
["期間|きかん","N","period; term","期間","セールの期間は一週間です。","セールの きかんは いっしゅうかんです。","The sale period is one week.","特賣期間是一週。"],
["期待|きたい","N","expectation; hope; (suru) to expect","期待；期望","両親は私に期待しています。","りょうしんは わたしに きたいして います。","My parents have high hopes for me.","父母對我寄予期望。"],
["記事|きじ","N","article (in a newspaper or magazine)","報導；文章","新聞でおもしろい記事を読みました。","しんぶんで おもしろい きじを よみました。","I read an interesting article in the newspaper.","我在報紙上讀到一篇有趣的報導。"],
["記録|きろく","N","record; (suru) to record","紀錄；記錄","彼は新しい記録を作りました。","かれは あたらしい きろくを つくりました。","He set a new record.","他創下了新紀錄。"],
["疑い|うたがい","N","doubt; suspicion","懷疑；嫌疑","彼の話には疑いがあります。","かれの はなしには うたがいが あります。","There is some doubt about his story.","他說的話令人懷疑。"],
["教授|きょうじゅ","N","professor","教授","田中教授の授業はとても人気があります。","たなか きょうじゅの じゅぎょうは とても にんきが あります。","Professor Tanaka's classes are very popular.","田中教授的課非常受歡迎。"],
["九月|くがつ","N","September","九月","九月になると少し涼しくなります。","くがつに なると すこし すずしく なります。","It gets a little cooler in September.","到了九月會稍微涼快一些。"],
["具体的|ぐたいてき","A-na","concrete; specific","具體的","もっと具体的に説明してください。","もっと ぐたいてきに せつめいして ください。","Please explain more specifically.","請說明得更具體一點。"],
["契約|けいやく","N","contract; (suru) to sign a contract","契約；合約","新しい部屋の契約をしました。","あたらしい へやの けいやくを しました。","I signed the contract for a new room.","我簽了新房間的租約。"],
["景気|けいき","N","economic conditions; the economy","景氣","最近、景気が少しよくなりました。","さいきん、けいきが すこし よく なりました。","Recently, the economy has improved a little.","最近景氣稍微好轉了。"],
["経営|けいえい","N","management (of a business); (suru) to run a business","經營","祖父は小さな店を経営しています。","そふは ちいさな みせを けいえいして います。","My grandfather runs a small shop.","祖父經營一家小店。"],
["決定|けってい","N","decision; (suru) to decide, to be decided","決定","旅行の日程が決定しました。","りょこうの にっていが けっていしました。","The travel schedule has been decided.","旅行的行程已經決定了。"],
["建設|けんせつ","N","construction; (suru) to build","建設；興建","駅の前で新しいビルを建設しています。","えきの まえで あたらしい ビルを けんせつして います。","A new building is being built in front of the station.","車站前正在興建新大樓。"],
["見方|みかた","N","point of view; way of looking at things","看法；觀點","人によって見方が違います。","ひとに よって みかたが ちがいます。","Points of view differ from person to person.","每個人的看法都不同。"],
["現在|げんざい","N","the present; now; currently","現在；目前","現在、この店は休んでいます。","げんざい、この みせは やすんで います。","This shop is currently closed.","這家店目前暫停營業。"],
["現実|げんじつ","N","reality","現實","夢と現実は違います。","ゆめと げんじつは ちがいます。","Dreams and reality are different.","夢想和現實是不同的。"],
["現場|げんば","N","the scene; the site (where something happens)","現場","警察がすぐ事故の現場に来ました。","けいさつが すぐ じこの げんばに きました。","The police came to the scene of the accident right away.","警察馬上趕到了事故現場。"],
["現地|げんち","N","the actual place; local (area)","當地；現場","現地の人に道を聞きました。","げんちの ひとに みちを ききました。","I asked a local person for directions.","我向當地人問路。"],
["個人|こじん","N","individual; personal","個人","個人の情報は大切にしてください。","こじんの じょうほうは たいせつに して ください。","Please take good care of personal information.","請重視個人資料的保護。"],
["五月|ごがつ","N","May","五月","五月は天気がいい日が多いです。","ごがつは てんきが いい ひが おおいです。","There are many sunny days in May.","五月好天氣的日子很多。"],
["交流|こうりゅう","N","exchange; interaction; (suru) to interact","交流","留学生と交流するのが楽しいです。","りゅうがくせいと こうりゅうするのが たのしいです。","It's fun to interact with international students.","和留學生交流很開心。"],
["候補|こうほ","N","candidate","候選人；候補","彼は次のリーダーの候補です。","かれは つぎの リーダーの こうほです。","He is a candidate to be the next leader.","他是下一任領導人的候選人。"],
["効果|こうか","N","effect; result","效果","この薬はすぐに効果があります。","この くすりは すぐに こうかが あります。","This medicine works quickly.","這個藥很快就見效。"],
["攻撃|こうげき","N","attack; (suru) to attack","攻擊","犬が知らない人を攻撃しました。","いぬが しらない ひとを こうげきしました。","The dog attacked a stranger.","狗攻擊了陌生人。"],
["構造|こうぞう","N","structure; construction","構造；結構","この家は地震に強い構造です。","この いえは じしんに つよい こうぞうです。","This house has an earthquake-resistant structure.","這棟房子是耐震結構。"],
["考え|かんがえ","N","thought; idea; opinion","想法；主意","いい考えがあります。","いい かんがえが あります。","I have a good idea.","我有個好主意。"],
["行動|こうどう","N","action; behavior; (suru) to act","行動","考えるだけでなく、行動することが大切です。","かんがえるだけで なく、こうどうする ことが たいせつです。","It is important not only to think but also to act.","不只是思考，付諸行動也很重要。"],
["国内|こくない","N","domestic; within the country","國內","夏休みに国内を旅行しました。","なつやすみに こくないを りょこうしました。","I traveled within the country during summer vacation.","暑假時我在國內旅行。"],
["国民|こくみん","N","the people (of a nation); citizens","國民","選挙は国民にとって大切です。","せんきょは こくみんに とって たいせつです。","Elections are important for the people.","選舉對國民來說很重要。"],
["最終|さいしゅう","N","last; final","最終；最後","最終のバスは十時に出ます。","さいしゅうの バスは じゅうじに でます。","The last bus leaves at ten.","末班公車十點發車。"],
["最大|さいだい","N","largest; maximum","最大","これは日本で最大の湖です。","これは にほんで さいだいの みずうみです。","This is the largest lake in Japan.","這是日本最大的湖。"],
["裁判|さいばん","N","trial; court case","審判；訴訟","その事件の裁判は来月始まります。","その じけんの さいばんは らいげつ はじまります。","The trial for that case starts next month.","那起案件的審判下個月開始。"],
["作業|さぎょう","N","work; task; (suru) to work","作業；工作","この作業は三時間かかります。","この さぎょうは さんじかん かかります。","This task takes three hours.","這項工作需要三個小時。"],
["作品|さくひん","N","work (of art or literature)","作品","美術館で有名な作品を見ました。","びじゅつかんで ゆうめいな さくひんを みました。","I saw a famous work at the art museum.","我在美術館看了有名的作品。"],
["三月|さんがつ","N","March","三月","三月に学校を卒業します。","さんがつに がっこうを そつぎょうします。","I will graduate from school in March.","我三月從學校畢業。"],
["参加|さんか","N","participation; (suru) to participate, to attend","參加","明日の会議に参加しますか。","あしたの かいぎに さんかしますか。","Will you attend tomorrow's meeting?","你會參加明天的會議嗎？"],
];
let cached=null;
function prepare(){
 if(cached)return cached;
 const sel=require('./v190-selection.js').prepare();
 const eff=require('./v170-effective-entries.js');
 const reserveText=new Map(eff.prepare().replacements.map(r=>[r.id,r]));
 const byKey=new Map(ROWS.map(r=>[r[0],r]));
 if(byKey.size!==ROWS.length)throw new Error('Duplicate draft row');
 const drafts=[];
 for(const s of sel.selected){
  if(s.origin==='V170_RESERVE'){
   const r=reserveText.get(s.replacementId);
   drafts.push(Object.freeze({order:s.order,entryId:s.entryId,headword:s.headword,kana:s.kana,romaji:eff.romaji(s.kana),pos:RESERVE_POS[s.headword],
    proposedLevel:s.proposedLevel,meanings:Object.freeze({en:r.meanings.en,'zh-TW':r.meanings['zh-TW']}),
    example:Object.freeze({japanese:r.coreExampleJapanese,kana:r.coreExampleKana,en:r.coreExampleTranslations.en,'zh-TW':r.coreExampleTranslations['zh-TW']}),
    draftSource:'V170_ACCEPTED_DRAFT ('+s.replacementId+')',aiDrafted:true}));
   continue;
  }
  const r=byKey.get(s.headword+'|'+s.kana);
  if(!r)continue; // not drafted yet
  drafts.push(Object.freeze({order:s.order,entryId:s.entryId,headword:s.headword,kana:s.kana,romaji:eff.romaji(s.kana),pos:r[1],proposedLevel:s.proposedLevel,
   meanings:Object.freeze({en:r[2],'zh-TW':r[3]}),example:Object.freeze({japanese:r[4],kana:r[5],en:r[6],'zh-TW':r[7]}),draftSource:'V190_CLAUDE_DRAFT',aiDrafted:true}));
 }
 const selectedKeys=new Set(sel.selected.map(s=>s.headword+'|'+s.kana));
 for(const k of byKey.keys())if(!selectedKeys.has(k))throw new Error('Draft for a word that is not selected: '+k);
 cached=Object.freeze({schema:SCHEMA,draftedCount:drafts.length,target:sel.target,drafts:Object.freeze(drafts.sort((a,b)=>a.order-b.order)),learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,prepare});
