'use strict';
// v3.10 F31-002 (OD-1 (a), OD-2 (a)): noun-list generators for GP000012 Nをください, GP000020 Nについて and GP000027 ～として.
// Each pattern has one fixed frame; the drill puts one listed Master noun into it. The noun is taken from Master as it is
// (no form is spelled by hand), and its English and Traditional Chinese renderings for the frame are on the same sheet.
// AI-drafted by Claude (claude-opus-5-5), 2026-12-21; decided by the owner on V310-NOUN-SHEET-001 (one sheet, three
// sections). Lists: GP000012 things one asks for in a shop, café or restaurant; GP000020 topics one talks or reads about;
// GP000027 jobs one works as (として + 働いています). N5/N4 nouns first; GP000027 adds N3 job names, since few jobs are N5/N4.
// Taiwanese terms (護理師, 便當, 原子筆, 志工); no health or dosing items (薬 is left out of GP000012).
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-21'});
const PATTERN_HELP=Object.freeze({GP000012:'HT000089',GP000020:'HT000096',GP000027:'HT000100'});
// [frame ja before the noun, after it, kana before, after, en frame, zh frame] ({} marks the noun)
const FRAME=Object.freeze({
 GP000012:Object.freeze(['すみません、','をください','すみません、','をください','Excuse me, may I have {}?','不好意思，請給我{}。']),
 GP000020:Object.freeze(['','について話しましょう','','についてはなしましょう','Let\'s talk about {}.','我們來談談{}吧。']),
 GP000027:Object.freeze(['','として働いています','','としてはたらいています','I work as {}.','我以{}的身分工作。'])});
