'use strict';
// v3.10 F31-001 (OD-1 (a), OD-2 (a)): the rule table for the six engine-built N5/N4 patterns that had no generator:
// GP000007 あまり～ません, GP000008 もう～ました, GP000009 まだ～ていません, GP000018 そんなに～ない, GP000019 なかなか～ない
// and GP000028 ～と思う. Each row decides one pattern for one word group: the five verb classes of the accepted v2.70
// base-pattern table (an unlisted verb is VOLITIONAL, as there) and i-adjectives, な-adjectives and nouns. A row is ALLOW or
// EXCLUDE; `except` names the words that go the other way (EXCLUDE-listed words of an ALLOW row, KEEP-listed words of an
// EXCLUDE row), so a mixed class is not decided by its majority alone. The forms come from the Conjugation and Adjective
// Engines (requirements §7); this module never spells a form. Rules are context-free generation defaults, not grammatical
// prohibitions (owner rule, V220-GRAMMAR-SHEET-002). Drafted by Claude (claude-opus-5-5), 2026-12-21; the owner decides
// every row on V310-RULE-SHEET-001. Nothing is generated until every row is decided.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-21'});
const IDS=Object.freeze(['GP000007','GP000008','GP000009','GP000018','GP000019','GP000028']);
const HELP=Object.freeze({GP000007:'HT000084',GP000008:'HT000085',GP000009:'HT000086',GP000018:'HT000094',GP000019:'HT000095',GP000028:'HT000101'});
const GROUPS=Object.freeze(['VOLITIONAL','NONVOL','RELATIONAL','HARMFUL','HONORIFIC','A-i','A-na','N']);
// How each pattern is built, per word kind: [prefix, form key, suffix]. Verb keys are CF IDs; adjective keys are Adjective
// Engine keys. A な-adjective's plain form already ends in だ (静かだと思います); a noun would add だと思います.
const SHAPE=Object.freeze({
 GP000007:{prefix:'あまり',verb:['CF004',''],adj:['politePresentNegative','']},
 GP000008:{prefix:'もう',verb:['CF006','']},
 GP000009:{prefix:'まだ',verb:['CF009','いません']},
 GP000018:{prefix:'そんなに',verb:['CF003',''],adj:['plainPresentNegative','']},
 GP000019:{prefix:'なかなか',verb:['CF003','']},
 GP000028:{prefix:'',verb:['CF001','と思います'],adj:['plainPresentAffirmative','と思います'],noun:'だと思います'}});
