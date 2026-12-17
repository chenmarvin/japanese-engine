'use strict';
// v2.90 F29-001 (OD-2 (a)): noun classes for the Nの forms of GP000043, 055 and 066, in a side table with the v2.80 row shape
// (web/data/v280-noun-classes.js). Master records and the accepted v2.80 rows are not changed (AC-F29-001-01).
// Classes: PERIOD, a stretch of time during which something happens (GP000043; points in time such as 三時 or 朝 are not
// members); FAVOURABLE_CAUSE, a cause with a good result (GP000055); UNFAVOURABLE_CAUSE, a cause with a bad result (GP000066).
// A noun may hold several classes, one row each (休み is PERIOD and FAVOURABLE_CAUSE). Members are closed lists of clear cases
// (20–40 per class), each with the frames (v290-frames.js) it reads naturally in. AI-drafted by Claude (claude-opus-5-5),
// 2026-12-17; decided on V290-NOUN-CLASS-SHEET-NNN. effective() is null until every row is decided.
const path=require('path');
const table=require('./v280-sheet-table.js'),frames=require('./v290-frames.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-17'});
const CLASS_PATTERN=Object.freeze({PERIOD:'GP000043',FAVOURABLE_CAUSE:'GP000055',UNFAVOURABLE_CAUSE:'GP000066'});
// class → [[Master ID, headword, frames ('' = every frame of the class), reason], …]. The headword is checked against Master.
const W='',F1='1',F2='2';
const MEMBERS=Object.freeze({
 PERIOD:[['V002846','夏休み',W,'The model period noun (夏休みの間).'],['V004977','冬休み',W,'A school holiday.'],['V000460','休み',W,'A holiday or break.'],
  ['V003237','連休',W,'Consecutive holidays.'],['V003948','ゴールデンウィーク',W,'The spring holiday week.'],['V003088','週末',W,'The weekend.'],
  ['V003104','正月',W,'The New Year holidays.'],['V002860','休暇',W,'Leave from work.'],['V000385','旅行',W,'A trip has a duration.'],['V002580','旅',W,'A journey.'],
  ['V003183','出張',W,'A business trip.'],['V002997','留学',W,'A period of study abroad.'],['V006083','ホームステイ',W,'A homestay.'],['V002719','滞在',W,'A stay.'],
  ['V003884','キャンプ',W,'A camping trip.'],['V003174','合宿',F2,'A training camp; busy throughout, but reading three books during one is odd.'],
  ['V002595','研修',F2,'Work training; busy throughout.'],['V003507','実習',F2,'Practical training; busy throughout.'],
  ['V002746','入院',F1,'Reading during a hospital stay is natural; "busy the whole time" is not.'],
  ['V000193','夏',W,'A season.'],['V000195','冬',W,'A season.'],['V000192','春',W,'A season.'],['V000194','秋',W,'A season.'],['V003682','梅雨',W,'The rainy season.'],
  ['V003022','一週間',F1,'一週間の間に (within a week); with ずっと it repeats itself.'],['V000106','夜',F1,'夜の間に (during the night); "busy all night" reads oddly with 間.'],
  ['V000223','午後',W,'The afternoon as a stretch of time.']],
 FAVOURABLE_CAUSE:[['V000548','薬',F1,'The model おかげで noun for getting well.'],['V003190','睡眠',F1,'Sleep.'],['V002272','治療',F1,'Treatment.'],['V000953','注射',F1,'An injection.'],
  ['V000274','医者',F1,'A doctor.'],['V000741','看護師',F1,'A nurse.'],['V003065','温泉',F1,'A hot spring.'],['V000394','散歩',F1,'Walks.'],['V000460','休み',F1,'Rest.'],
  ['V006107','マッサージ',F1,'A massage.'],['V003061','栄養',F1,'Nutrition.'],
  ['V000029','先生',F2,'The model おかげで noun for study.'],['V000382','練習',F2,'Practice.'],['V002488','塾',F2,'Cram school.'],['V002646','教科書',F2,'A textbook.'],
  ['V000572','授業',F2,'Classes.'],['V002144','努力',F2,'Effort.'],['V001058','復習',F2,'Review.'],['V001143','予習',F2,'Preparation.'],['V005297','参考書',F2,'A study guide.'],
  ['V000905','先輩',F2,'A senior.'],
  ['V000108','友達',W,'Friends help in both.'],['V000022','家族',W,'Family.'],['V000386','両親',W,'Parents.'],['V002417','応援',W,'Support and cheering.'],
  ['V001270','アドバイス',W,'Advice.'],['V001100','皆',W,'Everyone (皆のおかげで).']],
 UNFAVOURABLE_CAUSE:[['V000162','雨',F1,'The model せいで noun for delays.'],['V000163','雪',F1,'Snow.'],['V003946','大雪',F1,'Heavy snow.'],['V001197','大雨',F1,'Heavy rain.'],
  ['V000334','風',F1,'Wind.'],['V003536','霧',F1,'Fog.'],['V000830','事故',F1,'An accident.'],['V002875','故障',F1,'A breakdown.'],['V003506','混雑',F1,'Crowding.'],
  ['V004176','トラブル',F1,'A problem.'],
  ['V000926','台風',W,'A typhoon delays trains and keeps people awake.'],['V000831','地震',W,'An earthquake.'],['V003544','雷',W,'Thunder.'],['V003595','停電',W,'A power cut.'],
  ['V002252','工事',W,'Construction work (delays, or noise at night).'],
  ['V003108','騒音',F2,'The model せいで noun for sleep.'],['V000688','音',F2,'A sound.'],['V005655','いびき',F2,'Snoring.'],['V003376','暑さ',F2,'Heat.'],['V003426','寒さ',F2,'Cold.'],
  ['V000335','風邪',F2,'A cold.'],['V001655','咳',F2,'A cough.'],['V001006','熱',F2,'A fever.'],['V003011','痛み',F2,'Pain.'],['V003524','頭痛',F2,'A headache.'],
  ['V004009','虫歯',F2,'A cavity (toothache).'],['V000481','コーヒー',F2,'Coffee (caffeine).'],['V004361','蚊',F2,'Mosquitoes.'],['V003715','時差',F2,'Jet lag (time difference).'],
  ['V004053','ストレス',F2,'Stress.'],['V003697','悪夢',F2,'A nightmare.']]
});
function master(){return new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e]));}
let cache=null;
function rows(){
 if(cache)return cache;const M=master(),fr=frames.rows();
 cache=Object.freeze(Object.entries(MEMBERS).flatMap(([cls,list])=>list.map(([id,ja,which,reason])=>{
  const e=M.get(id);if(!e||e.japanese!==ja||!/^(N|PRON)$/.test(e.pos))throw new Error('Not a Master noun: '+id+' '+ja);
  const own=fr.filter(f=>f.cls===cls),use=which?own.filter(f=>f.id.endsWith('-'+which)):own;if(!use.length)throw new Error('No frame for '+cls+' '+which);
  return Object.freeze({masterId:id,japanese:e.japanese,kana:e.kana,meaningEn:e.meanings.en,cls,patternId:CLASS_PATTERN[cls],frames:Object.freeze(use.map(f=>f.id)),reason,drafter});})));
 const keys=cache.map(r=>r.masterId+':'+r.cls);if(new Set(keys).size!==keys.length)throw new Error('Duplicate noun-class row');
 return cache;
}
const slot=r=>({ja:r.slotJa||r.japanese,kana:r.slotKana||r.kana});
const sample=r=>frames.rows().filter(f=>r.frames.includes(f.id)).map(f=>frames.fill(f,slot(r)).japanese).join(' ／ ');
// Owner decisions 2026-12-17 on V290-NOUN-CLASS-SHEET-001 to 003: all 85 rows ACCEPT, each with a note. Every note was read.
// One changes the drill: 栄養 takes the slot alias 十分な栄養 (the bare noun is vague as a cause). The others confirm the row,
// say that an omitted frame is a default-drill choice, not a grammatical ban, and give rendering guidance (医者 → my doctor,
// 先輩 a senior who helped, 熱 = fever, 時差 → jet lag, the noun sense rather than the suru-verb gloss), carried by the renderings.
const CHANGED=Object.freeze({
 'V003061:FAVOURABLE_CAUSE':{kind:'REVISED',row:{slotJa:'十分な栄養',slotKana:'じゅうぶんなえいよう'},note:'V290-NOUN-CLASS-SHEET-002#8: owner correction; slot alias supported, so the drill reads 十分な栄養のおかげで、元気になりました ("adequate nutrition", 充足的營養); Master headword unchanged.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.masterId+':'+r.cls,
 [['V290-NOUN-CLASS-SHEET-001',0,30],['V290-NOUN-CLASS-SHEET-002',30,30],['V290-NOUN-CLASS-SHEET-003',60,25]],CHANGED));
const sheet=table.create({name:'noun-class',schema:'V290-OWNER-NOUN-CLASS-DECISIONS-1',sheetPrefix:'V290-NOUN-CLASS-SHEET',store:path.join(__dirname,'v290-owner-noun-class-decisions.json'),
 key:r=>r.masterId+':'+r.cls,snap:r=>[r.japanese,r.kana,r.frames],rows,dispositions:DISPOSITIONS,
 columns:[['class',r=>r.cls],['pattern_id',r=>r.patternId],['master_id',r=>r.masterId],['noun',r=>r.japanese],['kana',r=>r.kana],['meaning_en',r=>r.meaningEn],
  ['frames',r=>r.frames.join(' ')],['generated',r=>sample(r)],['claude_reason',r=>r.reason]]});
function byNoun(source){const eff=sheet.effective(source);if(!eff)return null;const out={};
 for(const r of eff){(out[r.masterId]=out[r.masterId]||{})[r.cls]=r.frames;}return Object.freeze(out);}
module.exports=Object.freeze({...sheet,CLASS_PATTERN,MEMBERS,CHANGED,DISPOSITIONS,drafter,rows,sample,slot,byNoun});
