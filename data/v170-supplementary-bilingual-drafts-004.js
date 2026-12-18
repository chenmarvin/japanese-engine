'use strict';
const pool=require('./v170-distinct-candidate-pool.js');
const evidence=new Map(pool.prepare(100).records.map(r=>[r.sourceEntryId,r]));
const data=[
 ['1375620','narubeku','as much as possible; if possible','盡可能','成るべく早く返事をください。','なるべく はやく へんじを ください。','Please reply as soon as possible.','請盡可能早點回覆。'],
 ['1375820','naruhodo','I see; indeed','原來如此；確實','説明を聞いて「成る程」と思いました。','せつめいを きいて なるほどと おもいました。','After hearing the explanation, I thought, “I see.”','聽完說明後，我心想「原來如此」。'],
 ['1444950','miyako','capital city; metropolis','首都；京城','昔、この町は京でした。','むかし この まちは みやこでした。','Long ago, this town was the capital.','很久以前，這座城鎮曾是京城。'],
 ['1593570','gozonji','knowing (honorific)','知道；知悉（敬語）','この件をご存知ですか。','この けんを ごぞんじですか。','Are you aware of this matter?','您知道這件事嗎？'],
 ['1000520','ara','oh!; my! (interjection)','哎呀；咦','あら、もうこんな時間ですか。','あら もう こんな じかんですか。','Oh, is it already this late?','哎呀，已經這麼晚了嗎？'],
 ['1000760','izakoza','quarrel; dispute','爭執；糾紛','小さないざこざが起きました。','ちいさな いざこざが おきました。','A minor dispute arose.','發生了一場小糾紛。'],
 ['1000820','isoiso','cheerfully; eagerly','興高采烈地；雀躍地','子どもたちはいそいそと出かけました。','こどもたちは いそいそと でかけました。','The children eagerly went out.','孩子們興高采烈地出門了。'],
 ['1000980','uz uuzu','restlessly eager; itching to','迫不及待；心癢難耐','試合が始まるのをうずうずして待ちました。','しあいが はじまるのを うずうずして まちました。','I waited impatiently for the match to begin.','我迫不及待地等待比賽開始。'],
 ['1001150','etto','um; let me see','嗯；讓我想想','えっと、次の駅はどこですか。','えっと つぎの えきは どこですか。','Um, which station is next?','嗯，下一站是哪一站？'],
 ['1001730','onegaiitashimasu','please (very polite request)','拜託您了；敬請','確認をお願いいたします。','かくにんを おねがいいたします。','We kindly request your confirmation.','敬請您確認。'],
 ['1001740','okaerinasai','welcome home','歡迎回家','母は「お帰りなさい」と言いました。','ははは おかえりなさいと いいました。','My mother said, “Welcome home.”','媽媽說：「歡迎回家。」'],
 ['1001780','oyasuminasai','good night','晚安','寝る前に「お休みなさい」と言いました。','ねる まえに おやすみなさいと いいました。','I said good night before going to bed.','我睡前說了晚安。'],
 ['1001950','omairi','visiting a shrine or temple to pray','參拜；參詣','家族で神社にお参りしました。','かぞくで じんじゃに おまいりしました。','We visited a shrine together as a family.','我們全家一起去神社參拜。'],
 ['1002030','ojigi','bow; bowing','鞠躬','先生にお辞儀をしました。','せんせいに おじぎを しました。','I bowed to the teacher.','我向老師鞠躬。'],
 ['1002260','osewaninaru','to be indebted to; receive help','承蒙照顧；受到幫助','いつもお世話になっています。','いつも おせわに なっています。','Thank you for your continued support.','一直以來承蒙您的照顧。'],
 ['1002280','osakini','before you; ahead of others','先走一步；先行','お先に失礼します。','おさきに しつれいします。','Excuse me for leaving first.','不好意思，我先告辭了。']
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{const r=evidence.get(sourceEntryId);if(!r)throw new Error('Missing candidate '+sourceEntryId);return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji:romaji.replace('uz uuzu','uzuuzu'),meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),reviewNote:'Provisional bilingual editorial draft; verify contemporary orthography and sentence morphology.',status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-004',reviewedCount:0,promotedCount:0,records});
