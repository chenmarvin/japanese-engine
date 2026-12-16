'use strict';
// v2.80 F28-004 (OD-7 (a)): a small fixed set of sentence frames for each of the six patterns that v2.80 makes generative.
// A frame has one slot, {N} (a noun from the accepted noun-class table, F28-002) or, for てある, {N} and {V} (the object
// and the te-form of an accepted RESULT_STATE verb, F28-003). Frames are chosen so that every accepted member gives a
// natural sentence; the noun-class rows say which frames each noun takes. AI-drafted by Claude (claude-opus-5-5),
// 2026-12-15; decided by the owner on V280-GRAMMAR-SHEET-001. The English and Traditional Chinese are drill glosses.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-15'});
// [frame ID, pattern, class, Japanese, kana, English, Traditional Chinese, reason]
const FRAMES=Object.freeze([
 ['F041-1','GP000041','VARIES_BY','{N}によって違います','{K}によってちがいます','It differs depending on {N}.','依{N}而不同。','The core "depends on" use, natural with any dimension that varies (国によって違います).'],
 ['F041-2','GP000041','VARIES_BY','{N}によります','{K}によります','It depends on {N}.','要看{N}。','The ～による predicate form (季節によります), common in answers.'],
 ['F042-1','GP000042','RESULT_STATE','{N}が{V}あります','{K}が{VK}あります','The {N} has been {V-ed} (on purpose), and it stays that way.','{N}已經（有人刻意）{V}好了。','The textbook frame: Nが＋他動詞Vて＋あります states a result someone left deliberately (窓が開けてあります).'],
 ['F053-1','GP000053','INFO_SOURCE','{N}によると、明日は雨が降るそうです','{K}によると、あしたはあめがふるそうです','According to the {N}, it will rain tomorrow.','根據{N}，明天好像會下雨。','Weather report frame, for sources that report weather (天気予報, ニュース).'],
 ['F053-2','GP000053','INFO_SOURCE','{N}によると、駅の近くに新しい店ができるそうです','{K}によると、えきのちかくにあたらしいみせができるそうです','According to the {N}, a new shop is opening near the station.','根據{N}，車站附近好像要開一家新店。','General news frame, for any source of information. Both frames end in hearsay ～そうです, the usual partner of によると.'],
 ['F054-1','GP000054','VIEWPOINT','{N}にとって大切です','{K}にとってたいせつです','It is important for {N}.','對{N}來說很重要。','An evaluation from the viewpoint of a person or group (子供にとって大切です).'],
 ['F054-2','GP000054','VIEWPOINT','{N}にとって難しいです','{K}にとってむずかしいです','It is difficult for {N}.','對{N}來說很難。','A second common evaluative predicate.'],
 ['F059-1','GP000059','COMPANION','{N}と共に過ごしました','{K}とともにすごしました','Spent the time together with {N}.','和{N}一起度過了。','Companion use; と共に is more formal than と一緒に, and 過ごす keeps it natural with people and pets.'],
 ['F059-2','GP000059','CHANGE','{N}と共に変わります','{K}とともにかわります','It changes along with {N}.','隨著{N}而改變。','Change use: something changes as N changes (時代と共に変わります).'],
 ['F060-1','GP000060','TARGET','{N}に対して丁寧です','{K}にたいしてていねいです','Is polite toward {N}.','對{N}很有禮貌。','Attitude toward a person (お客様に対して丁寧です).'],
 ['F060-2','GP000060','TARGET','{N}に対して優しいです','{K}にたいしてやさしいです','Is kind toward {N}.','對{N}很溫柔。','A second attitude predicate; it also fits animals (動物に対して優しいです).']
].map(Object.freeze));
const PATTERN_HELP=Object.freeze({GP000041:'HT000076',GP000042:'HT000077',GP000053:'HT000112',GP000054:'HT000113',GP000059:'HT000118',GP000060:'HT000119'});
const rows=()=>FRAMES.map(([id,patternId,cls,ja,kana,en,zh,reason])=>Object.freeze({id,patternId,cls,ja,kana,en,zh,reason}));
// pre/mid: optional context before the noun (壁に) and between が and the verb (ひもで), from the accepted てある rows.
const fill=(f,{ja,kana,v,vk,pre='',preKana='',mid='',midKana=''})=>({japanese:f.ja.replace('{N}',pre+ja).replace('{V}',mid+(v||'')),
 reading:f.kana.replace('{K}',preKana+kana).replace('{VK}',midKana+(vk||''))});