// Verbs whose owner-accepted base exclusion removes every base drill (かむ 鼻をかむ, 澄ます 耳を澄ます, とかす 髪をとかす):
// the object these verbs need cannot be supplied, so no engine-built pattern takes them either.
const NO_OBJECT=Object.freeze(['V006305','V006511','V006540']);
// [pattern, group, ALLOW|EXCLUDE, except (headwords), reason]
const RULES=Object.freeze([
 // Applies to all six patterns: the drills use N5 and N4 words only.
 ['ALL','LEVEL','ALLOW',[],'These are N5/N4 patterns. The drills use N5 and N4 words only: bare N3 verbs usually need an object or a context (あまり務めません, もう見送りました), and the plain N5/N4 words give the clearest items. If this row is rejected, every level is used.'],
 // GP000007 あまり～ません: "not much / not often". The verb or adjective must allow degree or frequency.
 ['GP000007','VOLITIONAL','ALLOW',['いる'],'Habits and amounts: あまり食べません, あまり見ません, あまり行きません. いる is excluded: あまりいません needs a subject (人があまりいません) that a bare drill cannot supply.'],
 ['GP000007','NONVOL','EXCLUDE',['分かる','ある','要る','できる','降る','困る','疲れる','違う','変わる','聞こえる','見える','足りる','心配する','驚く','怒る','喜ぶ','知る'],'Most of these verbs name one-time events (死ぬ, 始まる, 消える, 割れる), where あまり reads oddly without context. The listed stative and degree verbs are kept: あまり分かりません, あまりありません, あまり降りません, あまり疲れません.'],
 ['GP000007','RELATIONAL','EXCLUDE',['合う','役に立つ','役立つ'],'Relations such as 関する, 対する and 属する do not take あまり. Kept: あまり合いません, あまり役に立ちません.'],
 ['GP000007','HARMFUL','EXCLUDE',[],'Harmful acts are kept out of habit drills (あまり殴りません).'],
 ['GP000007','HONORIFIC','EXCLUDE',[],'Honorific and humble verbs stay out of these drills, as in the other generated patterns.'],
 ['GP000007','A-i','ALLOW',[],'The textbook use: あまり高くないです, あまり寒くないです, あまりおいしくないです.'],
 ['GP000007','A-na','ALLOW',['同じ'],'あまり静かではありません, あまり上手ではありません. 同じ is excluded: it states sameness, not a degree.'],
 // GP000008 もう～ました: "already did".
 ['GP000008','VOLITIONAL','ALLOW',['いる'],'Completed actions: もう食べました, もう読みました, もう帰りました. いる is a state, so もういました is excluded.'],
 ['GP000008','NONVOL','ALLOW',['ある','要る','できる','違う','異なる','見える','聞こえる','知る','死ぬ'],'Events that can be already over: もう終わりました, もう始まりました, もう晴れました, もう分かりました. Excluded: the listed states (もうありました needs context), 知る (knowing is 知っています) and 死ぬ (not a learner drill).'],
 ['GP000008','RELATIONAL','EXCLUDE',[],'Relations are not completed events (もう関しました).'],
 ['GP000008','HARMFUL','EXCLUDE',[],'Harmful acts are kept out (もう殴りました).'],
 ['GP000008','HONORIFIC','EXCLUDE',[],'Honorific and humble verbs stay out of these drills.'],
 // GP000009 まだ～ていません: "have not yet done".
 ['GP000009','VOLITIONAL','ALLOW',['いる'],'Not yet done: まだ食べていません, まだ読んでいません, まだ帰っていません. いる is excluded (まだいていません is not used).'],
 ['GP000009','NONVOL','ALLOW',['ある','要る','できる','違う','異なる','見える','聞こえる','死ぬ','知る'],'Events that have not happened yet: まだ始まっていません, まだ届いていません, まだ決まっていません. Excluded: the listed states, 死ぬ (まだ死んでいません is not a learner drill) and 知る ("I don\'t know yet" is まだ知りません, not まだ知っていません).'],
 ['GP000009','RELATIONAL','EXCLUDE',[],'Relations are not events that happen (まだ関していません).'],
 ['GP000009','HARMFUL','EXCLUDE',[],'Harmful acts are kept out of drills (まだ殴っていません).'],
 ['GP000009','HONORIFIC','EXCLUDE',[],'Honorific and humble verbs stay out of these drills.'],
 // GP000018 そんなに～ない: "not that much / not so".
 ['GP000018','VOLITIONAL','ALLOW',['いる'],'そんなに食べない, そんなに飲まない, そんなに働かない. いる is excluded, as for あまり.'],
 ['GP000018','NONVOL','EXCLUDE',['分かる','ある','要る','できる','降る','困る','疲れる','違う','変わる','足りる','心配する','驚く','怒る','喜ぶ','知る'],'The same split as あまり: one-time events are excluded; the listed degree verbs are kept (そんなに疲れない, そんなに困らない, そんなに違わない).'],
 ['GP000018','RELATIONAL','EXCLUDE',['合う','役に立つ','役立つ'],'As for あまり: そんなに役に立たない is kept.'],
 ['GP000018','HARMFUL','EXCLUDE',[],'Harmful acts are kept out of drills (そんなに殴らない).'],
 ['GP000018','HONORIFIC','EXCLUDE',[],'Honorific and humble verbs stay out of these drills.'],
 ['GP000018','A-i','ALLOW',[],'The main use: そんなに高くない, そんなに難しくない, そんなに遠くない.'],
 ['GP000018','A-na','ALLOW',['同じ'],'そんなに静かではない, そんなに有名ではない. 同じ is excluded, as for あまり.'],
 // GP000019 なかなか～ない: "not easily / not readily": something does not happen as expected.
 ['GP000019','VOLITIONAL','ALLOW',['いる'],'A person who does not readily do something: なかなか寝ない, なかなか来ない, なかなか決めない. The plain negative is used; the potential (なかなか眠れない) is also natural but is left to Help, so that no form is guessed per verb.'],
 ['GP000019','NONVOL','ALLOW',['ある','要る','違う','異なる','死ぬ','知る'],'Events that do not happen as expected: なかなか終わらない, なかなか治らない, なかなか晴れない, なかなか分からない. Excluded: ある (なかなかない means "rare"), 要る, 違う, 異なる, 死ぬ and 知る.'],
 ['GP000019','RELATIONAL','EXCLUDE',[],'Relations do not "fail to happen" (なかなか関しない).'],
 ['GP000019','HARMFUL','EXCLUDE',[],'Harmful acts are kept out of drills (なかなか殴らない).'],
 ['GP000019','HONORIFIC','EXCLUDE',[],'Honorific and humble verbs stay out of these drills.'],
 ['GP000019','A-i','EXCLUDE',[],'With an adjective, なかなか usually means "quite" (なかなかおいしい); a negative drill (なかなか高くない) would teach a rare use.'],
 ['GP000019','A-na','EXCLUDE',[],'As for i-adjectives (なかなか上手 means "quite good").'],
 // GP000028 ～と思う: "I think that ~". The speaker's opinion or guess.
 ['GP000028','VOLITIONAL','ALLOW',['いる'],'A guess about an action: 行くと思います, 来ると思います, 買うと思います. いる is excluded: いると思います needs a subject a bare drill cannot supply.'],
 ['GP000028','NONVOL','ALLOW',['死ぬ','要る','知る'],'A guess about an event: 降ると思います, 終わると思います, 分かると思います. Excluded: 死ぬ (a guess about a death is not a learner drill), 要る (needs its object) and 知る (知っていると思います is the natural form).'],
 ['GP000028','RELATIONAL','EXCLUDE',['合う','役に立つ','役立つ'],'Most relations need both sides stated (関すると思います). Kept: 合うと思います, 役に立つと思います.'],
 ['GP000028','HARMFUL','EXCLUDE',[],'A guess that someone will do harm is not a learner drill (殺すと思います).'],
 ['GP000028','HONORIFIC','EXCLUDE',[],'Honorific and humble verbs stay out of these drills.'],
 ['GP000028','A-i','ALLOW',[],'An opinion: 高いと思います, おいしいと思います, 難しいと思います.'],
 ['GP000028','A-na','ALLOW',[],'An opinion with だ: 静かだと思います, 便利だと思います, 大切だと思います.'],
 ['GP000028','N','EXCLUDE',[],'Most nouns need a subject for a natural guess (学生だと思います is fine, 経済だと思います is not). Noun items would need context, so nouns are left out.']
].map(([patternId,group,decision,except,reason])=>Object.freeze({key:patternId+':'+group,patternId,group,decision,except:Object.freeze(except),reason})));
let M=null,CLS=null;
function master(){return M||(M=require('./master-vocabulary.js').entries);}
// The accepted v2.70 classes (v2.70 verb-class sheets and the accepted v2.70–v3.00 verb-limit groups); unlisted verbs are
// VOLITIONAL. Words that are not verbs take their part of speech.
function groupOf(v){
 if(v.pos==='A-i'||v.pos==='A-na'||v.pos==='N')return v.pos;
 if(!/^V[123]$/.test(v.pos))return null;
 if(!CLS){const b=require('./v270-base-patterns.js');CLS=b.classes(require('./v270-verb-classes.js').effective());}
 return CLS.get(v.id)||'VOLITIONAL';
}
function levelOn(rules=RULES){const r=rules.find(x=>x.key==='ALL:LEVEL');return !!r&&r.decision==='ALLOW';}
function ruleFor(patternId,group,rules=RULES){return rules.find(r=>r.patternId===patternId&&r.group===group)||null;}
// The pattern's output for one word, or an Error saying why it is not generated.
function build(v,patternId,rules=RULES){
 const g=groupOf(v),r=g&&ruleFor(patternId,g,rules);
 if(!r)return new Error(patternId+' is not generated for '+v.japanese+' ('+(g||v.pos)+')');
 const allowed=(r.decision==='ALLOW')!==r.except.includes(v.japanese);
 if(!allowed)return new Error(patternId+' is not generated for '+v.japanese+' ('+g+' rule)');
 if(levelOn(rules)&&v.jlpt!=='N5'&&v.jlpt!=='N4')return new Error(patternId+' uses N5 and N4 words only; not generated for '+v.japanese+' ('+v.jlpt+')');
 if(NO_OBJECT.includes(v.id))return new Error(patternId+' is not generated for '+v.japanese+': the object it needs cannot be supplied');
 const s=SHAPE[patternId];let f,suffix;
 if(/^V[123]$/.test(v.pos)){f=require('../conjugation-engine.js').generate(v).find(x=>x.id===s.verb[0]);suffix=s.verb[1];
  if(!f||f.applicability==='not-applicable'||f.applicability==='restricted')return new Error(s.verb[0]+' unavailable for '+v.japanese);}
 else if(v.pos==='N'){if(!s.noun)return new Error(patternId+' takes no noun');return {surface:v.japanese+s.noun,reading:v.kana+SUFFIX_KANA[s.noun],inputFormId:null};}
 else{if(!s.adj)return new Error(patternId+' takes no adjective');f=require('../adjective-engine.js').generate(v).find(x=>x.key===s.adj[0]);suffix=s.adj[1];
  }
 const read=f.reading==null?f.surface:f.reading;
 return {surface:s.prefix+f.surface+suffix,reading:(s.prefix?PREFIX_KANA[s.prefix]:'')+read+SUFFIX_KANA[suffix],inputFormId:f.id||f.formDefinitionId||null};
}
const PREFIX_KANA=Object.freeze({'あまり':'あまり','もう':'もう','まだ':'まだ','そんなに':'そんなに','なかなか':'なかなか'});
// Suffix readings: と思います is written with a kanji, so the reading spells it in kana.
const SUFFIX_KANA=Object.freeze({'':'','いません':'いません','と思います':'とおもいます','だと思います':'だとおもいます'});
// Sample outputs per row for the owner to judge: three from the most basic Master words of the group (lowest IDs) and two
// from the N4 words, so a rule is not judged on the easiest words only. The LEVEL row shows N3 words it keeps out.
function samples(r){if(r.key==='ALL:LEVEL')return master().filter(v=>v.jlpt==='N3'&&groupOf(v)==='VOLITIONAL').slice(0,3).map(v=>v.japanese+' (N3, not drilled)');
 return [...pick(r,master(),3),...pick(r,master().filter(v=>v.jlpt==='N4'),2)];}
