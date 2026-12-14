'use strict';
// v2.60 F26-005 (AC-F26-005-04): gated promotion package for the 4 recorded words (V005741–V005744, S005741–S005744).
// Same gates, level labels and spelling fields as v2.50 (promotion-pipeline.js). Building the package changes nothing;
// writing it into Master needs explicit owner authorization (not yet given).
const SCHEMA='V260-PROMOTION-1';
const FIRST_V=5741,FIRST_S=5741,COUNT=4,LAST_MASTER='V005740';
const list=x=>Array.isArray(x)?[...x]:[x];
const prepare=require('./promotion-pipeline.js').create({schema:SCHEMA,firstV:FIRST_V,firstS:FIRST_S,count:COUNT,
 effective:()=>require('./v260-effective-entries.js').prepare(),selection:()=>require('./v260-selection.js').prepare(),
 baseline:()=>require('./master-vocabulary.js').entries.filter(e=>e.id<=LAST_MASTER),reviewRef:/^V260-REVIEW-SHEET-\d{3}#\d+$/,
 tags:['v260','expansion011','source006'],
 entrySource:'Japanese Engine v2.60 Expansion 011 (recorded words); selected from Source006 (JMdict frequency evidence) and promoted after owner ratification',
 sentenceSource:'Japanese Engine v2.60 Expansion 011 Core Example; owner-ratified',candidatePrefix:'V260-SEL-',
 extraEntry:e=>({
  ...(e.alternateSpelling?{alsoWritten:list(e.alternateSpelling)}:{}),
  ...(e.searchSpelling?{searchSpellings:list(e.searchSpelling)}:{}),
  ...(e.headwordNote?{spellingNote:e.headwordNote}:{})})});
module.exports=Object.freeze({SCHEMA,FIRST_V,FIRST_S,COUNT,LAST_MASTER,prepare});
