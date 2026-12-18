'use strict';
// v2.80 F28-004: the English and Traditional Chinese renderings of the drills. The owner's notes on the V280 sheets
// (2026-12-15) require {N} to be a contextual noun phrase (the Internet, me, my mother, my partner), never the raw dictionary
// gloss, with agreement in the てある frame. These phrases are Claude's wording (claude-opus-5-5, 2026-12-15), so each row shows
// the full rendered sentences and is decided on V280-CONFIRM-SHEET-001; the drills generate only once it is accepted.
const path=require('path');
const table=require('./v280-sheet-table.js'),frames=require('./v280-frames.js'),nc=require('./v280-noun-classes.js'),te=require('./v280-tearu.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-15'});
// Noun phrases by class: Master ID → [English, Traditional Chinese].
const NP=Object.freeze({
 VARIES_BY:{V000550:['the country','國家'],V000021:['the person','人'],V000748:['the season','季節'],V002401:['age','年齡'],V001020:['the place','地點'],
  V002135:['the region','地區'],V000107:['the time of day','時段'],V000161:['the weather','天氣'],V000112:['the shop','店家'],V000033:['the company','公司'],
  V000031:['the school','學校'],V002093:['the time of year','時期'],V002791:['the day of the week','星期幾'],V001032:['the day','日子'],V001015:['the case','情況'],
  V000832:['the era','時代'],V001069:['the culture','文化'],V000848:['custom','習慣'],V000752:['your mood','心情'],V002110:['the circumstances','狀況'],
  V002109:['the conditions','條件'],V002503:['personality','個性'],V003270:['personal taste','喜好'],V003139:['the number of people','人數'],V002897:['the type','種類'],
  V002125:['the other person','對象'],V000290:['the household','家庭'],V002171:['the method','方法'],V002149:['the content','內容'],V002438:['the distance','距離'],
  V002176:['the purpose','目的'],V002184:['your standpoint','立場']},
 INFO_SOURCE:{V000977:['the weather forecast','天氣預報'],V003231:['the forecast','預報'],V004201:['the news','新聞'],V000301:['the newspaper','報紙'],V004521:['the radio','廣播'],
  V000502:['TV','電視'],V001029:['the program','節目'],V005826:['the Internet','網路'],V005982:['the Internet','網路'],V002168:['press reports','報導'],
  V002108:['the information','消息'],V004619:['a rumor','傳聞'],V002047:['the article','那篇文章'],V002356:['the announcement','公告'],V000468:['the magazine','雜誌'],
  V005519:['the notice','通知'],V005189:['the notice board','公告欄'],V000429:['the letter','那封信']},
 VIEWPOINT:{V000456:['me','我'],V000111:['children','孩子'],V000030:['students','學生'],V000022:['the family','家人'],V000033:['the company','公司'],
  V001198:['Japanese people','日本人'],V000222:['people from abroad','外國人'],V000387:['international students','留學生'],V000024:['my mother','我母親'],
  V000023:['my father','我父親'],V000029:['the teacher','老師'],V000843:['society','社會'],V002113:['human beings','人類'],V002278:['young people','年輕人'],
  V000377:['adults','大人'],V002389:['elderly people','老年人'],V000864:['women','女性'],V000944:['men','男性'],V002036:['patients','病患'],V000758:['customers','客人'],
  V002122:['athletes','選手'],V003688:['beginners','初學者'],V000699:['parents','父母'],V000386:['my parents','我父母'],V002277:['employees','員工'],
  V002100:['residents','居民'],V002073:['the citizens','國民'],V000605:['babies','嬰兒'],V000569:['oneself','自己'],V000046:['dogs','狗'],V000308:['animals','動物'],
  V004126:['the team','團隊']},
 COMPANION:{V000022:['my family','家人'],V002335:['my companions','夥伴們'],V002379:['a friend','朋友'],V000108:['my friends','朋友們'],V003048:['my colleagues','同事'],
  V000963:['my wife','太太'],V000686:['my husband','丈夫'],V000386:['my parents','父母'],V000111:['my children','孩子們'],V000046:['my dog','我的狗'],
  V001100:['everyone','大家'],V000905:['my senpai (seniors at school or work)','前輩們'],V003268:['my kōhai (juniors at school or work)','後輩們'],
  V003236:['my partner','另一半'],V004126:['the team','隊友們'],V000912:['my grandmother','祖母'],V000910:['my grandfather','祖父'],V000358:['my siblings','兄弟姊妹'],
  V003322:['my sisters','姊妹們'],V000699:['my parents','父母'],V001106:['my son','兒子'],V001107:['my daughter','女兒']},
 CHANGE:{V000832:['the times','時代'],V002401:['age','年齡'],V000748:['the seasons','季節'],V000107:['time','時間'],V000435:['the years','年歲'],V000843:['society','社會'],
  V002116:['growth','成長'],V002673:['time','時光'],V003996:['the passing years','歲月'],V002857:['the temperature','氣溫']},
 TARGET:{V000758:['customers','客人'],V001532:['customers','顧客'],V000111:['children','孩子'],V000030:['students','學生'],V000029:['the teacher','老師'],
  V002125:['the other person','對方'],V003395:['their subordinates','部下'],V003098:['their boss','上司'],V000222:['people from abroad','外國人'],V000308:['animals','動物'],
  V000864:['women','女性'],V003007:['others','別人'],V000022:['their family','家人'],V000108:['their friends','朋友'],V002036:['patients','病患'],
  V000699:['their parents','父母'],V000386:['their parents','雙親'],V005168:['their superiors','長輩'],V000021:['people','人'],V000399:['their pupils','學生'],
  V000976:['shop staff','店員'],V002278:['young people','年輕人'],V002389:['elderly people','老年人'],V000046:['dogs','狗']}});
