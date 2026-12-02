'use strict';
// Replacement drafts: every candidate has a draft and an AI assessment with honest model provenance;
// owner sheets round-trip; the importer records only what the owner wrote and refuses unsafe edits.
const assert=require('assert'),fs=require('fs'),path=require('path');
const review=require('../web/data/v170-replacement-review.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const candidates=require('../web/data/v170-replacement-candidates.js');
const prepared=review.prepare();
assert.strictEqual(prepared.count,candidates.prepare().records.length);
assert.strictEqual(new Set(prepared.records.map(r=>r.replacementId)).size,prepared.count);
for(const r of prepared.records){
 assert.match(r.replacementId,/^V170R\d{3}$/);
 assert.strictEqual(r.assessment.reviewerType,'AI');
 assert.strictEqual(r.assessment.model,'claude-opus-5-5');
 assert.strictEqual(r.assessment.independentOfDrafter,false,'self-assessment must be labelled');
 assert.notStrictEqual(r.assessment.model,'GPT-6');
 assert.strictEqual(r.eligibleForPromotion,false);
}
const accept=prepared.records.filter(r=>r.assessment.recommendation==='AI_RECOMMEND_ACCEPT').length;
assert(accept>=candidates.slotsNeeded(),'AI-recommended replacements cover the slots needed');
// Recorded decisions are valid and not stale.
const store=JSON.parse(fs.readFileSync(path.join(__dirname,'..','web','data','v170-owner-replacement-decisions.json'),'utf8'));
review.history(store);
assert.deepStrictEqual(review.staleDecisions(store),[]);
// Round trip on an empty store.
const empty={schema:review.STORE_SCHEMA,decisions:[]};
const sheet=review.prepareSheet({number:900,size:5,store:empty});
assert.strictEqual(sheet.rows.length,5);
assert(sheet.rows.every(r=>r.owner_decision===''&&r.suggested_decision.length));
const csv=review.toCsv(sheet);
const fill=(text,edit)=>{const t=ratification.parseCsv(text);edit(t);return '﻿'+t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const col=n=>review.COLUMNS.indexOf(n);
const filled=fill(csv,t=>{t[1][col('owner_decision')]='ACCEPT';t[2][col('owner_decision')]='reject';t[3][col('owner_note')]='later';});
const result=review.importSheet(filled,{reviewDate:'2026-12-01',store:empty});
assert.strictEqual(result.entries.length,2);
assert.strictEqual(result.pending,3);
assert.deepStrictEqual(result.entries.map(e=>e.decision),['ACCEPT','REJECT']);
assert(result.entries.every(e=>e.reviewerType==='OWNER'&&e.reviewerId==='PROJECT_OWNER'));
assert.strictEqual(result.canonicalCsv,filled);
const after={...empty,decisions:[...result.entries]};
assert.deepStrictEqual(review.staleDecisions(after),[]);
assert.strictEqual(review.status(after).counts.ACCEPT,1);
assert.throws(()=>review.importSheet(filled,{reviewDate:'2026-12-01',store:after}),/already imported/);
assert.throws(()=>review.importSheet(fill(csv,t=>{t[1][col('owner_decision')]='AGREE';}),{reviewDate:'2026-12-01',store:empty}),/ambiguous/);
assert.throws(()=>review.importSheet(fill(csv,t=>{t[1][col('suggested_decision')]='REJECT';}),{reviewDate:'2026-12-01',store:empty}),/suggested_decision was edited/);
assert.throws(()=>review.importSheet(fill(csv,t=>{t[1][col('snapshot')]='sha256:'+'0'.repeat(64);t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-01',store:empty}),/changed since export/);
assert.throws(()=>review.importSheet(fill(csv,t=>{t[0][0]='x';}),{reviewDate:'2026-12-01',store:empty}),/header changed/);
// Display-only cell rewrites are restored, not recorded.
const rewritten=review.importSheet(fill(csv,t=>{t[1][col('english')]+=' ';t[1][col('example_en')]='changed';}),{reviewDate:'2026-12-01',store:empty});
assert.strictEqual(rewritten.displayCorrections.length,1);
assert.strictEqual(rewritten.canonicalCsv,csv);
// Committed sheets match the current export (no drift) unless already imported.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
const imported=new Set(review.history(store).map(e=>e.sheetId));
for(const f of fs.readdirSync(dir).filter(f=>/^V170-REPLACEMENT-SHEET-\d{3}\.csv$/.test(f))){
 const t=ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8'));
 assert.deepStrictEqual(t[0],[...review.COLUMNS],f+' header');
 if(imported.has(f.slice(0,-4)))continue;
 const live=new Map(prepared.records.map(r=>[r.replacementId,r]));
 for(const cells of t.slice(1))assert.strictEqual(cells[col('snapshot')],'sha256:'+review.snapshot(live.get(cells[col('replacement_id')])),f+' '+cells[2]+' is current');
}
console.log('PASS: '+prepared.count+' replacement drafts AI-assessed ('+accept+' recommend ACCEPT, labelled self-assessment); sheets round-trip and refuse unsafe edits');
