'use strict';
// v2.70 F27-003 (AC-F27-003-04): gated promotion package for the 250 owner-accepted words (V005745–V005994,
// S005745–S005994). Same gates, level labels and spelling fields as v2.40–v2.50 (promotion-pipeline.js). Building the
// package changes nothing; writing it into Master needs explicit owner authorization (not yet given).
const SCHEMA='V270-PROMOTION-1';
const FIRST_V=5745,FIRST_S=5745,COUNT=250,LAST_MASTER='V005744';
const list=x=>Array.isArray(x)?[...x]:[x];
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v270-effective-entries.js').prepare(),selection:()=>require('./v270-selection.js').prepare(),
 // Duplicates are checked against Master as released at v2.60 (V000001–V005744).
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V270-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v270','expansion012','source006'],
 entrySource:'Japanese Engine v2.70 Expansion 012; selected from Source006 (JMdict spec1/gai1 frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.70 Expansion 012 Core Example; owner-ratified',candidatePrefix:'V270-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:list(e.alternateSpelling)}:{}),
  ...(e.searchSpelling?{searchSpellings:list(e.searchSpelling)}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
