'use strict';
// v2.50 F25-004: usage notes UN000641–UN000644 from the 4 v2.40 guidance notes (AC-F25-004-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const usage=require('../web/data/v250-usage-notes.js'),pl=require('../web/data/usage-note-pipeline.js'),ratification=require('../web/data/v170-owner-ratification.js');
const p=usage.prepare();
// Every v2.40 guidance note is drafted, one note per word, IDs from UN000641, AI-labelled.
assert.strictEqual(p.guidanceNotes,4);assert.strictEqual(p.covered,4);assert.strictEqual(p.undrafted,0);
assert.deepStrictEqual(p.records.map(r=>[r.usageId,r.headword]),[['UN000641','七夕'],['UN000642','手洗い'],['UN000643','寒波'],['UN000644','手数']]);
for(const r of p.records){assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-12'});
 // Aligned texts: every Japanese term quoted in English also appears in the Chinese.
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);}
// Partners: お手洗い (V000375), トイレ (V000504) and 手数料 (V003042) link; 寒流 is not a Master word and is listed.
assert.deepStrictEqual(p.records[1].linkedMasterIds,['V000375','V000504']);assert.deepStrictEqual(p.records[3].linkedMasterIds,['V003042']);
assert.deepStrictEqual(p.unresolvedPartners,['V005006:寒流(0)']);
// The 手数 note names both readings, as the owner asked ("do not teach all senses with only one reading").
assert(/てすう/.test(p.records[3].en)&&/てかず/.test(p.records[3].en)&&/てすう/.test(p.records[3].zhTW)&&/てかず/.test(p.records[3].zhTW));
// Nothing is learner-facing before the owner's ACCEPT; the issued sheet matches the drafts.
const store=JSON.parse(fs.readFileSync(path.join(__dirname,'..','web','data','v250-owner-usage-decisions.json'),'utf8'));
if(!store.decisions.length){
 assert.strictEqual(usage.accepted().length,0);
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V250-USAGE-SHEET-001.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
 for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
}
// The browser file carries accepted notes only and loads after the v2.30 notes.
const file=path.join(__dirname,'..','web','data','v250-usage-notes-browser.js');
assert.strictEqual(fs.readFileSync(file,'utf8'),usage.renderBrowser(undefined,'scripts/v250-usage-notes.js'),'run node scripts/v250-usage-notes.js browser');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v230-usage-notes-browser.js')>0&&html.indexOf('data/v230-usage-notes-browser.js')<html.indexOf('data/v250-usage-notes-browser.js'));
// Synthetic ACCEPT: the 4 notes merge into JapaneseUsageNotes with UN000001–UN000640 unchanged (AC-F25-004-03).
const empty={schema:usage.SCHEMA,decisions:[]};
const tab=ratification.parseCsv(ratification.toCsv(usage.prepareSheet({number:99,source:empty}),usage.COLUMNS));
const col=c=>usage.COLUMNS.indexOf(c);for(const r of tab.slice(1))r[col('owner_decision')]='ACCEPT';
const csv=ratification.toCsv({rows:tab.slice(1).map(r=>Object.fromEntries(usage.COLUMNS.map((c,i)=>[c,r[i]])))},usage.COLUMNS);
const acc={schema:usage.SCHEMA,decisions:usage.importSheet(csv,{reviewDate:'2026-12-12',source:empty}).entries};
assert.strictEqual(usage.accepted(acc).length,4);
const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
for(const f of ['v180','v200','v210','v230'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f+'-usage-notes-browser.js'),'utf8'),ctx);
const before=JSON.parse(JSON.stringify(ctx.JapaneseUsageNotes.notes));assert.strictEqual(Object.keys(before).length,640);
vm.runInContext(usage.renderBrowser(acc),ctx);
const after=ctx.JapaneseUsageNotes;assert.strictEqual(Object.keys(after.notes).length,644);
for(const [k,v] of Object.entries(before))assert.deepStrictEqual(JSON.parse(JSON.stringify(after.notes[k])),v);
assert(after.byMaster.V000375.includes('UN000642'));assert(after.byMaster.V005017.includes('UN000644'));
console.log('PASS: v2.50 usage notes UN000641–UN000644 drafted from the 4 v2.40 guidance notes; aligned; hidden until accepted; merge after UN000640');
