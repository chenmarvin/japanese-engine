'use strict';
// v2.70 F27-003 — candidate order for the everyday-vocabulary batch (AC-F27-003-01..02; OD-3 (a), OD-4 (a)).
// Source: the unused Source006 group (v220-candidates.js `unused`: ranked, no ichi1, from position 6,110), restricted to
// words with the spec1 or gai1 mark, in rank order (the F26-006 study: yield 14.1%, about 694 selectable). The same frozen
// snapshot, licence and v2.20 exclusions; additionally excluded: every spelling, alternate or search spelling of the live
// Master V000001–V005744, and the same word written in kana where JMdict marks the entry "usually kana".
// Rule pre-screen (OD-4 a), before any judgement; removed rows stay listed with their rule:
//   NUMERAL — a numeral, or a numeral (or 何／数) with a counter: 一冊, 二十四日, 何人, 数年;
//   FUNCTION — kana-only words whose every JMdict part of speech is a particle, auxiliary, copula or suffix (は, ので,
//              かしら, です); conjunctions stay;
//   FRAGMENT — a single kana (が, ね, し);
//   COMPOUND — a Master word plus 後, 中, 書, 者, 的 or 料 (卒業後, 工事中, 契約書, 管理者, 科学的).
// The F26-006 sample judgements are attached as draft evidence (AI, not owner decisions).
const SCHEMA='V270-CANDIDATES-1',LAST_MASTER='V005744';
const norm=s=>String(s).normalize('NFKC').trim();
const hira=s=>norm(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const NUMERAL=/^([〇一二三四五六七八九十百千万]+|[〇一二三四五六七八九十百千万何数]+(日|人|台|曲|年|月|時|分|回|個|本|枚|円|歳|割|冊|匹|軒|時間|年間|ヶ月|か月|年代|番))$/;
const FUNCTION_POS=/^(prt|aux|aux-v|aux-adj|cop|suf)$/;
const COMPOUND_SUFFIXES=Object.freeze(['後','中','書','者','的','料']);
let cached=null;
function prepare(){
 if(cached)return cached;
 const base=require('./v220-candidates.js').prepare(),source=require('./v190-source-snapshot-006.js');
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
 const spell=new Map(),kanaWritten=new Map();
 for(const e of master){for(const s of [e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])])spell.set(norm(s),e.id);
  if(/^[ぁ-ゟ゠-ヿー]+$/.test(e.japanese))kanaWritten.set(hira(e.japanese),e.id);}
 const entrySpellings=new Map();for(const r of source.records())(entrySpellings.get(r.entryId)||entrySpellings.set(r.entryId,[]).get(r.entryId)).push(r);
 const study=new Map(require('./v260-source-study.js').prepare().items.map(i=>[i.entryId+'|'+i.japanese,i.code]));
 const counts={group:0,masterSpelling:0,masterEntry:0,masterKanaWritten:0,numeral:0,function:0,fragment:0,compound:0,candidates:0,studyJudged:0};
 const excluded=[],prescreened=[],candidates=[];
 for(const u of base.unused){
  if(!u.priority.includes('spec1')&&!u.priority.includes('gai1'))continue;
  counts.group++;
  const j=norm(u.japanese),ref={position:u.position,entryId:u.entryId,japanese:u.japanese,kana:u.kana,priority:u.priority};
  let m=spell.get(j);if(m){counts.masterSpelling++;excluded.push({...ref,masterId:m,rule:'SAME_SPELLING'});continue;}
  m=(entrySpellings.get(u.entryId)||[]).map(p=>spell.get(norm(p.japanese))).find(Boolean);
  if(m){counts.masterEntry++;excluded.push({...ref,masterId:m,rule:'SAME_ENTRY'});continue;}
  m=u.usuallyKana&&kanaWritten.get(hira(u.kana));
  if(m){counts.masterKanaWritten++;excluded.push({...ref,masterId:m,rule:'KANA_WRITTEN'});continue;}
  let rule=null;
  if(NUMERAL.test(j))rule='NUMERAL';
  else if(/^[ぁ-ゟ゠-ヿ]$/.test(j))rule='FRAGMENT';
  else if(/^[ぁ-ゟー]+$/.test(j)&&(u.pos||[]).length&&u.pos.every(p=>FUNCTION_POS.test(p)))rule='FUNCTION';
  else{const s=COMPOUND_SUFFIXES.find(s=>j.length>s.length+1&&j.endsWith(s)&&spell.has(j.slice(0,-s.length)));if(s)rule='COMPOUND';}
  if(rule){counts[rule.toLowerCase()]++;prescreened.push({...ref,rule});continue;}
  const code=study.get(u.entryId+'|'+u.japanese)||null;if(code)counts.studyJudged++;
  candidates.push({order:candidates.length+1,...ref,pos:u.pos,usuallyKana:u.usuallyKana,sameKanaMaster:u.sameKanaMaster,
   study:code?{code,by:'AI',model:'claude-opus-5-5',date:'2026-12-14'}:null});
 }
 counts.candidates=candidates.length;
 const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 cached=freeze({schema:SCHEMA,lastMaster:LAST_MASTER,sourceRecordsSha256:base.sourceRecordsSha256,counts,excluded,prescreened,candidates,
  selectionPerformed:false,promotionAllowed:false,learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,LAST_MASTER,NUMERAL,FUNCTION_POS,COMPOUND_SUFFIXES,prepare});
