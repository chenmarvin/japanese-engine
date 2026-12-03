'use strict';
// v1.80 F8-002 — usage guidance from owner review notes (AC-F8-002-01 .. 05; AC-06 Help search is a later increment).
const assert=require('assert'),fs=require('fs'),path=require('path');
const usage=require('../web/data/v180-usage-notes.js');
const drafts=require('../web/data/v180-usage-note-drafts.js');
const ratification=require('../web/data/v170-owner-ratification.js');
const master=new Map(require('../web/data/master-vocabulary.js').entries.map(e=>[e.id,e]));
const p=usage.prepare();
// AC-F8-002-01: all 105 guidance-bearing owner notes are drafted or recorded with a reason.
assert.strictEqual(p.guidanceNotes,105);
assert.strictEqual(p.accounted,105);
assert.strictEqual(p.covered+p.notDrafted,105);
assert(Object.values(drafts.NOT_DRAFTED).every(r=>typeof r==='string'&&r.length>20));
// AC-F8-002-02: aligned bilingual text and a valid Master ID; Japanese terms in the English appear in the Chinese.
const tok=s=>(s.match(/[぀-ヿ一-鿿々〜～ー]{2,}/g)||[]);
for(const r of p.records){
 assert(master.has(r.masterId),r.usageId);
 if(r.masterId>='V001183'&&r.masterId<='V001463'&&r.sourceNoteKeys[0].startsWith('V180-CORRECTION'))assert.strictEqual(master.get(r.masterId).pos,'N',r.usageId+' corrected to N');
 assert(r.zhTW.trim()&&r.en.trim()&&usage.TYPES.includes(r.type),r.usageId);
 for(const t of tok(r.en))assert(r.zhTW.includes(t),r.usageId+' '+r.headword+': '+t+' missing in zh-TW');
 assert(r.sourceNoteKeys.length>0,r.usageId+' traces to an owner note');
 assert.strictEqual(r.drafter.model,'claude-opus-5-5');
}
// Partner links resolve to exactly one Master entry, or are not Master words at all (never ambiguous).
assert(p.unresolvedPartners.every(x=>/\(0\)$/.test(x)),p.unresolvedPartners.join(', '));
// AC-F8-002-05: stable, contiguous IDs in draft order.
assert.deepStrictEqual(p.records.map(r=>r.usageId),Array.from({length:p.records.length},(_,i)=>'UN'+String(i+1).padStart(6,'0')));
assert.strictEqual(p.records.length,108,'85 drafts from v1.70 notes + 23 from correction-sheet notes');
assert(p.records.slice(85).every(r=>r.sourceNoteKeys[0].startsWith('V180-CORRECTION-SHEET-001#')),'second batch traces to correction-sheet notes');
// AC-F8-002-04: register notes agree with formal glosses where the gloss marks register.
for(const w of ['V001788','V001957','V001986']){const r=p.records.find(x=>x.masterId===w);assert.strictEqual(r.type,'REGISTER');assert(/formal/.test(master.get(w).meanings.en),w);}
// Binding owner notes: every accepted row with a note has a disposition; revised text stays aligned.
const rev=usage.revisions();
for(const [id,e] of usage.latest())if(e.decision==='ACCEPT'&&e.ownerNote)assert(rev.has(id),id+' owner note has a disposition');
for(const a of usage.accepted()){assert(a.zhTW.trim()&&a.en.trim());for(const t of tok(a.en))assert(a.zhTW.includes(t),a.usageId+' revised: '+t);}
assert(!usage.accepted().find(a=>a.headword==='我').en.includes('あれ'),'あれ rarity claim removed from learner text (owner note)');
// Nothing is learner-facing without an owner ACCEPT; the committed browser file matches the store.
const browserFile=path.join(__dirname,'..','web','data','v180-usage-notes-browser.js');
assert.strictEqual(fs.readFileSync(browserFile,'utf8'),usage.renderBrowser(),'run node scripts/v180-usage-notes.js browser');
assert.strictEqual(usage.status().learnerFacing,usage.accepted().length);
// Synthetic ratification round trip (empty store).
const empty={schema:usage.SCHEMA,decisions:[]};
const sheet=usage.prepareSheet({number:900,size:3,source:empty});
const csv=ratification.toCsv(sheet,usage.COLUMNS),col=n=>usage.COLUMNS.indexOf(n);
const fill=edit=>{const t=ratification.parseCsv(csv);edit(t);return t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const res=usage.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';t[2][col('owner_decision')]='revise';t[2][col('owner_note')]='shorter';}),{reviewDate:'2026-12-03',source:empty});
assert.deepStrictEqual(res.entries.map(e=>e.decision),['ACCEPT','REVISE']);
const after={...empty,decisions:[...res.entries]};
assert.strictEqual(usage.accepted(after).length,1,'only ACCEPT becomes learner-facing');
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),{reviewDate:'2026-12-03',source:empty}),/ambiguous/);
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('owner_decision')]='REVISE';}),{reviewDate:'2026-12-03',source:empty}),/owner_note/);
assert.throws(()=>usage.importSheet(fill(t=>{t[1][col('snapshot')]='sha256:'+'0'.repeat(64);t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-03',source:empty}),/changed since export/);
// AC-F8-002-03: contrast notes are shown on both linked words.
const allAccepted={...empty,decisions:p.records.map((r,i)=>({sheetId:'V180-USAGE-SHEET-900',sheetRow:i+1,usageId:r.usageId,masterId:r.masterId,decision:'ACCEPT',
 reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate:'2026-12-03',snapshot:usage.snapshot(r),ownerNote:''}))};
const data=new Function('module','globalThis',usage.renderBrowser(allAccepted)+';return module.exports;')({exports:{}},{});
const ou=p.records.find(r=>r.headword==='応える');
assert(data.byMaster[ou.masterId].includes(ou.usageId)&&data.byMaster['V000354'].includes(ou.usageId),'応える note also shows on 答える');
// Committed open sheets are current.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),done=new Set(usage.history().map(e=>e.sheetId)),live=new Map(p.records.map(r=>[r.usageId,r]));
let rows=0;
for(const f of fs.readdirSync(dir).filter(f=>/^V180-USAGE-SHEET-\d{3}\.csv$/.test(f))){
 if(done.has(f.slice(0,-4)))continue;
 for(const c of ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).slice(1)){rows++;assert.strictEqual(c[col('snapshot')],'sha256:'+usage.snapshot(live.get(c[col('usage_id')])),f+' '+c[2]);}
}
// Detail page renders accepted notes; data loads before the app.
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(app.includes('function usageNotePanel(v)')&&app.includes('${usageNotePanel(v)}'));
assert(html.indexOf('data/v180-usage-notes-browser.js')>0&&html.indexOf('data/v180-usage-notes-browser.js')<html.indexOf('src="app.js'));
// AC-F8-002-06: usage notes are searchable in Help and open their word; Help return is unchanged.
const search=require('../web/usage-note-search.js');
const browserData=require('../web/data/v180-usage-notes-browser.js');
const nameOf=id=>master.get(id)?.japanese||'';
assert.deepStrictEqual(search.search(browserData,'答える',nameOf).map(n=>n.headword),['応える'],'a linked word finds the contrast note');
assert(search.search(browserData,'formal',nameOf).some(n=>n.headword==='事由'),'English text is searchable');
assert(search.search(browserData,'顧慮',nameOf).some(n=>n.headword==='遣う'),'Chinese text is searchable');
assert.deepStrictEqual(search.search(browserData,'',nameOf),[]);
const helpUi=fs.readFileSync(path.join(__dirname,'..','web','help-ui.js'),'utf8');
assert(helpUi.includes("join('')+usageResults(q,l);")&&helpUi.includes('data-usage-word="${n.masterId}"'),'Help lists matching usage notes linked to their word');
assert(html.indexOf('usage-note-search.js')>0&&html.indexOf('usage-note-search.js')<html.indexOf('help-ui.js'),'search loads before the Help UI');
console.log('PASS: v1.80 usage notes — 105 owner guidance notes accounted (88 in 85 drafts, 17 with reasons), aligned zh-TW/en, '+rows+' rows on open sheets, ACCEPT-only learner display');
