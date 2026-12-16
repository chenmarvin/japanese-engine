'use strict';
// v2.80 F28-006: usage notes UN000672–UN000696 from the teaching points in the v2.70 owner notes (AC-F28-006-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const usage=require('../web/data/v280-usage-notes.js'),drafts=require('../web/data/v280-usage-note-drafts.js');
const pl=require('../web/data/usage-note-pipeline.js'),ratification=require('../web/data/v170-owner-ratification.js'),gp=require('../web/grammar-patterns.js');
const p=usage.prepare();
// Pool: 106 v2.70 owner notes that contrast or distinguish; 32 drafted into 25 notes, 74 with a recorded reason.
assert.strictEqual(p.guidanceNotes,106);assert.strictEqual(p.covered,32);assert.strictEqual(p.notDrafted,74);assert.strictEqual(p.undrafted,0);
assert.strictEqual(p.accounted,p.guidanceNotes);
for(const r of p.notDraftedReasons)assert(r.reason.length>40,r.ref);
assert.deepStrictEqual(p.records.map(r=>r.headword),['変える','儲かる','転がる','開く','要る','ある','いい','お世話になる','持ち上げる','滑る','なくす','よる','見逃す',
 'こだわる','ぶつかる','鮭','おやじ','だけど','安物','スナック','トレーナー','シュークリーム','ハンバーグ','ドラッグストア','ネガティブ']);
