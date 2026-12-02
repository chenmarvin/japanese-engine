'use strict';
// Editorial orthography triage for the first 60 authoritative discovery records.
// This is NOT approval, exclusion, or promotion. Reviewers must decide whether
// these are alternate spellings of already-controlled vocabulary.
const packets=require('./v170-review-packets.js');
const master=require('./v170-master-baseline.js');
const normalized=s=>String(s).normalize('NFKC').trim();
const masterByKana=new Map();
for(const r of master.entries){const k=normalized(r.kana);if(!masterByKana.has(k))masterByKana.set(k,[]);masterByKana.get(k).push(r.id);}
const modernSpellings=[
  "あそこ",
  "あの",
  "あれ",
  "いらっしゃる",
  "おや",
  "お菓子",
  "お願いします",
  "お金",
  "お兄さん",
  "お姉さん",
  "お手洗い",
  "お巡りさん",
  "お嬢さん",
  "おじいさん",
  "おばあさん",
  "おはようございます",
  "お宅",
  "お茶",
  "お土産",
  "お父さん",
  "お腹",
  "お母さん",
  "きっと",
  "こう",
  "こちら",
  "ごちそうさまでした",
  "さっき",
  "さん",
  "そこ",
  "そして",
  "そちら",
  "その",
  "それ",
  "それから",
  "それで",
  "それに",
  "それほど",
  "ちっとも",
  "つまらない",
  "と",
  "とても",
  "どう",
  "もし",
  "やっと",
  "やる",
  "アジア",
  "カレー",
  "ガス",
  "ガラス",
  "キログラム",
  "キロメートル",
  "グラム",
  "コーヒー",
  "コップ",
  "ズボン",
  "ファックス",
  "アメリカ",
  "悪",
  "悪い",
  "安い"
];
const source=packets.prepare().records.slice(0,60);
if(source.length!==60||modernSpellings.length!==60)throw new Error('Discovery triage boundary drift');
const records=Object.freeze(source.map((p,i)=>{
 const expected='V170S005D'+String(i+1).padStart(6,'0');
 if(p.selectionId!==expected)throw new Error('Discovery selection identity drift: '+expected);
 const r=p.source;
 const candidate=modernSpellings[i];
 return Object.freeze({selectionId:p.selectionId,sourceEntryId:r.entryId,sourceJapanese:r.japanese,
 sourceKana:r.kana,sourcePosEvidence:Object.freeze([...r.posEvidence]),
 proposedContemporarySpelling:candidate,orthographyDiffers:candidate!==r.japanese,
 sameKanaMasterIds:Object.freeze([...(masterByKana.get(normalized(r.kana))||[])]),
 reviewPriority:'CHECK_LEXICAL_DUPLICATE_AND_ORTHOGRAPHY',
 curriculumDecision:'PENDING',orthographicDecision:'PENDING',reviewerApproved:false,
 eligibleForPromotion:false,proposedExclusion:false});
}));
module.exports=Object.freeze({triageId:'V170-DISCOVERY-ORTHOGRAPHY-001',records,reviewedCount:0,promotedCount:0});
