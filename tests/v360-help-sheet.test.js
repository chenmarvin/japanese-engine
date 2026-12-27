'use strict';
// v3.60 F36-003/004: the drafted additions and V360-HELP-SHEET-001.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),h=require('../web/data/v360-help.js'),r=require('../web/data/v170-owner-ratification.js');
assert.strictEqual(h.rows().length,10);
const by={};for(const x of h.ROWS){(by[x.topicId]=by[x.topicId]||[]).push(x.field);assert(x.to.startsWith(x.from)&&x.to.length>x.from.length);}
assert.deepStrictEqual(Object.keys(by).sort(),['HT000011','HT000073','HT000075','HT000080','HT000093']);
for(const f of Object.values(by))assert.deepStrictEqual(f,['summaryEn','summaryZhTW'],'both languages');
const [head,...rows]=r.parseCsv(fs.readFileSync(path.join(__dirname,'../docs/reviews/owner-sheets/V360-HELP-SHEET-001.csv'),'utf8'));
assert.deepStrictEqual(head,[...h.COLUMNS]);
assert.deepStrictEqual(rows.map(x=>x[head.indexOf('snapshot')]),h.ROWS.map(x=>'sha256:'+h.snapshot(x)),'the sheet holds the current drafts');
// Live (2026-12-27): 10 ACCEPT; eight additions are the owner's own wording, taken verbatim from the notes, two are as drafted.
assert.deepStrictEqual(h.status(),{rows:10,decided:10,pending:0,kept:10,dropped:0});
const T=require('../web/help-topics.js');assert.strictEqual(Object.keys(h.OWNER_TEXT).length,8);
for(const x of h.ROWS){const k=x.topicId+':'+x.field,own=h.OWNER_TEXT[k],live=T.getById(x.topicId)[x.field],note=h.latest().get(k).ownerNote;
 assert(live.includes(own?x.from+own:x.to),k+' live');
 if(own){assert(note.includes('proposed_addition: '+own.trim()),k+' verbatim');assert(!live.includes(x.to),k);}else assert(/^Accept;/.test(note),k);}
// The browser file is current and loads before help-topics.js.
const cli=require('../scripts/v360-help.js'),root=path.join(__dirname,'..');
assert.strictEqual(fs.readFileSync(cli.BROWSER_FILE,'utf8'),cli.browserText(),'run node scripts/v360-help.js browser');
const html=fs.readFileSync(path.join(root,'web/index.html'),'utf8'),at=html.indexOf('data/v360-help-browser.js?v=3600');
assert(at>0&&at<html.indexOf('help-topics.js?v=3600'));
// A simulated return: import, then the overlay changes only the five summaries, each by its addition.
const none=h.empty(),fill=f=>r.toCsv({rows:h.prepareSheet({number:99,source:none}).rows.map((x,i)=>({...x,...f(i)}))},h.COLUMNS);
const take=f=>({...none,decisions:[...h.importSheet(fill(f),{reviewDate:'2026-12-27',source:none}).entries]});
const yes=take(()=>({owner_decision:'ACCEPT'}));
assert.strictEqual(h.revisions(none).length,0);assert.strictEqual(h.revisions(yes).length,5);
assert.throws(()=>h.importSheet(fill(()=>({owner_decision:'ACCEPT'})),{reviewDate:'2026-12-27',source:yes}),/already imported/);
const load=text=>{const c=vm.createContext({});for(const m of html.matchAll(/<script src="(data\/v\d+-(?:grammar|help)-browser\.js|help-topics\.js)\?/g))
 vm.runInContext(m[1].includes('v360')?text:fs.readFileSync(path.join(root,'web',m[1]),'utf8'),c);return c.JapaneseHelpTopics;};
const before=load(cli.browserText(none)),after=load(cli.browserText(yes)),B=h.base();
assert.strictEqual(before.topics.length,127);
for(const [i,b] of before.topics.entries()){const want={...b};for(const x of h.ROWS)if(x.topicId===b.id)want[x.field]=b[x.field].split(x.from).join(x.to);
 assert.strictEqual(JSON.stringify(after.topics[i]),JSON.stringify(want),b.id);
 assert.strictEqual(B.get(b.id).summaryEn,b.summaryEn,b.id+' base');assert.strictEqual(B.get(b.id).summaryZhTW,b.summaryZhTW,b.id+' base');}
// HT000011 keeps its v2.70 practice note.
assert(/leaves out ～ている for a few verbs/.test(after.getById('HT000011').summaryEn)&&/本教材的自動練習/.test(after.getById('HT000011').summaryZhTW));
// A note waits for its recorded outcome; a rejected pair leaves its topic alone; one language alone is refused.
const noted=take(i=>({owner_decision:'ACCEPT',owner_note:i===4?'note':''}));
assert.strictEqual(h.revisions(noted).length,0);
assert.strictEqual(h.revisions(take(i=>({owner_decision:i<2?'REJECT':'ACCEPT'}))).length,4);
assert.throws(()=>h.revisions(take(i=>({owner_decision:i?'ACCEPT':'REJECT'}))),/one language only/);
console.log('PASS: v3.60 Help sheet: 10 rows on 5 topics; '+h.status().pending+' pending');
