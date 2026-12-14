'use strict';
// v2.60 F26-003: usage notes UN000645–UN000655 from the v2.50 guidance (AC-F26-003-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const usage=require('../web/data/v260-usage-notes.js'),pl=require('../web/data/usage-note-pipeline.js'),ratification=require('../web/data/v170-owner-ratification.js');
const p=usage.prepare();
// 7 vocabulary notes + 6 conjugation notes; 12 drafted (なさる takes two), いらっしゃる's exercise note goes to F26-001.
assert.strictEqual(p.guidanceNotes,13);assert.strictEqual(p.covered,12);assert.strictEqual(p.notDrafted,1);assert.strictEqual(p.undrafted,0);
assert.deepStrictEqual(p.records.map(r=>[r.usageId,r.headword]),[['UN000645','いい加減'],['UN000646','もてる'],['UN000647','しみる'],['UN000648','ちょうだい'],
 ['UN000649','抱っこ'],['UN000650','ただいま'],['UN000651','だって'],['UN000652','くださる'],['UN000653','なさる'],['UN000654','連れてくる'],['UN000655','やってくる']]);
for(const r of p.records){assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-12'});
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);}
// Partners: 持つ and ください link; 頂戴する, 抱擁 and ハグ are not Master words and are listed.
assert.deepStrictEqual(p.records[1].linkedMasterIds,['V000134']);assert.deepStrictEqual(p.records[7].linkedMasterIds,['V000549']);
assert.deepStrictEqual(p.unresolvedPartners,['V005515:頂戴する(0)','V005596:抱擁(0)','V005596:ハグ(0)']);
// Owner points carried: しみる does not give 染みる as the only stinging spelling; ただいま does not lead with "just now".
assert(/染みる」或「沁みる/.test(p.records[2].zhTW)&&/染みる or 沁みる/.test(p.records[2].en));
assert(/「剛才」不是/.test(p.records[5].zhTW)&&/"Just now" is not its main/.test(p.records[5].en));
// Nothing is learner-facing before the owner's ACCEPT; the issued sheet matches the drafts.
const store=JSON.parse(fs.readFileSync(path.join(__dirname,'..','web','data','v260-owner-usage-decisions.json'),'utf8'));
if(!store.decisions.length){
 assert.strictEqual(usage.accepted().length,0);
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V260-USAGE-SHEET-001.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
 for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
}
if(store.decisions.length){
 // 2026-12-12: V260-USAGE-SHEET-001, 11 ACCEPT; 6 TEXT_REVISED with the owner's wording, 5 NO_CHANGE.
 const acc=usage.accepted();assert.strictEqual(acc.length,11);
 const by=id=>acc.find(n=>n.usageId===id);
 assert.deepStrictEqual(usage.REVISIONS.filter(r=>r[1]==='TEXT_REVISED').map(r=>r[0]),['UN000646','UN000648','UN000649','UN000651','UN000652','UN000653']);
 assert(by('UN000646').en.endsWith('this course uses kana to distinguish it from the potential form.'));
 assert(/generally best avoided with strangers or superiors/.test(by('UN000648').en)&&/一般不宜對陌生人、長輩或上司使用/.test(by('UN000648').zhTW));
 assert(/can also refer to holding a pet or be used playfully between adults\.$/.test(by('UN000649').en));
 assert(/has two common uses/.test(by('UN000651').en)&&/有兩種常見用法/.test(by('UN000651').zhTW)&&!/親暱/.test(by('UN000651').zhTW));
 assert(/speaker's in-group/.test(by('UN000652').en));
 for(const n of acc)for(const t of pl.japaneseTerms(n.en))assert(n.zhTW.includes(t),n.usageId+' '+t);
}
const file=path.join(__dirname,'..','web','data','v260-usage-notes-browser.js');
assert.strictEqual(fs.readFileSync(file,'utf8'),usage.renderBrowser(undefined,'scripts/v260-usage-notes.js'),'run node scripts/v260-usage-notes.js browser');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v250-usage-notes-browser.js')>0&&html.indexOf('data/v250-usage-notes-browser.js')<html.indexOf('data/v260-usage-notes-browser.js'));
// Synthetic ACCEPT: the 11 notes merge with UN000001–UN000644 unchanged (AC-F26-003-03).
const empty={schema:usage.SCHEMA,decisions:[]};
const tab=ratification.parseCsv(ratification.toCsv(usage.prepareSheet({number:99,source:empty}),usage.COLUMNS));
const col=c=>usage.COLUMNS.indexOf(c);for(const r of tab.slice(1))r[col('owner_decision')]='ACCEPT';
const csv=ratification.toCsv({rows:tab.slice(1).map(r=>Object.fromEntries(usage.COLUMNS.map((c,i)=>[c,r[i]])))},usage.COLUMNS);
const acc={schema:usage.SCHEMA,decisions:usage.importSheet(csv,{reviewDate:'2026-12-12',source:empty}).entries};
assert.strictEqual(usage.accepted(acc).length,11);
const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
for(const f of ['v180','v200','v210','v230','v250'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f+'-usage-notes-browser.js'),'utf8'),ctx);
const before=JSON.parse(JSON.stringify(ctx.JapaneseUsageNotes.notes));assert.strictEqual(Object.keys(before).length,644);
vm.runInContext(usage.renderBrowser(acc),ctx);
const after=ctx.JapaneseUsageNotes;assert.strictEqual(Object.keys(after.notes).length,655);
for(const [k,v] of Object.entries(before))assert.deepStrictEqual(JSON.parse(JSON.stringify(after.notes[k])),v);
assert(after.byMaster.V000134.includes('UN000646'));assert(after.byMaster.V005254.includes('UN000653'));
console.log('PASS: v2.60 usage notes UN000645–UN000655 drafted from the v2.50 guidance; aligned; hidden until accepted; merge after UN000644');