// てある: Master ID → [English subject NP, has/have, English participle (+ context), Chinese NP, Chinese verb, full Chinese override].
const TE=Object.freeze({
 V000125:['The window','has','opened','窗戶','開'],V000136:['The window','has','closed','窗戶','關'],V000007:['The name','has','written','名字','寫'],
 V000135:['The key','has','put on the desk','桌上的鑰匙','放'],V000247:['The photo','has','put up','照片','貼'],V000538:['A picture','has','hung on the wall','牆上的畫','掛'],
 V005591:['The plates','have','laid out','盤子','擺'],V000713:['Flowers','have','arranged','花','插'],V000179:['Water','has','put in the bottle','瓶子裡的水','裝'],
 V000855:['The food','has','prepared','料理','準備'],V000182:['The lights','have','turned off','電燈','關'],V005712:['The lights','have','turned on','電燈','開'],
 V000181:['The lights','have','turned on','電燈','開'],V000720:['The room','has','tidied','房間','整理'],V000962:['The present','has','wrapped','禮物','包'],
 V000645:['A tree','has','planted in the garden','院子裡的樹','種'],V000992:['The bicycle','has','parked','腳踏車','停'],V000755:['The plans','have','made','行程','定'],
 V001833:['The juice','has','chilled','果汁','冰'],V001003:['The wall','has','painted white','牆壁','','牆壁已經漆成白色了，並維持著該狀態（有人特意這麼做）。'],
 V000137:['The plates','have','washed','盤子','洗'],V001387:['The futon','has','hung out to air','棉被','曬'],V005580:['The futon','has','laid out','被褥','鋪'],
 V000130:['Dinner','has','made','晚餐','做'],V001355:['The letter','has','hidden','信','藏'],V000138:['The vegetables','have','cut','蔬菜','切'],
 V001121:['The fish','has','grilled','魚','烤'],V005689:['The rice','has','cooked','飯','煮'],V001248:['The food','has','warmed up','料理','熱'],
 V005646:['The eggs','have','boiled','蛋','煮'],V005600:['The shoes','have','polished','鞋子','擦'],V000996:['The clock','has','repaired','時鐘','修'],
 V005489:['The shoes','have','lined up neatly','鞋子','','鞋子已經排整齊了，並維持著該狀態（有人特意這麼做）。'],V001800:['The shoelaces','have','tied','鞋帶','綁'],
 V003604:['The newspapers','have','tied up with string','報紙','用繩子捆'],V001782:['The papers','have','clipped together','紙','用迴紋針夾'],
 V001193:['The essay','has','rewritten','作文','重寫'],V002808:['A note','has','left','便條','留']});
