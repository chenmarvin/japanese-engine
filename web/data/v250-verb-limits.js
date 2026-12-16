'use strict';
// v2.50 F25-006: targeted verb-limit review for the 177 verbs added in v2.50 (V005251–V005740), the same review v2.40
// gave its verbs (V240-VERB-LIMITS-SHEET-001). Until every row is ACCEPTed (and its snapshot still matches), effective()
// is null and the Grammar Engine generates none of these verbs for ために, ようにする, Nに＋受身, つもり, てみる, ことにする,
// 使役Vてください, ところだ (its refusal of verbs after V003750 without a row) or the v2.50 generators (AC-F25-006-02).
// Columns, groups and flags as v2.40, plus one column per v2.50 generator under the verb-limit rule (AC-F25-006-01):
// たびに, 最中に and ているうちに. ば～ほど is a closed list of 30 verbs and takes no new verb. Flags are conservative
// generation defaults for context-free drills, not grammatical prohibitions.
// The verbs are Master V005251–V005740 (promoted 2026-12-12), checked against the v2.50 effective entries.
// Row: [verb, group, ために, ようにする, ないようにする, passive, deliberate, たびに, 最中に, ているうちに, reason]
// A = ALLOW, E = EXCLUDE
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const fs=require('fs'),path=require('path'),STORE=path.join(__dirname,'v250-owner-verb-limit-decisions.json');
const SCHEMA='V250-OWNER-VERB-LIMIT-DECISIONS-1',SHEET=/^V250-VERB-LIMITS-SHEET-\d{3}$/,FIRST='V005251',LAST='V005740';
const storeData=fs.existsSync(STORE)?require(STORE):{schema:SCHEMA,decisions:[]};
const DECISIONS=Object.freeze(['ACCEPT','REVISE']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','master_id','verb','kana','group','tame_ni','you_ni_suru','nai_you_ni_suru','passive','deliberate','tabi_ni','saichuu_ni','uchi_ni',
 'claude_reason','snapshot','owner_decision','owner_note']);
const GROUPS=Object.freeze({VOLITIONAL:'Controllable action.',NONVOL:'Not normally under the subject\'s control.',HONORIFIC:'Humble or honorific verb.',
 HARMFUL:'Harmful act: kept out of intention, request and trial items.'});