// [noun ID, pattern, Master ID, headword (checked against Master), en for the frame, zh for the frame]
const NOUNS=Object.freeze([
 ...[['V000043','水','some water','水'],['V000045','お茶','some tea','茶'],['V000481','コーヒー','a coffee','咖啡'],['V000353','紅茶','a black tea','紅茶'],
  ['V004012','ジュース','a juice','果汁'],['V000143','牛乳','some milk','牛奶'],['V000142','パン','some bread','麵包'],['V000781','ケーキ','a cake','蛋糕'],
  ['V000818','サラダ','a salad','沙拉'],['V004019','スープ','some soup','湯'],['V000044','ご飯','some rice','白飯'],['V005376','りんご','an apple','蘋果'],
  ['V004278','バナナ','a banana','香蕉'],['V000534','お弁当','a boxed lunch','便當'],['V000188','切符','a ticket','車票'],['V004133','チケット','a ticket','票'],
  ['V000589','地図','a map','地圖'],['V004493','メニュー','the menu','菜單'],['V000248','箸','some chopsticks','筷子'],['V000495','スプーン','a spoon','湯匙'],
  ['V000475','フォーク','a fork','叉子'],['V000311','ナイフ','a knife','刀子'],['V000483','コップ','a glass','杯子'],['V000301','新聞','a newspaper','報紙'],
  ['V000237','封筒','an envelope','信封'],['V000345','切手','a stamp','郵票'],['V004218','ノート','a notebook','筆記本'],['V000323','鉛筆','a pencil','鉛筆'],
  ['V004425','ボールペン','a ballpoint pen','原子筆'],['V000328','紙','some paper','紙']].map(r=>['GP000012',...r]),
 ...[['V001069','文化','culture','文化'],['V001154','歴史','history','歷史'],['V000385','旅行','travel','旅行'],['V000854','趣味','our hobbies','興趣'],
  ['V000034','仕事','work','工作'],['V000022','家族','our families','家人'],['V000161','天気','the weather','天氣'],['V000175','映画','movies','電影'],
  ['V000366','音楽','music','音樂'],['V000779','経済','the economy','經濟'],['V000861','将来','the future','將來'],['V002178','問題','the problem','這個問題'],
  ['V002240','健康','health','健康'],['V000760','教育','education','教育'],['V000141','料理','cooking','料理'],['V000748','季節','the seasons','季節'],
  ['V000829','試験','the exam','考試'],['V000896','政治','politics','政治'],['V000172','日本語','Japanese','日文'],['V001071','文法','grammar','文法'],
  ['V000848','習慣','customs','習慣'],['V000711','科学','science','科學'],['V000747','技術','technology','技術'],['V000843','社会','society','社會'],
  ['V001846','自然','nature','大自然'],['V000494','スポーツ','sports','運動'],['V002248','交通','transportation','交通'],['V000329','漢字','kanji','漢字'],
  ['V001024','発音','pronunciation','發音'],['V000789','研究','the research','研究']].map(r=>['GP000020',...r]),
 ...[['V000741','看護師','a nurse','護理師'],['V000274','医者','a doctor','醫生'],['V000976','店員','a shop clerk','店員'],['V006203','会社員','an office worker','上班族'],
  ['V001682','記者','a reporter','記者'],['V000282','警察官','a police officer','警察'],['V000663','運転手','a driver','司機'],['V000844','社長','the company president','總經理'],
  ['V004013','駅員','a station attendant','車站站務員'],['V000317','歯医者','a dentist','牙醫'],['V000621','アルバイト','a part-timer','兼職人員'],['V001059','部長','a department manager','部長'],
  ['V000721','課長','a section manager','課長'],['V002229','教師','a teacher','教師'],['V003206','通訳','an interpreter','口譯員'],['V002877','公務員','a civil servant','公務員'],
  ['V005831','エンジニア','an engineer','工程師'],['V002371','弁護士','a lawyer','律師'],['V002422','歌手','a singer','歌手'],['V002357','秘書','a secretary','秘書'],
  ['V006090','ボランティア','a volunteer','志工'],['V002265','作家','a writer','作家'],['V002848','画家','a painter','畫家'],['V002553','俳優','an actor','演員'],
  ['V003864','ガイド','a guide','導遊'],['V005963','デザイナー','a designer','設計師'],['V004295','パイロット','a pilot','飛行員']].map(r=>['GP000027',...r])
].map(([patternId,masterId,headword,en,zh],i)=>Object.freeze({id:'V310N'+String(i+1).padStart(3,'0'),patternId,masterId,headword,en,zh})));
let M=null;
function master(){return M||(M=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])));}
function sentence(n){
 const v=master().get(n.masterId);if(!v||v.japanese!==n.headword||v.pos!=='N')throw new Error(n.id+': '+n.masterId+' is not the noun '+n.headword+' in Master');
 const [pre,post,preK,postK,en,zh]=FRAME[n.patternId];
 return {japanese:pre+v.japanese+post,reading:preK+v.kana+postK,kana:v.kana,jlpt:v.jlpt,en:en.replace('{}',n.en),zh:zh.replace('{}',n.zh)};
}
let cache=null;
function rows(){return cache||(cache=Object.freeze(NOUNS.map(n=>Object.freeze({...n,...sentence(n),enNoun:n.en,zhNoun:n.zh}))));}
// Owner decisions 2026-12-21 on V310-NOUN-SHEET-001: all 87 ACCEPT, each with a note. Nine notes correct a rendering; the
// owner's sentences are applied as given (binding notes). ボランティア takes its own verb: ～として活動しています (#81), so
// the drill does not imply paid work. The other notes confirm the row (パン and ナイフ keep their source kana readings).
const CHANGED=Object.freeze({
 V310N004:[{en:'Excuse me, may I have some black tea?'},'#4'],
 V310N008:[{en:'Excuse me, may I have some cake?'},'#8'],
 V310N022:[{en:'Excuse me, may I have a table knife?',zh:'不好意思，請給我餐刀。'},'#22'],
 V310N049:[{en:'Let\'s talk about the Japanese language.'},'#49'],
 V310N051:[{en:'Let\'s talk about habits.'},'#51'],
 V310N064:[{en:'I work as a company employee.',zh:'我以公司職員的身分工作。'},'#64'],
 V310N068:[{zh:'我以公司總裁的身分工作。'},'#68'],
 V310N072:[{zh:'我以部門主管的身分工作。'},'#72'],
 V310N081:[{japanese:'ボランティアとして活動しています',reading:'ボランティアとしてかつどうしています',en:'I do volunteer work.',zh:'我以志工的身分服務。'},'#81']});
let DISP=null;
function DISPOSITIONS(){
 if(DISP)return DISP;const changed={};
 for(const [id,[row,ref]] of Object.entries(CHANGED))changed[id]={kind:'REVISED',row,note:'V310-NOUN-SHEET-001'+ref+': owner wording applied as given.'};
 return DISP=table.inSheetOrder(rows(),r=>r.id,[['V310-NOUN-SHEET-001',0,87]],changed);
}
const sheet=table.create({name:'noun',schema:'V310-OWNER-NOUN-DECISIONS-1',sheetPrefix:'V310-NOUN-SHEET',store:path.join(__dirname,'v310-owner-noun-decisions.json'),
 key:r=>r.id,snap:r=>[r.patternId,r.masterId,r.enNoun,r.zhNoun,...FRAME[r.patternId]],rows,dispositions:DISPOSITIONS,
 columns:[['noun_id',r=>r.id],['pattern_id',r=>r.patternId],['pattern',r=>require('../grammar-patterns.js').getById(r.patternId).patternJa],['help_topic',r=>PATTERN_HELP[r.patternId]],
  ['noun',r=>r.headword+'【'+r.kana+'】 '+r.masterId+' '+r.jlpt],['sentence_ja',r=>r.japanese],['sentence_kana',r=>r.reading],['en',r=>r.en],['zh_tw',r=>r.zh]]});
module.exports=Object.freeze({...sheet,FRAME,NOUNS,PATTERN_HELP,CHANGED,DISPOSITIONS,drafter,rows,sentence});
