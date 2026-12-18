'use strict';
// v2.90 F29-002 (AC-F29-002-02): the English and Traditional Chinese renderings of the GP000043, 055 and 066 drills. As on the
// V280 sheets, the owner's notes on V290-GRAMMAR-SHEET-001 and V290-NOUN-CLASS-SHEET-001 to 003 (2026-12-17) require {N} to be a
// contextual noun phrase (my doctor, the review I did, my hospital stay), the noun sense rather than a suru-verb gloss, and the
// stated sense (熱 = fever, 時差 → jet lag, 先輩 a senior who helped). These phrases are Claude's wording (claude-opus-5-5,
// 2026-12-17), so each row shows the full rendered sentences and is decided on V290-CONFIRM-SHEET-001; the drills generate only
// once it is accepted. GP000051 (hearsay そうだ) reuses the accepted v2.80 INFO_SOURCE phrases and needs no rows here
// (AC-F29-003-03).
const path=require('path');
const table=require('./v280-sheet-table.js'),frames=require('./v290-frames.js'),nc=require('./v290-noun-classes.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-17'});
// Noun phrases by class: Master ID → [English, Traditional Chinese, optional full sentences {en:[…], zh:[…]} (one per frame of
// the row) where the frame's Chinese or English would read stiffly with a bare phrase].
const NP=Object.freeze({
 PERIOD:{V002846:['summer vacation','暑假'],V004977:['winter break','寒假'],V000460:['the break','放假'],V003237:['the long weekend','連假'],
  V003948:['Golden Week','黃金週'],V003088:['the weekend','週末'],V003104:['the New Year holidays','新年假期'],V002860:['my time off','休假'],
  V000385:['the trip','旅行'],V002580:['the journey','旅途',{zh:['旅途中，我讀了三本書。','旅途中，我一直都很忙。']}],V003183:['my business trip','出差'],
  V002997:['my time studying abroad','留學'],V006083:['my homestay','寄宿'],V002719:['my stay','逗留'],V003884:['the camping trip','露營'],
  V003174:['the training camp','集訓'],V002595:['the training','受訓'],V003507:['my practical training','實習'],V002746:['my hospital stay','住院'],
  V000193:['the summer','夏天',{zh:['夏天裡，我讀了三本書。','整個夏天，我一直都很忙。']}],V000195:['the winter','冬天',{zh:['冬天裡，我讀了三本書。','整個冬天，我一直都很忙。']}],
  V000192:['the spring','春天',{zh:['春天裡，我讀了三本書。','整個春天，我一直都很忙。']}],V000194:['the autumn','秋天',{zh:['秋天裡，我讀了三本書。','整個秋天，我一直都很忙。']}],
  V003682:['the rainy season','梅雨季'],V003022:['a week','一週',{en:['I read three books within a week.'],zh:['一週內，我讀了三本書。']}],
  V000106:['the night','夜裡',{zh:['夜裡，我讀了三本書。']}],V000223:['the afternoon','下午',{zh:['下午，我讀了三本書。','整個下午，我一直都很忙。']}]},
 FAVOURABLE_CAUSE:{V000548:['the medicine','這個藥'],V003190:['getting enough sleep','充足的睡眠'],V002272:['the treatment','治療'],V000953:['the injection','打針'],
  V000274:['my doctor','醫生'],V000741:['the nurses','護理師'],V003065:['the hot spring','泡溫泉'],V000394:['going for walks','散步'],V000460:['taking a break','休息'],
  V006107:['the massage','按摩'],V003061:['adequate nutrition','充足的營養'],
  V000029:['my teacher','老師'],V000382:['all the practice','練習'],V002488:['cram school','補習班'],V002646:['the textbook','課本'],V000572:['the classes','這些課程'],
  V002144:['my own efforts','自己的努力'],V001058:['the review I did','複習'],V001143:['preparing before class','預習'],V005297:['the study guide','參考書'],
  V000905:['a senior who helped me','前輩'],
  V000108:['my friends','朋友們'],V000022:['my family','家人'],V000386:['my parents','父母'],V002417:['everyone\'s encouragement','大家的鼓勵'],
  V001270:['the advice','那些建議'],V001100:['everyone','大家']},
 UNFAVOURABLE_CAUSE:{V000162:['the rain','下雨'],V000163:['the snow','下雪'],V003946:['the heavy snow','大雪'],V001197:['the heavy rain','大雨'],
  V000334:['the strong wind','強風'],V003536:['the fog','濃霧'],V000830:['an accident','事故'],V002875:['a breakdown','車輛故障'],V003506:['the crowding','人潮擁擠'],
  V004176:['a problem','出了問題'],
  V000926:['the typhoon','颱風'],V000831:['the earthquake','地震'],
  V003544:['the thunder','打雷',{en:['The train was late because of the thunderstorm.','I couldn\'t sleep well because of the thunder.'],zh:['因為雷雨，電車誤點了。','因為打雷，我沒睡好。']}],
  V003595:['the power outage','停電'],V002252:['the construction work','施工'],
  V003108:['the noise','噪音'],V000688:['the sound','那個聲音'],V005655:['the snoring','打呼聲'],V003376:['the heat','天氣太熱'],V003426:['the cold','天氣太冷'],
  V000335:['my cold','感冒'],V001655:['my cough','咳嗽'],V001006:['my fever','發燒'],V003011:['the pain','疼痛'],V003524:['my headache','頭痛'],V004009:['a painful cavity','蛀牙痛'],
  V000481:['the coffee','喝了咖啡'],V004361:['the mosquitoes','蚊子'],V003715:['jet lag','時差'],V004053:['stress','壓力'],V003697:['a nightmare','做了惡夢']}
});
const frameOf=id=>{const f=frames.effective();if(!f)throw new Error('V290 frames not accepted');return f.find(x=>x.id===id);};
const fillText=(t,n)=>t.split('{N}').join(n);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function nounRow(r){
 const np=NP[r.cls][r.masterId];if(!np)throw new Error('No rendering for '+r.masterId+' '+r.cls);const full=np[2]||{};
 if((full.en&&full.en.length!==r.frames.length)||(full.zh&&full.zh.length!==r.frames.length))throw new Error('Full sentences do not match the frames of '+r.masterId);
 const out=r.frames.map((id,i)=>{const f=frameOf(id),ja=frames.fill(f,nc.slot(r));
  return Object.freeze({frameId:id,...ja,en:full.en?full.en[i]:cap(fillText(f.en,np[0])),zh:full.zh?full.zh[i]:fillText(f.zh,np[1])});});
 return Object.freeze({key:r.masterId+':'+r.cls,kind:'NOUN',masterId:r.masterId,cls:r.cls,word:r.slotJa||r.japanese,en:np[0],zh:np[1],sentences:Object.freeze(out)});
}
let cache=null;
function rows(){
 if(cache)return cache;const n=nc.effective();if(!n)throw new Error('V290 noun-class table must be accepted first');
 cache=Object.freeze(n.map(nounRow));
 const extra=Object.entries(NP).flatMap(([c,m])=>Object.keys(m).filter(id=>!n.some(r=>r.cls===c&&r.masterId===id)).map(id=>id+':'+c));
 if(extra.length)throw new Error('Renderings for rows not accepted: '+extra.join());
 return cache;
}
// Owner decisions 2026-12-17 on V290-CONFIRM-SHEET-001: all 85 ACCEPT with notes. Every note was read; the corrections are
// below, in the owner's wording (en/zh: the full sentences, one per frame of the row, replacing the rendered ones; a missing
// entry keeps the rendered sentence). The other notes confirm the row as a contextual rendering (not a definition or an
// efficacy claim); row 54's reading みな for 皆 is already the rendered reading.
const FIX=Object.freeze({
 'V003104:PERIOD':{n:'1#7',zh:['新年假期中，我讀了三本書。','整個新年假期，我一直都很忙。']},
 'V006083:PERIOD':{n:'1#13',zhPhrase:'住在寄宿家庭',zh:['住在寄宿家庭的期間，我讀了三本書。','住在寄宿家庭的期間，我一直都很忙。']},
 'V003536:UNFAVOURABLE_CAUSE':{n:'1#60',zhPhrase:'起霧',zh:['因為起霧，電車誤點了。']},
 'V002875:UNFAVOURABLE_CAUSE':{n:'1#62',zhPhrase:'故障',zh:['因為故障，電車誤點了。']},
 'V003544:UNFAVOURABLE_CAUSE':{n:'1#67',en:['The train was late because of lightning.','I could not sleep well because of the thunder.'],zh:['因為雷電，電車誤點了。','因為打雷，我沒睡好。']}});
