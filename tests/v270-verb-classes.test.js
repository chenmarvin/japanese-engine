'use strict';
// v2.70 F27-002: classification of the unclassified verbs (V270-CLASS-SHEET-*; AC-F27-002-01..04).
const assert=require('assert'),fs=require('fs');
const c=require('../web/data/v270-verb-classes.js'),b=require('../web/data/v270-base-patterns.js');
const ratification=require('../web/data/v170-owner-ratification.js');
// AC-01: every verb no verb-limit sheet classified is screened once, AI-drafted.
const s=c.summary();
assert.strictEqual(s.unclassified,515);
assert.deepStrictEqual(s.counts,{VOLITIONAL:444,NONVOL:47,HARMFUL:16,RELATIONAL:8});
assert.strictEqual(s.drafter.model,'claude-opus-5-5');
const scr=c.screen();assert.strictEqual(new Set(scr.map(x=>x.masterId)).size,515);
// Two Master verbs share a headword: the screen keys them by ID (開く あく is NONVOL, 開く ひらく is VOLITIONAL).
assert.strictEqual(scr.find(x=>x.masterId==='V000509').group,'NONVOL');
assert.strictEqual(scr.find(x=>x.masterId==='V001049').group,'VOLITIONAL');
for(const w of ['食べる','忘れる','止まる','感じる'])assert.strictEqual(scr.find(x=>x.verb===w).group,'VOLITIONAL',w);
// AC-02: only non-VOLITIONAL candidates are on sheets, each with its base-pattern effect.
const rows=c.rows();
assert.strictEqual(rows.length,71);
for(const r of rows){
 assert(r.removed.length>0,r.verb+' would change nothing');
 for(const id of r.keep)assert(b.BASE.includes(id)&&b.RULES[r.group][id][0]==='EXCLUDE',r.verb+' keeps a pattern its class already keeps');
}
const shi=rows.find(r=>r.verb==='死ぬ');
assert.deepStrictEqual(shi.kept,['死んでいます','死んではいけません']);
// Nothing applies until a row is accepted.
const empty={schema:c.SCHEMA,decisions:[]};
assert.deepStrictEqual(c.effective(empty),{});
// AC-03 / AC-04: a synthetic ACCEPT of one sheet applies those rows only, through the base-pattern table.
const sheet=c.prepareSheet({source:empty});
assert.strictEqual(sheet.rows.length,40);
assert.strictEqual(c.prepareSheet({number:2,offset:40,source:empty}).rows.length,31);
const csv=ratification.toCsv({...sheet,rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},c.COLUMNS);
const imp=c.importSheet(csv,{reviewDate:'2026-12-14',source:empty});
assert.strictEqual(imp.entries.length,40);
const eff=c.effective({schema:c.SCHEMA,decisions:imp.entries});
assert.strictEqual(Object.keys(eff).length,40);
assert.deepStrictEqual(eff.V000160,undefined,'忘れる is VOLITIONAL and never on a sheet');
const bs=b.prepareSheet({source:{schema:b.SCHEMA,decisions:[]}});
const bimp=b.importSheet(ratification.toCsv({...bs,rows:bs.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},b.COLUMNS),{reviewDate:'2026-12-14',source:{schema:b.SCHEMA,decisions:[]}});
const table=b.effective({schema:b.SCHEMA,decisions:bimp.entries},eff);
const id=w=>rows.find(r=>r.verb===w).masterId;
assert.deepStrictEqual(table[id('知る')],['GP000001','GP000004','GP000005']);
assert.deepStrictEqual(table[id('死ぬ')],['GP000001','GP000003','GP000004','GP000006']);
// Import guards.
assert.throws(()=>c.importSheet(csv.replace(/,ACCEPT,/,',ok,'),{reviewDate:'2026-12-14',source:empty}),/ambiguous/);
assert.throws(()=>c.importSheet(csv,{reviewDate:'2026-12-14',source:{schema:c.SCHEMA,decisions:imp.entries}}),/already imported/);
const st=c.status(fs.existsSync(c.STORE)?JSON.parse(fs.readFileSync(c.STORE,'utf8')):empty);
console.log('v2.70 verb classes: 515 screened, '+st.rows+' on sheets, '+st.decided+' decided');
