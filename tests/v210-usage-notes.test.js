'use strict';
// v2.10 F21-005 — usage notes from the owner's 245 v2.00 teaching notes (AC-F21-005-01 .. 07) through the shared
// usage-note pipeline (AC-F21-007-02), and their browser file (AC-F21-005-06).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const usage=require('../web/data/v210-usage-notes.js');
const drafts=require('../web/data/v210-usage-note-drafts.js');
const pipeline=require('../web/data/usage-note-pipeline.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const master=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
const p=usage.prepare();
// AC-F21-005-01: all 245 teaching notes are accounted for: 235 drafted, 10 recorded with reasons.
assert.strictEqual(p.guidanceNotes,245);
assert.strictEqual(p.undrafted,0,p.undraftedRefs.join(' '));
assert.strictEqual(p.records.length,235);
assert.strictEqual(p.notDrafted,10);
assert.strictEqual(p.covered+p.notDrafted,245);
assert(Object.values(drafts.NOT_DRAFTED).every(r=>typeof r==='string'&&r.length>30));
// AC-F21-005-02/03: valid type (no CROSS_REFERENCE), a v2.00 word, aligned bilingual text.
for(const r of p.records){
 assert(master.has(r.masterId)&&r.masterId>='V003001'&&r.masterId<='V003750',r.usageId+' is a v2.00 word');
 assert(['CONTRAST','REGISTER','PATTERN','COMPOUND'].includes(r.type),r.usageId+' '+r.type);
 assert(r.zhTW.trim()&&r.en.trim(),r.usageId);
 for(const t of pipeline.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+r.headword+': '+t+' missing in zh-TW');
 assert(r.sourceNoteKeys.length>0&&r.sourceNoteKeys.every(k=>/^V200-REVIEW-SHEET-\d{3}#\d+$/.test(k)),r.usageId+' traces to an owner note');
 assert.strictEqual(r.drafter.model,'claude-opus-5-5');
 assert(!/として /.test(r.zhTW+r.en),r.usageId+': write として without a space');
}
// Owner notes forbidding a する form are respected (最新, 睡眠, 問い).
for(const [h,bad] of [['最新','最新する'],['睡眠','睡眠する'],['問い','問いする']]){
 const r=p.records.find(x=>x.headword===h);assert(r,h);assert(/no verb|not|rather than/i.test(r.en)&&r.en.includes(bad),h+' says '+bad+' is not used');
}
// AC-F21-005-04: partners resolve to exactly one Master word, or are not Master words (never ambiguous).
assert(p.unresolvedPartners.every(x=>/\(0\)$/.test(x)),p.unresolvedPartners.join(', '));
// IDs continue after the 353 earlier notes, contiguous in draft order; one note per word.
assert.deepStrictEqual(p.records.map(r=>r.usageId),Array.from({length:p.records.length},(_,i)=>'UN'+String(354+i).padStart(6,'0')));
assert.strictEqual(new Set(p.records.map(r=>r.masterId)).size,p.records.length);
// The 353 earlier notes are unchanged.
assert.strictEqual(require('../web/data/v180-usage-notes.js').status().learnerFacing,108);
assert.strictEqual(require('../web/data/v200-usage-notes.js').status().learnerFacing,245);
// AC-F21-005-06: nothing is learner-facing without an owner ACCEPT.
assert.strictEqual(usage.status().learnerFacing,usage.accepted().length);
// Owner review 2026-12-07: sheets 001-006 all ACCEPT with notes. 23 replacement texts applied verbatim (drafter-addressed
// sentences left out); 9 wordings completed by Claude are held until V210-USAGE-CONFIRM-SHEET-001; the rest NO_CHANGE.
const rev=require('../web/data/v210-usage-note-revisions.js'),confirm=require('../web/data/v210-usage-confirm.js');
const st=usage.status();
assert.deepStrictEqual([st.decided,st.counts.ACCEPT,st.stale],[235,235,0]);
assert.strictEqual(rev.REVISIONS.filter(r=>r[1]==='TEXT_REVISED').length,32);
assert.strictEqual(rev.CONFIRM.length,9);
for(const r of rev.REVISIONS)assert(!/Retain source identity|Prefer this precise|Compare nouns with nouns|Keep distinct readings/.test((r[3]||'')+(r[4]||'')),r[0]);
const held=confirm.held(),acc=new Map(usage.accepted().map(r=>[r.usageId,r]));
// V210-USAGE-CONFIRM-SHEET-001 returned 2026-12-07: all 9 ACCEPT; UN000488 carries the owner's exact amendment.
assert.deepStrictEqual(confirm.history().map(e=>e.decision),Array(9).fill('ACCEPT'));
for(const id of rev.CONFIRM)assert(!held.has(id)&&acc.has(id),id+' confirmed and learner-facing');
assert.strictEqual(acc.get('UN000488').en,rev.AMENDMENTS[0][3]);assert.strictEqual(acc.get('UN000488').zhTW,rev.AMENDMENTS[0][2]);
assert(acc.get('UN000549').zhTW.includes('10分休憩しましょう'));
assert.strictEqual(st.learnerFacing,235-held.size);
assert(acc.get('UN000362').revisedByOwnerNote&&acc.get('UN000362').en.startsWith('必死 is often used as 必死に'));
// The open confirmation sheet is current.
const csheet=path.join(__dirname,'..','docs','reviews','owner-sheets','V210-USAGE-CONFIRM-SHEET-001.csv');
if(!new Set(confirm.history().map(e=>e.sheetId)).has('V210-USAGE-CONFIRM-SHEET-001'))
 for(const c of ratification.parseCsv(fs.readFileSync(csheet,'utf8')).slice(1))assert.strictEqual(c[confirm.COLUMNS.indexOf('snapshot')],'sha256:'+confirm.snapshot(confirm.items().find(i=>i.usageId===c[2])));
// Synthetic ratification round trip through the shared pipeline (empty store).
const empty={schema:usage.SCHEMA,decisions:[]};
assert.strictEqual(usage.SCHEMA,'V210-OWNER-USAGE-DECISIONS-1');
const sheet=usage.prepareSheet({number:900,size:3,source:empty});
assert.strictEqual(sheet.sheetId,'V210-USAGE-SHEET-900');
const csv=ratification.toCsv(sheet,usage.COLUMNS),col=n=>usage.COLUMNS.indexOf(n);
const fill=edit=>{const t=ratification.parseCsv(csv);edit(t);return t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const res=usage.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';t[2][col('owner_decision')]='revise';t[2][col('owner_note')]='shorter';}),{reviewDate:'2026-12-07',source:empty});
assert.deepStrictEqual(res.entries.map(e=>e.decision),['ACCEPT','REVISE']);
assert.strictEqual(usage.accepted({...empty,decisions:[...res.entries]}).length,1,'only ACCEPT becomes learner-facing');
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('owner_decision')]='AGREE';}),{reviewDate:'2026-12-07',source:empty}),/ambiguous/);
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('snapshot')]='sha256:'+'0'.repeat(64);t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-07',source:empty}),/changed since export/);
assert.throws(()=>usage.importSheet(fill(t=>{for(const r of t.slice(1))r[0]='V200-USAGE-SHEET-900';t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-07',source:empty}),/Not a V210 usage sheet/);
// Committed open sheets are current (a draft change after export must be re-exported).
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),done=new Set(usage.history().map(e=>e.sheetId)),live=new Map(p.records.map(r=>[r.usageId,r]));
for(const f of fs.readdirSync(dir).filter(f=>/^V210-USAGE-SHEET-\d{3}\.csv$/.test(f))){
 if(done.has(f.slice(0,-4)))continue;
 for(const c of ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).slice(1))
  assert.strictEqual(c[col('snapshot')],'sha256:'+usage.snapshot(live.get(c[col('usage_id')])),f+' '+c[2]);
}
// AC-F21-005-06: the browser file is current, loads after the v1.80 and v2.00 files and before app.js, and merges.
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8'),at=s=>html.indexOf(s);
assert.strictEqual(fs.readFileSync(path.join(web,'data','v210-usage-notes-browser.js'),'utf8'),usage.renderBrowser(undefined,'scripts/v210-usage-notes.js'),'run node scripts/v210-usage-notes.js browser');
assert(at('data/v200-usage-notes-browser.js')>0&&at('data/v200-usage-notes-browser.js')<at('data/v210-usage-notes-browser.js')&&at('data/v210-usage-notes-browser.js')<at('src="app.js'));
const ctx=vm.createContext({});
for(const f of ['v180-usage-notes-browser.js','v200-usage-notes-browser.js','v210-usage-notes-browser.js'])vm.runInContext(fs.readFileSync(path.join(web,'data',f),'utf8'),ctx);
assert.strictEqual(vm.runInContext('JapaneseUsageNotes.count',ctx),353+usage.status().learnerFacing);
// AC-F21-005-05 (OD-5): of the 6 notes naming a grammar construction, only ～てある was selected; 倉庫's note links to GP000042,
// and the word page shows that pattern's Help topic (HT000077) next to the note.
const withRefs=p.records.filter(r=>r.grammarRefs);
assert.deepStrictEqual(withRefs.map(r=>[r.headword,r.usageId,r.grammarRefs]),[['倉庫','UN000494',['GP000042']]]);
assert.deepStrictEqual(require('../web/data/v210-usage-notes-browser.js').notes.UN000494.grammarRefs,['GP000042']);
assert(require('../web/help-topics.js').topics.some(t=>t.id==='HT000077'&&t.gpRefs.includes('GP000042')));
assert(fs.readFileSync(path.join(web,'..','web','app.js'),'utf8').includes('[].concat(...(n.grammarRefs||[]).map(id=>globalThis.JapaneseHelpEngine?JapaneseHelpEngine.getTopicsForGrammar(id):[]))'));
console.log('v2.10 usage notes: '+p.records.length+' drafts, '+p.notDrafted+' recorded with reasons, '+usage.status().learnerFacing+' learner-facing');
