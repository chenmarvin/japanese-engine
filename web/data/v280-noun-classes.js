'use strict';
// v2.80 F28-002 (OD-2 (a)): a ratified side table of noun classes for the five N3 noun patterns. Master records are not
// changed (AC-F28-002-01): a row binds a Master ID to one class, and lists the frames (v280-frames.js) the noun takes.
// Classes: VARIES_BY (GP000041), INFO_SOURCE (GP000053), VIEWPOINT (GP000054), COMPANION and CHANGE (GP000059),
// TARGET (GP000060). A noun may hold several classes (子供 is VIEWPOINT, COMPANION and TARGET), one row each.
// Members are closed lists of clear cases (20–40 per class where there are that many; CHANGE has 10: only these read
// naturally in 「Nと共に変わります」). AI-drafted by Claude (claude-opus-5-5), 2026-12-15; decided on V280-NOUN-CLASS-SHEET-NNN.
// effective() is null until every row is decided; the Grammar Engine generates the five patterns only from accepted rows.
const path=require('path');
const table=require('./v280-sheet-table.js'),frames=require('./v280-frames.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-15'});
const CLASS_PATTERN=Object.freeze({VARIES_BY:'GP000041',INFO_SOURCE:'GP000053',VIEWPOINT:'GP000054',COMPANION:'GP000059',CHANGE:'GP000059',TARGET:'GP000060'});
// class → [[Master ID, headword, frames ('' = every frame of the class), reason], …]. The headword is checked against Master.
const W='',F1='1',F2='2';
const MEMBERS=Object.freeze({
 VARIES_BY:[['V000550','国',W,'Customs, prices and rules differ by country.'],['V000021','人',W,'人によって違います is the most common use.'],['V000748','季節',W,'Weather, food and clothes vary by season.'],
  ['V002401','年齢',W,'Ability and prices vary by age.'],['V001020','場所',W,'Varies by place.'],['V002135','地域',W,'Dialects and customs vary by region.'],['V000107','時間',W,'Prices and traffic vary by time.'],
  ['V000161','天気',W,'Plans vary with the weather.'],['V000112','店',W,'Prices vary by shop.'],['V000033','会社',W,'Rules vary by company.'],['V000031','学校',W,'Rules vary by school.'],
  ['V002093','時期',W,'Prices vary by time of year.'],['V002791','曜日',W,'Opening hours vary by day of the week.'],['V001032','日',W,'日によって違います (it varies from day to day).'],
  ['V001015','場合',W,'場合によって違います / 場合によります are very common.'],['V000832','時代',W,'Values differ by era.'],['V001069','文化',W,'Manners differ by culture.'],
  ['V000848','習慣',W,'Varies by custom.'],['V000752','気分',W,'気分によって違います (depends on one\'s mood).'],['V002110','状況',W,'状況によります is common.'],['V002109','条件',W,'Prices vary by conditions.'],
  ['V002503','性格',W,'Reactions vary by personality.'],['V003270','好み',W,'Taste varies by preference.'],['V003139','人数',W,'Prices vary by number of people.'],['V002897','種類',W,'Prices vary by type.'],
  ['V002125','相手',W,'How one speaks depends on the other person.'],['V000290','家庭',W,'Customs vary by household.'],['V002171','方法',W,'Results vary by method.'],['V002149','内容',W,'Price varies by content.'],
  ['V002438','距離',W,'Fares vary by distance.'],['V002176','目的',W,'The choice depends on the purpose.'],['V002184','立場',W,'Opinions vary by standpoint.']],
 INFO_SOURCE:[['V000977','天気予報',F1,'The textbook source for a weather report.'],['V003231','予報',F1,'Forecast; weather only.'],['V004201','ニュース',W,'News reports both weather and events.'],
  ['V000301','新聞',W,'Newspapers report both.'],['V004521','ラジオ',W,'Radio reports both.'],['V000502','テレビ',W,'TV reports both (テレビのニュース is also common).'],['V001029','番組',W,'A programme reports both.'],
  ['V005826','インターネット',W,'Online sources report both.'],['V005982','ネット',W,'Casual for インターネット.'],['V002168','報道',F2,'Press reports; events, not weather.'],['V002108','情報',F2,'Information; events.'],
  ['V004619','噂',F2,'Rumour; events, not weather.'],['V002047','記事',F2,'An article; events.'],['V002356','発表',F2,'An announcement; events.'],['V000468','雑誌',F2,'A magazine; events.'],
  ['V005519','知らせ',F2,'A notice; events.'],['V005189','掲示板',F2,'A notice board; events.'],['V000429','手紙',F2,'A letter reports news (手紙によると…).']],
 VIEWPOINT:[['V000456','私',W,'The speaker\'s own viewpoint (私にとって大切です).'],['V000111','子供',W,'For children.'],['V000030','学生',W,'For students.'],['V000022','家族',W,'For the family.'],
  ['V000033','会社',W,'For the company.'],['V001198','日本人',W,'For Japanese people.'],['V000222','外国人',W,'For foreigners.'],['V000387','留学生',W,'For international students.'],
  ['V000024','母',W,'For my mother.'],['V000023','父',W,'For my father.'],['V000029','先生',W,'For the teacher.'],['V000843','社会',W,'For society.'],['V002113','人間',W,'For human beings.'],
  ['V002278','若者',W,'For young people.'],['V000377','大人',W,'For adults.'],['V002389','老人',W,'For elderly people.'],['V000864','女性',W,'For women.'],['V000944','男性',W,'For men.'],
  ['V002036','患者',W,'For patients.'],['V000758','客',W,'For customers.'],['V002122','選手',W,'For athletes.'],['V003688','初心者',W,'For beginners.'],['V000699','親',W,'For parents.'],
  ['V000386','両親',W,'For (one\'s) parents.'],['V002277','社員',W,'For employees.'],['V002100','住民',W,'For residents.'],['V002073','国民',W,'For citizens.'],['V000605','赤ちゃん',W,'For babies.'],
  ['V000569','自分',W,'For oneself.'],['V000046','犬',W,'For dogs.'],['V000308','動物',W,'For animals.'],['V004126','チーム',W,'For the team.']],
 COMPANION:[['V000022','家族',W,'With the family.'],['V002335','仲間',W,'With companions.'],['V002379','友人',W,'With a friend (formal, fits と共に).'],['V000108','友達',W,'With friends.'],
  ['V003048','同僚',W,'With colleagues.'],['V000963','妻',W,'With my wife.'],['V000686','夫',W,'With my husband.'],['V000386','両親',W,'With my parents.'],['V000111','子供',W,'With the children.'],
  ['V000046','犬',W,'With the dog.'],['V001100','皆',W,'With everyone.'],['V000905','先輩',W,'With seniors.'],['V003268','後輩',W,'With juniors.'],['V003236','恋人',W,'With a partner.'],
  ['V004126','チーム',W,'With the team.'],['V000912','祖母',W,'With my grandmother.'],['V000910','祖父',W,'With my grandfather.'],['V000358','兄弟',W,'With siblings.'],
  ['V003322','姉妹',W,'With sisters.'],['V000699','親',W,'With parents.'],['V001106','息子',W,'With my son.'],['V001107','娘',W,'With my daughter.']],
 CHANGE:[['V000832','時代',W,'時代と共に変わります is the model sentence.'],['V002401','年齢',W,'Changes with age.'],['V000748','季節',W,'Changes with the season.'],['V000107','時間',W,'Changes over time.'],
  ['V000435','年',W,'年と共に (with the years).'],['V000843','社会',W,'Changes along with society.'],['V002116','成長',W,'Changes as one grows.'],['V002673','時',W,'時と共に (with time).'],
  ['V003996','年月',W,'Changes over the years.'],['V002857','気温',W,'A reading changes with the temperature.']],
 TARGET:[['V000758','客',F1,'Polite toward customers.'],['V001532','お客様',F1,'Polite toward customers (honorific).'],['V000111','子供',W,'Polite or kind toward children.'],['V000030','学生',W,'Toward students.'],
  ['V000029','先生',F1,'Polite toward the teacher.'],['V002125','相手',W,'Toward the other person.'],['V003395','部下',W,'Toward subordinates.'],['V003098','上司',F1,'Polite toward the boss.'],
  ['V000222','外国人',W,'Toward foreigners.'],['V000308','動物',F2,'Kind toward animals (丁寧 does not fit animals).'],['V000864','女性',W,'Toward women.'],['V003007','他人',W,'Toward others.'],
  ['V000022','家族',F2,'Kind toward the family (丁寧 toward one\'s family is odd).'],['V000108','友達',F2,'Kind toward friends (丁寧 toward friends is odd).'],['V002036','患者',W,'Toward patients.'],['V000699','親',W,'Toward parents.'],['V000386','両親',W,'Toward one\'s parents.'],
  ['V005168','目上',F1,'Polite toward superiors (目上の人).'],['V000021','人',W,'Toward people.'],['V000399','生徒',W,'Toward pupils.'],['V000976','店員',F1,'Polite toward shop staff.'],
  ['V002278','若者',W,'Toward young people.'],['V002389','老人',W,'Toward elderly people.'],['V000046','犬',F2,'Kind toward the dog.']]});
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
// Owner decisions 2026-12-15 on V280-NOUN-CLASS-SHEET-001 to 004: all 138 rows ACCEPT, each with a note. Every note was
// read; the notes that change the drill are below. The rest confirm the row and give rendering guidance (私 → "me",
// 母 → "my mother", 恋人 → "partner", 先輩 not "senior citizen"), carried by the English/Chinese renderings (v280-renderings.js).
const CHANGED=Object.freeze({
 'V000699:TARGET':{kind:'REVISED',row:{frames:Object.freeze(['F060-2'])},note:'V280-NOUN-CLASS-SHEET-004#25: F060-2 only by default, like 家族 and 友達; 親に対して丁寧です is possible in context, not banned.'},
 'V000386:TARGET':{kind:'REVISED',row:{frames:Object.freeze(['F060-2'])},note:'V280-NOUN-CLASS-SHEET-004#26: F060-2 only by default; courtesy toward parents is possible in context.'},
 'V005168:TARGET':{kind:'REVISED',row:{slotJa:'目上の人',slotKana:'めうえのひと'},note:'V280-NOUN-CLASS-SHEET-004#27: slot alias supported, so the drill reads 目上の人に対して丁寧です; Master headword and reading unchanged.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.masterId+':'+r.cls,
 [['V280-NOUN-CLASS-SHEET-001',0,35],['V280-NOUN-CLASS-SHEET-002',35,35],['V280-NOUN-CLASS-SHEET-003',70,35],['V280-NOUN-CLASS-SHEET-004',105,33]],CHANGED));
const sheet=table.create({name:'noun-class',schema:'V280-OWNER-NOUN-CLASS-DECISIONS-1',sheetPrefix:'V280-NOUN-CLASS-SHEET',store:path.join(__dirname,'v280-owner-noun-class-decisions.json'),
 key:r=>r.masterId+':'+r.cls,snap:r=>[r.japanese,r.kana,r.frames],rows,dispositions:DISPOSITIONS,
 columns:[['class',r=>r.cls],['pattern_id',r=>r.patternId],['master_id',r=>r.masterId],['noun',r=>r.japanese],['kana',r=>r.kana],['meaning_en',r=>r.meaningEn],
  ['frames',r=>r.frames.join(' ')],['sample',sample],['claude_reason',r=>r.reason]]});
// Master ID → {class → frame IDs}, from the accepted rows; null while any row is open.
function byNoun(source){const eff=sheet.effective(source);if(!eff)return null;const out={};
 for(const r of eff){(out[r.masterId]=out[r.masterId]||{})[r.cls]=r.frames;}return Object.freeze(out);}
module.exports=Object.freeze({...sheet,CLASS_PATTERN,MEMBERS,CHANGED,DISPOSITIONS,drafter,rows,sample,slot,byNoun});
