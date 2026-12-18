'use strict';
// v2.60 F26-003 — usage notes from the v2.50 guidance (AC-F26-003-01..03): the 7 vocabulary-sheet notes and the
// conjugation-sheet notes that record "Guidance". AI drafts (v260-usage-note-drafts.js) become learner-facing only after an
// owner ACCEPT on a V260-USAGE-SHEET. IDs continue from UN000645 in draft order; UN000001–UN000644 are unchanged. Shared logic: usage-note-pipeline.js.
const pipeline=require('./usage-note-pipeline.js');
const drafts=require('./v260-usage-note-drafts.js');
const storeData=require('./v260-owner-usage-decisions.json');
const FIRST_ID=645,LAST_MASTER='V005740';
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Bound to Master as released at v2.50 (V000001–V005740).
const masterEntries=()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
let cache=null;
function prepare(){
 if(cache)return cache;
 const master=masterEntries(),byId=new Map(master.map(e=>[e.id,e]));
 const vocab=require('./v250-effective-entries.js').prepare().guidance.map(n=>({ref:n.ref,headword:n.headword,note:n.note,label:'v2.50 vocabulary guidance'}));
 const conj=[...require('./v250-conjugation-review.js').NOTE_DISPOSITIONS].filter(([,v])=>/Guidance/.test(v.summary))
  .map(([k,v])=>({ref:k,headword:k.split(':')[1],note:v.summary,label:'v2.50 conjugation guidance'}));
 const guidance=[...vocab,...conj],byRef=new Map(guidance.map(n=>[n.ref,n]));
 const covered=new Set(),unresolvedPartners=[];
 const records=drafts.DRAFTS.map(([masterId,type,partners,zh,en,refs],i)=>{
  const e=byId.get(masterId);
  if(!e)throw new Error('Usage note for unknown Master ID '+masterId);
  if(!pipeline.TYPES.includes(type)||type==='CROSS_REFERENCE')throw new Error('Invalid usage-note type '+type+' for '+masterId);
  if(typeof zh!=='string'||!zh.trim()||typeof en!=='string'||!en.trim())throw new Error('Usage note text missing for '+masterId);
  const sources=refs.map(r=>{const n=byRef.get(r);if(!n)throw new Error('Not a v2.50 guidance note: '+r);if(n.headword!==e.japanese&&!(e.alsoWritten||[]).includes(n.headword))throw new Error(r+' is not about '+e.japanese);return n;});
  for(const n of sources)covered.add(n.ref);
  const {links,unresolved}=pipeline.resolvePartners(master,masterId,partners);
  unresolvedPartners.push(...unresolved);
  return {usageId:'UN'+String(FIRST_ID+i).padStart(6,'0'),masterId,headword:e.japanese,kana:e.kana,type,partnerWords:[...partners],linkedMasterIds:links,
   zhTW:zh,en,sourceNoteKeys:sources.map(n=>n.ref),sourceNotes:sources.map(n=>'['+n.label+', '+n.ref+'] '+n.note),drafter:drafts.drafter};
 });
 const ids=records.map(r=>r.masterId);if(new Set(ids).size!==ids.length)throw new Error('One usage note per Master entry');
 const notDrafted=Object.keys(drafts.NOT_DRAFTED).length;
 cache=freeze({schema:'V260-USAGE-NOTES-1',guidanceNotes:guidance.length,covered:covered.size,notDrafted,accounted:covered.size+notDrafted,
  undrafted:guidance.length-covered.size-notDrafted,undraftedRefs:guidance.filter(n=>!covered.has(n.ref)).map(n=>n.ref),records,unresolvedPartners});
 return cache;
}
// Dispositions of owner notes on V260-USAGE-SHEET-nnn: [usageId, 'TEXT_REVISED'|'NO_CHANGE', summary, zh-TW, en].
// 2026-12-12: V260-USAGE-SHEET-001 returned, 11 ACCEPT, every row with a note. Owner replacement or added sentences are applied
// as given; where the note states a correction without wording (だって んだもん, なさる), Claude wrote the text to the note.
const REVISIONS=Object.freeze([
 ['UN000645','NO_CHANGE','Owner accepts; the positive sense needs context and ちょうどいい加減に焼けた is usable.',null,null],
 ['UN000646','TEXT_REVISED','Owner clarification: the added sentence acknowledges 持てる as a valid spelling of the popularity sense (owner wording).',
  '「もてる」表示受歡迎、有人緣，最常用於受異性或戀愛對象歡迎：「兄は学生のころ、とてももてたそうです」。不過不是所有的受歡迎都和戀愛有關，例如「子どもにもてる」（很受小孩歡迎）。這個意思通常寫成平假名。「持てる」則常是「持つ」的可能形，表示拿得動、能夠持有：「重くて持てない」（太重了拿不動）。表示受歡迎時也可寫作「持てる」，但本教材用平假名來區別可能形。',
  'もてる means to be popular or well liked, most often romantically: 兄は学生のころ、とてももてたそうです. Not all popularity is romantic, though: 子どもにもてる (to be popular with children). In this sense the word is usually written in kana. 持てる is usually the potential form of 持つ (can hold, can have): 重くて持てない (it is too heavy to hold). 持てる is also a valid spelling of the popularity sense, but this course uses kana to distinguish it from the potential form.'],
 ['UN000647','NO_CHANGE','Owner accepts; the spellings overlap by sense; 滲みる and 浸みる are less common and need not be memorized at this level.',null,null],
 ['UN000648','TEXT_REVISED','Owner clarification: "generally best avoided with strangers or superiors" (owner wording) instead of "not used"; more deferential requests may use ～ていただけますか.',
  '「ちょうだい」有兩種用法。一是謙讓語「頂戴する」，表示領受，用於正式場合：「お手紙を頂戴しました」（收到您的來信）。二是口語的請求「～ちょうだい」，意思是「給我、幫我」，多用於家人、朋友之間，或大人對小孩：「それ、ちょうだい」「早く来てちょうだい」。後者語氣親暱、直接，一般不宜對陌生人、長輩或上司使用；禮貌的請求可用「ください」，視情況也可用更客氣的「～ていただけますか」。',
  'ちょうだい has two uses. One is the humble 頂戴する (to receive), used in formal situations: お手紙を頂戴しました (I received your letter). The other is the casual request ～ちょうだい (give me; please do), used with family and friends, or by adults to children: それ、ちょうだい; 早く来てちょうだい. The casual request is familiar and direct, and is generally best avoided with strangers or superiors; for a polite request, use ください, or, depending on the situation, a more deferential form such as ～ていただけますか.'],
 ['UN000649','TEXT_REVISED','Owner correction: the final sentence is replaced with the owner\'s wording (no categorical statement about adults).',
  '「抱っこ」是把小孩抱在懷裡或抱起來，是對小孩說話或談到小孩時常用的口語：「赤ちゃんを抱っこする」（抱嬰兒）、「抱っこして」（抱我）。成人之間一般的擁抱通常說「ハグ」或較正式的「抱擁」；「抱っこ」主要指把小孩抱起或抱在懷裡，也可用於抱寵物，或在成人間帶有撒嬌、玩笑的語境。',
  '抱っこ means holding or carrying a child in one\'s arms, or picking a child up. It is an everyday word used to or about children: 赤ちゃんを抱っこする (to hold a baby), 抱っこして (pick me up). An ordinary hug between adults is generally ハグ or the more formal 抱擁. 抱っこ primarily means picking up or holding a child, but can also refer to holding a pet or be used playfully between adults.'],
 ['UN000650','NO_CHANGE','Owner accepts; the recent-past reading occurs (ただいま到着しました) and is not excluded; the core adverb meaning is now/at present, as the note says.',null,null],
 ['UN000651','TEXT_REVISED','Owner clarification: "two common uses" (owner wording); んだもん is casual and often justificatory or childlike, not necessarily affectionate (Claude\'s wording to the note).',
  '「だって」有兩種常見用法，要分開學。放在句首的連接詞「だって」用來說明理由或辯解，意思是「可是、因為」，屬於口語：「どうして食べないの？」「だって、辛いんだもん」。句尾的「んだもん」語氣隨便，常帶有辯解或孩子氣的感覺，不是正式的說法。接在名詞後的助詞「だって」則表示「連～也、就算是～也」：「私だってできる」（我也做得到）。',
  'だって has two common uses to keep apart. At the start of a sentence, the conjunction だって gives a reason or an excuse ("but; because") and is conversational: どうして食べないの？ — だって、辛いんだもん. The ending んだもん is casual, often justifying or childlike, and not formal. After a noun, the particle だって means "even; also": 私だってできる (even I can do it).'],
 ['UN000652','TEXT_REVISED','Owner clarification: the recipient may be the speaker\'s in-group; ～てくださる (owner wording, added).',
  '「くださる」是「くれる」的尊敬語，表示別人給我：「先生が本をくださいました」。也可表示給自己這一方的人，或以「～てくださる」表示別人為自己這一方做某事。它的命令形「ください」是禮貌的請求：「水をください」「待ってください」。「ください」在形態上是命令形，但它是固定的請求說法，不當作一般生硬的命令形來練習。',
  'くださる is the honorific of くれる: someone gives something to me: 先生が本をくださいました. The recipient may also be someone in the speaker\'s in-group; ～てくださる expresses someone doing something for the speaker\'s side. Its imperative form ください is a polite request: 水をください, 待ってください. Although ください is an imperative in form, it is a fixed way of making requests and is not practised as a blunt imperative.'],
 ['UN000653','TEXT_REVISED','Owner clarification: distinguish the imperative なさい of なさる from the productive V連用形＋なさい; with a superior ～てください may suit some contexts, but お～ください or ～ていただけますか may be more deferential (Claude\'s wording to the note).',
  '「なさる」是「する」的尊敬語：「先生は毎朝散歩をなさいます」。它的命令形是「なさい」（「勉強なさい」）；接在動詞ます形語幹後的「Vなさい」則是常用的句型，例如「早く寝なさい」。兩者都帶有指示的語氣，常用於父母對小孩、老師對學生，不是對上司或長輩的禮貌請求。對長輩，有些場合可用「～てください」，但「お～ください」或「～ていただけますか」通常更恭敬。表示「能夠」時，一般用「おできになる」，而不用「なさる」的可能形。另外，「実験がなされた」的「なされる」是「なす」的被動，和「なさる」要區分。',
  'なさる is the honorific of する: 先生は毎朝散歩をなさいます. Its imperative is なさい (勉強なさい); separately, なさい after a verb\'s ます stem is a productive pattern, as in 早く寝なさい. Both have directive force and are typical of parents to children or teachers to students; they are not polite requests to a superior. With a superior, ～てください may suit some contexts, but お～ください or ～ていただけますか is usually more deferential. For ability, おできになる is generally used rather than a potential of なさる. なされる in 実験がなされた is the passive of なす, a different verb.'],
 ['UN000654','NO_CHANGE','Owner accepts both examples; the potential is distinguished by object and agent context.',null,null],
 ['UN000655','NO_CHANGE','Owner accepts; the second example is an adversity passive; no direct passive is implied for the intransitive motion verb.',null,null]]);
const api=pipeline.create({version:'V260',prepare,store:storeData,revisionTable:REVISIONS,masterEntries});
module.exports=Object.freeze({...api,TYPES:pipeline.TYPES,DECISIONS:pipeline.DECISIONS,COLUMNS:pipeline.COLUMNS,snapshot:pipeline.snapshot,FIRST_ID,REVISIONS,prepare});
