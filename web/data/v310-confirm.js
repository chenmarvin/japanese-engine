'use strict';
// v3.10 V310-CONFIRM-SHEET-001: changes Claude completes from binding owner notes on the V310 sheets. Nothing here is used
// until the owner accepts it (owner rule: wording Claude completes goes on a confirmation sheet first).
// - V310-RULE-SHEET-001#10/#15: できる joins もう／まだ only in its "be ready / be done" sense. Master V000593 gives only the
//   ability sense, so, per the note's fallback, a curated completion pair is drafted. Both sentences are built from
//   Conjugation Engine forms (CF006, CF009 + いません).
// - V310-RULE-SHEET-001#26: further verbs whose bare なかなか～ない reads as "rarely" rather than a delay (the owner named 見る).
// - V310-CONTEXT-SHEET-002#1, 005#1: the owner asks the drill to name the target. The registry labels are どうして～か and
//   もう少しで／あと少しで～ところ, so the prompt lines differ from them and are confirmed here first.
// AI-drafted by Claude (claude-opus-5-5), 2026-12-21.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-21'});
const RARITY=Object.freeze(['会う','行く','使う','遊ぶ','読む','通う','訪ねる','訪れる','寄る','立ち寄る','見舞う','運動する','泳ぐ','歌う','踊る','食事する']);
// [confirm ID, source, kind, pattern, proposed, kana, en, zh, reason]
const ROWS=Object.freeze([
 ['V310F001','V310-RULE-SHEET-001#10','CURATED_ITEM','GP000008','晩ご飯はもうできました','ばんごはんはもうできました','Dinner is already ready.','晚餐已經做好了。',
  'できる in the "be ready / be done" sense, as the owner asks; its Master entry (V000593) gives only "can; be able to", so the bare drill cannot select the sense. 晩ご飯は makes the completion reading clear.'],
 ['V310F002','V310-RULE-SHEET-001#15','CURATED_ITEM','GP000009','晩ご飯はまだできていません','ばんごはんはまだできていません','Dinner isn\'t ready yet.','晚餐還沒做好。',
  'The counterpart the owner names (まだできていません with もうできました), same subject.'],
 ['V310F003','V310-RULE-SHEET-001#26','RULE_EXCEPTIONS','GP000019',RARITY.join('、'),'','Bare なかなか～ない drills leave out these verbs, as they do 見る.','なかなか～ない的單獨練習不收這些動詞，和「見る」一樣。',
  'Each bare なかなか～ない here usually reads as "rarely" or "not often" (なかなか会わない "we rarely meet", なかなか行かない "I rarely go") rather than a delayed expected action. Verbs that keep a delay or reluctance reading stay (なかなか寝ない, なかなか来ない, なかなか食べない, なかなか買わない). These remain fine in curated context.'],
 ['V310F004','V310-CONTEXT-SHEET-002#1','PROMPT_LINE','GP000013','どうして～んですか','','Ask the person concerned with どうして～んですか.','用「どうして～んですか」直接問當事人。',
  'The owner asks the learner to address the person concerned with どうして～んですか; the registry label どうして～か stays for detection and Help.'],
 ['V310F005','V310-CONTEXT-SHEET-005#1','PROMPT_LINE','GP000034','もう少しで～ところでした','','Use もう少しで～ところでした.','請用「もう少しで～ところでした」。',
  'The owner asks the drill to specify the starter; あと少しで stays valid in Help but is not the answer here. The registry label もう少しで／あと少しで～ところ is unchanged.']
].map(([id,source,kind,patternId,proposed,kana,en,zh,reason])=>Object.freeze({id,source,kind,patternId,proposed,kana,en,zh,reason})));
function rows(){
 const M=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])),ce=require('../conjugation-engine.js'),g=ce.generate(M.get('V000593'));
 if(ROWS[0].proposed!=='晩ご飯はもう'+g.find(f=>f.id==='CF006').surface||ROWS[1].proposed!=='晩ご飯はまだ'+g.find(f=>f.id==='CF009').surface+'いません')throw new Error('Curated できる items must use engine forms');
 return ROWS;
}
// Owner decisions 2026-12-21 on V310-CONFIRM-SHEET-001: all 5 ACCEPT. Corrections applied as given:
// - #1: en "Dinner is ready now."; the generic できる exclusion stays (the engine cannot select the completion sense).
// - #3: all 16 verbs approved, plus 見る and the earlier exceptions, for GP000019 only. 買う may read as low frequency, so per
//   the note ("use it only if the expected purchase is clear, or omit it from the bare pool") it is left out of the bare pool,
//   which has no context to make the purchase expected.
// - #4: the owner's instruction wording; なんですか after non-past nouns and な-adjectives is accepted (the item build adds な).
// - #2, #5: accepted as drafted (あと少しで stays valid in Help and the registry; not an accepted answer when もう少しで is fixed).
const CHANGED=Object.freeze({
 V310F001:{kind:'REVISED',row:{en:'Dinner is ready now.'},note:'V310-CONFIRM-SHEET-001#1: owner wording.'},
 V310F003:{kind:'REVISED',row:{proposed:[...RARITY,'買う'].join('、')},note:'V310-CONFIRM-SHEET-001#3: approved; 買う left out of the bare pool per the note.'},
 V310F004:{kind:'REVISED',row:{en:'Ask why, using どうして～んですか. If the question is about someone’s action, ask that person directly.',zh:'請用「どうして～んですか」詢問原因；如果是問某人的行為，就直接問當事人。'},note:'V310-CONFIRM-SHEET-001#4: owner wording.'},
 V310F002:{kind:'KEEP',note:'V310-CONFIRM-SHEET-001#2: accepted as drafted.'},
 V310F005:{kind:'KEEP',note:'V310-CONFIRM-SHEET-001#5: accepted as drafted.'}});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=table.inSheetOrder(rows(),r=>r.id,[['V310-CONFIRM-SHEET-001',0,5]],CHANGED));
// The confirmed なかなか exceptions for GP000019 VOLITIONAL bare drills ([] until accepted).
function nakanakaExcept(source){const e=sheet.effective(source);if(!e)return [];return e.find(r=>r.id==='V310F003').proposed.split('、');}
// The confirmed curated completion items and prompt lines (null until accepted).
function accepted(source){const e=sheet.effective(source);if(!e)return null;const by=id=>e.find(r=>r.id===id);
 return {curated:['V310F001','V310F002'].map(id=>({id,patternId:by(id).patternId,japanese:by(id).proposed,reading:by(id).kana,en:by(id).en,zh:by(id).zh})),
  promptLine:{GP000013:{target:by('V310F004').proposed,en:by('V310F004').en,zh:by('V310F004').zh},GP000034:{target:by('V310F005').proposed,en:by('V310F005').en,zh:by('V310F005').zh}},
  nakanakaExcept:nakanakaExcept(source)};}
const sheet=table.create({name:'confirm',schema:'V310-OWNER-CONFIRM-DECISIONS-1',sheetPrefix:'V310-CONFIRM-SHEET',store:path.join(__dirname,'v310-owner-confirm-decisions.json'),
 key:r=>r.id,snap:r=>[r.source,r.kind,r.patternId,r.proposed,r.kana,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['confirm_id',r=>r.id],['source',r=>r.source],['kind',r=>r.kind],['pattern_id',r=>r.patternId],['proposed',r=>r.proposed],['kana',r=>r.kana],['en',r=>r.en],['zh_tw',r=>r.zh],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,ROWS,RARITY,CHANGED,DISPOSITIONS,drafter,rows,nakanakaExcept,accepted});
