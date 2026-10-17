'use strict';
// Source005-linked editorial drafts: no linguistic approval or Master promotion.
const pool=require('./v170-distinct-candidate-pool.js');
const source=new Map(pool.prepare(100).records.map(r=>[r.sourceEntryId,r]));
const data=[
 ['1277390','koudou','mine tunnel; gallery','礦坑坑道','作業員は坑道を点検します。','さぎょういんは こうどうを てんけんします。','Workers inspect the mine tunnel.','作業人員檢查礦坑坑道。'],
 ['1286390','kokusai','government bond','國債','父は国債を買いました。','ちちは こくさいを かいました。','My father bought government bonds.','父親買了國債。'],
 ['1322540','niru','to simmer; to boil (food)','煮；燉煮','母は野菜を煮ます。','ははは やさいを にます。','My mother simmers vegetables.','母親燉煮蔬菜。'],
 ['1375210','seimei','full name','姓名','ここに姓名を書いてください。','ここに せいめいを かいてください。','Please write your full name here.','請在這裡寫下姓名。'],
 ['1378210','seisan','settlement; liquidation','清算；結算','会社は費用を清算しました。','かいしゃは ひようを せいさんしました。','The company settled the expenses.','公司結算了費用。'],
 ['1381970','seibutsu','still life (art)','靜物（藝術）','美術の授業で静物を描きます。','びじゅつの じゅぎょうで せいぶつを えがきます。','We draw a still life in art class.','我們在美術課畫靜物。'],
 ['1411520','taiin','team member; corps member','隊員','隊員が現場に到着しました。','たいいんが げんばに とうちゃくしました。','The team members arrived at the site.','隊員抵達現場。'],
 ['1515510','housou','packaging; wrapping','包裝','この製品の包装を確認します。','この せいひんの ほうそうを かくにんします。','We check this product’s packaging.','我們檢查這項產品的包裝。'],
 ['1000360','assari','lightly; simply; without fuss','清淡地；乾脆地','このスープはあっさりしています。','この スープは あっさりしています。','This soup has a light taste.','這道湯味道清淡。'],
 ['1000390','attoiumani','in the blink of an eye','轉眼間','休みはあっという間に終わりました。','やすみは あっというまに おわりました。','The vacation ended in the blink of an eye.','假期轉眼間就結束了。'],
 ['1000470','abekobe','backward; opposite; reversed','顛倒；相反','左右があべこべです。','さゆうが あべこべです。','Left and right are reversed.','左右顛倒了。'],
 ['1001010','ukkari','carelessly; inadvertently','不小心；疏忽地','うっかり鍵を忘れました。','うっかり かぎを わすれました。','I accidentally forgot my keys.','我不小心忘了帶鑰匙。'],
 ['1001030','utouto','dozing; nodding off','打瞌睡','電車でうとうとしていました。','でんしゃで うとうとしていました。','I was dozing on the train.','我在電車上打瞌睡。'],
 ['1001060','urouro','wandering around aimlessly','徘徊；走來走去','駅の前をうろうろしました。','えきの まえを うろうろしました。','I wandered around in front of the station.','我在車站前走來走去。'],
 ['1001110','unzari','fed up; thoroughly tired of','厭煩；受夠了','長い待ち時間にうんざりしました。','ながい まちじかんに うんざりしました。','I got fed up with the long wait.','我受夠了漫長的等待。'],
 ['1002080','oteage','at a loss; giving up','束手無策','この難問にはお手上げです。','この なんもんには おてあげです。','This difficult problem has me stumped.','這道難題讓我束手無策。']
];
const records=Object.freeze(data.map(([sourceEntryId,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const r=source.get(sourceEntryId);if(!r)throw new Error('Missing Source005 candidate '+sourceEntryId);
 return Object.freeze({selectionId:r.selectionId,sourceEntryId,japanese:r.japanese,kana:r.kana,sourcePosEvidence:r.sourcePos,romaji,meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),status:'Draft',confidence:'Pending',reviewNote:'Editorial translation and usage draft; independent review required.',curriculumDecision:'PENDING',orthographicDecision:'PENDING',lexicalDistinctnessDecision:'PENDING',modernSpellingReviewRequired:true,romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-SUPPLEMENTARY-BILINGUAL-DRAFT-002',reviewedCount:0,promotedCount:0,records});
