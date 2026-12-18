'use strict';
// v2.70 F27-002: classification of the Master verbs that no verb-limit sheet ever classified (AC-F27-002-01..04; OD-2 (a)).
// Claude (Opus 5.5, 2026-12-14; AI-drafted) screened all of them with the v2.40 groups. Verbs screened VOLITIONAL are listed
// in summary() and can be queried; only the other candidates go on V270-CLASS-SHEET-* with their base-pattern effect.
// A row may keep some base patterns for its verb against the class rule (知りたいです, 死んではいけません), as the
// V270-BASE-SHEET exceptions do for verbs already classified. Nothing changes until a row is accepted: effective() returns
// the accepted classes only, and v270-base-patterns.js applies them together with the accepted class rules.
// Volitionality is judged for the drills: a verb whose six base forms are all natural requests, wishes and permissions
// (忘れる: 忘れてください, 忘れたいです, 忘れてはいけません) is screened VOLITIONAL even if forgetting is not deliberate.
const crypto=require('crypto'),fs=require('fs'),path=require('path');
const ratification=require('./v170-owner-ratification.js');
const base=require('./v270-base-patterns.js');
const STORE=path.join(__dirname,'v270-owner-class-decisions.json');
const SCHEMA='V270-OWNER-CLASS-DECISIONS-1',SHEET=/^V270-CLASS-SHEET-\d{3}$/,ROWS_PER_SHEET=40;
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','proposed_class','keep_patterns','base_drills_removed','base_drills_kept','claude_reason','snapshot','owner_decision','owner_note']);
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-14'});
const P=n=>'GP00000'+n;
// Non-VOLITIONAL proposals. Key: headword, or Master ID where Master has two verbs with that headword.
// [class, base patterns kept against the class rule, reason]
const SCREEN=Object.freeze({
 '死ぬ':['NONVOL',[P(5)],'Not under the subject\'s control; 死んではいけません is a natural prohibition.'],
 '知る':['NONVOL',[P(3),P(6)],'Coming to know is not an action one performs; 知りたいです and 知らなければなりません are core sentences.'],
 '始まる':['NONVOL',[],'An event starts by itself (授業が始まる); 始まってください is not a request.'],
 '終わる':['NONVOL',[P(6)],'An event ends by itself; 今日中に終わらなければなりません is natural.'],
 'V000509':['NONVOL',[],'あく: a door or shop opens by itself (ドアが開く).'],
 'V001415':['NONVOL',[],'ひらける: a view or area opens up; not an action.'],
 '遅れる':['NONVOL',[P(5)],'Being late is not intended; 遅れてはいけません is a natural warning.'],
 '変わる':['NONVOL',[P(3)],'A change happens to the subject; 変わりたいです (I want to change) is natural.'],
 '滑る':['NONVOL',[],'Slipping is not intended (道が滑る, 足が滑る).'],
 'ぬれる':['NONVOL',[P(4)],'Getting wet happens to the subject; ぬれてもいいです (I don\'t mind getting wet) is natural.'],
 'びっくりする':['NONVOL',[],'Surprise is a reaction, not an action.'],
 '負ける':['NONVOL',[P(4),P(5)],'Losing is an outcome; 負けてもいいです and 負けてはいけません are natural.'],
 '間違える':['NONVOL',[P(4),P(5)],'A mistake is not intended; 間違えてもいいです and 間違えてはいけません are natural.'],
 '喜ぶ':['NONVOL',[P(1)],'An emotion; 喜んでください (please be happy for me) is a common sentence.'],
 'ぶつかる':['NONVOL',[],'A collision happens to the subject.'],
 '怒る':['NONVOL',[P(5)],'An emotion; 怒ってはいけません is natural.'],
 'けがする':['NONVOL',[P(5)],'An injury is not intended; けがしてはいけません is natural.'],
 '心配する':['NONVOL',[],'An emotion; the natural request is the negative 心配しないでください, which is not a base pattern.'],
 '嫌がる':['NONVOL',[],'Showing dislike is a reaction.'],
 '憧れる':['NONVOL',[],'Admiration is an emotion.'],
 '安らぐ':['NONVOL',[],'Feeling at peace happens to the subject.'],
 '悔やむ':['NONVOL',[],'Regret is an emotion.'],
 '懐かしむ':['NONVOL',[],'Nostalgia is an emotion.'],
 '悔いる':['NONVOL',[],'Regret is an emotion.'],
 '恐れる':['NONVOL',[P(5)],'Fear is an emotion; 失敗を恐れてはいけません is a natural sentence.'],
 '群れる':['NONVOL',[],'Usually said of animals gathering.'],
 '経る':['NONVOL',[],'Time passing or going through a stage; not an action.'],
 'しくじる':['NONVOL',[P(5)],'A failure is not intended; しくじってはいけません is natural.'],
 '哀れむ':['NONVOL',[],'Pity is an emotion.'],
 '誤る':['NONVOL',[],'An error is not intended.'],
 '行き過ぎる':['NONVOL',[],'Going too far or past is not intended.'],
 '傷める':['NONVOL',[],'Hurting one\'s back or knee is not intended (腰を傷める).'],
 'たどり着く':['NONVOL',[P(3)],'Arriving after difficulty is an outcome; たどり着きたいです is natural.'],
 'はみ出す':['NONVOL',[P(5)],'Sticking out of a line; 線からはみ出してはいけません is natural.'],
 'ひっくり返る':['NONVOL',[],'Overturning happens to the subject.'],
 'めぐり合う':['NONVOL',[P(3)],'A chance meeting; めぐり合いたいです is natural.'],
 '引き起こす':['NONVOL',[],'Usually an event causes something (事故を引き起こす).'],
 '詰まらせる':['NONVOL',[],'Choking happens to the subject (喉を詰まらせる).'],
 '広がる':['NONVOL',[],'Spreading happens by itself (うわさが広がる).'],
 'なくす':['NONVOL',[P(5)],'Losing something is not intended; なくしてはいけません is natural.'],
 '悲しむ':['NONVOL',[],'Sadness is an emotion; the natural request is the negative 悲しまないでください.'],
 '嫌う':['NONVOL',[],'Dislike is an attitude.'],
 '通じる':['NONVOL',[],'Being understood or connected happens (電話が通じる, 言葉が通じる).'],
 '苦しむ':['NONVOL',[],'Suffering happens to the subject.'],
 '焦る':['NONVOL',[P(5)],'Impatience is an emotion; 焦ってはいけません is a natural warning.'],
 '好む':['NONVOL',[],'Preference is an attitude.'],
 '迫る':['NONVOL',[],'Usually a deadline or danger approaches (締め切りが迫る).'],
 'くれる':['RELATIONAL',[],'Giving toward the speaker; requests use ください, so くれてください and くれたいです are wrong as drills.'],
 'よる':['RELATIONAL',[],'Used as によると, によって; not an action.'],
 '沿う':['RELATIONAL',[],'Used as に沿って; a relation, not an action.'],
 '欠く':['RELATIONAL',[],'Lacking is a relation (注意を欠く).'],
 '隔てる':['RELATIONAL',[],'Usually a wall or river separates two places; a relation.'],
 '含む':['RELATIONAL',[],'Including is a relation (税金を含む).'],
 '勝る':['RELATIONAL',[],'Being superior is a relation.'],
 '合う':['RELATIONAL',[],'Fitting or matching is a relation (サイズが合う).'],
 '盗む':['HARMFUL',[],'Stealing: a request or wish to steal is not a useful drill; 盗んではいけません is.'],
 'いじめる':['HARMFUL',[],'Bullying; いじめてはいけません is the useful sentence.'],
 '偽る':['HARMFUL',[],'Deceiving; 偽ってはいけません is the useful sentence.'],
 '殴る':['HARMFUL',[],'Hitting someone; 殴ってはいけません is the useful sentence.'],
 '噛み付く':['HARMFUL',[],'Biting someone.'],
 '巻き込む':['HARMFUL',[],'Dragging someone into trouble; 人を巻き込んではいけません is the useful sentence.'],
 '虐げる':['HARMFUL',[],'Oppressing someone.'],
 '苦しめる':['HARMFUL',[],'Making someone suffer.'],
 '撃つ':['HARMFUL',[],'Shooting.'],
 '絞める':['HARMFUL',[],'Usually strangling (首を絞める).'],
 '斬る':['HARMFUL',[],'Cutting someone down.'],
 '刺す':['HARMFUL',[],'Stabbing (also a bee sting); a request is not a useful drill.'],
 '裏切る':['HARMFUL',[],'Betrayal; 裏切ってはいけません is the useful sentence.'],
 '奪う':['HARMFUL',[],'Taking by force.'],
 '殺す':['HARMFUL',[],'Killing; 殺してはいけません is the useful sentence.'],
 '襲う':['HARMFUL',[],'Attacking.']
});
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Bound to V000001–V005744, the Master the F27-002 screen covered; verbs promoted in v2.70 (V005745+) take a verb-limit sheet row.
function unclassified(){const cls=base.classes();return require('./master-vocabulary.js').entries.filter(e=>e.id<='V005744'&&/^V[123]$/.test(e.pos)&&!cls.has(e.id));}
function screen(){
 const un=unclassified(),count=new Map();for(const e of un)count.set(e.japanese,(count.get(e.japanese)||0)+1);
 const used=new Set(),out=[];
 for(const e of un){
  const key=SCREEN[e.id]?e.id:(count.get(e.japanese)===1&&SCREEN[e.japanese]?e.japanese:null);
  if(!key&&count.get(e.japanese)>1&&SCREEN[e.japanese])throw new Error('Ambiguous headword in screen: '+e.japanese);
  if(key)used.add(key);
  const [group,keep,reason]=key?SCREEN[key]:['VOLITIONAL',[],'Screened as a controllable action.'];
  out.push({masterId:e.id,verb:e.japanese,kana:e.kana,group,keep,reason});
 }
 for(const k of Object.keys(SCREEN))if(!used.has(k))throw new Error('Screen entry is not an unclassified Master verb: '+k);
 return freeze(out);
}
// The rules a proposed class would apply, assuming the V270-BASE-SHEET proposals (class rules only; no exceptions apply to
// newly classified verbs, which carry their own keep list).
function baseEffect(v){
 const removed=[],kept=[];
 for(const id of base.BASE){const o=base.output(v,id);if(!o)continue;
  const ex=base.RULES[v.group][id][0]==='EXCLUDE'&&!v.keep.includes(id);(ex?removed:kept).push(o);}
 return {removed,kept};
}
function rows(){
 const byId=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e]));
 return freeze(screen().filter(s=>s.group!=='VOLITIONAL').map(s=>{const e=baseEffect({...byId.get(s.masterId),group:s.group,keep:s.keep});return {...s,removed:e.removed,kept:e.kept};}));
}
function summary(){
 const s=screen(),c={};for(const x of s)c[x.group]=(c[x.group]||0)+1;
 return freeze({drafter,unclassified:s.length,counts:c,onSheets:s.filter(x=>x.group!=='VOLITIONAL').length,volitional:s.filter(x=>x.group==='VOLITIONAL').map(x=>x.verb)});
}
const keyOf=r=>r.masterId;
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.masterId,r.verb,r.group,r.keep])).digest('hex');
const readStore=(source)=>source||(fs.existsSync(STORE)?JSON.parse(fs.readFileSync(STORE,'utf8')):{schema:SCHEMA,decisions:[]});
function validate(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^V\d{6}$/.test(e.key||'')||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')throw new Error('Invalid owner class decision');
 return e;
}
function history(source){const s=readStore(source);if(s.schema!==SCHEMA||!Array.isArray(s.decisions))throw new Error('Unsupported owner class store');return freeze(s.decisions.map(e=>validate(JSON.parse(JSON.stringify(e)))));}
function latest(source){const m=new Map();for(const e of history(source))m.set(e.key,e);return m;}
// An ACCEPT with a note, or a REVISE, holds the row until NOTE_DISPOSITIONS records its outcome
// ('SHEET#row' → {group, keep}); a disposition with group VOLITIONAL removes the verb from the classes.
// V270-CLASS-SHEET-001/002 (all 71 ACCEPT with a note, 2026-12-14): every note confirms the class and calls the exclusions
// defaults, not grammatical bans. Two notes correct the keep list: 滑る (deliberate skiing/skating sense, スキーで滑りたいです)
// and なくす (eliminate sense, 無駄をなくしたいです) each add GP000003 KEEP.
const NOTE_DISPOSITIONS=Object.freeze(Object.fromEntries([
 ['V270-CLASS-SHEET-001#1','NONVOL',['GP000005']], // 死ぬ
 ['V270-CLASS-SHEET-001#2','NONVOL',['GP000003','GP000006']], // 知る
 ['V270-CLASS-SHEET-001#3','NONVOL',['GP000006']], // 終わる
 ['V270-CLASS-SHEET-001#4','NONVOL',[]], // 始まる
 ['V270-CLASS-SHEET-001#5','NONVOL',[]], // 開く
 ['V270-CLASS-SHEET-001#6','HARMFUL',[]], // いじめる
 ['V270-CLASS-SHEET-001#7','NONVOL',['GP000005']], // 遅れる
 ['V270-CLASS-SHEET-001#8','NONVOL',['GP000005']], // 怒る
 ['V270-CLASS-SHEET-001#9','NONVOL',['GP000003']], // 変わる
 ['V270-CLASS-SHEET-001#10','RELATIONAL',[]], // くれる
 ['V270-CLASS-SHEET-001#11','NONVOL',['GP000005']], // けがする
 ['V270-CLASS-SHEET-001#12','NONVOL',[]], // 心配する
 ['V270-CLASS-SHEET-001#13','NONVOL',['GP000003']], // 滑る // owner correction: add GP000003 KEEP
 ['V270-CLASS-SHEET-001#14','HARMFUL',[]], // 盗む
 ['V270-CLASS-SHEET-001#15','NONVOL',['GP000004']], // ぬれる
 ['V270-CLASS-SHEET-001#16','NONVOL',[]], // びっくりする
 ['V270-CLASS-SHEET-001#17','NONVOL',['GP000004','GP000005']], // 負ける
 ['V270-CLASS-SHEET-001#18','NONVOL',['GP000004','GP000005']], // 間違える
 ['V270-CLASS-SHEET-001#19','NONVOL',['GP000001']], // 喜ぶ
 ['V270-CLASS-SHEET-001#20','NONVOL',[]], // ぶつかる
 ['V270-CLASS-SHEET-001#21','HARMFUL',[]], // 偽る
 ['V270-CLASS-SHEET-001#22','NONVOL',[]], // 嫌がる
 ['V270-CLASS-SHEET-001#23','NONVOL',[]], // 憧れる
 ['V270-CLASS-SHEET-001#24','NONVOL',[]], // 行き過ぎる
 ['V270-CLASS-SHEET-001#25','NONVOL',[]], // 傷める
 ['V270-CLASS-SHEET-001#26','NONVOL',['GP000003']], // たどり着く
 ['V270-CLASS-SHEET-001#27','NONVOL',['GP000005']], // はみ出す
 ['V270-CLASS-SHEET-001#28','NONVOL',[]], // ひっくり返る
 ['V270-CLASS-SHEET-001#29','NONVOL',['GP000003']], // めぐり合う
 ['V270-CLASS-SHEET-001#30','NONVOL',[]], // 安らぐ
 ['V270-CLASS-SHEET-001#31','NONVOL',[]], // 引き起こす
 ['V270-CLASS-SHEET-001#32','HARMFUL',[]], // 殴る
 ['V270-CLASS-SHEET-001#33','NONVOL',[]], // 悔やむ
 ['V270-CLASS-SHEET-001#34','NONVOL',[]], // 懐かしむ
 ['V270-CLASS-SHEET-001#35','HARMFUL',[]], // 噛み付く
 ['V270-CLASS-SHEET-001#36','HARMFUL',[]], // 巻き込む
 ['V270-CLASS-SHEET-001#37','NONVOL',[]], // 悔いる
 ['V270-CLASS-SHEET-001#38','NONVOL',[]], // 開ける
 ['V270-CLASS-SHEET-001#39','RELATIONAL',[]], // 隔てる
 ['V270-CLASS-SHEET-001#40','NONVOL',[]], // 詰まらせる
 ['V270-CLASS-SHEET-002#1','HARMFUL',[]], // 虐げる
 ['V270-CLASS-SHEET-002#2','NONVOL',['GP000005']], // 恐れる
 ['V270-CLASS-SHEET-002#3','HARMFUL',[]], // 苦しめる
 ['V270-CLASS-SHEET-002#4','NONVOL',[]], // 群れる
 ['V270-CLASS-SHEET-002#5','NONVOL',[]], // 経る
 ['V270-CLASS-SHEET-002#6','NONVOL',['GP000005']], // しくじる
 ['V270-CLASS-SHEET-002#7','NONVOL',[]], // 哀れむ
 ['V270-CLASS-SHEET-002#8','RELATIONAL',[]], // よる
 ['V270-CLASS-SHEET-002#9','RELATIONAL',[]], // 沿う
 ['V270-CLASS-SHEET-002#10','HARMFUL',[]], // 撃つ
 ['V270-CLASS-SHEET-002#11','RELATIONAL',[]], // 欠く
 ['V270-CLASS-SHEET-002#12','NONVOL',[]], // 誤る
 ['V270-CLASS-SHEET-002#13','HARMFUL',[]], // 絞める
 ['V270-CLASS-SHEET-002#14','HARMFUL',[]], // 斬る
 ['V270-CLASS-SHEET-002#15','HARMFUL',[]], // 刺す
 ['V270-CLASS-SHEET-002#16','NONVOL',[]], // 広がる
 ['V270-CLASS-SHEET-002#17','NONVOL',['GP000003','GP000005']], // なくす // owner correction: add GP000003 KEEP
 ['V270-CLASS-SHEET-002#18','NONVOL',[]], // 悲しむ
 ['V270-CLASS-SHEET-002#19','NONVOL',[]], // 嫌う
 ['V270-CLASS-SHEET-002#20','NONVOL',[]], // 通じる
 ['V270-CLASS-SHEET-002#21','RELATIONAL',[]], // 含む
 ['V270-CLASS-SHEET-002#22','NONVOL',[]], // 苦しむ
 ['V270-CLASS-SHEET-002#23','NONVOL',[]], // 好む
 ['V270-CLASS-SHEET-002#24','NONVOL',['GP000005']], // 焦る
 ['V270-CLASS-SHEET-002#25','HARMFUL',[]], // 裏切る
 ['V270-CLASS-SHEET-002#26','NONVOL',[]], // 迫る
 ['V270-CLASS-SHEET-002#27','RELATIONAL',[]], // 勝る
 ['V270-CLASS-SHEET-002#28','HARMFUL',[]], // 奪う
 ['V270-CLASS-SHEET-002#29','HARMFUL',[]], // 殺す
 ['V270-CLASS-SHEET-002#30','HARMFUL',[]], // 襲う
 ['V270-CLASS-SHEET-002#31','RELATIONAL',[]], // 合う
].map(([k,group,keep])=>[k,Object.freeze({group,keep:Object.freeze(keep)})])));
function decided(r,d){const e=d.get(keyOf(r));if(!e||e.snapshot!==snapshot(r))return null;
 if(e.decision==='ACCEPT'&&!e.ownerNote)return {group:r.group,keep:r.keep};return NOTE_DISPOSITIONS[e.sheetId+'#'+e.sheetRow]||null;}
