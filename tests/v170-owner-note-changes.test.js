'use strict';
// Binding owner notes (owner choice 2026-12-02): every note has a disposition, text changes reach learners
// through an overlay, identity changes block release until the owner decides and Claude implements them.
const assert=require('assert'),fs=require('fs'),path=require('path');
const notes=require('../web/data/v170-owner-note-changes.js');
const identity=require('../web/data/v170-owner-identity-decisions.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const result=notes.prepare();
assert.strictEqual(result.unprocessed,0,'every owner note has a disposition: '+result.records.filter(r=>r.disposition==='UNPROCESSED').map(r=>r.key).join(', '));
assert.strictEqual(result.pending,result.identityPending,'only identity changes remain blocking');
assert.strictEqual(result.identityPending,0,'every owner-accepted identity change is implemented');
for(const r of result.records){
 if(/^V170-(OWNER-SHEET-0(1[2-9]|[2-9]\d)|REPLACEMENT-SHEET)/.test(r.key))assert.notStrictEqual(r.disposition,'PROVENANCE',r.key+' is an owner-written note');
 if(r.disposition==='TEXT_APPLIED')assert(Object.keys(r.changes).length,r.key);
}
// Unknown keys, empty changes and non-kana example readings are refused.
const store=undefined;
assert.throws(()=>notes.prepare(store,store,{'V170-OWNER-SHEET-999#1':{kind:'NO_CHANGE',summary:'x'}}),/without a current owner note/);
const key=result.records.find(r=>r.disposition==='TEXT_APPLIED').key;
assert.throws(()=>notes.prepare(store,store,{[key]:{kind:'TEXT_APPLIED',summary:'x',c:{}}}),/without changes/);
assert.throws(()=>notes.prepare(store,store,{[key]:{kind:'TEXT_APPLIED',summary:'x',c:{ka:'漢字'}}}),/kana only/);
assert.throws(()=>notes.prepare(store,store,{[key]:{kind:'TEXT_APPLIED',summary:'x',c:{foo:'y'}}}),/Unknown/);
assert.throws(()=>notes.prepare(store,store,{[key]:{kind:'IDENTITY_CONFIRMED',summary:'x'}}),/identity ACCEPT/);
// Browser overlay is current and only carries TEXT_APPLIED changes for main entries.
const overlay=require('../scripts/v170-apply-owner-note-changes.js');
assert.strictEqual(fs.readFileSync(overlay.target,'utf8'),overlay.render(result),'Owner note overlay is stale; run node scripts/v170-owner-note-changes.js report');
const byId=require('../web/data/v170-owner-note-revisions.js').byId;
assert.strictEqual(Object.keys(byId).length,[...notes.changesById('MAIN',result).keys()].length);
assert(Object.values(byId).every(v=>v.disposition==='TEXT_APPLIED'));
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
const at=s=>html.indexOf(s);
assert(at('data/v170-owner-note-revisions.js')>at('data/v170-owner-revisions.js')&&at('data/v170-owner-note-revisions.js')<at('v170-study-ui.js'),'note overlay loads after the REVISE overlay and before the study UI');
// Learners see the note text; the REVISE overlay stays underneath (簡潔: REVISE then note).
const ui=require('../web/v170-study-ui.js'),drafts=require('../web/v170-browser-drafts.js');
const show=id=>ui.explainAnswer(drafts.records.findIndex(r=>r.selectionId===id),'bi');
const sono=show('V170S005D000109');
assert.strictEqual(sono.example,'花の園を訪れました。');
assert.strictEqual(sono.reading,'はなの そのを おとずれました。');
assert.strictEqual(sono.meaning,'花園；園圃（較文學性的用法） / garden (literary)');
const kanketsu=show('N4S005B003-212');
assert.strictEqual(kanketsu.translation,'請讓說明簡潔一些。 / Please keep the explanation concise.');
// Identity text reaches learners only through owner-accepted identity changes (氣 -> 気 after V170-IDENTITY-SHEET-001).
const ki=show('V170S005D000206');
assert.strictEqual(ki.headword,'気');
assert.strictEqual(ki.example,'気をつけて帰ってください。');
assert.strictEqual(Object.keys(byId).includes('V170S005D000206'),false,'identity text is not in the note overlay');
// Replacement text changes are applied by applyChanges.
const rep=require('../web/data/v170-replacement-review.js').prepare().records.find(r=>r.draft.japanese==='配る');
const repChange=notes.changesById('REPLACEMENT',result).get(rep.replacementId);
assert.strictEqual(notes.applyChanges(rep.draft,repChange.changes).coreExampleJapanese,'先生が試験の問題用紙を配りました。');
assert.strictEqual(rep.draft.coreExampleJapanese,'先生が試験の紙を配りました。','draft files stay as ratified');
// Identity sheet round trip (synthetic, empty store).
// Identity notes (pending or already confirmed) feed the synthetic round trip below.
const pending=result.records.filter(r=>['IDENTITY_PENDING','IDENTITY_CONFIRMED'].includes(r.disposition));
const empty={schema:identity.SCHEMA,decisions:[]};
const heads=new Map(pending.map(r=>[r.id,{headword:'x',kana:'x'}]));
const sheet=identity.prepareSheet(pending.slice(0,3),heads,{number:900,source:empty});
const csv=ratification.toCsv(sheet,identity.COLUMNS);
const col=n=>identity.COLUMNS.indexOf(n);
const fill=edit=>{const t=ratification.parseCsv(csv);edit(t);return t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const imported=identity.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';t[2][col('owner_decision')]='reject';}),pending,{reviewDate:'2026-12-02',source:empty});
assert.deepStrictEqual(imported.entries.map(e=>e.decision),['ACCEPT','REJECT']);
assert.strictEqual(imported.pending,1);
assert.throws(()=>identity.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),pending,{reviewDate:'2026-12-02',source:empty}),/ambiguous/);
assert.throws(()=>identity.importSheet(fill(t=>{t[1][col('owner_decision')]='REVISE';}),pending,{reviewDate:'2026-12-02',source:empty}),/owner_comment/);
assert.throws(()=>identity.importSheet(fill(t=>{t[1][col('proposal')]='other';t[1][col('snapshot')]='sha256:'+'0'.repeat(64);}),pending,{reviewDate:'2026-12-02',source:empty}),/changed since export/);
// Committed identity sheets match the live pending proposals unless imported.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
const done=new Set(identity.history().map(e=>e.sheetId)),live=new Map(pending.map(r=>[r.key,r]));
for(const f of fs.readdirSync(dir).filter(f=>/^V170-IDENTITY-SHEET-\d{3}\.csv$/.test(f))){
 if(done.has(f.slice(0,-4)))continue;
 for(const c of ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).slice(1)){
  const r=live.get(c[col('note_key')]);
  assert(r&&c[col('snapshot')]==='sha256:'+identity.snapshot(r),f+' '+c[col('note_key')]+' is current');
 }
}
console.log('PASS: '+result.notes+' owner notes dispositioned ('+result.textApplied+' text applied, '+result.identityPending+' identity changes pending owner); overlay current; identity sheet round-trips');