// Two sample members per frame, to show the output (the members themselves are decided on the noun-class and てある sheets).
const SAMPLES=Object.freeze({'F041-1':[['国','くに'],['季節','きせつ']],'F041-2':[['場合','ばあい'],['人','ひと']],'F042-1':[['窓','まど','開けて','あけて'],['名前','なまえ','書いて','かいて']],
 'F053-1':[['天気予報','てんきよほう'],['ニュース','ニュース']],'F053-2':[['新聞','しんぶん'],['噂','うわさ']],'F054-1':[['子供','こども'],['留学生','りゅうがくせい']],
 'F054-2':[['初心者','しょしんしゃ'],['外国人','がいこくじん']],'F059-1':[['家族','かぞく'],['仲間','なかま']],'F059-2':[['時代','じだい'],['年齢','ねんれい']],
 'F060-1':[['お客様','おきゃくさま'],['上司','じょうし']],'F060-2':[['子供','こども'],['動物','どうぶつ']]});
// Owner decisions 2026-12-15 on V280-GRAMMAR-SHEET-001: all 11 ACCEPT with notes. Japanese and kana are accepted as drafted
// for every frame. The English and Chinese corrections below are the owner's wording. F042-1 English is Claude's (it follows the
// owner's note: subject agreement, no claim of permanence) and is confirmed on V280-CONFIRM-SHEET-001 with the rendered
// sentences. Every note also asks that {N} be a contextual noun phrase (the Internet, me, my mother), never the raw
// dictionary gloss; v280-renderings.js carries those phrases.
const CHANGED=Object.freeze({
 'F042-1':{kind:'REVISED',row:{en:'{N} {have} been {V} (on purpose).',zh:'{N}已經{V}好了，並維持著該狀態（有人特意這麼做）。'},note:'#3: te-form in {V}; English past participle with agreement; owner\'s zh gloss; no permanence implied.'},
 'F053-1':{kind:'REVISED',row:{en:'According to {N}, it will rain tomorrow.',zh:'根據{N}，明天會下雨。'},note:'#4: owner correction (hearsay, not 好像); {N} carries its own article.'},
 'F053-2':{kind:'REVISED',row:{en:'According to {N}, a new shop is opening near the station.',zh:'根據{N}，車站附近將開一家新店。'},note:'#5: owner correction.'},
 'F059-1':{kind:'REVISED',row:{en:'I spent time with {N}.',zh:'我和{N}共度了一段時光。'},note:'#8: owner correction (complete sentence).'},
 'F060-1':{kind:'REVISED',row:{en:'They are polite toward {N}.'},note:'#10: owner correction (complete sentence); zh accepted.'},
 'F060-2':{kind:'REVISED',row:{en:'They are kind to {N}.',zh:'對{N}很友善。'},note:'#11: owner correction; 友善 chosen of the owner\'s 友善／親切.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.id,[['V280-GRAMMAR-SHEET-001',0,11]],CHANGED));
const sheet=table.create({name:'frame',schema:'V280-OWNER-FRAME-DECISIONS-1',sheetPrefix:'V280-GRAMMAR-SHEET',store:path.join(__dirname,'v280-owner-frame-decisions.json'),
 key:r=>r.id,snap:r=>[r.patternId,r.cls,r.ja,r.kana,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['frame_id',r=>r.id],['pattern_id',r=>r.patternId],['pattern',r=>require('../grammar-patterns.js').getById(r.patternId).patternJa],['help_topic',r=>PATTERN_HELP[r.patternId]],
  ['slot_class',r=>r.cls],['japanese',r=>r.ja],['kana',r=>r.kana],['en',r=>r.en],['zh_tw',r=>r.zh],
  ['samples',r=>SAMPLES[r.id].map(([ja,kana,v,vk])=>fill(r,{ja,kana,v,vk}).japanese).join(' ／ ')],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,FRAMES,PATTERN_HELP,CHANGED,DISPOSITIONS,drafter,rows,fill});
