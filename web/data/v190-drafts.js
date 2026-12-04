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
