'use strict';
// v1.90 F9-002: automated checks that run before a draft reaches the owner (AC-F9-002-02 to -05).
// BLOCK flags keep a draft off the review sheet until it is fixed; INFO flags are shown to the owner on the sheet.
const SCHEMA='V190-DRAFT-CHECKS-1';
const POS=Object.freeze(['V1','V2','V3','A-i','A-na','N','ADV','CONJ','PRON','EXP','Q','DET','Expression','Prenoun']);
const BLOCK=Object.freeze(['POS_INVALID','ROMAJI_INVALID','SOURCE_PAIR_MISSING','CONJUGATION_FAILED','EXAMPLE_KANA_MISMATCH',
 'EXAMPLE_MISSING_WORD','EXAMPLE_READING_MISSING','TRANSLATION_INVALID','DUPLICATE_DRAFT','IRREGULAR_VERB_UNHANDLED']);
// JMdict irregular verb classes and the headwords the engines handle explicitly for each (v1.90: v5u-s added; v2.50
// F25-002: the 行く compound, the くる compounds, the honorific v5aru verbs and 恋する, accepted on V250-CONJUGATION-SHEET-001;
// v2.60 F26-005: 損する (vs-i) and 得する (vs-s), whose potential is 損できる／得できる, on V260-CONJUGATION-SHEET-001).
const IRREGULAR_HANDLED=Object.freeze({'v5u-s':['問う','乞う','請う'],'v5k-s':['行く','いく','連れて行く','ついていく','うまくいく'],'v5r-i':['ある'],
 'vk':['連れてくる','やってくる','持ってくる','ついてくる'],'v5aru':['いらっしゃる','おっしゃる','くださる','なさる'],'vs-i':['恋する','損する'],'vs-s':['得する']});
