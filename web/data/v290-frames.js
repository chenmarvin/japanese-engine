'use strict';
// v2.90 F29-002/F29-003 (OD-1 (a), OD-4 (a)): a small fixed set of sentence frames for the Nの forms of GP000043 (間に／間),
// GP000055 (おかげで) and GP000066 (せいで), and for hearsay そうだ (GP000051) inside the accepted Nによると frames.
// A frame has one slot, {N}: a noun from the accepted v2.90 noun-class table (F29-001), or for GP000051 an accepted v2.80
// INFO_SOURCE noun. The GP000051 frames follow the v2.80 frame the noun already takes: a weather source (F053-1) takes the
// weather frames, an events source (F053-2) the events frames, so GP000051 needs no new noun rows. AI-drafted by Claude
// (claude-opus-5-5), 2026-12-17; decided by the owner on V290-GRAMMAR-SHEET-001. English and Chinese are drill glosses,
// written to the owner's v2.80 corrections: complete English sentences, {N} as a contextual phrase (filled in on the later
// renderings sheet), and no 好像 for hearsay.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-17'});
// [frame ID, pattern, class, Japanese, kana, English, Traditional Chinese, follows (GP000051 only), reason]
const FRAMES=Object.freeze([
 ['F043-1','GP000043','PERIOD','{N}の間に、本を三冊読みました','{K}のあいだに、ほんをさんさつよみました','I read three books during {N}.','{N}期間，我讀了三本書。','',
  '間に: something done or completed within the period. Reading three books fits holidays, trips, a hospital stay and seasons.'],
 ['F043-2','GP000043','PERIOD','{N}の間、ずっと忙しかったです','{K}のあいだ、ずっといそがしかったです','I was busy the whole time during {N}.','{N}期間，我一直都很忙。','',
  '間 (without に): a state that lasts throughout the period; ずっと makes the contrast with 間に clear, as HT000078 explains.'],
 ['F055-1','GP000055','FAVOURABLE_CAUSE','{N}のおかげで、元気になりました','{K}のおかげで、げんきになりました','Thanks to {N}, I got better.','多虧了{N}，我恢復健康了。','',
  'A good result for health: medicine, rest, a doctor.'],
 ['F055-2','GP000055','FAVOURABLE_CAUSE','{N}のおかげで、試験に合格しました','{K}のおかげで、しけんにごうかくしました','Thanks to {N}, I passed the exam.','多虧了{N}，我考試及格了。','',
  'A good result for study: a teacher, practice, review.'],
 ['F066-1','GP000066','UNFAVOURABLE_CAUSE','{N}のせいで、電車が遅れました','{K}のせいで、でんしゃがおくれました','The train was late because of {N}.','因為{N}，電車誤點了。','',
  'A bad result for travel: weather, accidents, breakdowns.'],
 ['F066-2','GP000066','UNFAVOURABLE_CAUSE','{N}のせいで、よく眠れませんでした','{K}のせいで、よくねむれませんでした','I couldn\'t sleep well because of {N}.','因為{N}，我沒睡好。','',
  'A bad result for sleep: noise, heat, a cold, coffee.'],
 ['F051-1','GP000051','INFO_SOURCE','{N}によると、来週は寒くなるそうです','{K}によると、らいしゅうはさむくなるそうです','According to {N}, it will get cold next week.','根據{N}，下週會變冷。','F053-1',
  'Hearsay after a verb (なる). Weather sources only, like F053-1.'],
 ['F051-2','GP000051','INFO_SOURCE','{N}によると、今年の夏はとても暑いそうです','{K}によると、ことしのなつはとてもあついそうです','According to {N}, this summer will be very hot.','根據{N}，今年夏天會非常熱。','F053-1',
  'Hearsay after an i-adjective (暑い). Weather sources only.'],
 ['F051-3','GP000051','INFO_SOURCE','{N}によると、あの店は来月閉まるそうです','{K}によると、あのみせはらいげつしまるそうです','According to {N}, that shop will close next month.','根據{N}，那家店下個月會關門。','F053-2',
  'Hearsay after a verb (閉まる). Event sources, like F053-2.'],
 ['F051-4','GP000051','INFO_SOURCE','{N}によると、駅前の道は今週工事中だそうです','{K}によると、えきまえのみちはこんしゅうこうじちゅうだそうです','According to {N}, the road in front of the station is under construction this week.','根據{N}，車站前的道路這週正在施工。','F053-2',
  'Hearsay after a noun + だ (工事中だ), the form learners most often get wrong (工事中そうです). Event sources only.']
].map(Object.freeze));
const PATTERN_HELP=Object.freeze({GP000043:'HT000078',GP000051:'HT000110',GP000055:'HT000114',GP000066:'HT000125'});
const rows=()=>FRAMES.map(([id,patternId,cls,ja,kana,en,zh,follows,reason])=>Object.freeze({id,patternId,cls,ja,kana,en,zh,...(follows?{follows}:{}),reason}));
const fill=(f,{ja,kana})=>({japanese:f.ja.replace('{N}',ja),reading:f.kana.replace('{K}',kana)});
// Two sample members per frame, to show the output (the members are decided on the noun-class sheets; GP000051 uses the
// accepted v2.80 INFO_SOURCE nouns).
const SAMPLES=Object.freeze({'F043-1':[['夏休み','なつやすみ'],['入院','にゅういん']],'F043-2':[['連休','れんきゅう'],['出張','しゅっちょう']],
 'F055-1':[['薬','くすり'],['睡眠','すいみん']],'F055-2':[['先生','せんせい'],['復習','ふくしゅう']],
 'F066-1':[['大雪','おおゆき'],['事故','じこ']],'F066-2':[['騒音','そうおん'],['時差','じさ']],
 'F051-1':[['天気予報','てんきよほう'],['ニュース','ニュース']],'F051-2':[['天気予報','てんきよほう'],['新聞','しんぶん']],
 'F051-3':[['噂','うわさ'],['新聞','しんぶん']],'F051-4':[['ネット','ネット'],['掲示板','けいじばん']]});
