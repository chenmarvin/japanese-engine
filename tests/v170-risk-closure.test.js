'use strict';
// Risk closure (owner choice 2026-12-02): non-new entries close as NOT_APPLICABLE; live risks need an owner
// VERIFIED/CORRECTED bound to real stored JMdict evidence and the AI recommendation.
const assert=require('assert'),fs=require('fs'),path=require('path');
const closure=require('../web/data/v170-risk-closure.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const evidence=require('../web/data/v170-risk-jmdict-evidence.json');
const records=closure.prepare(),status=closure.status();
assert.strictEqual(records.length,63);
assert.strictEqual(status.notApplicable+status.live,63);
assert.strictEqual(status.live,24);
assert(records.filter(r=>!r.applicable).every(r=>/^(DROPPED|ALTERNATE_SPELLING|EXACT_MASTER_DUPLICATE|REPLACED)/.test(r.notApplicableReason)));
// Every live risk has an AI assessment citing a stored lookup with URL and retrieval date; nothing else is cited.
for(const r of records.filter(r=>r.applicable)){
 const l=evidence.lookups[r.assessment.lookup];
 assert(l&&/^https:\/\/jisho\.org\/api\/v1\/search\/words\?keyword=/.test(l.url)&&l.retrieved==='2026-12-02'&&l.entries.length,r.selectionId);
 assert(l.entries.some(e=>e.readings.includes(r.kana)),r.selectionId+': effective reading '+r.kana+' attested in the stored lookup');
 assert.strictEqual(r.assessment.reviewerType,'AI');assert.strictEqual(r.assessment.model,'claude-opus-5-5');
 assert(r.assessment.evidence.includes(l.url));
}
// Source readings that differ from the draft are either a listed JMdict reading or a separate JMdict word.
for(const r of records.filter(r=>r.applicable&&r.reasons.includes('SOURCE_READING_CONFLICT'))){
 const l=evidence.lookups[r.assessment.lookup];
 assert(l.entries.some(e=>e.readings.includes(r.sourceKana)),r.selectionId+': source reading '+r.sourceKana+' accounted for');
}
// Audit blocker follows closure.
const {audit}=require('../web/data/v170-release-readiness-audit.js');
const a=audit();
assert.strictEqual(a.riskClosurePending,status.pending);
assert.strictEqual(a.blockers.includes('LINGUISTIC_RISKS_UNRESOLVED'),status.pending>0);
// Synthetic round trip on an empty store.
const empty={schema:closure.SCHEMA,decisions:[]};
const sheet=closure.prepareSheet({number:900,source:empty});
assert.strictEqual(sheet.rows.length,24);
const csv=ratification.toCsv(sheet,closure.COLUMNS),col=n=>closure.COLUMNS.indexOf(n);
const fill=edit=>{const t=ratification.parseCsv(csv);edit(t);return t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const all=fill(t=>{for(const row of t.slice(1))row[col('owner_decision')]=row[col('ai_recommendation')]==='CORRECTED'?'CORRECTED':'verified';});
const imported=closure.importSheet(all,{reviewDate:'2026-12-02',source:empty});
assert.strictEqual(imported.entries.length,24);
const after={...empty,decisions:[...imported.entries]};
assert.strictEqual(closure.status(after).pending,0);
assert.strictEqual(audit(undefined,[],[],undefined,undefined,closure.status(after)).blockers.includes('LINGUISTIC_RISKS_UNRESOLVED'),false);
const deferred=closure.importSheet(fill(t=>{t[1][col('owner_decision')]='DEFER';}),{reviewDate:'2026-12-02',source:empty});
assert.strictEqual(closure.status({...empty,decisions:[...deferred.entries]}).deferred,1);
assert.throws(()=>closure.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-02',source:empty}),/not a risk decision/);
assert.throws(()=>closure.importSheet(fill(t=>{t[1][col('snapshot')]='sha256:'+'0'.repeat(64);t[1][col('owner_decision')]='VERIFIED';}),{reviewDate:'2026-12-02',source:empty}),/changed since export/);
assert.throws(()=>closure.importSheet(all,{reviewDate:'2026-12-02',source:after}),/already imported/);
// Committed open risk sheets are current.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),done=new Set(closure.history().map(e=>e.sheetId));
const live=new Map(records.filter(r=>r.applicable).map(r=>[r.selectionId,r]));
for(const f of fs.readdirSync(dir).filter(f=>/^V170-RISK-SHEET-\d{3}\.csv$/.test(f))){
 if(done.has(f.slice(0,-4)))continue;
 for(const c of ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).slice(1))
  assert.strictEqual(c[col('snapshot')],'sha256:'+closure.snapshot(live.get(c[col('selection_id')])),f+' '+c[2]+' is current');
}
console.log('PASS: 63 risks — '+status.notApplicable+' not applicable, '+status.live+' live with stored JMdict evidence; closed '+status.closed+', pending '+status.pending+'; risk sheet round-trips');
