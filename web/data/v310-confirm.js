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
const CHANGED=Object.freeze({});
let DISP=null;
const DISPOSITIONS=()=>DISP||(DISP=Object.freeze({}));
const sheet=table.create({name:'confirm',schema:'V310-OWNER-CONFIRM-DECISIONS-1',sheetPrefix:'V310-CONFIRM-SHEET',store:path.join(__dirname,'v310-owner-confirm-decisions.json'),
 key:r=>r.id,snap:r=>[r.source,r.kind,r.patternId,r.proposed,r.kana,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['confirm_id',r=>r.id],['source',r=>r.source],['kind',r=>r.kind],['pattern_id',r=>r.patternId],['proposed',r=>r.proposed],['kana',r=>r.kana],['en',r=>r.en],['zh_tw',r=>r.zh],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,ROWS,RARITY,CHANGED,DISPOSITIONS,drafter,rows});