const INFO=Object.freeze(['SAME_KANA_MASTER','SAME_HEADWORD_MASTER','SAME_KANA_NEW','BASIC_LEVEL_GAP']);
const KANA=/[ぁ-ゖァ-ヺー]/;
const PUNCT=/[、。？！「」・…]/g;
const norm=s=>String(s).normalize('NFKC').trim();
// Every kana run and punctuation mark of the Japanese sentence must appear, in order, in the kana line.
function kanaRunCheck(japanese,kana){
 if(!/^[ぁ-ゖァ-ヺー 、。？！「」・…]+$/.test(kana))return false;
 if((japanese.match(PUNCT)||[]).join('')!==(kana.match(PUNCT)||[]).join(''))return false;
 const compact=kana.replace(/ /g,'');let at=0;
 for(const run of japanese.match(/[ぁ-ゖァ-ヺー]+/g)||[]){const i=compact.indexOf(run,at);if(i<0)return false;at=i+run.length;}
 return true;
}
// The example must use the word: the headword itself, one of its generated forms, or (verbs/i-adjectives) its stem.
function usesWord(d,forms){
 const s=d.example.japanese;
 if(s.includes(d.headword))return true;
 if(forms.some(f=>f.surface&&s.includes(f.surface)))return true;
 if(/^V[123]$/.test(d.pos)||d.pos==='A-i'){const stem=d.headword.slice(0,-1);if(stem.length&&s.includes(stem))return true;}
 return false;
}
let cached=null;
function prepare(){
 if(!cached)cached=check(require('./v190-drafts.js').prepare().drafts);
 return cached;
}
// Run the checks over any list of entries shaped like drafts (drafts, or owner-revised effective entries).
// v2.00 (AC-F20-007-02) reuses this code by passing its own Master baseline and selection; the defaults are v1.90's.
// foldKana (v2.20): compare readings as hiragana, since Master writes some katakana readings in hiragana (ナイフ /
// ないふ) and some in katakana (クラス); off by default, so v1.90 and v2.00 results are unchanged.
// mixedScript (v2.60 F26-005, AC-F26-005-03): a headword that mixes kanji or hiragana with katakana (夏バテ) has an
// all-hiragana reading (なつばて), while its example kana line keeps the katakana (なつバテ); and a kana headword may differ
// from a mixed-script JMdict reading only by script (とんかつ / とんカツ). With the option, the Source006 pair and the
// reading-in-kana-line checks compare as hiragana. Off by default, so earlier results are unchanged (hash-checked).
function check(drafts,{master:masterOpt,selection:selectionOpt,foldKana=false,mixedScript=false}={}){
 const morph=require('../morphology-engine.js');
 const src=require('./v190-source-snapshot-006.js').records();
 // A word matches Source006 by its spelling and reading, or by its JMdict entry and reading (kana-written words
 // such as むしろ, whose JMdict pair is 寧ろ|むしろ).
 const hira=k=>norm(k).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)),sk=mixedScript?hira:norm;
 const source=new Set([...src.map(r=>norm(r.japanese)+'|'+sk(r.kana)),...src.map(r=>r.entryId+'#'+sk(r.kana))]);
 // Compared with Master as released at v1.80 (V000001–V002000): promoting v1.90 must not flag every word as its own duplicate.
 const master=masterOpt||require('./v180-master-baseline.js').entries;
 const byKana=new Map(),byHead=new Map(),kn=foldKana?k=>norm(k).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60)):norm;
 for(const e of master){for(const [m,k] of [[byKana,kn(e.kana)],[byHead,norm(e.japanese)]]){if(!m.has(k))m.set(k,[]);m.get(k).push(e.id);}}
 const kanaNew=new Map();for(const x of drafts){const k=kn(x.kana);if(!kanaNew.has(k))kanaNew.set(k,[]);kanaNew.get(k).push(x.headword);}
 const seen=new Map(),selPos=new Map((selectionOpt||require('./v190-selection.js').prepare()).selected.map(x=>[x.entryId,x.pos||[]]));
 const results=drafts.map(d=>{
  const flags=[],info={};
  if(!POS.includes(d.pos))flags.push('POS_INVALID');
  if(!/^[a-z' -]+$/.test(d.romaji||''))flags.push('ROMAJI_INVALID');
  if(!source.has(norm(d.headword)+'|'+sk(d.kana))&&!source.has(d.entryId+'#'+sk(d.kana)))flags.push('SOURCE_PAIR_MISSING');
  let forms=[];
  try{const g=morph.generate({id:'V190-'+d.entryId,japanese:d.headword,kana:d.kana,baseForm:d.headword,pos:d.pos});forms=g.forms||[];
   if(/^(V[123]|A-i|A-na)$/.test(d.pos)&&!forms.length)flags.push('CONJUGATION_FAILED');}catch(_){if(/^(V[123]|A-i|A-na)$/.test(d.pos))flags.push('CONJUGATION_FAILED');}
  if(!kanaRunCheck(d.example.japanese,d.example.kana))flags.push('EXAMPLE_KANA_MISMATCH');
  // A verb in an irregular JMdict class must be handled explicitly by the engine, or its forms may be wrong (問った).
  const jpos=(selPos.get(d.entryId)||[]).filter(p=>/^(v5u-s|v5aru|v5r-i|v1-s|vz|vs-s|v5k-s|vs-i|vk)$/.test(p));
  if(jpos.some(p=>!(IRREGULAR_HANDLED[p]||[]).includes(d.headword)))flags.push('IRREGULAR_VERB_UNHANDLED');
  if(!usesWord(d,forms))flags.push('EXAMPLE_MISSING_WORD');
  // The word's own reading (or, for verbs and i-adjectives, its reading stem or a generated reading) is in the kana line.
  const rk=mixedScript?hira:x=>x,kanaLine=rk(d.example.kana.replace(/ /g,'')),stem=rk((/^V[123]$/.test(d.pos)||d.pos==='A-i')?d.kana.slice(0,-1):d.kana);
  if(!kanaLine.includes(stem)&&!forms.some(f=>f.reading&&kanaLine.includes(rk(f.reading))))flags.push('EXAMPLE_READING_MISSING');
  const texts=[d.meanings.en,d.meanings['zh-TW'],d.example.en,d.example['zh-TW']];
  if(texts.some(t=>!t||!String(t).trim()||/待審|TODO|TBD/i.test(t))||KANA.test(d.meanings['zh-TW'])||KANA.test(d.example['zh-TW'])||KANA.test(d.meanings.en)||KANA.test(d.example.en))flags.push('TRANSLATION_INVALID');
  const key=norm(d.headword)+'|'+norm(d.kana);
  if(seen.has(key))flags.push('DUPLICATE_DRAFT');seen.set(key,d.order);
  if(byKana.has(kn(d.kana))){flags.push('SAME_KANA_MASTER');info.sameKanaMaster=byKana.get(kn(d.kana));}
  if(byHead.has(norm(d.headword))){flags.push('SAME_HEADWORD_MASTER');info.sameHeadwordMaster=byHead.get(norm(d.headword));}
  // Another new v1.90 word with the same reading (e.g. 私立 / 市立), shown so the owner can tell them apart.
  const twins=(kanaNew.get(kn(d.kana))||[]).filter(h=>h!==d.headword);
  if(twins.length){flags.push('SAME_KANA_NEW');info.sameKanaNew=twins;}
  if(d.proposedLevel!=='N3')flags.push('BASIC_LEVEL_GAP');
  return Object.freeze({order:d.order,entryId:d.entryId,headword:d.headword,flags:Object.freeze(flags),info:Object.freeze(info),
   blocked:flags.some(f=>BLOCK.includes(f))});
 });
 const counts={};results.forEach(r=>r.flags.forEach(f=>counts[f]=(counts[f]||0)+1));
 return Object.freeze({schema:SCHEMA,checked:results.length,blocked:results.filter(r=>r.blocked).length,counts:Object.freeze(counts),results:Object.freeze(results)});
}
module.exports=Object.freeze({SCHEMA,BLOCK,INFO,kanaRunCheck,usesWord,check,prepare});