const LIMITS=Object.freeze([
 ['連れて行く','VOLITIONAL','A','A','E','A','A','A','E','E','連れて行かれる is natural; a single trip, so no ongoing-action items.'],
 ['連れてくる','VOLITIONAL','A','A','E','A','A','A','E','E','A single trip, so no ongoing-action items.'],
 ['やってくる','NONVOL','E','E','E','E','E','A','E','E','Arrival (台風がやってくる); やってくるたびに is natural.'],
 ['なさる','HONORIFIC','E','E','E','E','E','E','E','E','Honorific する; not drilled in these patterns.'],
 ['恋する','NONVOL','E','E','A','E','E','A','E','E','Not usually a decision; 恋しないようにする and 恋するたびに are natural.'],
 ['取り扱う','VOLITIONAL','A','A','E','A','A','E','E','E','The deal-in sense describes a business, not an ongoing action.'],
 ['取り寄せる','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['承る','HONORIFIC','E','E','E','E','E','E','E','E','Humble 受ける／聞く; not drilled in these patterns.'],
 ['積もる','NONVOL','E','E','A','E','E','A','E','E','ほこりが積もらないようにする and 雪が積もるたびに are natural.'],
 ['貸し出す','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['彫る','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['当たる','NONVOL','E','E','A','E','E','A','E','E','ボールに当たらないようにする and 当たるたびに (each win) are natural.'],
 ['立ち直る','NONVOL','E','E','E','E','E','E','E','E','A result, not a step-by-step action; 立ち直るために needs context.'],
 ['砕く','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['砕ける','NONVOL','E','E','E','E','E','A','E','E','波が砕けるたびに is natural.'],
 ['受け付ける','VOLITIONAL','E','A','E','A','A','E','E','E','An institution\'s action; 受け付けるようにする (make a practice of accepting) and 受け付けられる are natural.'],
 ['助かる','NONVOL','E','E','E','E','E','E','E','E','A result (命が助かる), not an action.'],
 ['染まる','NONVOL','E','E','A','E','E','E','E','E','染まらないようにする is natural.'],
 ['錆びる','NONVOL','E','E','A','E','E','E','E','E','錆びないようにする is natural.'],
 ['認める','VOLITIONAL','E','A','E','A','A','E','E','E','認めるようにする and 認められる are natural; 認めるために is not.'],
 ['撒く','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['しまう','VOLITIONAL','A','A','E','A','A','A','E','E','Put-away sense only; the auxiliary ～てしまう is not drilled here.'],
 ['裏返す','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['指差す','VOLITIONAL','E','E','A','A','A','E','E','E','人を指差さないようにする (manners) and 指差される are natural.'],
 ['薄まる','NONVOL','E','E','A','E','E','E','E','E','味が薄まらないようにする is natural.'],
 ['もてる','NONVOL','E','E','E','E','E','E','E','E','A state (popularity), not an action.'],
 ['もてなす','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['煮える','NONVOL','E','E','E','E','E','E','E','E','A cooking result; 煮えないようにする is not natural.'],
 ['取り組む','VOLITIONAL','A','A','E','E','A','A','A','A','Intransitive (に取り組む).'],
 ['透き通る','NONVOL','E','E','E','E','E','E','E','E','Describes a quality (透き通った水), not an action.'],
 ['背負う','VOLITIONAL','A','A','E','E','A','A','E','E','背負っている describes a state, so no ongoing-action items.'],
 ['取り除く','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['取り入れる','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['冷え込む','NONVOL','E','E','E','E','E','A','E','E','Weather; 冷え込むたびに is natural.'],
 ['映す','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['腫れる','NONVOL','E','E','A','E','E','E','E','E','腫れないようにする (cool it to keep it from swelling) is natural.'],
 ['蹴る','VOLITIONAL','A','A','E','A','A','A','E','E','Ball and game contexts; 蹴られる is natural.'],
 ['混ぜる','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['縮める','VOLITIONAL','A','A','E','A','A','E','E','E',''],
 ['信じる','VOLITIONAL','E','A','E','A','A','E','E','E','信じるようにする and 信じられる are natural; 信じられる is also the potential form.'],
 ['目立つ','NONVOL','E','E','A','E','E','E','E','E','目立たないようにする is natural.'],
 ['立ち止まる','VOLITIONAL','E','A','E','E','A','A','E','E','Intransitive and brief; 立ち止まるために is unusual.'],
 ['除く','VOLITIONAL','A','A','E','A','A','E','E','E',''],
 ['招く','VOLITIONAL','A','A','E','A','A','A','E','E','The bring-about sense (誤解を招く) is not deliberate.'],
 ['照れる','NONVOL','E','E','A','E','E','E','E','E','照れないようにする is natural.'],
 ['省く','VOLITIONAL','A','A','E','A','A','E','E','E',''],
 ['譲る','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['酔う','NONVOL','E','E','A','E','E','A','E','E','酔わないようにする and 酔うたびに are natural.'],
 ['澄む','NONVOL','E','E','E','E','E','E','E','E','Describes a quality (澄んだ空気).'],
 ['担ぐ','VOLITIONAL','A','A','E','A','A','A','E','E','担がれる also means "be fooled".'],
 ['突き当たる','NONVOL','E','E','E','E','E','E','E','E','Describes where a road ends, or meeting a problem.'],
 ['暮らす','VOLITIONAL','A','A','E','E','A','E','E','A','暮らしているうちに is natural; 暮らしている最中に is not.'],
 ['拭く','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['逆らう','VOLITIONAL','E','E','A','E','A','A','E','E','逆らわないようにする and 逆らうたびに are natural; 逆らうために is not.'],
 ['見守る','VOLITIONAL','A','A','E','A','A','E','E','A','見守っているうちに is natural.'],
 ['見落とす','NONVOL','E','E','A','E','E','E','E','E','A mistake; 見落とさないようにする is natural.'],
 ['固まる','NONVOL','E','E','A','E','E','E','E','E','固まらないようにする is natural.'],
 ['振り向く','VOLITIONAL','E','E','E','E','A','A','E','E','Brief movement; 振り向くために and 振り向くようにする are unusual.'],
 ['寝かせる','VOLITIONAL','A','A','E','E','A','A','E','E',''],
 ['しみる','NONVOL','E','E','E','E','E','A','E','E','しみるたびに (it stings every time) is natural.'],
 ['目指す','VOLITIONAL','A','A','E','E','A','E','E','E','A goal, not an ongoing action.'],
 ['進める','VOLITIONAL','A','A','E','A','A','E','A','A',''],
 ['混ざる','NONVOL','E','E','A','E','E','E','E','E','混ざらないようにする is natural.'],
 ['割り込む','VOLITIONAL','E','E','A','A','A','A','E','E','割り込まないようにする and 割り込まれる (adversity) are natural.'],
 ['出来上がる','NONVOL','E','E','E','E','E','A','E','E','作品が出来上がるたびに is natural.'],
 ['沈む','NONVOL','E','E','A','E','E','A','E','E','沈まないようにする (a boat) and 日が沈むたびに are natural.'],
 ['整える','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['生える','NONVOL','E','E','A','E','E','A','E','E','雑草が生えないようにする is natural.'],
 ['鳴る','NONVOL','E','E','A','E','E','A','E','E','電話が鳴るたびに is natural.'],
 ['稼ぐ','VOLITIONAL','A','A','E','E','A','A','E','E',''],
 ['切れる','NONVOL','E','E','A','E','E','A','E','E','切れないようにする and 電池が切れるたびに are natural.'],
 ['気に入る','NONVOL','E','E','E','E','E','E','E','E','A feeling, not an action.'],
 ['仕上げる','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['取り上げる','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['振る','VOLITIONAL','A','A','E','A','A','A','E','E','振られる (be dumped) is natural; neutral contexts for the romance sense.'],
 ['待ち合わせる','VOLITIONAL','A','A','E','E','A','A','E','E',''],
 ['追い越す','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['返る','NONVOL','E','E','E','E','E','E','E','E','A return to a state (我に返る); not an action.'],
 ['立ち上がる','VOLITIONAL','A','A','E','E','A','A','E','E',''],
 ['慣れる','VOLITIONAL','A','A','E','E','E','E','E','E','A gradual change; 慣れるために and 早く慣れるようにする are natural; つもり／てみる are not.'],
 ['組み合わせる','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['掃く','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['受かる','NONVOL','E','E','E','E','E','E','E','E','A result (試験に受かる); the action is 受ける.'],
 ['組み立てる','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['憎む','NONVOL','E','E','A','A','E','E','E','E','A feeling; 憎まないようにする and 憎まれる are natural.'],
 ['補う','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['揃う','NONVOL','E','E','E','E','E','A','E','E','全員が揃うたびに is natural.'],
 ['揃える','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['怠ける','NONVOL','E','E','A','E','E','A','E','E','怠けないようにする and 怠けるたびに are natural; 怠けるために is not.'],
 ['投げる','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['付け加える','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['見逃す','NONVOL','E','E','A','E','E','E','E','E','The miss sense is not deliberate; 見逃さないようにする is natural.'],
 ['叩く','VOLITIONAL','A','A','E','A','A','A','A','E','Knocking and clapping contexts; avoid hitting people in items.'],
 ['責める','VOLITIONAL','E','E','A','A','E','A','E','E','責めないようにする and 責められる are natural; つもり／てみる are not.'],
 ['放す','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['燃やす','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['区切る','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['見比べる','VOLITIONAL','A','A','E','E','A','A','A','A',''],
 ['しゃべる','VOLITIONAL','A','A','A','E','A','A','A','A','しゃべらないようにする is natural.'],
 ['見失う','NONVOL','E','E','A','E','E','E','E','E','A mistake; 見失わないようにする is natural.'],
 ['散らかる','NONVOL','E','E','A','E','E','E','E','E','部屋が散らからないようにする is natural.'],
 ['取り返す','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['従う','VOLITIONAL','E','A','E','E','A','E','E','E','ルールに従うようにする is natural; 従うために is not.'],
 ['述べる','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['追い抜く','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['つかむ','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['潰す','VOLITIONAL','A','A','E','A','A','A','A','E','時間を潰すために is natural.'],
 ['潰れる','NONVOL','E','E','A','E','E','E','E','E','店が潰れないようにする is natural.'],
 ['起き上がる','VOLITIONAL','A','A','E','E','A','A','E','E',''],
 ['見習う','VOLITIONAL','A','A','E','E','A','E','E','E',''],
 ['言い返す','VOLITIONAL','E','E','A','A','A','A','E','E','言い返さないようにする and 言い返される are natural.'],
 ['思い込む','NONVOL','E','E','A','E','E','E','E','E','思い込まないようにする is natural.'],
 ['乗り遅れる','NONVOL','E','E','A','E','E','A','E','E','乗り遅れないようにする is natural.'],
 ['溺れる','NONVOL','E','E','A','E','E','E','E','E','溺れないようにする is natural.'],
 ['まとめる','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['点く','NONVOL','E','E','E','E','E','A','E','E','電気が点くたびに is natural.'],
 ['流れる','NONVOL','E','E','E','E','E','A','E','E','この曲が流れるたびに is natural.'],
 ['あてはまる','NONVOL','E','E','E','E','E','E','E','E','Describes fit, not an action.'],
 ['任せる','VOLITIONAL','A','A','E','A','A','E','E','E',''],
 ['濡らす','VOLITIONAL','E','E','A','E','A','E','E','E','Often accidental: 濡らさないようにする is natural.'],
 ['売り切れる','NONVOL','E','E','E','E','E','A','E','E',''],
 ['剥く','VOLITIONAL','A','A','E','E','A','A','A','A',''],
 ['抜ける','NONVOL','E','E','A','E','E','E','E','E','髪が抜けないようにする is natural.'],
 ['かぶせる','VOLITIONAL','A','A','E','A','A','A','E','E',''],
 ['微笑む','VOLITIONAL','E','A','E','E','A','E','E','E','微笑むようにする is natural.'],
 ['敷く','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['撫でる','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['並べる','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['呆れる','NONVOL','E','E','E','E','E','E','E','E','A reaction, not an action.'],
 ['亡くなる','NONVOL','E','E','E','E','E','E','E','E','Happens once (like 死ぬ); not drilled.'],
 ['磨く','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['なくなる','NONVOL','E','E','A','E','E','E','E','E','なくならないようにする is natural.'],
 ['鳴く','NONVOL','E','E','E','E','E','A','E','E','An animal\'s sound; 鳴くたびに is natural.'],
 ['儲かる','NONVOL','E','E','E','E','E','E','E','E','A result, not an action.'],
 ['儲ける','VOLITIONAL','A','A','E','E','A','E','E','E',''],
 ['優れる','NONVOL','E','E','E','E','E','E','E','E','A quality (優れている), not an action.'],
 ['溶ける','NONVOL','E','E','A','E','E','E','E','E','溶けないようにする is natural.'],
 ['略す','VOLITIONAL','A','A','E','A','A','E','E','E',''],
 ['流行る','NONVOL','E','E','E','E','E','A','E','E','風邪が流行るたびに is natural.'],
 ['ためる','VOLITIONAL','A','A','E','A','A','E','E','A','お金をためているうちに is natural.'],
 ['たまる','NONVOL','E','E','A','E','E','E','E','E','ストレスがたまらないようにする is natural.'],
 ['冷ます','VOLITIONAL','A','A','E','E','A','E','E','A',''],
 ['こぼす','NONVOL','E','E','A','E','E','A','E','E','Usually accidental: こぼさないようにする is natural.'],
 ['こぼれる','NONVOL','E','E','A','E','E','E','E','E',''],
 ['つぶやく','VOLITIONAL','E','E','E','E','A','A','E','E',''],
 ['嗅ぐ','VOLITIONAL','E','E','E','E','A','E','E','E','Brief action; 嗅いでみる is natural.'],
 ['ささやく','VOLITIONAL','E','E','E','A','A','E','E','E','ささやかれる is natural.'],
 ['おごる','VOLITIONAL','E','A','E','A','A','A','E','E','おごられる is natural.'],
 ['ふざける','VOLITIONAL','E','E','A','E','A','A','E','E','ふざけないようにする and ふざけるたびに are natural.'],
 ['からかう','HARMFUL','E','E','A','A','E','A','E','E','からかわないようにする and からかわれる are natural; not drilled as an intention.'],
 ['しびれる','NONVOL','E','E','A','E','E','E','E','E','足がしびれないようにする is natural.'],
 ['なめる','VOLITIONAL','E','E','A','A','A','E','E','E','Two senses (lick; underestimate): なめないようにする and なめられる are natural.'],
 ['茹でる','VOLITIONAL','A','A','E','E','A','A','A','A',''],
 ['つまずく','NONVOL','E','E','A','E','E','A','E','E','つまずかないようにする is natural.'],
 ['頷く','VOLITIONAL','E','A','E','E','A','A','E','E','頷くようにする (when listening) is natural.'],
 ['騙す','HARMFUL','E','E','A','A','E','E','E','E','騙さないようにする and 騙される are natural; not drilled as an intention.'],
 ['剃る','VOLITIONAL','A','A','E','E','A','A','A','E',''],
 ['避ける','VOLITIONAL','A','A','E','A','A','E','E','E',''],
 ['描く','VOLITIONAL','A','A','E','A','A','A','A','A',''],
 ['下ろす','VOLITIONAL','A','A','E','E','A','A','E','E',''],
 ['効く','NONVOL','E','E','E','E','E','E','E','E','A result (薬が効く), not an action.'],
 ['炊く','VOLITIONAL','A','A','E','E','A','A','A','A',''],
 ['におう','NONVOL','E','E','A','E','E','E','E','E','におわないようにする is natural.'],
 ['はがす','VOLITIONAL','A','A','E','A','A','A','A','E',''],
 ['吠える','NONVOL','E','E','A','A','E','A','E','E','吠えられる (adversity) and 吠えるたびに are natural.'],
 ['漏れる','NONVOL','E','E','A','E','E','E','E','E','漏れないようにする is natural.'],
 ['つける','VOLITIONAL','A','A','E','E','A','A','E','E',''],
 ['寝過ごす','NONVOL','E','E','A','E','E','A','E','E','寝過ごさないようにする is natural.'],
 ['まとまる','NONVOL','E','E','E','E','E','E','E','E','A result, not an action.'],
 ['寝ぼける','NONVOL','E','E','E','E','E','E','E','E','A state, not an action.'],
 ['吐く','NONVOL','E','E','A','E','E','E','E','E','吐かないようにする is natural; the vomit sense is not drilled further.'],
 ['載る','NONVOL','E','E','E','E','E','A','E','E','新聞に載るたびに is natural.'],
 ['ぶつける','VOLITIONAL','E','E','A','A','E','A','E','E','Often accidental: ぶつけないようにする and ぶつけられる are natural.'],
 ['亡くす','NONVOL','E','E','E','E','E','E','E','E','Losing someone through death; not drilled.'],
 ['抱く','VOLITIONAL','A','A','E','A','A','E','E','A','抱いているうちに (a baby falls asleep) is natural.'],
 ['混む','NONVOL','E','E','E','E','E','A','E','E','電車が混むたびに is natural.'],
 ['治す','VOLITIONAL','A','A','E','E','A','E','E','E','']
].map(Object.freeze));
const F={A:'ALLOW',E:'EXCLUDE'};
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const VERB=['V1','V2','V3'],vid=n=>'V'+String(n).padStart(6,'0');
// The new verbs: Master V005251–V005740, which must agree with the v2.50 effective entries (all 490 accepted, contiguous).
// Computed once per process (as in v270-verb-limits.js, v2.80 F28-007): the effective entries and Master do not change
// while it runs, and v270-base-patterns.js classes() reads these rows on every call.
let verbsCache=null;
function masterVerbs(){if(!verbsCache)verbsCache=freeze(computeVerbs());return verbsCache;}
function computeVerbs(){
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id>=FIRST&&e.id<=LAST);
 const eff=require('./v250-effective-entries.js').prepare().entries;
 if(eff.length!==490||eff.some((e,i)=>e.order!==i+1))throw new Error('v2.50 effective entries are not complete');
 const planned=eff.filter(e=>VERB.includes(e.pos)).map(e=>({id:vid(5250+e.order),japanese:e.headword,kana:e.kana,pos:e.pos}));
 if(master.length){const m=new Map(master.map(e=>[e.id,e]));for(const p of planned){const x=m.get(p.id);if(!x||x.japanese!==p.japanese||x.kana!==p.kana)throw new Error('Master '+p.id+' does not match the planned verb '+p.japanese);}}
 return planned;
}
function rows(){
 const by=new Map(masterVerbs().map(e=>[e.japanese,e]));
 const out=LIMITS.map(([verb,group,t,y,n,p,d,tb,sc,uc,reason])=>{const e=by.get(verb);if(!e)throw new Error('Not a v2.50 verb: '+verb);
  return {masterId:e.id,verb,kana:e.kana,group,tameNi:F[t],youNiSuru:F[y],youNiSuruNegative:F[n],passive:F[p],deliberate:F[d],tabiNi:F[tb],saichuuNi:F[sc],uchiNi:F[uc],reason:(GROUPS[group]+' '+reason).trim()};});
 if(out.length!==by.size||new Set(out.map(r=>r.masterId)).size!==out.length)throw new Error('Every v2.50 verb needs exactly one row');
 return out;
}
const snapshot=r=>crypto.createHash('sha256').update(JSON.stringify([r.masterId,r.verb,r.group,r.tameNi,r.youNiSuru,r.youNiSuruNegative,r.passive,r.deliberate,r.tabiNi,r.saichuuNi,r.uchiNi])).digest('hex');
function validateEntry(e){
 if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||!/^V\d{6}$/.test(e.masterId||'')||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
  e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')
  throw new Error('Invalid owner verb-limit decision');
 return e;
}
function history(source=storeData){
 if(!source||source.schema!==SCHEMA||!Array.isArray(source.decisions))throw new Error('Unsupported owner verb-limit store');
 return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
}
function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.masterId,e);return m;}
// An ACCEPT with a note is binding: the row counts as confirmed only once NOTE_DISPOSITIONS records that the note confirms
// it ('SHEET-ID:masterId'); a note asking for a change is applied through OWNER_CONTEXT (as v2.30), not by redrafting the row,
// so the confirmed snapshot stays on the sheet's values.
// V250-VERB-LIMITS-SHEET-001 (2026-12-12): all 177 rows ACCEPT with notes, all disposed here.
//   - 157 notes confirm the row as drafted. Many add prompt guidance (neutral sports contexts for 蹴る, licking food for
//     なめる, shoulder-carrying for 担ぐ, turning on a light for つける; never encourage hitting, blaming or deceiving), or
//     say that an EXCLUDE is a conservative drill default, not a grammatical ban (立ち直るために, 認めるために, 受かるために).
//     Recorded; no change. Conditional notes ("keep EXCLUDE if the generator cannot ensure such a sense") are decided by the
//     fact that the generators make context-free fragments and cannot ensure a sense: 燃やす uchi_ni, 吐く and ぶつける keep
//     the drafted EXCLUDE; 割り込む (64) deliberate becomes EXCLUDE (OWNER_REVISIONS).
//   - 20 "Accept with correction" notes give the corrected flag, applied as written through OWNER_REVISIONS (the confirmed
//     snapshot stays on the sheet's values, as in v2.30 and v2.40). Two exceptions:
//       見守る (55): saichuu_ni ALLOW only "for a bounded watching activity … if bounded contexts cannot be ensured, keep
//       saichuu_ni EXCLUDE": they cannot, so it stays EXCLUDE.
//       取り扱う (6): the ongoing patterns stay EXCLUDE as the note says; "specific handling contexts may permit them" is
//       information.
//     慣れる (80) becomes NONVOL and 怠ける (89) VOLITIONAL, with their flags unchanged (OWNER_GROUP). 受け付ける (16)
//     corrects the reason, which is updated above.
const NOTE_DISPOSITIONS=Object.freeze(new Set(LIMITS.map(r=>r[0])));
const OWNER_CONTEXT=Object.freeze([]);
const OWNER_REVISIONS=Object.freeze([
 ['取り扱う',{tabiNi:'ALLOW'}],['受け付ける',{tabiNi:'ALLOW'}],['取り除く',{uchiNi:'ALLOW'}],['整える',{uchiNi:'ALLOW'}],
 ['仕上げる',{uchiNi:'ALLOW'}],['組み合わせる',{uchiNi:'ALLOW'}],['揃える',{uchiNi:'ALLOW'}],['投げる',{uchiNi:'ALLOW'}],
 ['叩く',{uchiNi:'ALLOW'}],['述べる',{uchiNi:'ALLOW'}],['潰す',{uchiNi:'ALLOW'}],['微笑む',{tabiNi:'ALLOW'}],
 ['敷く',{uchiNi:'ALLOW'}],['なくなる',{tabiNi:'ALLOW'}],['からかう',{tabiNi:'EXCLUDE'}],['剃る',{uchiNi:'ALLOW'}],
 ['はがす',{uchiNi:'ALLOW'}],['割り込む',{deliberate:'EXCLUDE'}]
].map(([v,f])=>Object.freeze([v,Object.freeze(f)])));
const OWNER_GROUP=Object.freeze(new Map([['慣れる','NONVOL'],['怠ける','VOLITIONAL']]));
const DISPOSED_SHEET='V250-VERB-LIMITS-SHEET-001';
const confirmed=(r,d)=>{const e=d.get(r.masterId);return !!e&&e.decision==='ACCEPT'&&e.snapshot===snapshot(r)&&(!e.ownerNote||(e.sheetId===DISPOSED_SHEET&&NOTE_DISPOSITIONS.has(r.verb)));};
function status(source=storeData){const d=latest(source),all=rows(),ok=all.filter(r=>confirmed(r,d)).length;return {listed:all.length,confirmed:ok,pending:all.length-ok,open:ok!==all.length};}
// Rows for the engine's limits table (merged with the v2.10 table); null while any row is unconfirmed.
function effective(source=storeData){
 if(status(source).open)return null;const out={};
 const ctx=new Map(OWNER_CONTEXT),revisions=new Map(OWNER_REVISIONS);
 for(const r of rows()){const x={tameNi:r.tameNi,youNiSuru:r.youNiSuru,youNiSuruNegative:r.youNiSuruNegative,passive:r.passive,deliberate:r.deliberate,
  causativeRequest:r.deliberate,tabiNi:r.tabiNi,saichuuNi:r.saichuuNi,uchiNi:r.uchiNi};for(const f of ctx.get(r.verb)||[])x[f]='CONTEXT';
  const rev=revisions.get(r.verb)||{};Object.assign(x,rev);if('deliberate' in rev)x.causativeRequest=rev.deliberate;out[r.masterId]=x;}
 return freeze(out);
}
function prepareSheet({number=1,source=storeData}={}){
 const id='V250-VERB-LIMITS-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
 const list=rows().filter(r=>!confirmed(r,d)).map((r,n)=>freeze({sheet_id:id,row:String(n+1),master_id:r.masterId,verb:r.verb,kana:r.kana,group:r.group,
  tame_ni:r.tameNi,you_ni_suru:r.youNiSuru,nai_you_ni_suru:r.youNiSuruNegative,passive:r.passive,deliberate:r.deliberate,tabi_ni:r.tabiNi,saichuu_ni:r.saichuuNi,uchi_ni:r.uchiNi,claude_reason:r.reason,
  snapshot:'sha256:'+snapshot(r),owner_decision:'',owner_note:''}));
 return freeze({sheetId:id,rows:list,approvalImplied:false});
}
function importSheet(csvText,{reviewDate,source=storeData}={}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
 const table=ratification.parseCsv(csvText);
 if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
 const live=new Map(rows().map(r=>[r.masterId,r])),prior=history(source),entries=[],seen=new Set();let id=null;
 table.slice(1).forEach((cells,k)=>{
  const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
  const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
  if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a V250 verb-limits sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
  if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
  if(seen.has(r.master_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.master_id);
  const x=live.get(r.master_id);if(!x||'sha256:'+snapshot(x)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.verb+'): row changed since export; re-export');
  const dec=r.owner_decision.toUpperCase();if(!dec)return;
  if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT or REVISE');
  if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT or REVISE');
  if(dec==='REVISE'&&!r.owner_note)throw new Error('Sheet line '+line+': REVISE needs owner_note');
  entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),masterId:r.master_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',
   reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
 });
 if(id===null)throw new Error('Sheet has no rows');
 return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
}
module.exports=Object.freeze({SCHEMA,COLUMNS,FIRST,STORE,LIMITS,OWNER_CONTEXT,OWNER_REVISIONS,OWNER_GROUP,rows,snapshot,history,latest,status,effective,prepareSheet,importSheet});