function pick(r,list,n){const out=[];for(const v of list){if(out.length>=n)break;if(groupOf(v)!==r.group)continue;if(r.decision==='EXCLUDE'&&!r.except.includes(v.japanese))continue;
 const b=build(v,r.patternId);if(!(b instanceof Error))out.push(b.surface);}return out;}
function rows(){return RULES;}
// Owner dispositions for V310-RULE-SHEET-001; empty until the sheet comes back.
// Owner decisions 2026-12-21 on V310-RULE-SHEET-001: all 40 ACCEPT, each with a note. The notes are binding:
// - The level row is a pedagogical filter for these six bare drills only, not for Master or the curated noun and context items (#1).
// - Every EXCLUDE and exception is a context-free generator policy, not a grammar ban (#2–#40); curated items may use them.
// - #10, #15: できる may join もう／まだ in its "be ready / be done" sense if the entry supports it; otherwise it stays out
//   of the generic pool and a curated completion item is added. Master V000593 gives only "can; be able to", so できる stays
//   excepted and the curated pair (もうできました／まだできていません) goes on V310-CONFIRM-SHEET-001.
// - #26: なかなか bare drills keep only verbs with a delayed or expected-action reading; frequency verbs that read as "rarely"
//   (the owner's example 見る) are excepted. 見る is applied now; the further verbs Claude identifies go on
//   V310-CONFIRM-SHEET-001 and join the list once accepted.
// - #27: the owner's exception list, applied as given.
// - #40: noun + だと思います stays a core pattern in Help, validation and curated items; only the bare noun drill is excluded.
const CHANGED=Object.freeze({
 'GP000008:NONVOL':{except:['ある','要る','違う','異なる','見える','聞こえる','知る','死ぬ','できる'],
  reason:'Events that can be already over: もう終わりました, もう始まりました, もう分かりました. Excepted in bare drills (owner #10, not grammar bans): the listed states, 知る, 死ぬ; できる because its Master entry gives only the ability sense, so a curated completion item is used instead.'},
 'GP000009:NONVOL':{except:['ある','要る','違う','異なる','見える','聞こえる','死ぬ','知る','できる'],
  reason:'Events that have not happened yet: まだ始まっていません, まだ届いていません. Excepted in bare drills (owner #15): the listed states, 死ぬ, 知る (まだ知りません is the normal learner model, though まだ知っていません is not impossible in every context); できる because its Master entry gives only the ability sense, so a curated pair is used instead.'},
 'GP000019:VOLITIONAL':{except:['いる','見る'],
  reason:'A delayed or expected action that does not happen readily: なかなか寝ない, なかなか来ない, なかなか決めない. Excepted: いる, and verbs whose bare なかなか～ない reads as "rarely" (owner #26: 見る; further verbs on V310-CONFIRM-SHEET-001).'},
 'GP000019:NONVOL':{except:['ある','要る','違う','異なる','死ぬ','知る','遅れる','怒る','疲れる','困る','心配する','驚く','喜ぶ'],
  reason:'Expected events or results that do not come readily: なかなか終わらない, なかなか治らない, なかなか晴れない, なかなか分からない. Excepted as conservative bare-drill defaults (owner #27): ある (なかなかない means "rare"), 要る, 違う, 異なる, 死ぬ, 知る, and verbs that would read as reliability or low propensity (遅れる, 怒る, 疲れる, 困る, 心配する, 驚く, 喜ぶ).'}});