const frameOf=id=>{const f=frames.effective();if(!f)throw new Error('V280 frames not accepted');return f.find(x=>x.id===id);};
const fillText=(t,n,extra={})=>Object.entries(extra).reduce((s,[k,v])=>s.split('{'+k+'}').join(v),t.split('{N}').join(n));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function nounRow(r){
 const np=NP[r.cls][r.masterId];if(!np)throw new Error('No rendering for '+r.masterId+' '+r.cls);
 const out=r.frames.map(id=>{const f=frameOf(id),ja=frames.fill(f,nc.slot(r));return Object.freeze({frameId:id,...ja,en:cap(fillText(f.en,np[0])),zh:fillText(f.zh,np[1])});});
 return Object.freeze({key:r.masterId+':'+r.cls,kind:'NOUN',masterId:r.masterId,cls:r.cls,word:r.slotJa||r.japanese,en:np[0],zh:np[1],sentences:Object.freeze(out)});
}
function teRow(r){
 const x=TE[r.masterId];if(!x)throw new Error('No rendering for '+r.masterId);const f=frameOf('F042-1'),ja=te.sample(r);
 return Object.freeze({key:r.masterId,kind:'TEARU',masterId:r.masterId,word:r.verb,en:x[0]+' / '+x[2],zh:x[3]+' / '+(x[4]||x[5]),
  sentences:Object.freeze([Object.freeze({frameId:'F042-1',...ja,en:fillText(f.en,x[0],{have:x[1],V:x[2]}),zh:x[5]||fillText(f.zh,x[3],{V:x[4]})})])});
}
let cache=null;
function rows(){
 if(cache)return cache;const n=nc.effective(),t=te.effective();if(!n||!t)throw new Error('V280 noun-class and てある tables must be accepted first');
 cache=Object.freeze([...t.map(teRow),...n.map(nounRow)]);
 const extra=Object.entries(NP).flatMap(([c,m])=>Object.keys(m).filter(id=>!n.some(r=>r.cls===c&&r.masterId===id)).map(id=>id+':'+c)).concat(Object.keys(TE).filter(id=>!t.some(r=>r.masterId===id)));
 if(extra.length)throw new Error('Renderings for rows not accepted: '+extra.join());
 return cache;
}
// Owner decisions 2026-12-15 on V280-CONFIRM-SHEET-001/002: all 176 ACCEPT with notes. Every note was read; the corrections
// are below, in the owner's wording (en/zh: the full sentences, one per frame of the row, replacing the rendered ones; a
// missing entry keeps the rendered sentence). The other notes confirm the row: "on purpose" and the Chinese
// 「（有人特意這麼做）」 are teaching glosses, not required in every idiomatic translation, and imply no permanence.
const FIX=Object.freeze({
 V000135:{n:'1#4',zh:['鑰匙已經放在桌上了，現在還在那裡（有人特意這麼做）。']},
 V000713:{n:'1#8',enPhrase:'Flowers / put on display as decoration',zhPhrase:'花 / 擺放作為裝飾',en:['Flowers have been put on display as decoration (on purpose).'],zh:['花已經擺放好作為裝飾，現在還擺在那裡（有人特意這麼做）。']},
 V000179:{n:'1#9',zh:['瓶子裡已經裝好水了，水還在瓶裡（有人特意這麼做）。']},
 V001387:{n:'1#22',zhPhrase:'棉被 / 拿出來晾曬',zh:['棉被已經拿出來晾曬，現在還晾著（有人特意這麼做）。']},
 V002808:{n:'1#38',zhPhrase:'便條 / 留下',zh:['有人特意留下了一張便條，便條現在還在那裡。']},
 'V001032:VARIES_BY':{n:'1#52',zhPhrase:'日期',zh:['依日期而不同。','要看日期。']},
 'V000569:VIEWPOINT':{n:'2#29',enPhrase:'me personally',zhPhrase:'我自己',en:['It is important for me personally.','It is difficult for me personally.'],zh:['對我自己來說很重要。','對我自己來說很難。']},
 'V000905:COMPANION':{n:'2#44',enPhrase:'my senior classmates or colleagues',en:['I spent time with my senior classmates or colleagues.']},
 'V003268:COMPANION':{n:'2#45',enPhrase:'my junior classmates or colleagues',en:['I spent time with my junior classmates or colleagues.']},
 'V002401:CHANGE':{n:'2#56',en:['It changes with age.']},
 'V000107:CHANGE':{n:'2#58',en:['It changes over time.']},
 'V000435:CHANGE':{n:'2#59',en:['It changes as the years go by.']},
 'V002116:CHANGE':{n:'2#61',en:['It changes as one grows.']},
 'V002673:CHANGE':{n:'2#62',en:['It changes over time.']},
 'V003996:CHANGE':{n:'2#63',en:['It changes over the years.']},
 'V002125:TARGET':{n:'2#70',zh:['與對方相處時很有禮貌。','與對方相處時很友善。']},
 'V005168:TARGET':{n:'2#82',enPhrase:'people senior to them',zhPhrase:'長輩或地位較高的人',en:['They are polite toward people senior to them.'],zh:['對長輩或地位較高的人很有禮貌。']}});
