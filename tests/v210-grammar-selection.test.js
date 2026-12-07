'use strict';
// v2.10 F21-001 — N3 grammar inventory and owner selection (AC-F21-001-01 .. 05).
const assert=require('assert'),fs=require('fs'),path=require('path');
const inventory=require('../web/data/v210-grammar-inventory.js');
const sel=require('../web/data/v210-grammar-selection.js');
const patterns=require('../web/grammar-patterns.js').patterns;
const forms=new Set([...fs.readFileSync(path.join(__dirname,'..','web','conjugation-forms.js'),'utf8').matchAll(/id:'(CF\d{3})'/g)].map(m=>m[1]));
const ratification=require('../web/data/v170-owner-ratification.js');
const inv=inventory.prepare();
// AC-F21-001-01: about 30 candidates, each with a form, aligned meanings and repository evidence.
assert(inv.candidates.length>=28&&inv.candidates.length<=34,inv.candidates.length);
assert.strictEqual(inv.coreSentences,3750);
assert.strictEqual(inv.ratifiedUsageNotes,353);
assert.strictEqual(inv.teachingNotes,245);
for(const r of inv.candidates){
 assert(r.patternJa&&r.en&&r.zhTW,r.key);
 for(const n of ['coreExamples','usageNotes','teachingNotes'])assert(Number.isInteger(r[n])&&r[n]>=0,r.key+' '+n);
 assert.strictEqual(r.evidence,r.coreExamples+r.usageNotes+r.teachingNotes);
 // Generation names only existing controlled forms; detection-only candidates say why (AC-F21-002-03/04).
 if(r.generation)for(const f of r.generation.match(/CF\d{3}/g))assert(forms.has(f),r.key+' '+f);
 else assert(r.detectionOnlyReason&&r.detectionOnlyReason.length>10,r.key+' detection-only without a reason');
}
// Ranked by evidence, then generative first; ranks are 1..n.
assert.deepStrictEqual(inv.candidates.map(r=>r.rank),inv.candidates.map((_,i)=>i+1));
for(let i=1;i<inv.candidates.length;i++)assert(inv.candidates[i-1].evidence>=inv.candidates[i].evidence);
// The transitivity case is detection-only: Master records no transitivity.
assert.strictEqual(inv.candidates.find(r=>r.key==='teAru').generation,null);
// AC-F21-001-02: AI-proposed, no outside list cited.
assert.strictEqual(inv.drafter.model,'claude-opus-5-5');
const src=fs.readFileSync(path.join(__dirname,'..','web','data','v210-grammar-inventory.js'),'utf8');
assert(/no outside list is cited/.test(src)&&!/https?:\/\//.test(src));
// AC-F21-001-03: no candidate duplicates an existing pattern.
const existing=new Set(patterns.filter(p=>p.jlpt!=='N3').map(p=>p.patternJa));
for(const r of inv.candidates)assert(!existing.has(r.patternJa),r.key);
for(const k of Object.keys(inventory.EXCLUDED_OVERLAPS))assert(!inv.candidates.some(r=>r.patternJa.includes(k)),k);
assert.strictEqual(patterns.filter(p=>p.jlpt!=='N3').length,36,'existing N5/N4 pattern registry unchanged');
// Claude's recommendation: 12 existing candidates, shown on the sheet but not a decision.
assert.strictEqual(sel.RECOMMENDED.length,sel.TARGET);
for(const k of sel.RECOMMENDED)assert(inv.candidates.some(r=>r.key===k),k);
// AC-F21-001-04: sheet round trip; ambiguous, stale and REVISE-without-note are refused.
const empty={schema:sel.SCHEMA,decisions:[]};
const sheet=sel.prepareSheet({number:900,source:empty});
assert.strictEqual(sheet.rows.length,inv.candidates.length);
assert(sheet.rows.every(r=>r.owner_decision===''&&['SELECT','NOT NOW'].includes(r.claude_recommendation)));
const csv=ratification.toCsv(sheet,sel.COLUMNS),col=n=>sel.COLUMNS.indexOf(n);
const fill=edit=>{const t=ratification.parseCsv(csv);edit(t);return t.map(r=>r.map(c=>/[",\r\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\r\n')+'\r\n';};
const res=sel.importSheet(fill(t=>{t[1][col('owner_decision')]='SELECT';t[2][col('owner_decision')]='not now';t[3][col('owner_decision')]='REVISE';t[3][col('owner_note')]='narrower meaning';}),{reviewDate:'2026-12-07',source:empty});
assert.deepStrictEqual(res.entries.map(e=>e.decision),['SELECT','NOT NOW','REVISE']);
assert.strictEqual(res.pending,inv.candidates.length-3);
const after={...empty,decisions:[...res.entries]};
// AC-F21-001-05: only SELECT rows become patterns, with GP IDs from GP000037 in rank order.
assert.deepStrictEqual(sel.selected(after).map(s=>[s.gpId,s.key]),[['GP000037',sheet.rows[0].candidate_key]]);
assert.strictEqual(sel.selected(after)[0].ownerDecision,'V210-GRAMMAR-SELECTION-SHEET-900#1');
assert.throws(()=>sel.importSheet(fill(t=>{t[1][col('owner_decision')]='OK';}),{reviewDate:'2026-12-07',source:empty}),/ambiguous/);
assert.throws(()=>sel.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-07',source:empty}),/ambiguous/);
assert.throws(()=>sel.importSheet(fill(t=>{t[1][col('owner_decision')]='REVISE';}),{reviewDate:'2026-12-07',source:empty}),/owner_note/);
// ACCEPT adopts the recommendation only when the note names the same decision.
const rec1=sheet.rows[0].claude_recommendation,other=rec1==='SELECT'?'NOT NOW':'SELECT';
const viaAccept=sel.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';t[1][col('owner_note')]='Owner: Accept '+rec1+'; fine.';}),{reviewDate:'2026-12-07',source:empty});
assert.strictEqual(viaAccept.entries[0].decision,rec1);assert.strictEqual(viaAccept.entries[0].ownerAnswer,'ACCEPT');
assert.throws(()=>sel.importSheet(fill(t=>{t[1][col('owner_decision')]='ACCEPT';t[1][col('owner_note')]='Owner: Accept '+other+'.';}),{reviewDate:'2026-12-07',source:empty}),/recommendation was/);
assert.throws(()=>sel.importSheet(fill(t=>{t[1][col('snapshot')]='sha256:'+'0'.repeat(64);t[1][col('owner_decision')]='SELECT';}),{reviewDate:'2026-12-07',source:empty}),/changed since export/);
assert.throws(()=>sel.importSheet(fill(t=>{t[0][2]='key';}),{reviewDate:'2026-12-07',source:empty}),/header changed/);
assert.throws(()=>sel.importSheet(fill(()=>{}),{reviewDate:'2026-12-07',source:after}),/already imported/);
// The committed store is valid, and committed open sheets are current.
const st=sel.status();assert.strictEqual(st.stale,0);
// Owner decision 2026-12-07 (V210-GRAMMAR-SELECTION-SHEET-001): 12 SELECT, 20 NOT NOW, all through ACCEPT of the recommendation.
assert.deepStrictEqual(st.counts,{SELECT:12,'NOT NOW':20,REVISE:0});
assert(sel.history().every(e=>e.ownerAnswer==='ACCEPT'&&/^Owner: Accept (SELECT|NOT NOW)/.test(e.ownerNote)));
assert.deepStrictEqual(sel.selected().map(s=>s.key),[...sel.RECOMMENDED].sort((a,b)=>inv.candidates.findIndex(r=>r.key===a)-inv.candidates.findIndex(r=>r.key===b)));
assert.deepStrictEqual(sel.selected().map(s=>s.gpId),Array.from({length:12},(_,i)=>'GP'+String(37+i).padStart(6,'0')));
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets'),done=new Set(sel.history().map(e=>e.sheetId)),live=new Map(inv.candidates.map(r=>[r.key,r]));
for(const f of fs.readdirSync(dir).filter(f=>/^V210-GRAMMAR-SELECTION-SHEET-\d{3}\.csv$/.test(f))){
 if(done.has(f.slice(0,-4)))continue;
 for(const c of ratification.parseCsv(fs.readFileSync(path.join(dir,f),'utf8')).slice(1))
  assert.strictEqual(c[col('snapshot')],'sha256:'+inventory.snapshot(live.get(c[col('candidate_key')])),f+' '+c[2]);
}
console.log('v2.10 grammar selection: '+inv.candidates.length+' candidates, '+st.decided+' decided, '+st.selected+' selected');
