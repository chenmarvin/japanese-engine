'use strict';
const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
// Owner bulk ratification: exports, imports exactly what the owner wrote, and never
// turns an AI recommendation into a decision by itself. Simulated fills use a temp store.
const assert=require('assert');
const ratification=require('../web/data/v170-owner-ratification.js');
const decisions=require('../web/data/v170-owner-editorial-decisions.js');
const {manifest}=require('../web/data/v170-linguistic-review-manifest.js');
const {audit}=require('../web/data/v170-release-readiness-audit.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js').prepare();
const records=require('../web/data/v170-ai-editorial-packet.js').prepare().records;
const recordedStore=require('../web/data/v170-owner-editorial-decisions.json');
const clone=x=>JSON.parse(JSON.stringify(x));

// Recorded decisions: valid, owner-only, current against live content.
const recorded=decisions.history();
assert(recorded.every(e=>e.reviewerType==='OWNER'&&e.reviewerId==='PROJECT_OWNER'));
assert.deepStrictEqual(ratification.staleDecisions(records,recordedStore),[],'Recorded owner decisions are stale; re-ratify changed entries');
manifest(workbook,decisions.manifestDecisions());

// Export: rows are blank for the owner and carry the AI suggestion separately.
const empty={schema:decisions.SCHEMA,decisions:[]};
const sheet=ratification.prepareSheet(records,{number:1,filter:'AI_RECOMMEND_ACCEPT',size:5,includeDecided:true});
assert.strictEqual(sheet.sheetId,'V170-OWNER-SHEET-001');
assert.strictEqual(sheet.rows.length,5);
assert(sheet.rows.every(r=>r.owner_decision===''&&r.suggested_decision==='ACCEPT'&&/^sha256:[a-f0-9]{64}$/.test(r.snapshot)&&r.headword&&r.english&&r.chinese_zh_tw));
assert.throws(()=>ratification.prepareSheet(records,{number:1,filter:'BOGUS'}),/filter/);
const csv=ratification.toCsv(sheet);
assert(csv.startsWith('\ufeff'));
const table=ratification.parseCsv(csv);
assert.deepStrictEqual(table[0],[...ratification.COLUMNS]);
assert.strictEqual(table.length,6);
assert.strictEqual(table[1][ratification.COLUMNS.indexOf('ai_rationale')],sheet.rows[0].ai_rationale);

// approved_same_reading lists approved words sharing the reading; legacy-layout sheets (001–011) still import.
assert(ratification.COLUMNS.includes('approved_same_reading')&&!ratification.LEGACY_COLUMNS.includes('approved_same_reading'));
const legacyTable=ratification.parseCsv(ratification.toCsv(sheet,ratification.LEGACY_COLUMNS));
legacyTable[1][ratification.LEGACY_COLUMNS.indexOf('owner_decision')]='ACCEPT';
const legacy=ratification.importSheet(legacyTable.map(r=>r.join(',')).join('\r\n').replace(/^/,'')
 .split('\r\n').map((line,i)=>i?ratification.toCsv({rows:[Object.fromEntries(ratification.LEGACY_COLUMNS.map((c,j)=>[c,legacyTable[i][j]]))]},ratification.LEGACY_COLUMNS).split('\r\n')[1]:line).join('\r\n'),records,{reviewDate:'2026-11-04',store:{schema:decisions.SCHEMA,decisions:[]}});
assert.strictEqual(legacy.entries.length,1);
assert(ratification.parseCsv(legacy.canonicalCsv)[0].join()===ratification.LEGACY_COLUMNS.join());
const homophone=records.find(r=>r.identity.currentHeadword==='悪'&&r.identity.currentKana==='あく');
if(homophone)assert(ratification.prepareSheet([homophone],{number:9,filter:'ALL',size:1,includeDecided:true}).rows[0].approved_same_reading.includes('開く'));
// Untouched sheet records nothing: AI recommendations are not decisions.
const untouched=ratification.importSheet(csv,records,{reviewDate:'2026-11-04',store:empty});
assert.strictEqual(untouched.entries.length,0);assert.strictEqual(untouched.pending,5);

