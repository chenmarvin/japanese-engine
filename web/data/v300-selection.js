'use strict';
// v3.00 F30-004 — selection of the v3.00 everyday words from the spec2 rows of Source006 (OD-5 a: judge every candidate, no
// cap; AC-F30-004-01..02). Candidates: the unused Source006 rows (v220-candidates.js `unused`) that carry spec2 but neither
// spec1 nor gai1, in Source006 order: 1,621 rows (the v2.90 source study, docs/studies/v290-vocabulary-source-options.md),
// re-screened against the live Master V000001–V006412 (spelling, same JMdict entry, kana-written word), which removes 2
// (憎い V000455, 幼子 V001778), leaving 1,619. No earlier owner sheet names any selected word. Claude (Opus 5.5) judged all of
// them in order on 2026-12-18 with the v2.20 codes, and every S5 / S4 / S3 is selected. Each row is [JMdict entry ID,
// Source006 spelling, code]; a candidate with no row has code H.
//   S5 / S4 / S3  select, with the proposed level (N5/N4 = basic word missing from Master; N3 = expansion word)
//   H  above N3 or not an everyday learner word (default)    J  journalese / institutional    P  proper noun or place
//   D  dated (or offensive)    C  transparent compound or derived form    N  numeral, counter or unit
//   M  same word as an existing Master word    X  other (affix, fragment, grammar phrase, letter or symbol, variant)
// The v2.70–v2.90 precedents apply (language names, -人, -家, cuisine compounds are C; grammar phrases are X). School-grammar
// terms are judged as other words are (AC-F30-004-02): 主語, 母音 and 部首 are selected, as useful to a learner of Japanese.
// The v2.60 source-study codes of the 157 sampled rows are kept as studyCode; this judgement agrees with every study S3.
// Levels and codes are AI judgements for the owner to confirm on the review sheets. Nothing here is learner-facing.
const SCHEMA='V300-SELECTION-1',LAST_MASTER='V006412',SOURCE_ROWS=1621,CANDIDATES=1619;
const REASONS=require('./v270-selection.js').REASONS;
// OD-6 policy (from v2.20 OD-3): a uk pick takes its kana headword; ateji or rare kanji are kept for search only.
const SEARCH_ONLY=Object.freeze({
 '2762810':'然うしたら is a rare kanji spelling; そうしたら is written in kana'});