function revised(r,x){
 const pick=(arr,i,v)=>arr&&arr[i]!==undefined?arr[i]:v;
 if((x.en&&x.en.length!==r.sentences.length)||(x.zh&&x.zh.length!==r.sentences.length))throw new Error('Fix does not match the frames of '+r.key);
 return Object.freeze({en:x.enPhrase||r.en,zh:x.zhPhrase||r.zh,sentences:Object.freeze(r.sentences.map((s,i)=>Object.freeze({...s,en:pick(x.en,i,s.en),zh:pick(x.zh,i,s.zh)})))});
}
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=(()=>{const R=rows();
 const changed=Object.fromEntries(Object.entries(FIX).map(([k,x])=>{const r=R.find(y=>y.key===k);if(!r)throw new Error('No rendering row '+k);
  return [k,{kind:'REVISED',row:revised(r,x),note:'V290-CONFIRM-SHEET-00'+x.n+': owner correction.'}];}));
 return table.inSheetOrder(R,r=>r.key,[['V290-CONFIRM-SHEET-001',0,85]],changed);})());
const sheet=table.create({name:'rendering',schema:'V290-OWNER-RENDERING-DECISIONS-1',sheetPrefix:'V290-CONFIRM-SHEET',store:path.join(__dirname,'v290-owner-rendering-decisions.json'),
 key:r=>r.key,snap:r=>r.sentences.map(s=>[s.japanese,s.en,s.zh]),rows,dispositions:DISPOSITIONS,
 columns:[['kind',r=>r.kind],['key',r=>r.key],['word',r=>r.word],['en_phrase',r=>r.en],['zh_phrase',r=>r.zh],
  ['japanese',r=>r.sentences.map(s=>s.japanese).join(' ／ ')],['en',r=>r.sentences.map(s=>s.en).join(' / ')],['zh_tw',r=>r.sentences.map(s=>s.zh).join(' ／ ')]]});
// key → sentences [{frameId, japanese, reading, en, zh}]; null until the confirmation sheet is decided.
function byKey(source){const eff=sheet.effective(source);if(!eff)return null;return Object.freeze(Object.fromEntries(eff.map(r=>[r.key,r.sentences])));}
module.exports=Object.freeze({...sheet,NP,FIX,DISPOSITIONS,drafter,rows,byKey});
