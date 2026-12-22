'use strict';
// v3.10 F31-005 — candidates for the news1-only everyday words (AC-F31-005-01; OD-4 a). Source: the unused Source006 group
// (v220-candidates.js `unused`) restricted to rows that carry news1 and none of spec1, spec2, gai1 or news2: 3,241 rows, in
// Source006 order. Re-screened against the live Master V000001–V006557: every spelling, alternate or search spelling, the
// same JMdict entry, and the same word written in kana where JMdict marks the entry "usually kana".
// Rule pre-screen (the v2.70–v3.00 rules), before any judgement; screened rows stay listed with their rule:
//   NUMERAL — a numeral, or a numeral (or 何／数) with a counter;
//   FUNCTION — kana-only words whose every JMdict part of speech is a particle, auxiliary, copula or suffix;
//   FRAGMENT — a single kana;
//   COMPOUND — a Master word plus 後, 中, 書, 者, 的 or 料;
//   NEWS — new in v3.10 (AC-F31-005-01): a news-style compound ending in 者, 案, 化, 省, 庁 or 相 (被害者, 法案, 高齢化,
//          外務省, 気象庁, 首相). The rule only screens: Claude may still judge a screened row, and a row it rescues is listed
//          in v310-selection.js RESCUED with its code.
// Nothing here is learner-facing; promotion from V006558 needs the owner's authorization (AC-F31-005-03).
const SCHEMA='V310-CANDIDATES-1',LAST_MASTER='V006557',SOURCE_ROWS=3241;
const base270=require('./v270-candidates.js');
const NEWS_SUFFIXES=Object.freeze(['者','案','化','省','庁','相']);
const norm=s=>String(s).normalize('NFKC').trim();
const hira=s=>norm(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const group=u=>u.priority.includes('news1')&&!u.priority.some(p=>/^(spec1|spec2|gai1|news2)$/.test(p));
let cached=null;
function prepare(){
 if(cached)return cached;
 const base=require('./v220-candidates.js').prepare(),source=require('./v190-source-snapshot-006.js');
 const master=require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER);
 const spell=new Map(),kanaWritten=new Map();
 for(const e of master){for(const s of [e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])])spell.set(norm(s),e.id);
  if(/^[ぁ-ゟ゠-ヿー]+$/.test(e.japanese))kanaWritten.set(hira(e.japanese),e.id);}
 const entrySpellings=new Map();for(const r of source.records())(entrySpellings.get(r.entryId)||entrySpellings.set(r.entryId,[]).get(r.entryId)).push(r);
 const counts={group:0,masterSpelling:0,masterEntry:0,masterKanaWritten:0,numeral:0,function:0,fragment:0,compound:0,news:0,candidates:0};
 const excluded=[],prescreened=[],candidates=[];
 for(const u of base.unused){
  if(!group(u))continue;
  counts.group++;
  const j=norm(u.japanese),ref={position:u.position,entryId:u.entryId,japanese:u.japanese,kana:u.kana,priority:u.priority,pos:u.pos,usuallyKana:u.usuallyKana};
  let m=spell.get(j);if(m){counts.masterSpelling++;excluded.push({...ref,masterId:m,rule:'SAME_SPELLING'});continue;}
  m=(entrySpellings.get(u.entryId)||[]).map(p=>spell.get(norm(p.japanese))).find(Boolean);
  if(m){counts.masterEntry++;excluded.push({...ref,masterId:m,rule:'SAME_ENTRY'});continue;}
  m=u.usuallyKana&&kanaWritten.get(hira(u.kana));
  if(m){counts.masterKanaWritten++;excluded.push({...ref,masterId:m,rule:'KANA_WRITTEN'});continue;}
  let rule=null;
  if(base270.NUMERAL.test(j))rule='NUMERAL';
  else if(/^[ぁ-ゟ゠-ヿ]$/.test(j))rule='FRAGMENT';
  else if(/^[ぁ-ゟー]+$/.test(j)&&(u.pos||[]).length&&u.pos.every(p=>base270.FUNCTION_POS.test(p)))rule='FUNCTION';
  else if(base270.COMPOUND_SUFFIXES.some(s=>j.length>s.length+1&&j.endsWith(s)&&spell.has(j.slice(0,-s.length))))rule='COMPOUND';
  else if(NEWS_SUFFIXES.some(s=>j.length>s.length&&j.endsWith(s)))rule='NEWS';
  if(rule){counts[rule.toLowerCase()]++;prescreened.push({order:prescreened.length+1,...ref,rule});continue;}
  candidates.push({order:candidates.length+1,...ref,sameKanaMaster:u.sameKanaMaster});
 }
 if(counts.group!==SOURCE_ROWS)throw new Error('Expected '+SOURCE_ROWS+' news1-only rows, found '+counts.group);
 counts.candidates=candidates.length;
 const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 cached=freeze({schema:SCHEMA,lastMaster:LAST_MASTER,sourceRows:SOURCE_ROWS,sourceRecordsSha256:base.sourceRecordsSha256,counts,excluded,prescreened,candidates,
  selectionPerformed:false,promotionAllowed:false,learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,LAST_MASTER,SOURCE_ROWS,NEWS_SUFFIXES,prepare});