function status(source){const d=latest(source),all=rows(),ok=all.filter(r=>decided(r,d)).length;return {rows:all.length,decided:ok,pending:all.length-ok,open:ok!==all.length};}
// Master ID → {group, keep} for every accepted non-VOLITIONAL row (accepted rows apply even while others are open).
function effective(source){
 const d=latest(source),out={};
 for(const r of rows()){const x=decided(r,d);if(x&&x.group!=='VOLITIONAL')out[r.masterId]={group:x.group,keep:[...x.keep]};}
 return freeze(out);
}
function prepareSheet({number=1,offset=0,source}={}){
 const id='V270-CLASS-SHEET-'+String(number).padStart(3,'0'),d=latest(source),done=new Set(history(source).map(e=>e.key));
 const list=rows().filter(r=>!decided(r,d)&&!done.has(r.masterId)).slice(offset,offset+ROWS_PER_SHEET).map((r,n)=>freeze({sheet_id:id,row:String(n+1),master_id:r.masterId,verb:r.verb,kana:r.kana,
  proposed_class:r.group,keep_patterns:r.keep.join(' '),base_drills_removed:r.removed.join('、'),base_drills_kept:r.kept.join('、'),claude_reason:r.reason,
  snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows:list,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const t=ratification.parseCsv(csvText);
 if(!t.length||t[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[keyOf(r),r])),prior=history(source),entries=[],seen=new Set();let id=null;
 t.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V270 class sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  const x=live.get(r.master_id);
  if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+': row changed since export; re-export');
  if(seen.has(r.master_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.master_id);
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT or REVISE');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT or REVISE');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validate({sheetId:id,sheetRow:Number(r.row),key:r.master_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,STORE,COLUMNS,ROWS_PER_SHEET,SCREEN,NOTE_DISPOSITIONS,drafter,unclassified,screen,baseEffect,rows,summary,snapshot,keyOf,history,latest,status,effective,prepareSheet,importSheet});
