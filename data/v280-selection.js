'use strict';
// v2.80 F28-005 — selection of the v2.80 everyday words (OD-5: 150), the last spec1 ∪ gai1 batch (AC-F28-005-01..02).
// Candidates: the v2.70 candidate order (v270-candidates.js) after the last v2.70 judged position (2,259), that is the
// 2,534 unjudged spec1 ∪ gai1 candidates, re-screened against the live Master V000001–V005994 (spelling, same JMdict entry,
// kana-written word). No earlier owner decision names any of them. Claude (Opus 5.5) judged them in order on 2026-12-16 with
// the v2.20 codes until 150 were selected (at candidate 3,453). Each row is [JMdict entry ID, Source006 spelling, code];
// a candidate before the last judged one with no row has code H.
//   S5 / S4 / S3  select, with the proposed level (N5/N4 = basic word missing from Master; N3 = expansion word)
//   H  above N3 or not an everyday learner word (default)    J  journalese / institutional    P  proper noun or place
//   D  dated    C  transparent compound or derived form    N  numeral or counter
//   M  same word as an existing Master word    X  other (affix, fragment, grammar phrase, letter or symbol, variant)
// Country names stay P, as in Master (アメリカ is the only one); ヨーロッパ is selected beside Master's アジア and アフリカ.
// Levels and codes are AI judgements for the owner to confirm on the review sheets. Nothing here is learner-facing.
const SCHEMA='V280-SELECTION-1',TARGET=150,LAST_MASTER='V005994',AFTER=2259;
const REASONS=require('./v270-selection.js').REASONS;
// OD-6 policy (from v2.20 OD-3): a uk pick takes its kana headword; ateji kanji are kept for search only.
const SEARCH_ONLY=Object.freeze({'1137570':'欧羅巴 is ateji; ヨーロッパ is written in katakana'});
const LEVEL_TEXT=Object.freeze({N3:'N3 (provisional)',N4:'N4 gap (provisional): basic word missing from Master',N5:'N5 gap (provisional): basic word missing from Master'});
const JUDGEMENTS=Object.freeze([
 ["1097390","バーミンガム","P"],["1098270","巴格達","P"],["1098420","バスク","P"],["1098540","バスルーム","S3"],["1098660","バタバタ","S3"],["1098770","バックアップ","S3"],
 ["1099210","バッテリー","S3"],["1099260","バッハ","P"],["1099390","バドミントン","S3"],["1099480","バニラ","S3"],["1099600","バラエティ","S3"],["1099900","バルコニー","S3"],
 ["1099910","バルセロナ","P"],["1100020","バレンタインデー","S3"],["1100140","晩香波","P"],["1100160","曼谷","P"],["1100240","バンド","S3"],["1100390","パーカー","S3"],
 ["1100410","パーキング","S3"],["1100850","パートナー","S3"],["1100930","パーマ","S3"],["1101370","巴基斯担","P"],["1101400","パサパサ","S3"],["1101440","パス","S3"],
 ["1101460","パスタ","S3"],["1101520","パスワード","S3"],["1101530","パズル","S3"],["1101700","パック","S3"],["1101710","パッケージ","S3"],["1102040","巴奈馬","P"],
 ["1102060","パニック","S3"],["1102150","パパイヤ","S3"],["1102740","巴里","P"],["1102920","パレード","S3"],["1102940","パレスチナ","P"],["1103540","ヒーター","S3"],
 ["1103600","ヒール","S3"],["1103620","ヒーロー","S3"],["1103970","ヒマラヤ","P"],["1104280","ヒンドゥー","P"],["1104690","ビクター","P"],["1104710","ビクトリア","P"],
 ["1105960","ビュッフェ","S3"],["1106260","ピーナッツ","S3"],["1106340","ピーマン","S3"],["1106350","ピアジェ","P"],["1106360","ピアス","S3"],["1106390","ピアニスト","S3"],
 ["1106430","ピカソ","P"],["1106950","ピラフ","S3"],["1106960","ピラミッド","S3"],["1107200","ピンセット","S3"],["1107220","ピンチ","S3"],["1107800","ファイル","S3"],
 ["1108150","ファストフード","S3"],["1108370","ファミリー","S3"],["1108730","ファンデーション","S3"],["1109240","フィラデルフィア","P"],["1109290","比律賓","P"],["1109330","フィルター","S3"],
 ["1109460","芬蘭","P"],["1109820","フェスティバル","S3"],["1109980","フェリー","S3"],["1110080","フェンス","S3"],["1110230","フォード","P"],["1110290","フォーマル","S3"],
 ["1111060","フライト","S3"],["1111140","フライドチキン","S3"],["1111520","フランクフルト","P"],["1111580","フランスパン","S3"],["1111640","フリー","S3"],["1111760","フリーズ","S3"],
 ["1111810","フリーター","S3"],["1111900","フリーマーケット","S3"],["1112100","フルート","S3"],["1112290","フレーズ","S3"],["1112610","フレンドリー","S3"],["1112710","フローリング","S3"],
 ["1112730","フロア","S3"],["1113130","ブーツ","S3"],["1113570","ブラインド","S3"],["1113720","ブラジャー","S3"],["1113730","伯剌西爾","P"],["1113770","ブラチスラバ","P"],
 ["1114090","ブランド","S3"],["1114220","ブリスベン","P"],["1114230","ブリタニア","P"],["1114280","ブリュッセル","P"],["1114500","勃牙利","P"],["1114760","ブレザー","S3"],
 ["1114800","ブレスレット","S3"],["1114810","プレゼンテーション","S3"],["1114830","ブレンド","S3"],["1115010","ブロック","S3"],["1115410","プライバシー","S3"],["1115430","プライベート","S3"],
 ["1115860","プラネタリウム","S3"],["1115870","プラハ","P"],["1116190","プリン","S3"],["1116860","プレッシャー","S3"],["1116900","プレトリア","P"],["1117200","プロジェクター","S3"],
 ["1117210","プロジェクト","S3"],["1117820","プロフィール","S3"],["1118150","ヘアスタイル","S3"],["1118490","ヘッドホン","S3"],["1118830","ヘルシー","S3"],["1118840","ヘルシンキ","P"],
 ["1118920","ヘルツェゴビナ","P"],["1118940","ヘルパー","S3"],["1119000","ヘルメット","S3"],["1119120","ベーカリー","S3"],["1119160","ベーコン","S3"],["1119200","ベージュ","S3"],
 ["1119320","ベートーヴェン","P"],["1119410","ベイルート","P"],["1119430","ベオグラード","P"],["1119560","ベストセラー","S3"],["1119840","ベビーカー","S3"],["1119860","ベビーシッター","S3"],
 ["1120030","白耳義","P"],["1120100","ベルファスト","P"],["1120690","ペア","S3"],["1121320","秘露","P"],["1121410","ペンギン","S3"],["1121460","ペンシルベニア","P"],
 ["1121850","ホームシック","S3"],["1121880","ホームステイ","S3"],["1122080","ホームラン","S3"],["1122660","ホノルル","P"],["1122810","ホラー","S3"],["1123540","ボウリング","S3"],
 ["1123800","ボクシング","S3"],["1123840","ボス","S3"],["1123850","ボストン","P"],["1123860","ボスニア","P"],["1123970","ボツワナ","P"],["1124170","ボトル","S3"],
 ["1124300","ボランティア","S3"],["1124650","ポーズ","S3"],["1124860","ポイント","S3"],["1125070","ポジティブ","S3"],["1125400","ポテト","S3"],["1125420","ポテトチップス","S3"],
 ["1125470","ポニーテール","S3"],["1125490","ポピュラー","S3"],["1125840","ポリネシア","P"],["1125940","葡萄牙","P"],["1126070","マーカー","S3"],["1126090","マーガリン","S3"],
 ["1126570","マイアミ","P"],["1126580","マイカー","S3"],["1127030","マイペース","S3"],["1127040","マイホーム","S3"],["1127140","マウス","S3"],["1127500","マケドニア","P"],
 ["1127510","マサチューセッツ","P"],["1127680","マジ","S3"],["1127700","マジック","S3"],["1127890","マスコット","S3"],["1128310","マッキントッシュ","P"],["1128360","マッサージ","S3"],
 ["1128400","マッシュルーム","S3"],["1128480","マット","S3"],["1128490","マットレス","S3"],["1128530","マップ","S3"],["1128780","マニキュア","S3"],["1128870","マニュアル","S3"],
 ["1128910","馬尼剌","P"],["1129900","馬来西亜","P"],["1130100","マンチェスター","P"],["1130460","ミキサー","S3"],["1130510","ミクロネシア","P"],["1130610","ミシガン","P"],
 ["1130740","ミステリー","S3"],["1131360","ミニスカート","S3"],["1131520","ミネソタ","P"],["1131540","ミネラル","S3"],["1131610","ミャンマー","P"],["1131630","ミュージカル","S3"],
 ["1131670","ミュージシャン","S3"],["1131740","ミュンヘン","P"],["1131960","ミルウォーキー","P"],["1132460","メイク","S3"],["1132680","メイン","S3"],["1133090","墨西哥","P"],
 ["1133500","メダル","S3"],["1134030","メリット","S3"],["1134130","メルボルン","P"],["1134190","メロン","S3"],["1134260","メンタル","S3"],["1134430","メンフィス","P"],
 ["1134600","モーツァルト","P"],["1134640","モーニング","S3"],["1134770","モール","S3"],["1134830","モザンビーク","P"],["1134920","莫斯科","P"],["1135110","モットー","S3"],
 ["1135430","モニター","S3"],["1135680","モノレール","S3"],["1135960","モルドバ","P"],["1135990","摩洛哥","P"],["1136130","モンタナ","P"],["1136150","モンテカルロ","P"],
 ["1136560","ユーゴ","P"],["1136570","ユーゴスラビア","P"],["1136600","ユーザー","S3"],["1137070","ユタ","P"],["1137080","猶太","P"],["1137120","ユニーク","S3"],
 ["1137430","ユニフォーム","S3"],["1137490","ヨガ","S3"],["1137500","ヨーク","P"],["1137520","ヨーグルト","S3"],["1137570","欧羅巴","S4"],["1137660","ヨルダン","P"],
 ["1137760","ライオン","S3"],["1138130","ライバル","S3"],["1138270","ライブ","S3"],["1138390","ライン","S3"],["1138610","羅宇","P"],["1139140","ラッキー","S3"],
 ["1139250","ラップ","S3"],["1139310","ラテンアメリカ","P"],["1139370","ラトビア","P"],["1139540","ラフマニノフ","P"],["1139720","ラベル","S3"],["1139950","ランキング","S3"]]);
