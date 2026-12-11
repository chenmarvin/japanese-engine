'use strict';
// v2.40 F24-006: the V004167 デモ meaning reword on V240-CORRECTION-SHEET-001 (AC-F24-006-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path');
const corr=require('../web/data/v180-master-corrections.js'),ratification=require('../web/data/v170-owner-ratification.js');
const sheet=require('../scripts/v240-demo-correction.js'),promote=require('../scripts/v220-promote.js');
const M=require('../web/data/master-vocabulary.js').entries,reg=corr.registry();
const en=reg.has('V004167|meaningEnReword'),zh=reg.has('V004167|meaningZhTWReword');
const demo=M.find(e=>e.id==='V004167'),P=sheet.PROPOSED;
// AC-01: only the meanings change, and only once the owner accepts them; headword, kana, romaji and POS are unchanged.
assert.deepStrictEqual([demo.japanese,demo.kana,demo.romaji,demo.pos],['デモ','デモ','demo','N']);
assert.strictEqual(demo.meanings.en,en?reg.get('V004167|meaningEnReword').to:P.meaningEnReword.current);
assert.strictEqual(demo.meanings['zh-TW'],zh?reg.get('V004167|meaningZhTWReword').to:P.meaningZhTWReword.current);
// The Core Example is unchanged.
const ex=require('../web/data/n3-batch008-v220-examples.js'),link=ex.links.find(l=>l.vocabularyId==='V004167');
assert.strictEqual(ex.sentences.find(s=>s.id===link.sentenceId).japanese.includes('デモ'),true);
// AC-02: the batch file is the promotion package with ratified corrections applied, and nothing else.
const p=require('../web/data/v220-promotion.js').prepare();
assert.strictEqual(fs.readFileSync(path.join(__dirname,'..','web','data','n3-batch008-v220.js'),'utf8'),promote.batchFile(p.records));
const pkg=p.records.find(r=>r.entry.id==='V004167').entry;
assert.deepStrictEqual(pkg.meanings,{'zh-TW':P.meaningZhTWReword.current,en:P.meaningEnReword.current},'promotion package keeps the v2.20 wording');
// The sheet: two generic rows, current values matching the package.
const file=path.join(__dirname,'..','docs','reviews','owner-sheets','V240-CORRECTION-SHEET-001.csv');
const t=ratification.parseCsv(fs.readFileSync(file,'utf8')),col=c=>corr.GENERIC_COLUMNS.indexOf(c);
assert.deepStrictEqual(t[0],[...corr.GENERIC_COLUMNS]);assert.strictEqual(t.length,3);
assert.deepStrictEqual(t.slice(1).map(r=>[r[col('master_id')],r[col('field')],r[col('current_value')],r[col('proposed_value')]]),
 [['V004167','meaningEnReword',P.meaningEnReword.current,P.meaningEnReword.proposed],['V004167','meaningZhTWReword',P.meaningZhTWReword.current,P.meaningZhTWReword.proposed]]);
// A synthetic ACCEPT enters the registry and changes only V004167's meanings in the regenerated batch.
if(!en&&!zh){
 const store={schema:corr.SCHEMA,decisions:[]},filled=t.slice(1).map(r=>{const x=[...r];x[col('owner_decision')]='ACCEPT';return x;});
 const csv=ratification.toCsv({rows:filled.map(r=>Object.fromEntries(corr.GENERIC_COLUMNS.map((c,i)=>[c,r[i]])))},corr.GENERIC_COLUMNS);
 const imp=corr.importSheet(csv,{reviewDate:'2026-12-11',source:store});
 assert.strictEqual(imp.entries.length,2);
 const r2=corr.registry({...store,decisions:imp.entries});
 assert.strictEqual(r2.get('V004167|meaningEnReword').to,P.meaningEnReword.proposed);
 assert.strictEqual(r2.get('V004167|meaningZhTWReword').to,P.meaningZhTWReword.proposed);
 assert.strictEqual(corr.expected('V004167','meaningEnReword',P.meaningEnReword.current,{...store,decisions:imp.entries}),P.meaningEnReword.proposed);
 assert.throws(()=>corr.expected('V004167','meaningEnReword','demo',{...store,decisions:imp.entries}),/expects/);
}
// Rewords with kana, placeholders or an empty value are refused.
const bad=to=>({schema:corr.SCHEMA,decisions:[{sheetId:'V240-CORRECTION-SHEET-001',sheetRow:1,masterId:'V004167',field:'meaningEnReword',
 from:P.meaningEnReword.current,to,decision:'ACCEPT',reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate:'2026-12-11',ownerNote:''}]});
for(const to of ['','demo (デモ)','待審：demo'])assert.throws(()=>corr.history(bad(to)),/Invalid/);
// AC-03: UN000616 is unchanged and names the same two senses as the proposed Master wording.
const un=require('../web/data/v230-usage-notes-browser.js').notes.UN000616;
assert.strictEqual(un.masterId,'V004167');
const unText=JSON.stringify(un);
for(const s of ['示威遊行','產品或軟體的示範展示','protest demonstration','product/software demonstration'])assert(unText.includes(s),s);
for(const s of ['protest','product or software'])assert(P.meaningEnReword.proposed.includes(s));
for(const s of ['示威遊行','產品、軟體的）示範展示'])assert(P.meaningZhTWReword.proposed.includes(s));
console.log('v2.40 Master correction: V004167 デモ meanings '+(en&&zh?'reworded':'awaiting V240-CORRECTION-SHEET-001')+'; UN000616 unchanged');
