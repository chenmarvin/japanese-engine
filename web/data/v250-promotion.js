'use strict';
// v2.50 F25-005 (AC-F25-005-04): gated promotion package for the 490 owner-accepted words (V005251–V005740,
// S005251–S005740). Same gates, level labels and spelling fields as v2.40 (promotion-pipeline.js). Building the package
// changes nothing; writing it into Master needs explicit owner authorization (given 2026-12-12).
// Spellings: alternateSpelling is shown to learners as alsoWritten; ためる and におう carry two (an array), which is
// flattened rather than wrapped. searchSpelling is kept only in searchSpellings; the headword note as spellingNote.
const SCHEMA='V250-PROMOTION-1';
const FIRST_V=5251,FIRST_S=5251,COUNT=490,LAST_MASTER='V005250';
const list=x=>Array.isArray(x)?[...x]:[x];
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v250-effective-entries.js').prepare(),selection:()=>require('./v250-selection.js').prepare(),
 // Duplicates are checked against Master as released at v2.40 (V000001–V005250).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V250-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v250','expansion010','source006'],
 entrySource:'Japanese Engine v2.50 Expansion 010; selected from Source006 (JMdict frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.50 Expansion 010 Core Example; owner-ratified',candidatePrefix:'V250-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:list(e.alternateSpelling)}:{}),
  ...(e.searchSpelling?{searchSpellings:list(e.searchSpelling)}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