const norm=s=>String(s).normalize('NFKC').trim();
const hira=s=>norm(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
let candCache=null;
// The unjudged candidates, re-screened against Master V000001–V005994 (AC-F28-005-01).
function candidates(){
 if(candCache)return candCache;
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
 const spell=new Map(),kanaWritten=new Map();
 for(const e of master){for(const s of [e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])])spell.set(norm(s),e.id);
  if(/^[ぁ-ゟ゠-ヿー]+$/.test(e.japanese))kanaWritten.set(hira(e.japanese),e.id);}
 const entrySpellings=new Map();for(const r of require('./v190-source-snapshot-006.js').records())(entrySpellings.get(r.entryId)||entrySpellings.set(r.entryId,[]).get(r.entryId)).push(r);
 const removed=[],kept=[];
 for(const c of require('./v270-candidates.js').prepare().candidates.filter(c=>c.order>AFTER)){
  const m=spell.get(norm(c.japanese))||(entrySpellings.get(c.entryId)||[]).map(p=>spell.get(norm(p.japanese))).find(Boolean)||(c.usuallyKana&&kanaWritten.get(hira(c.kana)));
  (m?removed:kept).push(m?{order:c.order,japanese:c.japanese,masterId:m}:c);
 }
 candCache=Object.freeze({candidates:Object.freeze(kept),removed:Object.freeze(removed)});
 return candCache;
}
let cached=null;
function prepare(){
 if(cached)return cached;
 const byOrder=candidates().candidates,spell=new Map();
 for(const e of require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER))for(const s of [e.japanese,...(e.alsoWritten||[])])spell.set(s,e.id);
 const coded=new Map();
 for(const [entryId,japanese,code] of JUDGEMENTS){
  const c=byOrder.find(x=>x.entryId===entryId&&x.japanese===japanese);
  if(!c)throw new Error('Judgement no longer matches a candidate: '+entryId+' '+japanese);
  if(!/^(S[345]|[HJPDCNMX])$/.test(code))throw new Error('Invalid code '+code+' for '+japanese);
  if(coded.has(c.order))throw new Error('Duplicate judgement '+japanese);
  coded.set(c.order,code);
 }
 const lastJudged=Math.max(...coded.keys()),judged=byOrder.filter(c=>c.order<=lastJudged).map(c=>({c,code:coded.get(c.order)||'H'}));
 const picks=[],skipped=[];
 for(const {c,code} of judged){
  if(!/^S/.test(code)){skipped.push(Object.freeze({candidateOrder:c.order,entryId:c.entryId,headword:c.japanese,code,reason:REASONS[code],
   studyCode:c.study?c.study.code:null}));continue;}
  const kanaHead=c.usuallyKana,hidden=kanaHead&&SEARCH_ONLY[c.entryId],level='N'+code[1];
  const headword=kanaHead?c.kana:c.japanese;
  if(spell.has(headword)||spell.has(c.japanese))throw new Error(c.japanese+' is Master '+(spell.get(headword)||spell.get(c.japanese)));
  picks.push(Object.freeze({order:picks.length+1,candidateOrder:c.order,entryId:c.entryId,headword,kana:c.kana,sourceSpelling:c.japanese,
   alternateSpelling:kanaHead&&!hidden?c.japanese:null,searchSpelling:hidden?c.japanese:null,
   headwordRule:kanaHead?'KANA_HEADWORD_OD3':'SOURCE006',headwordNote:hidden?hidden+': kept for search only':null,
   proposedLevel:level,levelReason:LEVEL_TEXT[level]+'; JMdict '+c.priority.filter(p=>/^(spec|gai|news)/.test(p)).join(', ')+'; Claude judgement',
   studyCode:c.study?c.study.code:null,changedFromStudy:!!(c.study&&c.study.code!==code),rank:c.position,pos:c.pos,aiJudgement:true}));
 }
 for(const id of Object.keys(SEARCH_ONLY))if(!picks.some(p=>p.entryId===id&&p.headwordRule==='KANA_HEADWORD_OD3'))throw new Error('Search-only rule for an entry that is not a uk pick: '+id);
 const keys=new Set();for(const p of picks){const k=p.headword+'|'+p.kana;if(keys.has(k))throw new Error('Two picks share headword and kana: '+k);keys.add(k);}
 if(picks.length!==TARGET)throw new Error('Selection must hold '+TARGET+' picks, has '+picks.length);
 const count=(xs,f)=>xs.reduce((m,x)=>(m[f(x)]=(m[f(x)]||0)+1,m),{});
 cached=Object.freeze({schema:SCHEMA,target:TARGET,lastMaster:LAST_MASTER,candidateCount:byOrder.length,lastJudged,judgedCount:judged.length,explicitCount:coded.size,
  selectedCount:picks.length,shortfall:0,levels:Object.freeze(count(picks,p=>p.proposedLevel)),headwordRules:Object.freeze(count(picks,p=>p.headwordRule)),
  selected:Object.freeze(picks),skipped:Object.freeze(skipped),skipCounts:Object.freeze(count(skipped,s=>s.code)),
  reviewPerformed:false,promotionAllowed:false,learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,TARGET,LAST_MASTER,AFTER,REASONS,SEARCH_ONLY,JUDGEMENTS,candidates,prepare});
