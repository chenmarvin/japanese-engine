'use strict';
// v2.60 F26-005 (OD-6 a): the 4 recorded words, the only vocabulary in v2.60 (OD-1 a). Each was judged X in an earlier
// release only because of tooling: 夏バテ (v2.40) and 豚カツ (v2.50) for their mixed-script spelling, 損する and 得する
// (v2.50) for the one-kanji サ変 potential. Same pick fields as v2.50 (v250-selection.js), so the shared review,
// effective-entry and promotion pipelines read them unchanged. AI judgement by Claude (claude-opus-5-5), 2026-12-13.
const SCHEMA='V260-SELECTION-1';
const LAST_MASTER='V005740';
// [entryId, Source006 spelling, Source006 reading, proposed level, headword rule fields]
const PICKS=Object.freeze([
 ['1610990','夏バテ','なつばて','N3',{headword:'夏バテ',rule:'SOURCE006',note:'夏バテ is the usual spelling (夏ばて is also seen); the reading is given in full as なつばて, and example kana lines keep the katakana バテ'}],
 ['1457410','豚カツ','とんカツ','N3',{headword:'とんかつ',kana:'とんかつ',rule:'KANA_HEADWORD_OD3',alternate:['豚カツ','トンカツ'],
  note:'Usually written in kana (JMdict uk): とんかつ is the usual spelling on menus and signs; 豚カツ and トンカツ are also common and shown as alternates'}],
 ['1610150','損する','そんする','N3',{headword:'損する',rule:'SOURCE006',note:null}],
 ['1610510','得する','とくする','N3',{headword:'得する',rule:'SOURCE006',note:null}]
]);
const PREVIOUS=Object.freeze({'1610990':'v2.40 X (v240-selection.js)','1457410':'v2.50 X (v250-selection.js)','1610150':'v2.50 X (v250-selection.js)','1610510':'v2.50 X (v250-selection.js)'});
let cached=null;
function prepare(){
 if(cached)return cached;
 const cand=new Map(require('./v220-candidates.js').prepare().candidates.map(c=>[c.entryId,c]));
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),spell=new Set();
 for(const e of master)for(const s of [e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])])spell.add(s);
 const selected=PICKS.map(([entryId,japanese,kana,level,h],i)=>{
  const c=cand.get(entryId);
  if(!c||c.japanese!==japanese||c.kana!==kana)throw new Error('Pick no longer matches candidate: '+entryId+' '+japanese);
  if(spell.has(japanese)||spell.has(h.headword))throw new Error(japanese+' is already a Master spelling');
  if((h.rule==='KANA_HEADWORD_OD3')!==c.usuallyKana)throw new Error(japanese+': kana headword rule must follow the uk mark');
  return Object.freeze({origin:c.group,candidateOrder:c.order,entryId,headword:h.headword,kana:h.kana||kana,sourceSpelling:japanese,
   alternateSpelling:h.alternate||null,searchSpelling:null,headwordRule:h.rule,headwordNote:h.note,proposedLevel:level,
   levelReason:'N3 (provisional); everyday word (JMdict ichi1, no newspaper rank); recorded '+PREVIOUS[entryId]+'; Claude judgement',
   studyCode:null,changedFromStudy:false,rank:c.position,band:c.band,pos:c.pos,sameKanaMaster:c.sameKanaMaster,aiJudgement:true,
   carriedFromV240:false,recordedFromV240:false,recordedFrom:PREVIOUS[entryId],order:i+1});
 });
 cached=Object.freeze({schema:SCHEMA,target:PICKS.length,selectedCount:selected.length,selected:Object.freeze(selected),overflow:Object.freeze([]),
  reviewPerformed:false,promotionAllowed:false,learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,LAST_MASTER,PICKS,prepare});