// Owner decisions 2026-12-17 on V290-GRAMMAR-SHEET-001: all 10 ACCEPT with notes. Japanese and kana are accepted as drafted
// for every frame. The two corrections below are the owner's wording; every other note confirms the frame and asks that {N} be
// a contextual noun phrase (my doctor, the review I did, during my hospital stay), carried by the renderings (V290-CONFIRM-SHEET).
const CHANGED=Object.freeze({
 'F043-2':{kind:'REVISED',row:{en:'I was busy throughout {N}.'},note:'#2: owner correction (no redundant "the whole time during"); zh accepted.'},
 'F055-1':{kind:'REVISED',row:{en:'Thanks to {N}, I felt better.',zh:'多虧了{N}，我好多了。'},note:'#3: owner correction (元気になる covers feeling better, not only full recovery).'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.id,[['V290-GRAMMAR-SHEET-001',0,10]],CHANGED));
const sheet=table.create({name:'frame',schema:'V290-OWNER-FRAME-DECISIONS-1',sheetPrefix:'V290-GRAMMAR-SHEET',store:path.join(__dirname,'v290-owner-frame-decisions.json'),
 key:r=>r.id,snap:r=>[r.patternId,r.cls,r.ja,r.kana,r.en,r.zh,r.follows||''],rows,dispositions:DISPOSITIONS,
 columns:[['frame_id',r=>r.id],['pattern_id',r=>r.patternId],['pattern',r=>require('../grammar-patterns.js').getById(r.patternId).patternJa],['help_topic',r=>PATTERN_HELP[r.patternId]],
  ['slot_class',r=>r.cls+(r.follows?' (nouns that take '+r.follows+')':'')],['japanese',r=>r.ja],['kana',r=>r.kana],['en',r=>r.en],['zh_tw',r=>r.zh],
  ['samples',r=>SAMPLES[r.id].map(([ja,kana])=>fill(r,{ja,kana}).japanese).join(' ／ ')],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,FRAMES,PATTERN_HELP,CHANGED,DISPOSITIONS,drafter,rows,fill,SAMPLES});