const SHEET_ROW=Object.freeze({'GP000008:NONVOL':10,'GP000009:NONVOL':15,'GP000019:VOLITIONAL':26,'GP000019:NONVOL':27});
let DISP=null;
function DISPOSITIONS(){
 if(DISP)return DISP;const changed={};
 for(const [k,row] of Object.entries(CHANGED))changed[k]={kind:'REVISED',row,note:'V310-RULE-SHEET-001#'+SHEET_ROW[k]+': owner correction applied.'};
 return DISP=table.inSheetOrder(rows(),r=>r.key,[['V310-RULE-SHEET-001',0,40]],changed);
}
const sheet=table.create({name:'rule',schema:'V310-OWNER-RULE-DECISIONS-1',sheetPrefix:'V310-RULE-SHEET',store:path.join(__dirname,'v310-owner-rule-decisions.json'),
 key:r=>r.key,snap:r=>[r.decision,r.except.join('、'),r.reason],rows,dispositions:DISPOSITIONS,
 columns:[['pattern_id',r=>r.patternId],['pattern',r=>r.patternId==='ALL'?'all six patterns':require('../grammar-patterns.js').getById(r.patternId).patternJa],['help_topic',r=>HELP[r.patternId]||''],
  ['word_group',r=>r.group],['decision',r=>r.decision],['except',r=>r.except.join('、')],['samples',r=>samples(r).join('、')],['claude_reason',r=>r.reason]]});
// The table the generators use: the owner-accepted rows, with the なかなか exceptions confirmed on V310-CONFIRM-SHEET-001#3
// added to GP000019:VOLITIONAL (GP000019 only). null until both are accepted.
function generatorRules(){const e=sheet.effective(),add=require('./v310-confirm.js').nakanakaExcept();if(!e||!add.length)return null;
 return Object.freeze(e.map(r=>r.key==='GP000019:VOLITIONAL'?Object.freeze({...r,except:[...new Set([...r.except,...add])]}):r));}
module.exports=Object.freeze({...sheet,generatorRules,IDS,HELP,GROUPS,SHAPE,RULES,NO_OBJECT,PREFIX_KANA,CHANGED,DISPOSITIONS,drafter,rows,groupOf,ruleFor,levelOn,build,samples});