const LEVEL_TEXT=Object.freeze({N3:'N3 (provisional)',N4:'N4 gap (provisional): basic word missing from Master',N5:'N5 gap (provisional): basic word missing from Master'});
const JUDGEMENTS=Object.freeze([
 ["1191610","夏物","S3"],["1233100","魚屋","S3"],["1246080","空欄","S3"],["1348400","小石","S3"],["1358300","食べ過ぎる","C"],["1398710","双眼鏡","S3"],
 ["1446140","冬物","S3"],["1529420","夢にも","S3"],["1327360","手荷物","S3"],["1352540","上り坂","S3"],["1357120","錠剤","S3"],["1364210","真冬","S3"],
 ["1464780","日本刀","C"],["1527300","未完成","C"],["1604650","見慣れる","S3"],["1200600","懐中電灯","S3"],["1342560","初める","X"],["1391840","線香","S3"],
 ["1509330","壁紙","S3"],["1187790","仮装","S3"],["1243150","金髪","S3"],["1333110","習字","S3"],["1360660","心遣い","S3"],["1401350","相棒","S3"],
 ["1409020","駄菓子","S3"],["1449650","糖分","S3"],["1515210","母方","S3"],["1534570","木陰","S3"],["1539260","優柔不断","S3"],["1584760","盲","D"],
 ["1206460","革靴","S3"],["1262590","厳禁","S3"],["1302750","山奥","S3"],["1348470","小銭","S3"],["1445340","土砂降り","S3"],["1453860","洞窟","S3"],
 ["1486130","微熱","S3"],["1569910","瞑想","S3"],["1597060","竜巻","S3"],["1628100","沼田","P"],["1236760","恐怖症","S3"],["1408310","太字","S3"],
 ["1414330","大昔","S3"],["1421000","地球儀","S3"],["1475370","白米","S3"],["1217160","眼科医","C"],["1257090","圏外","S3"],["1317650","自己紹介","S4"],
 ["1475240","白身","S3"],["1514430","歩道橋","S3"],["1583660","肌寒い","S3"],["1589650","飼い犬","C"],["1598160","釣り銭","S3"],["1306670","司書","S3"],
 ["1414390","大掃除","S3"],["1423580","中華人民共和国","P"],["1428520","朝晩","S3"],["1432140","鎮痛剤","S3"],["1489170","氷点下","S3"],["1516350","抱き合う","S3"],
 ["1204620","街灯","S3"],["1260020","見分ける","S3"],["1382910","積み重ねる","S3"],["1402430","走り回る","S3"],["1450430","逃す","S3"],["1456320","読み返す","S3"],
 ["1495020","不眠症","S3"],["1171910","雨雲","S3"],["1299690","皿洗い","S3"],["1364880","神風","X"],["1451080","働き者","S3"],["1464080","日傘","S3"],
 ["1488730","標準語","S3"],["1500380","副業","S3"],["1503300","分割払い","S3"],["1525220","抹茶","S3"],["1552200","流れ星","S3"],["1590220","飾り付け","S3"],
 ["1357380","植木鉢","S3"],["1370700","吹き飛ぶ","S3"],["1371410","水玉","S3"],["1371680","水浸し","S3"],["1492190","不健康","S3"],["1586230","秋晴れ","S3"],
 ["1595740","滑り台","S3"],["1236840","挟まる","S3"],["1410670","怠け者","S3"],["1444140","吐き出す","S3"],["1445390","土人","D"],["1483140","彼氏","S3"],
 ["1505800","聞き取る","S3"],["1583300","鼻血","S3"],["1595820","擦り傷","S3"],["1226550","詰め込む","S3"],["1252760","軽食","S3"],["1607660","音痴","S3"],
 ["1260480","遣唐使","P"],["1310570","枝豆","S3"],["1360070","寝苦しい","S3"],["1473520","梅酒","S3"],["1579530","私事","X"],["1600800","肌触り","S3"],
 ["1325420","主語","S3"],["1351710","詔書","D"],["1376410","星占い","S3"],["1497700","父方","S3"],["1202920","開封","S3"],["1222390","気晴らし","S3"],
 ["1318250","自体","S3"],["1414120","大笑い","S3"],["1507870","平方メートル","N"],["1348150","小皿","S3"],["1352770","上回る","S3"],["1373650","澄ます","S3"],
 ["1392030","船酔い","S3"],["1419900","暖炉","S3"],["1463540","肉屋","S3"],["1524260","魔法瓶","D"],["1180990","横幅","S3"],["1344430","助け合う","S3"],
 ["1378560","生き残る","S3"],["1515020","母音","S3"],["1499400","部首","S3"],["1510520","偏食","S3"],["1246720","靴屋","S3"],["1402710","送り返す","S3"],
 ["1476230","麦茶","S3"],["1479400","半熟","S3"],["1596900","筍","S3"],["1194210","火鉢","D"],["1210870","勘弁","S3"],["1224180","騎兵","D"],
 ["1350710","焦がす","S3"],["1426410","昼飯","S3"],["1459840","縄跳び","S3"],["1550530","裏道","S3"],["1346450","召す","X"],["1578490","古文","S3"],
 ["1116000","プレ","X"],["1122440","ホット","S3"],["1133900","メモリーカード","S3"],["1169910","飲酒運転","S3"],["1188730","何歳","S5"],["1215920","関西弁","S3"],
 ["1230370","給料日","S3"],["1341490","準","X"],["1432470","追加料金","S3"],["1432870","通じて","X"],["1484450","被災者","J"],["1582640","難い","X"],
 ["1584985","揺する","S3"],["1598660","梳かす","S3"],["1655110","予告編","S3"],["1731210","必須条件","C"],["1841670","白熊","S3"],["1923480","キャラ","S3"],
 ["1929940","日本国民","C"],["1936030","作業員","S3"],["1942860","直行便","S3"],["2002460","取り方","C"],["2011430","色とりどり","S3"],["2012800","背もたれ","S3"],
 ["2027290","マナーモード","S3"],["2028280","鍋料理","C"],["2055490","厚労省","J"],["2074740","ポップコーン","S3"],["2077500","大学院生","C"],["2083580","認知症","S3"],
 ["2100780","電気通信","J"],["2119310","本来なら","X"],["2119430","平均的","S3"],["2132260","グローバル化","C"],["2133810","かと言って","S3"],["2142900","体調不良","S3"],["2159250","ウェブログ","D"],
 ["2173520","然らば","D"],["2594200","Ｗ","X"],["2607850","まだまだこれから","X"],["2613080","いっその事","S3"],["2643770","精神科医","C"],["2695630","これから先","X"],
 ["2727750","ブー","X"],["2729610","此れこそ","X"],["2740510","関西人","C"],["2746830","豪","P"],["2757620","っちゅう","X"],["2762810","然うしたら","S3"],
 ["2805740","いつになったら","X"],["2806180","かりゆしウェア","X"],["2825981","だろうに","X"],["2826021","毎日のように","X"],["2841372","後々","S3"],["2851200","初期費用","C"],
 ["2851269","新築マンション","C"],["2851535","レギュラー出演","C"],["2851540","これを機に","X"],["2851640","高級ホテル","C"],["2851682","受講料","C"],["2851756","多し","D"],
 ["2852995","配送先","S3"],["2853395","同時期","C"],["2854977","お葬式","M"],["2854985","初心者向け","C"],["2856955","決勝トーナメント","C"],["2857188","迷惑行為","C"],
 ["2859247","お試しあれ","X"],["2861339","ドドン","X"],["2869620","気持ちがいい","C"],["2870459","だったりして","X"],["2870837","んす","X"],["2871314","リピ","X"],
 ["2872209","住民参加","J"],["2872579","はっはっ","X"],["2872937","運転中","C"],["2873071","ヤード","N"],["2873298","へっ","X"],["2873523","だとすると","X"],
 ["2873538","ミルキー","X"]
]);
const norm=s=>String(s).normalize('NFKC').trim();
const hira=s=>norm(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
let candCache=null;
// The spec2 candidates, re-screened against Master V000001–V006412 (AC-F30-004-01).
function candidates(){
 if(candCache)return candCache;
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
 const spell=new Map(),kanaWritten=new Map();
 for(const e of master){for(const s of [e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])])spell.set(norm(s),e.id);
  if(/^[ぁ-ゟ゠-ヿー]+$/.test(e.japanese))kanaWritten.set(hira(e.japanese),e.id);}
 const entrySpellings=new Map();for(const r of require('./v190-source-snapshot-006.js').records())(entrySpellings.get(r.entryId)||entrySpellings.set(r.entryId,[]).get(r.entryId)).push(r);
 const study=new Map(require('./v260-source-study.js').prepare().items.map(i=>[i.entryId+'|'+i.japanese,i.code]));
 const rows=require('./v220-candidates.js').prepare().unused.filter(c=>c.priority.includes('spec2')&&!c.priority.includes('spec1')&&!c.priority.includes('gai1'));
 if(rows.length!==SOURCE_ROWS)throw new Error('Expected '+SOURCE_ROWS+' spec2 rows, found '+rows.length);
 const removed=[],kept=[];
 for(const c of rows){
  const m=spell.get(norm(c.japanese))||(entrySpellings.get(c.entryId)||[]).map(p=>spell.get(norm(p.japanese))).find(Boolean)||(c.usuallyKana&&kanaWritten.get(hira(c.kana)));
  if(m)removed.push(Object.freeze({japanese:c.japanese,masterId:m}));
  else{const s=study.get(c.entryId+'|'+c.japanese);kept.push(Object.freeze({...c,order:kept.length+1,study:s?Object.freeze({code:s}):null}));}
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
 const judged=byOrder.map(c=>({c,code:coded.get(c.order)||'H'}));
 const picks=[],skipped=[];
 for(const {c,code} of judged){
  if(!/^S/.test(code)){skipped.push(Object.freeze({candidateOrder:c.order,entryId:c.entryId,headword:c.japanese,code,reason:REASONS[code],
   studyCode:c.study?c.study.code:null}));continue;}
  const kanaHead=c.usuallyKana,hidden=kanaHead&&SEARCH_ONLY[c.entryId],level='N'+code[1];
  const kana=c.kana.replace(/・/g,''),headword=kanaHead?kana:c.japanese;
  if(spell.has(headword)||spell.has(c.japanese))throw new Error(c.japanese+' is Master '+(spell.get(headword)||spell.get(c.japanese)));
  picks.push(Object.freeze({order:picks.length+1,candidateOrder:c.order,entryId:c.entryId,headword,kana,sourceSpelling:c.japanese,
   alternateSpelling:kanaHead&&!hidden?c.japanese:null,searchSpelling:hidden?c.japanese:null,
   headwordRule:kanaHead?'KANA_HEADWORD_OD3':'SOURCE006',headwordNote:hidden?hidden+': kept for search only':null,
   proposedLevel:level,levelReason:LEVEL_TEXT[level]+'; JMdict '+c.priority.filter(p=>/^(spec|gai|news)/.test(p)).join(', ')+'; Claude judgement',
   studyCode:c.study?c.study.code:null,changedFromStudy:!!(c.study&&c.study.code!==code),rank:c.position,pos:c.pos,aiJudgement:true}));
 }
 for(const id of Object.keys(SEARCH_ONLY))if(!picks.some(p=>p.entryId===id&&p.headwordRule==='KANA_HEADWORD_OD3'))throw new Error('Search-only rule for an entry that is not a uk pick: '+id);
 const keys=new Set();for(const p of picks){const k=p.headword+'|'+p.kana;if(keys.has(k))throw new Error('Two picks share headword and kana: '+k);keys.add(k);}
 if(byOrder.length!==CANDIDATES)throw new Error('Expected '+CANDIDATES+' candidates, found '+byOrder.length);
 const count=(xs,f)=>xs.reduce((m,x)=>(m[f(x)]=(m[f(x)]||0)+1,m),{});
 cached=Object.freeze({schema:SCHEMA,target:null,lastMaster:LAST_MASTER,sourceRows:SOURCE_ROWS,candidateCount:byOrder.length,judgedCount:judged.length,explicitCount:coded.size,
  selectedCount:picks.length,yield:Math.round(1000*picks.length/judged.length)/10,levels:Object.freeze(count(picks,p=>p.proposedLevel)),headwordRules:Object.freeze(count(picks,p=>p.headwordRule)),
  selected:Object.freeze(picks),skipped:Object.freeze(skipped),skipCounts:Object.freeze(count(skipped,s=>s.code)),
  reviewPerformed:false,promotionAllowed:false,learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,SOURCE_ROWS,CANDIDATES,LAST_MASTER,REASONS,SEARCH_ONLY,JUDGEMENTS,candidates,prepare});
