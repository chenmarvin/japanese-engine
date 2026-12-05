'use strict';
// v2.00 F20-005 — usage notes from the 247 v1.90 guidance notes (AC-F20-005-01 .. 05, 07) and the shared
// usage-note pipeline (AC-F20-007-02). Help/browser display (AC-F20-005-06) follows the first imported sheet.
const assert=require('assert'),fs=require('fs'),path=require('path');
const usage=require('../web/data/v200-usage-notes.js');
const drafts=require('../web/data/v200-usage-note-drafts.js');
const pipeline=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const master=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
const p=usage.prepare();
// AC-F20-005-01: all 247 guidance notes are counted; each is drafted, recorded with a reason, or still undrafted.
assert.strictEqual(p.guidanceNotes,247);
assert.strictEqual(p.accounted+p.undrafted,247);
assert.strictEqual(p.covered+p.notDrafted,p.accounted);
assert.strictEqual(p.undraftedRefs.length,p.undrafted);
// All drafted (2026-12-05): 245 notes, plus 2 recorded with reasons (解説, 論文: matched only through "teacher").
assert.strictEqual(p.undrafted,0);
assert.strictEqual(p.records.length,245);
assert.strictEqual(p.notDrafted,2);
assert(Object.values(drafts.NOT_DRAFTED).every(r=>typeof r==='string'&&r.length>20));
// AC-F20-005-02/03: valid type, v1.90 Master word, aligned bilingual text; Japanese terms in the English appear in the Chinese.
for(const r of p.records){
 assert(master.has(r.masterId)&&r.masterId>='V002001'&&r.masterId<='V003000',r.usageId+' is a v1.90 word');
 assert(r.zhTW.trim()&&r.en.trim()&&pipeline.TYPES.includes(r.type),r.usageId);
 for(const t of pipeline.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+r.headword+': '+t+' missing in zh-TW');
 assert(r.sourceNoteKeys.length>0&&r.sourceNoteKeys.every(k=>/^V190-REVIEW-SHEET-\d{3}#\d+$/.test(k)),r.usageId+' traces to an owner note');
 assert.strictEqual(r.drafter.model,'claude-opus-5-5');
}
// OD-3: verbal-noun する notes are PATTERN notes.
for(const r of p.records)if(r.sourceNotes.some(n=>/document applicable する construction/.test(n)))assert.strictEqual(r.type,'PATTERN',r.usageId);
// AC-F20-005-04: partners resolve to exactly one Master word, or are not Master words (never ambiguous).
assert(p.unresolvedPartners.every(x=>/\(0\)$/.test(x)),p.unresolvedPartners.join(', '));
// IDs continue after the 108 v1.80 notes, contiguous in draft order; one note per word.
assert.deepStrictEqual(p.records.map(r=>r.usageId),Array.from({length:p.records.length},(_,i)=>'UN'+String(109+i).padStart(6,'0')));
assert.strictEqual(new Set(p.records.map(r=>r.masterId)).size,p.records.length);
// The 108 v1.80 notes and their module are unchanged.
const v180=require('../web/data/v180-usage-notes.js');
assert.strictEqual(v180.prepare().records.length,108);
assert.strictEqual(v180.status().learnerFacing,108);
// AC-F20-005-05: nothing is learner-facing without an owner ACCEPT.
assert.strictEqual(usage.status().learnerFacing,usage.accepted().length);
// Synthetic ratification round trip through the shared pipeline (empty store).
const empty={schema:usage.SCHEMA,decisions:[]};
assert.strictEqual(usage.SCHEMA,'V200-OWNER-USAGE-DECISIONS-1');
const sheet=usage.prepareSheet({number:900,size:3,source:empty});
assert.strictEqual(sheet.sheetId,'V200-USAGE-SHEET-900');
const csv=ratification.toCsv(sheet,usage.COLUMNS),col=n=>usage.COLUMNS.indexOf(n);
const fill=edit=>{const t=ratification.parseCsv(csv);edit(t);return t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const res=usage.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';t[2][col('owner_decision')]='revise';t[2][col('owner_note')]='shorter';}),{reviewDate:'2026-12-05',source:empty});
assert.deepStrictEqual(res.entries.map(e=>e.decision),['ACCEPT','REVISE']);
assert.strictEqual(usage.accepted({...empty,decisions:[...res.entries]}).length,1,'only ACCEPT becomes learner-facing');
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),{reviewDate:'2026-12-05',source:empty}),/ambiguous/);
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('owner_decision')]='REVISE';}),{reviewDate:'2026-12-05',source:empty}),/owner_note/);
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('snapshot')]='sha256:'+'0'.repeat(64);t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-05',source:empty}),/changed since export/);
assert.throws(()=>usage.importSheet(fill(t=>{for(const r of t.slice(1))r[0]='V180-USAGE-SHEET-900';t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-05',source:empty}),/Not a V200 usage sheet/);
assert.throws(()=>usage.history({schema:'V180-OWNER-USAGE-DECISIONS-1',decisions:[]}),/Unsupported/);
// Committed open sheets are current (a draft change after export must be re-exported).
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),done=new Set(usage.history().map(e=>e.sheetId)),live=new Map(p.records.map(r=>[r.usageId,r]));
for(const f of fs.readdirSync(dir).filter(f=>/^V200-USAGE-SHEET-\d{3}\.csv$/.test(f))){
 if(done.has(f.slice(0,-4)))continue;
 for(const c of ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).slice(1))
  assert.strictEqual(c[col('snapshot')],'sha256:'+usage.snapshot(live.get(c[col('usage_id')])),f+' '+c[2]);
}
console.log('v2.00 usage notes: '+p.records.length+' drafts, '+p.undrafted+' guidance notes undrafted, '+usage.status().learnerFacing+' learner-facing');
