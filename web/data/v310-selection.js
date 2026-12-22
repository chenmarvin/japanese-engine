'use strict';
// v3.10 F31-005 — selection of the v3.10 everyday words from the news1-only rows of Source006 (OD-4 a: judge every
// candidate; AC-F31-005-01..02). Candidates: v310-candidates.js (3,241 rows; 6 removed as Master words, 83 screened by rule,
// 3,152 to judge). Claude (Opus 5.5) judged all 3,152 in order on 2026-12-22 with the v2.70–v3.00 codes, and scanned the 83
// screened rows: 人気者, 説明書 and 婚約者 are everyday words the rules caught, so they are rescued (RESCUED). Each row is
// [JMdict entry ID, Source006 spelling, code]; a candidate with no row has code H.
//   S5 / S4 / S3  select, with the proposed level (N5/N4 = basic word missing from Master; N3 = expansion word)
//   H  above N3 or not an everyday learner word (default)    J  journalese / institutional    P  proper noun or place
//   D  dated (or offensive)    C  transparent compound or derived form    N  numeral, counter or unit
//   M  same word as an existing Master word    X  other (affix, fragment, grammar phrase, letter or symbol, variant)
// The v2.70–v3.00 precedents apply. C is applied strictly here: compounds whose meaning is the sum of two words a learner
// already has (坂道, 星空, 北口, 国語辞典, 平均点) and -さ／-声 derivatives are not selected, as in v3.00 (食べ過ぎる, 日本刀).
// news1 marks newspaper frequency, so most rows are journalese, institutional or technical (H/J by default); the rows
// selected are words of ordinary life that happen to be frequent in news text. 通信販売 is left as a variant (X) of the
// selected 通販. 手取り is H: the Source006 row is the sumo reading てとり (a skilled wrestler), not てどり
// "take-home pay". Levels and codes are AI judgements for the owner to confirm on the review sheets. Nothing here is
// learner-facing; promotion from V006558 needs the owner's authorization (AC-F31-005-03).
const SCHEMA='V310-SELECTION-1',LAST_MASTER='V006557',SOURCE_ROWS=3241;
const REASONS=require('./v270-selection.js').REASONS;
// OD-6 policy (from v2.20 OD-3): a uk pick takes its kana headword; ateji or rare kanji are kept for search only (none here).
const SEARCH_ONLY=Object.freeze({});
const LEVEL_TEXT=Object.freeze({N3:'N3 (provisional)',N4:'N4 gap (provisional): basic word missing from Master',N5:'N5 gap (provisional): basic word missing from Master'});
const JUDGEMENTS=Object.freeze([
 ["1202580","開館","C"],["1257260","嫌がらせ","S3"],["1257900","検索","S3"],["1327840","手助け","S3"],["1330830","収納","S3"],["1361170","振り回す","S3"],
 ["1364600","神経質","S3"],["1396850","祖父母","S3"],["1402870","送料","S3"],["1435590","定時","H"],["1443670","電動","H"],["1454110","道のり","S3"],
 ["1467370","妊婦","S3"],["1469690","粘り強い","S3"],["1531440","名曲","C"],["1541200","有給","S3"],["1583920","別人","S3"],["1585150","両足","S3"],
 ["1586070","相性","S3"],["1589720","飼い主","S3"],["1605220","持ち込み","S3"],["1658400","持ち家","C"],["1720370","新品","S3"],["1169900","飲酒","H"],
 ["1202530","開演","C"],["1202550","開花","S3"],["1220350","既婚","S3"],["1233120","魚介類","S3"],["1299180","殺虫剤","C"],["1315220","字幕","S3"],
 ["1318480","自動販売機","S4"],["1323180","車線","S3"],["1328240","手動","H"],["1334390","充電","S3"],["1349760","昇給","H"],["1357710","色合い","S3"],
 ["1360670","心構え","S3"],["1364060","真正面","S3"],["1418380","探偵","S3"],["1419850","暖冬","C"],["1433400","通信販売","X"],["1441720","点滴","S3"],
 ["1442130","伝染病","H"],["1465260","乳製品","S3"],["1473120","配送","S3"],["1507040","平泳ぎ","S3"],["1531390","名画","C"],["1534290","盲導犬","S3"],
 ["1589850","係員","S3"],["1613240","安心感","C"],["1645890","責任感","C"],["1698120","冬場","H"],["1791760","入れ替え","S3"],["1827050","農作物","S3"],
 ["1836050","休館","S3"],["1914670","要は","S3"],["1150640","愛犬","S3"],["1177120","炎上","S3"],["1183160","恩師","S3"],["1190470","加熱","S3"],
 ["1192320","家庭教師","S3"],["1205530","核家族","S3"],["1215160","還暦","S3"],["1230930","旧姓","S3"],["1241840","筋力","C"],["1245860","空調","H"],
 ["1255150","血液型","S3"],["1259860","見知らぬ","S3"],["1269980","後日","S3"],["1272320","交通機関","S3"],["1285490","豪雨","S3"],["1294210","最短","C"],
 ["1311580","紙袋","S3"],["1323110","車検","H"],["1327830","手書き","S3"],["1328210","手渡す","S3"],["1348440","小説家","C"],["1355440","乗務員","H"],
 ["1365870","辛うじて","S3"],["1370370","図鑑","S3"],["1404810","足腰","S3"],["1408720","打ち切る","S3"],["1422030","遅延","S3"],["1444120","吐き気","S3"],
 ["1444650","渡り鳥","S3"],["1477450","発酵","S3"],["1536650","夜勤","S3"],["1585290","老舗","S3"],["1614150","完売","S3"],["1624810","風味","S3"],
 ["1654110","社会科","S3"],["1698800","手取り","H"],["1948590","量販店","H"],["2773910","今ひとつ","S3"],["1002640","お返し","S3"],["1152280","悪天候","C"],
 ["1153700","安らぎ","S3"],["1194900","花粉症","S3"],["1200990","改装","S3"],["1230340","給油","S3"],["1244760","駆け込み","S3"],["1281720","行き先","S3"],
 ["1282900","降水量","C"],["1302940","山小屋","C"],["1303090","山道","S3"],["1315830","持病","S3"],["1320990","実験室","C"],["1327660","手ごろ","S3"],
 ["1341110","春先","C"],["1342240","順に","S3"],["1361210","振り込む","S3"],["1361760","新曲","C"],["1390040","川沿い","C"],["1405860","続編","S3"],
 ["1407870","多数決","S3"],["1437970","鉄板","S3"],["1445020","都度","S3"],["1445190","度胸","S3"],["1447790","東口","C"],["1475160","白黒","S3"],
 ["1475520","薄れる","S3"],["1519970","膨らます","S3"],["1523730","盆栽","S3"],["1526750","満開","S3"],["1532860","鳴き声","S3"],["1538230","薬剤師","S3"],
 ["1582260","島国","C"],["1601210","半々","S3"],["1603140","部署","S3"],["1604310","漫才","S3"],["1634690","赤信号","C"],["1644480","離島","S3"],
 ["1646310","背筋","S3"],["1797640","長雨","C"],["1951460","好んで","S3"],["1152540","悪役","S3"],["1160830","一つ一つ","S3"],["1163870","一人娘","C"],
 ["1177100","炎症","S3"],["1192990","果汁","S3"],["1200110","快調","H"],["1200280","怪獣","S3"],["1210410","寒気","S3"],["1263470","玄米","S3"],
 ["1297980","作法","S3"],["1305210","仕草","S3"],["1352860","上機嫌","S3"],["1366560","人一倍","S3"],["1379360","生中継","S3"],["1379680","盛り上がり","S3"],
 ["1392530","鮮度","S3"],["1413510","大空","C"],["1421840","置き場","C"],["1425050","中途半端","S3"],["1433040","通院","S3"],["1455220","特典","S3"],
 ["1500010","風通し","S3"],["1501230","腹痛","S3"],["1526850","満席","S3"],["1526980","味付け","S3"],["1545300","妖怪","S3"],["1548640","落とし穴","S3"],
 ["1560940","狼","S3"],["1591090","木々","C"],["1635340","実技","H"],["1657190","高学年","C"],["1727720","一人っ子","S3"],["1770030","持ち帰り","S3"],
 ["1161320","一回り","S3"],["1191920","家計簿","S3"],["1192300","家庭科","S3"],["1200330","怪物","S3"],["1201530","海水浴場","C"],["1222080","気球","S3"],
 ["1227490","休まる","S3"],["1229910","球技","S3"],["1265850","古着","S3"],["1275780","口コミ","S3"],["1279620","校門","C"],["1293750","最寄り","S3"],
 ["1309890","指先","C"],["1311700","紫色","C"],["1316000","時間切れ","C"],["1328300","手抜き","S3"],["1334240","住民票","S3"],["1339650","出遅れる","S3"],
 ["1343730","書き込む","S3"],["1347330","商品券","S3"],["1355390","乗馬","S3"],["1362340","新婦","S3"],["1362710","深海","C"],["1365140","親近感","S3"],
 ["1377750","正反対","S3"],["1402690","送り先","C"],["1413720","大黒柱","S3"],["1425840","仲間入り","S3"],["1427820","張り紙","S3"],["1451290","動画","S3"],
 ["1451760","同じく","S3"],["1472700","背泳ぎ","S3"],["1526760","満喫","S3"],["1528950","民宿","S3"],["1544290","余震","S3"],["1613570","泳ぎ","C"],
 ["1630060","居場所","S3"],["1658300","私服","S3"],["1902520","払い戻し","S3"],["1955240","冷暖房","C"],["2833992","報われる","S3"],["2861042","健診","S3"],
 ["1153880","安上がり","S3"],["1163790","一人息子","C"],["1164890","一直線","S3"],["1167180","一覧","S3"],["1173160","雲行き","S3"],["1226430","喫茶","S3"],
 ["1279490","校歌","S3"],["1297120","坂道","C"],["1302860","山菜","S3"],["1309550","思春期","S3"],["1311570","紙芝居","S3"],["1322630","煮物","S3"],
 ["1342890","初対面","S3"],["1348140","小さじ","S3"],["1359260","信号機","C"],["1363280","真っ二つ","S3"],["1381830","静けさ","C"],["1382890","積み込む","S3"],
 ["1402770","送迎","S3"],["1411400","退社","S3"],["1426560","注意報","S3"],["1440840","添加物","H"],["1460280","南口","C"],["1467940","熱帯魚","C"],
 ["1493200","不人気","C"],["1499890","風習","S3"],["1526880","満杯","S3"],["1545900","洋楽","S3"],["1587810","入れ墨","S3"],["1596250","税込み","S3"],
 ["1597830","月々","H"],["1607110","隔週","S3"],["1631220","好景気","C"],["1659140","受診","S3"],["1713000","推理小説","S3"],["2000550","文具","S3"],
 ["1002080","お手上げ","S3"],["1158200","移り変わり","S3"],["1164160","一石二鳥","S3"],["1204680","街路樹","S3"],["1216410","丸ごと","S3"],["1292750","再婚","S3"],
 ["1302770","山火事","S3"],["1328160","手提げ","S3"],["1362460","新緑","S3"],["1362470","新郎","S3"],["1365820","身分証明書","S3"],["1367890","人事異動","S3"],
 ["1376160","整形外科","H"],["1376340","星空","C"],["1386590","雪国","S3"],["1402480","走り出す","C"],["1420890","地下室","C"],["1455150","特大","S3"],
 ["1502200","仏壇","S3"],["1524150","魔女","S3"],["1525770","万が一","S3"],["1542080","遊び場","C"],["1545330","妖精","S3"],["1547040","陽性","S3"],
 ["1547490","翌月","S3"],["1548770","落書き","S3"],["1553220","旅先","S3"],["1554160","両腕","C"],["1562020","和菓子","S3"],["1562060","和牛","S3"],
 ["1570420","絆","S3"],["1578110","近々","S3"],["1606070","読み物","S3"],["1606860","割り込み","S3"],["1613730","何にも","S3"],["1614110","完治","S3"],
 ["1614360","顔見知り","S3"],["1657510","国民性","S3"],["1844120","風物詩","S3"],["1897840","泊まり","S3"],["2002190","待たす","C"],["1165700","一泊","S3"],
 ["1184380","下り坂","S3"],["1201600","海賊","S3"],["1206380","隔月","H"],["1243560","銀色","C"],["1253020","鶏肉","S3"],["1254640","結びつく","S3"],
 ["1264350","言うまでもない","S3"],["1264830","個人差","S3"],["1294390","彩り","S3"],["1295850","菜園","S3"],["1302180","参観","S3"],["1303540","散策","S3"],
 ["1304870","仕業","S3"],["1304990","仕事場","C"],["1305920","使い分け","S3"],["1312490","試食","S3"],["1358450","食後","S3"],["1361730","新居","S3"],
 ["1371380","水割り","S3"],["1372360","炊飯器","S3"],["1388600","先方","S3"],["1416250","達人","S3"],["1440720","店先","C"],["1447040","投げ出す","S3"],
 ["1483940","皮膚科","C"],["1485310","飛び交う","S3"],["1486690","美容師","S3"],["1504780","粉ミルク","S3"],["1514720","補聴器","S3"],["1520970","北口","C"],
 ["1534550","木の実","S3"],["1545270","幼虫","S3"],["1589930","書き込み","C"],["1592280","隅々","S3"],["1593760","差出人","S3"],["1614200","漢方","S3"],
 ["1628250","老夫婦","C"],["1706680","勝ち負け","S3"],["1166010","一番乗り","S3"],["1166550","一方通行","S3"],["1170340","陰口","S3"],["1174040","栄養素","S3"],
 ["1215490","間取り","S3"],["1222140","気遣い","S3"],["1235900","叫び声","C"],["1242260","近況","S3"],["1269420","後ろ姿","S3"],["1307280","四畳半","S3"],
 ["1327460","手ごわい","S3"],["1341080","春休み","S4"],["1345860","傷口","S3"],["1363510","真顔","S3"],["1363940","真上","S3"],["1363980","真新しい","S3"],
 ["1413160","大家族","C"],["1457160","突風","S3"],["1473670","買い出し","S3"],["1475850","爆笑","S3"],["1477110","鉢植え","S3"],["1507220","平均点","C"],
 ["1530120","無傷","S3"],["1548170","来店","H"],["1550120","理不尽","S3"],["1599570","何気ない","S3"],["1630070","居心地","S3"],["1638750","人間ドック","S3"],
 ["1639820","小声","S3"],["1644870","緑茶","S3"],["1646550","私語","H"],["1657340","国語辞典","C"],["1658180","思い思い","S3"],["1672380","無免許","C"],
 ["1675850","空き家","S3"],["1785660","大当たり","S3"],["1792870","寝泊まり","S3"],["1854460","定休","C"],["1952490","助け合い","S3"],["1952740","振る舞い","S3"],
 ["1984130","通販","S3"],["2275890","兄ちゃん","S3"]
]);
const RESCUED=Object.freeze([
 ["1367030","人気者","S3"],["1386470","説明書","S3"],["1638860","婚約者","S3"]
]);
let cached=null;
function prepare(){
 if(cached)return cached;
 const cand=require('./v310-candidates.js').prepare(),byOrder=cand.candidates,spell=new Map();
 for(const e of require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER))for(const s of [e.japanese,...(e.alsoWritten||[])])spell.set(s,e.id);
 const coded=new Map();
 for(const [entryId,japanese,code] of JUDGEMENTS){
  const c=byOrder.find(x=>x.entryId===entryId&&x.japanese===japanese);
  if(!c)throw new Error('Judgement no longer matches a candidate: '+entryId+' '+japanese);
  if(!/^(S[345]|[HJPDCNMX])$/.test(code))throw new Error('Invalid code '+code+' for '+japanese);
  if(coded.has(c.order))throw new Error('Duplicate judgement '+japanese);
  coded.set(c.order,code);
 }
 const rescued=RESCUED.map(([entryId,japanese,code])=>{
  const c=cand.prescreened.find(x=>x.entryId===entryId&&x.japanese===japanese);
  if(!c)throw new Error('Rescue does not match a screened row: '+japanese);
  if(!/^S[345]$/.test(code))throw new Error('A rescued row must be selected: '+japanese);
  return {c:{...c,order:'R'+c.order},code,rescuedFrom:c.rule};
 });
 const judged=[...byOrder.map(c=>({c,code:coded.get(c.order)||'H'})),...rescued];
 const picks=[],skipped=[];
 for(const {c,code,rescuedFrom} of judged){
  if(!/^S/.test(code)){skipped.push(Object.freeze({candidateOrder:c.order,entryId:c.entryId,headword:c.japanese,code,reason:REASONS[code]}));continue;}
  const kanaHead=c.usuallyKana,hidden=kanaHead&&SEARCH_ONLY[c.entryId],level='N'+code[1];
  const kana=c.kana.replace(/・/g,''),headword=kanaHead?kana:c.japanese;
  if(spell.has(headword)||spell.has(c.japanese))throw new Error(c.japanese+' is Master '+(spell.get(headword)||spell.get(c.japanese)));
  picks.push(Object.freeze({order:picks.length+1,candidateOrder:c.order,entryId:c.entryId,headword,kana,sourceSpelling:c.japanese,
   alternateSpelling:kanaHead&&!hidden?c.japanese:null,searchSpelling:hidden?c.japanese:null,
   headwordRule:kanaHead?'KANA_HEADWORD_OD3':'SOURCE006',headwordNote:hidden?hidden+': kept for search only':null,
   proposedLevel:level,levelReason:LEVEL_TEXT[level]+'; JMdict '+c.priority.filter(p=>/^(spec|gai|news)/.test(p)).join(', ')+'; Claude judgement'+(rescuedFrom?' (rescued from the '+rescuedFrom+' pre-screen)':''),
   rescuedFrom:rescuedFrom||null,rank:c.position,pos:c.pos,aiJudgement:true}));
 }
 const keys=new Set();for(const p of picks){const k=p.headword+'|'+p.kana;if(keys.has(k))throw new Error('Two picks share headword and kana: '+k);keys.add(k);}
 const count=(xs,f)=>xs.reduce((m,x)=>(m[f(x)]=(m[f(x)]||0)+1,m),{});
 cached=Object.freeze({schema:SCHEMA,target:null,lastMaster:LAST_MASTER,sourceRows:SOURCE_ROWS,candidateCount:byOrder.length,prescreenedCount:cand.prescreened.length,
  judgedCount:byOrder.length,explicitCount:coded.size,rescuedCount:rescued.length,
  selectedCount:picks.length,yield:Math.round(1000*picks.length/SOURCE_ROWS)/10,levels:Object.freeze(count(picks,p=>p.proposedLevel)),headwordRules:Object.freeze(count(picks,p=>p.headwordRule)),
  selected:Object.freeze(picks),skipped:Object.freeze(skipped),skipCounts:Object.freeze(count(skipped,s=>s.code)),
  reviewPerformed:false,promotionAllowed:false,learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,SOURCE_ROWS,LAST_MASTER,REASONS,SEARCH_ONLY,JUDGEMENTS,RESCUED,prepare});