function revised(r,x){
 const pick=(arr,i,v)=>arr&&arr[i]!==undefined?arr[i]:v;
 if((x.en&&x.en.length!==r.sentences.length)||(x.zh&&x.zh.length!==r.sentences.length))throw new Error('Fix does not match the frames of '+r.key);
 return Object.freeze({en:x.enPhrase||r.en,zh:x.zhPhrase||r.zh,sentences:Object.freeze(r.sentences.map((s,i)=>Object.freeze({...s,en:pick(x.en,i,s.en),zh:pick(x.zh,i,s.zh)})))});
}
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=(()=>{const R=rows();
 const changed=Object.fromEntries(Object.entries(FIX).map(([k,x])=>{const r=R.find(y=>y.key===k);if(!r)throw new Error('No rendering row '+k);
  return [k,{kind:'REVISED',row:revised(r,x),note:'V280-CONFIRM-SHEET-00'+x.n+': owner correction.'}];}));
 return table.inSheetOrder(R,r=>r.key,[['V280-CONFIRM-SHEET-001',0,88],['V280-CONFIRM-SHEET-002',88,88]],changed);})());
const sheet=table.create({name:'rendering',schema:'V280-OWNER-RENDERING-DECISIONS-1',sheetPrefix:'V280-CONFIRM-SHEET',store:path.join(__dirname,'v280-owner-rendering-decisions.json'),
 key:r=>r.key,snap:r=>r.sentences.map(s=>[s.japanese,s.en,s.zh]),rows,dispositions:DISPOSITIONS,
 columns:[['kind',r=>r.kind],['key',r=>r.key],['word',r=>r.word],['en_phrase',r=>r.en],['zh_phrase',r=>r.zh],
  ['japanese',r=>r.sentences.map(s=>s.japanese).join(' ／ ')],['en',r=>r.sentences.map(s=>s.en).join(' / ')],['zh_tw',r=>r.sentences.map(s=>s.zh).join(' ／ ')]]});
// key → sentences [{frameId, japanese, reading, en, zh}]; null until the confirmation sheet is decided.
function byKey(source){const eff=sheet.effective(source);if(!eff)return null;return Object.freeze(Object.fromEntries(eff.map(r=>[r.key,r.sentences])));}
module.exports=Object.freeze({...sheet,NP,TE,FIX,DISPOSITIONS,drafter,rows,byKey});
