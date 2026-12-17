'use strict';
// v2.90 F29-005: usage notes UN000697–UN000720 from the teaching points in the v2.80 owner notes (AC-F29-005-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const usage=require('../web/data/v290-usage-notes.js'),drafts=require('../web/data/v290-usage-note-drafts.js');
const pl=require('../web/data/usage-note-pipeline.js'),ratification=require('../web/data/v170-owner-ratification.js'),gp=require('../web/grammar-patterns.js');
const p=usage.prepare();
// Pool: 83 v2.80 owner notes that contrast or distinguish; 26 drafted into 24 notes, 57 with a recorded reason.
assert.strictEqual(p.guidanceNotes,83);assert.strictEqual(p.covered,26);assert.strictEqual(p.notDrafted,57);assert.strictEqual(p.undrafted,0);
assert.strictEqual(p.accounted,p.guidanceNotes);
for(const r of p.notDraftedReasons)assert(r.reason.length>40,r.ref);
assert.deepStrictEqual(p.records.map(r=>r.headword),['ピーマン','ピアス','フリー','フローリング','プリン','ヘルシー','ベビーシッター','ホームステイ','ボウリング','ボス',
 'ポーズ','マジック','マッシュルーム','マニキュア','ミキサー','メロン','ライブ','ライン','新聞','閉める','消す','干す','友人','目上']);
assert.deepStrictEqual([p.records[0].usageId,p.records.at(-1).usageId],['UN000697','UN000720']);
// AC-01: ピアス and ポーズ, recorded for a later release in v2.80, are drafted.
for(const w of ['ピアス','ポーズ'])assert(p.records.some(r=>r.headword===w),w);
// AC-02: each draft cites its v2.80 source notes, links its Master word and partners, and its grammar patterns where they exist.
for(const r of p.records){
 assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-17'});assert(r.sourceNoteKeys.length>=1&&r.sourceNoteKeys.every(k=>/^V280-/.test(k)));
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
 for(const g of r.grammarRefs||[])assert(gp.getById(g),g);
}
assert.deepStrictEqual(p.unresolvedPartners,[]);
const rec=w=>p.records.find(r=>r.headword===w);
assert.deepStrictEqual(rec('新聞').linkedMasterIds,['V004201']);assert.deepStrictEqual(rec('ピアス').linkedMasterIds,['V003794']);
assert.deepStrictEqual(rec('閉める').linkedMasterIds,['V000406']);assert.deepStrictEqual(rec('閉める').grammarRefs,['GP000002','GP000042']);
assert.deepStrictEqual(rec('友人').grammarRefs,['GP000059']);
// The owner's teaching points are carried in the owner's terms.
assert(/パプリカ/.test(rec('ピーマン').en)&&/イヤリング/.test(rec('ピアス').en)&&/上司/.test(rec('ボス').en)&&/きのこ/.test(rec('マッシュルーム').en));
assert(/pose/.test(rec('ポーズ').en)&&/pause/.test(rec('ポーズ').en)&&/marker/.test(rec('マジック').en)&&/blender/.test(rec('ミキサー').en));
assert(/報紙/.test(rec('新聞').zhTW)&&/ニュース/.test(rec('新聞').zhTW));
assert(/閉まっています/.test(rec('閉める').en)&&/閉めてあります/.test(rec('閉める').en)&&/not necessarily mean it is dry/.test(rec('干す').en));
// Not drafted where an existing note covers the word.
for(const w of ['開ける','先輩','イヤリング'])assert(!p.records.some(r=>r.headword===w),w);
for(const [k,v] of Object.entries(drafts.NOT_DRAFTED))assert(drafts.REASONS[v.split(':')[0]],k);
// Nothing is learner-facing before the owner's ACCEPT; the issued sheet matches the drafts.
const store=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
if(!store.decisions.length){
 assert.strictEqual(usage.accepted().length,0);
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V290-USAGE-SHEET-001.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
 for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
}
const file=path.join(__dirname,'..','web','data','v290-usage-notes-browser.js');
assert.strictEqual(fs.readFileSync(file,'utf8'),usage.renderBrowser(undefined,'scripts/v290-usage-notes.js'),'run node scripts/v290-usage-notes.js browser');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v280-usage-notes-browser.js')>0&&html.indexOf('data/v280-usage-notes-browser.js')<html.indexOf('data/v290-usage-notes-browser.js'));
// Synthetic ACCEPT: the 24 notes merge with UN000001–UN000696 unchanged.
const empty={schema:usage.SCHEMA,decisions:[]};
const tab=ratification.parseCsv(ratification.toCsv(usage.prepareSheet({number:99,source:empty}),usage.COLUMNS));
const col=c=>usage.COLUMNS.indexOf(c);for(const r of tab.slice(1))r[col('owner_decision')]='ACCEPT';
const csv=ratification.toCsv({rows:tab.slice(1).map(r=>Object.fromEntries(usage.COLUMNS.map((c,i)=>[c,r[i]])))},usage.COLUMNS);
const acc={schema:usage.SCHEMA,decisions:usage.importSheet(csv,{reviewDate:'2026-12-17',source:empty}).entries};
assert.strictEqual(usage.accepted(acc).length,24);
const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
for(const f of ['v180','v200','v210','v230','v250','v260','v270','v280'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f+'-usage-notes-browser.js'),'utf8'),ctx);
const before=JSON.parse(JSON.stringify(ctx.JapaneseUsageNotes.notes));assert.strictEqual(Object.keys(before).length,696);
vm.runInContext(usage.renderBrowser(acc),ctx);
const after=ctx.JapaneseUsageNotes;assert.strictEqual(Object.keys(after.notes).length,720);
for(const [k,v] of Object.entries(before))assert.deepStrictEqual(JSON.parse(JSON.stringify(after.notes[k])),v);
assert(after.byMaster.V000301.includes('UN000715'));
// V290-USAGE-SHEET-001 returned 2026-12-17: all 24 ACCEPT; the owner's replacement texts are live verbatim.
assert.strictEqual(store.decisions.length,24);assert.strictEqual(usage.accepted().length,24);
const live={};vm.createContext(live);live.globalThis=live;
for(const f of ['v180','v200','v210','v230','v250','v260','v270','v280','v290'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f+'-usage-notes-browser.js'),'utf8'),live);
const L=live.JapaneseUsageNotes.notes;assert.strictEqual(Object.keys(L).length,720);
assert(/^In Japanese, ピアス usually refers to earrings for pierced ears/.test(L.UN000698.en)&&/在日本，夾式/.test(L.UN000698.zhTW));
assert(/標準常用寫法/.test(L.UN000705.zhTW)&&/the passing mark is 70 points/.test(L.UN000714.en)&&/social\/professional rank/.test(L.UN000720.en));
assert.strictEqual(L.UN000703.en,rec('ベビーシッター').en);
console.log('PASS: v2.90 usage notes UN000697–UN000720 drafted from the v2.80 owner notes; aligned; hidden until accepted; merge after UN000696');