// Simulated owner fill.
const col=name=>ratification.COLUMNS.indexOf(name);
const fill=(rows,edits)=>{const t=clone(rows);for(const [i,name,value]of edits)t[i][col(name)]=value;
 return t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const filled=fill(table,[[1,'owner_decision','accept'],[2,'owner_decision','REJECT'],[2,'owner_note','Example too formal, "too stiff"'],[3,'owner_decision','ACCEPT'],[4,'owner_decision','Defer']]);
const result=ratification.importSheet(filled,records,{reviewDate:'2026-11-04',store:empty});
assert.strictEqual(result.entries.length,4);assert.strictEqual(result.pending,1);
assert.deepStrictEqual(result.displayCorrections,[]);
// Spreadsheet rewrites of display cells are reported and restored, never fed into decisions.
const mangled=ratification.importSheet(fill(table,[[1,'owner_decision','ACCEPT'],[1,'headword','1'],[2,'example_en','2026/11/4']]),records,{reviewDate:'2026-11-04',store:empty});
assert.deepStrictEqual(mangled.displayCorrections.map(c=>c.column),['headword','example_en']);
const restored=ratification.parseCsv(mangled.canonicalCsv);
assert.strictEqual(restored[1][col('headword')],table[1][col('headword')]);assert.strictEqual(restored[2][col('example_en')],table[2][col('example_en')]);
assert.strictEqual(restored[1][col('owner_decision')],'ACCEPT');
assert.deepStrictEqual(result.entries.map(e=>e.decision),['ACCEPT','REJECT','ACCEPT','DEFER']);
assert.deepStrictEqual(result.entries.map(e=>e.agreedWithAI),[true,false,true,false]);
assert(result.entries.every(e=>e.reviewerType==='OWNER'&&e.reviewerId==='PROJECT_OWNER'&&e.sheetId==='V170-OWNER-SHEET-001'));
assert(result.entries[1].evidence.includes('owner note: Example too formal, "too stiff"'));
const store={schema:decisions.SCHEMA,decisions:clone(result.entries)};
const m=manifest(workbook,decisions.manifestDecisions(store));
assert.strictEqual(m.counts.ACCEPT,2);assert.strictEqual(m.counts.PENDING,496);
const a=audit(decisions.manifestDecisions(store));
assert.strictEqual(a.editorialAccepted,2);assert.strictEqual(a.readyForRelease,false);assert.strictEqual(a.promotionPerformed,C.promoted);
assert(a.blockers.includes('EDITORIAL_REVIEW_INCOMPLETE'));

// Decided and open rows are not offered again; latest decision wins on a correction sheet.
const next=ratification.prepareSheet(records,{number:2,filter:'AI_RECOMMEND_ACCEPT',size:5,includeDecided:true,excluded:sheet.rows.map(r=>r.selection_id)});
assert(!next.rows.some(r=>sheet.rows.some(s=>s.selection_id===r.selection_id)));
assert.throws(()=>ratification.importSheet(filled,records,{reviewDate:'2026-11-04',store}),/already imported/);
const correction={...clone(result.entries[1]),decision:'ACCEPT',sheetId:'V170-OWNER-SHEET-002',evidence:'Owner ratification V170-OWNER-SHEET-002 row 1: ACCEPT'};
assert.strictEqual(decisions.latest({schema:decisions.SCHEMA,decisions:[...store.decisions,correction]}).find(e=>e.selectionId===correction.selectionId).decision,'ACCEPT');

// Voids withdraw an entry (back to PENDING or an earlier decision) and must reference a real entry.
const voidedStore={...store,voids:[{selectionId:result.entries[0].selectionId,sheetId:'V170-OWNER-SHEET-001',sheetRow:1,voidedOn:'2026-11-04',reason:'test'}]};
assert(!decisions.latest(voidedStore).some(e=>e.selectionId===result.entries[0].selectionId));
assert.throws(()=>decisions.latest({...store,voids:[{selectionId:'X',sheetId:'V170-OWNER-SHEET-001',sheetRow:1,voidedOn:'2026-11-04',reason:'x'}]}),/void/);
// Without includeDecided, entries with a recorded owner decision are not offered again.
const decidedIds=new Set(decisions.latest().map(e=>e.selectionId));
assert(!ratification.prepareSheet(records,{number:3,filter:'ALL',size:100}).rows.some(r=>decidedIds.has(r.selection_id)));
// Tampering and drift are rejected.
for(const edits of [
 [[1,'owner_decision','APPROVE']],
 [[1,'owner_decision','ACCEPT'],[1,'snapshot','0'.repeat(64)]],
 [[1,'owner_decision','ACCEPT'],[1,'ai_recommendation','REJECT_CANDIDATE']],
 [[1,'owner_decision','ACCEPT'],[1,'suggested_decision','REJECT']],
 [[1,'owner_decision','AGREE']],
 [[1,'owner_decision','y']],
 [[1,'owner_decision','ACCEPT'],[1,'source_ref','Source005:1']],
 [[2,'sheet_id','V170-OWNER-SHEET-009']],
 [[2,'selection_id',table[1][col('selection_id')]]]
])assert.throws(()=>ratification.importSheet(fill(table,edits),records,{reviewDate:'2026-11-04',store:empty}));
assert.throws(()=>ratification.importSheet(fill(table,[[1,'suggested_decision','REJECT']]),records,{reviewDate:'2026-11-04',store:empty}),/put your decision in owner_decision/);
assert.throws(()=>ratification.importSheet(csv.replace('owner_note','note'),records,{reviewDate:'2026-11-04',store:empty}),/header/);
assert.throws(()=>ratification.importSheet(filled,records,{reviewDate:'4 Nov',store:empty}),/date/);
assert.throws(()=>ratification.parseCsv('a,\ufffd\n'),/UTF-8/);
assert.throws(()=>decisions.history({schema:decisions.SCHEMA,decisions:[{...clone(result.entries[0]),reviewerType:'AI'}]}),/Invalid/);

// Content change after ratification makes the decision stale.
const changed=clone(records);const target=changed.find(r=>r.selectionId===result.entries[0].selectionId);
target.currentDraft.meanings.en='changed';
assert.deepStrictEqual(ratification.staleDecisions(changed,store),[result.entries[0].selectionId]);

console.log('PASS: owner ratification sheets record only owner-entered decisions, bind them to exported content and reject drift/tampering; recorded='+recorded.length);
