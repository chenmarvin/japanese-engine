'use strict';
// v2.30 F23-005: the V001054 ファックス romaji correction, ratified on V230-CORRECTION-SHEET-001 (AC-F23-005-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path');
const corr=require('../web/data/v180-master-corrections.js'),ratification=require('../web/data/v170-owner-ratification.js');
const sheet=require('../scripts/v230-romaji-correction.js'),M=require('../web/data/master-vocabulary.js').entries;
const KANA=/[ぁ-ゖァ-ヺ]/,reg=corr.registry(),accepted=reg.has('V001054|romaji');
// AC-02: no Master romaji contains kana, except V001054 while its correction awaits the owner.
const bad=M.filter(e=>KANA.test(e.romaji||'')).map(e=>e.id);
assert.deepStrictEqual(bad,accepted?[]:['V001054']);
const fax=M.find(e=>e.id==='V001054');
assert.strictEqual(fax.romaji,accepted?'fakkusu':'fuぁkkusu');
// AC-01: headword, kana, ID and meanings are unchanged.
assert.deepStrictEqual([fax.japanese,fax.kana,fax.pos,fax.meanings.en,fax.meanings['zh-TW']],['ファックス','ファックス','N','fax','傳真']);
// The sheet: one generic correction row, current value matching Master.
const file=path.join(__dirname,'..','docs','reviews','owner-sheets','V230-CORRECTION-SHEET-001.csv');
const t=ratification.parseCsv(fs.readFileSync(file,'utf8'));
assert.deepStrictEqual(t[0],[...corr.GENERIC_COLUMNS]);assert.strictEqual(t.length,2);
const col=c=>corr.GENERIC_COLUMNS.indexOf(c);
assert.deepStrictEqual([t[1][col('master_id')],t[1][col('field')],t[1][col('current_value')],t[1][col('proposed_value')]],['V001054','romaji','fuぁkkusu','fakkusu']);
// AC-03: a synthetic ACCEPT enters the registry as a recorded correction; a non-romaji or kana proposal is refused.
const store={schema:corr.SCHEMA,decisions:[]};
const filled=t.map(r=>[...r]);filled[1][col('owner_decision')]='ACCEPT';
const csv=ratification.toCsv({rows:filled.slice(1).map(r=>Object.fromEntries(corr.GENERIC_COLUMNS.map((c,i)=>[c,r[i]])))},corr.GENERIC_COLUMNS);
if(!accepted){
 const imp=corr.importSheet(csv,{reviewDate:'2026-12-11',source:store});
 assert.strictEqual(imp.entries.length,1);
 const r2=corr.registry({...store,decisions:imp.entries});
 assert.deepStrictEqual(r2.get('V001054|romaji').to,'fakkusu');
}
assert.throws(()=>corr.history({schema:corr.SCHEMA,decisions:[{sheetId:'V230-CORRECTION-SHEET-001',sheetRow:1,masterId:'V001054',field:'romaji',from:'fuぁkkusu',to:'ふぁっくす',
 decision:'ACCEPT',reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate:'2026-12-11',ownerNote:''}]}),/Invalid/);
// The overlay carries romajiById only once a romaji correction is ratified; v1.90 identity rows without a Master ID are skipped.
const overlay=require('../web/data/v190-zh-tw-corrections.js');
assert.strictEqual('romajiById' in overlay,accepted);assert(!('undefined' in overlay.identityById));
console.log('v2.30 Master correction: V001054 romaji '+(accepted?'corrected (fakkusu)':'awaiting V230-CORRECTION-SHEET-001')+'; no other Master romaji contains kana');
