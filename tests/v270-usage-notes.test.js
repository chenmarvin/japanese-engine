'use strict';
// v2.70 F27-004: usage notes UN000656–UN000671 from the v2.60 guidance (AC-F27-004-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const usage=require('../web/data/v270-usage-notes.js'),pl=require('../web/data/usage-note-pipeline.js'),ratification=require('../web/data/v170-owner-ratification.js');
const p=usage.prepare();
// Pool: 91 headword notes, 6 keigo notes, 3 損する／得する notes; 20 drafted into 16 notes, 80 with a recorded reason.
assert.strictEqual(p.guidanceNotes,100);assert.strictEqual(p.covered,20);assert.strictEqual(p.notDrafted,80);assert.strictEqual(p.undrafted,0);
assert.strictEqual(p.accounted,p.guidanceNotes);
for(const r of p.notDraftedReasons)assert(r.reason.length>20,r.ref);
assert.deepStrictEqual(p.records.map(r=>[r.usageId,r.headword]),[['UN000656','いらっしゃる'],['UN000657','伺う'],['UN000658','できる'],['UN000659','損する'],
 ['UN000660','見る'],['UN000661','行く'],['UN000662','来る'],['UN000663','置く'],['UN000664','過ぎる'],['UN000665','易い'],['UN000666','止める'],['UN000667','付ける'],
 ['UN000668','釣り'],['UN000669','恐れ'],['UN000670','開く'],['UN000671','致す']]);
// AC-02: each draft cites its source notes and links its partners; Japanese quoted in English also appears in Chinese.
for(const r of p.records){
 assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-14'});assert(r.sourceNoteKeys.length>=1);
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
}
const rec=id=>p.records.find(r=>r.usageId===id);
assert.strictEqual(rec('UN000666').masterId,'V001130');assert.deepStrictEqual(rec('UN000666').linkedMasterIds,['V000992']);
assert.strictEqual(rec('UN000670').masterId,'V001049');assert.deepStrictEqual(rec('UN000670').linkedMasterIds,['V000509']);
assert.deepStrictEqual(p.unresolvedPartners,['V001130:辞める(0)']);
// Owner points carried (v2.60 sheets).
assert(/いらしてください/.test(rec('UN000656').zhTW)&&/お越しください/.test(rec('UN000656').en)&&/先生がいらっしゃいます/.test(rec('UN000656').en));
assert(/伺ってもよろしいですか/.test(rec('UN000657').en));
assert(/おできになる/.test(rec('UN000658').en));
assert(/損をする/.test(rec('UN000659').en)&&/得をする/.test(rec('UN000659').en)&&/損する可能性がある/.test(rec('UN000659').en));
// Already covered elsewhere: no second note on お袋 or 何.
for(const w of ['お袋','何'])assert(!p.records.some(r=>r.headword===w),w);
// Nothing is learner-facing before the owner's ACCEPT; the issued sheet matches the drafts.
const store=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
if(!store.decisions.length){
 assert.strictEqual(usage.accepted().length,0);
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V270-USAGE-SHEET-001.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
 for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
}
const file=path.join(__dirname,'..','web','data','v270-usage-notes-browser.js');
assert.strictEqual(fs.readFileSync(file,'utf8'),usage.renderBrowser(undefined,'scripts/v270-usage-notes.js'),'run node scripts/v270-usage-notes.js browser');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v260-usage-notes-browser.js')>0&&html.indexOf('data/v260-usage-notes-browser.js')<html.indexOf('data/v270-usage-notes-browser.js'));
// Synthetic ACCEPT: the 16 notes merge with UN000001–UN000655 unchanged (AC-F27-004-03).
const empty={schema:usage.SCHEMA,decisions:[]};
const tab=ratification.parseCsv(ratification.toCsv(usage.prepareSheet({number:99,source:empty}),usage.COLUMNS));
const col=c=>usage.COLUMNS.indexOf(c);for(const r of tab.slice(1))r[col('owner_decision')]='ACCEPT';
const csv=ratification.toCsv({rows:tab.slice(1).map(r=>Object.fromEntries(usage.COLUMNS.map((c,i)=>[c,r[i]])))},usage.COLUMNS);
const acc={schema:usage.SCHEMA,decisions:usage.importSheet(csv,{reviewDate:'2026-12-14',source:empty}).entries};
assert.strictEqual(usage.accepted(acc).length,16);
const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
for(const f of ['v180','v200','v210','v230','v250','v260'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f+'-usage-notes-browser.js'),'utf8'),ctx);
const before=JSON.parse(JSON.stringify(ctx.JapaneseUsageNotes.notes));assert.strictEqual(Object.keys(before).length,655);
vm.runInContext(usage.renderBrowser(acc),ctx);
const after=ctx.JapaneseUsageNotes;assert.strictEqual(Object.keys(after.notes).length,671);
for(const [k,v] of Object.entries(before))assert.deepStrictEqual(JSON.parse(JSON.stringify(after.notes[k])),v);
assert(after.byMaster.V001539.includes('UN000002'));assert(after.byMaster.V000002.includes('UN000660'));
console.log('PASS: v2.70 usage notes UN000656–UN000671 drafted from the v2.60 guidance; aligned; hidden until accepted; merge after UN000655');