assert.deepStrictEqual([p.records[0].usageId,p.records.at(-1).usageId],['UN000672','UN000696']);
// AC-02: each draft cites its v2.70 source notes, links its Master word and partners, and its grammar patterns where they exist.
for(const r of p.records){
 assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-16'});assert(r.sourceNoteKeys.length>=1&&r.sourceNoteKeys.every(k=>/^V270-/.test(k)));
 for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
 for(const g of r.grammarRefs||[])assert(gp.getById(g),g);
}
assert.deepStrictEqual(p.unresolvedPartners,[]);
const rec=w=>p.records.find(r=>r.headword===w);
assert.deepStrictEqual(rec('変える').linkedMasterIds,['V000738','V000017']);assert.deepStrictEqual(rec('儲かる').linkedMasterIds,['V005610']);
assert.deepStrictEqual(rec('開く').linkedMasterIds,['V000125']);assert.strictEqual(rec('開く').masterId,'V000509');
assert.deepStrictEqual(rec('よる').grammarRefs,['GP000041']);assert.deepStrictEqual(rec('いい').grammarRefs,['GP000004']);
// The owner's teaching points are carried in the owner's terms.
assert(/ここで横になってください/.test(rec('転がる').en)&&/床の上を転がってください/.test(rec('転がる').en));
assert(/儲けたい/.test(rec('儲かる').en)&&/もっと儲かりたい/.test(rec('儲かる').en));
assert(/雨が降ってもいいです/.test(rec('いい').en)&&/多少汚れてもいい/.test(rec('いい').en));
assert(/お世話になりたいです/.test(rec('お世話になる').en)&&/お世話になられる/.test(rec('お世話になる').en));
assert(/要ります/.test(rec('要る').en)&&/必要です/.test(rec('要る').en)&&/居る/.test(rec('要る').en));
assert(/変えられる/.test(rec('変える').en)&&/持ち上げられる/.test(rec('持ち上げる').en));
// Not drafted where an existing note covers the word.
for(const w of ['限る','もてる','勝る','合う','絞める'])assert(!p.records.some(r=>r.headword===w),w);
for(const [k,v] of Object.entries(drafts.NOT_DRAFTED))assert(drafts.REASONS[v.split(':')[0]],k);
// Nothing is learner-facing before the owner's ACCEPT; the issued sheet matches the drafts.
const store=JSON.parse(fs.readFileSync(usage.STORE,'utf8'));
if(!store.decisions.length){
 assert.strictEqual(usage.accepted().length,0);
 const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V280-USAGE-SHEET-001.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...usage.COLUMNS]);assert.deepStrictEqual(t.slice(1).map(c=>c[2]),p.records.map(r=>r.usageId));
 for(const c of t.slice(1))assert.strictEqual(c[usage.COLUMNS.indexOf('snapshot')],'sha256:'+usage.snapshot(p.records.find(r=>r.usageId===c[2])));
}
const file=path.join(__dirname,'..','web','data','v280-usage-notes-browser.js');
assert.strictEqual(fs.readFileSync(file,'utf8'),usage.renderBrowser(undefined,'scripts/v280-usage-notes.js'),'run node scripts/v280-usage-notes.js browser');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v270-usage-notes-browser.js')>0&&html.indexOf('data/v270-usage-notes-browser.js')<html.indexOf('data/v280-usage-notes-browser.js'));
// Synthetic ACCEPT: the 25 notes merge with UN000001–UN000671 unchanged.
const empty={schema:usage.SCHEMA,decisions:[]};
const tab=ratification.parseCsv(ratification.toCsv(usage.prepareSheet({number:99,source:empty}),usage.COLUMNS));
const col=c=>usage.COLUMNS.indexOf(c);for(const r of tab.slice(1))r[col('owner_decision')]='ACCEPT';
const csv=ratification.toCsv({rows:tab.slice(1).map(r=>Object.fromEntries(usage.COLUMNS.map((c,i)=>[c,r[i]])))},usage.COLUMNS);
const acc={schema:usage.SCHEMA,decisions:usage.importSheet(csv,{reviewDate:'2026-12-16',source:empty}).entries};
const held=require('../web/data/v280-usage-confirm.js').held();
assert.strictEqual(usage.accepted(acc).length,25-held.size);
const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
for(const f of ['v180','v200','v210','v230','v250','v260','v270'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..','web','data',f+'-usage-notes-browser.js'),'utf8'),ctx);
const before=JSON.parse(JSON.stringify(ctx.JapaneseUsageNotes.notes));assert.strictEqual(Object.keys(before).length,671);
vm.runInContext(usage.renderBrowser(acc),ctx);
const after=ctx.JapaneseUsageNotes;assert.strictEqual(Object.keys(after.notes).length,671+25-held.size);
for(const [k,v] of Object.entries(before))assert.deepStrictEqual(JSON.parse(JSON.stringify(after.notes[k])),v);
assert.deepStrictEqual([...after.notes.UN000683.grammarRefs],['GP000041']);
// Owner review (V280-USAGE-SHEET-001, 2026-12-16): all 25 ACCEPT; owner replacement text applied verbatim; the four notes
// whose wording Claude completed stay hidden until accepted on V280-USAGE-CONFIRM-SHEET-001.
if(store.decisions.length){
 const rev=require('../web/data/v280-usage-note-revisions.js'),live=new Map(usage.accepted().map(r=>[r.usageId,r]));
 assert.strictEqual(store.decisions.length,25);assert.ok(store.decisions.every(d=>d.decision==='ACCEPT'&&d.ownerNote));
 assert.deepStrictEqual([...rev.CONFIRM],['UN000672','UN000673','UN000676','UN000680']);
 const cs=require('../web/data/v280-usage-confirm.js'),cstore=JSON.parse(fs.readFileSync(path.join(__dirname,'..','web','data','v280-owner-usage-confirm-decisions.json'),'utf8'));
 if(!cstore.decisions.length){assert.deepStrictEqual([...cs.held()].sort(),[...rev.CONFIRM]);for(const id of rev.CONFIRM)assert.ok(!live.has(id),id);
  const t=ratification.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V280-USAGE-CONFIRM-SHEET-001.csv'),'utf8'));
  assert.deepStrictEqual(t.slice(1).map(c=>c[2]),[...rev.CONFIRM]);}
 else{assert.strictEqual(cstore.decisions.length,4);assert.ok(cstore.decisions.every(d=>d.decision==='ACCEPT'));assert.strictEqual(cs.held().size,0);
  for(const id of rev.CONFIRM)assert.ok(live.has(id),id);
  assert.ok(/whatever the cause/.test(live.get('UN000672').en)&&/to praise or flatter someone/.test(live.get('UN000680').en)&&/奉承/.test(live.get('UN000680').zhTW));}
 assert.strictEqual(live.size,25-cs.held().size);
 assert.ok(live.get('UN000675').en.startsWith('開く (あく) is intransitive and describes opening'));
 assert.ok(/在雪地路面上打滑/.test(live.get('UN000681').zhTW)&&/悲觀的/.test(live.get('UN000696').zhTW)&&/攝影中的負片/.test(live.get('UN000696').zhTW));
 assert.ok(/禮貌會話也可用「ですが」/.test(live.get('UN000689').zhTW)&&/正面からぶつかる/.test(live.get('UN000686').en));
 for(const r of live.values())for(const t of pl.japaneseTerms(r.en))assert(r.zhTW.includes(t),r.usageId+' '+t);
}
console.log('PASS: v2.80 usage notes UN000672–UN000696 drafted from the v2.70 owner notes; aligned; hidden until accepted; merge after UN000671');
