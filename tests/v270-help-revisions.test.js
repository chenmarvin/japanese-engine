'use strict';
// v2.70 F27-001 (AC-F27-001-05): Help explains that some verbs are not drilled with some patterns, without saying the
// forms are wrong. Drafts for HT000010–HT000015 on V270-HELP-SHEET-001; hidden until accepted.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const hr=require('../web/data/v270-help-revisions.js'),ratification=require('../web/data/v170-owner-ratification.js');
const root=path.join(__dirname,'..');
const rows=hr.rows();
assert.deepStrictEqual(rows.map(r=>r.topicId),['HT000010','HT000011','HT000012','HT000013','HT000014','HT000015']);
const help=require('../web/help-topics.js');
for(const r of rows){assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-14'});
 // The draft keeps the reviewed text and adds the drill note; it never calls the forms wrong.
 assert(r.afterZhTW.startsWith(r.beforeZhTW)&&r.afterEn.startsWith(r.beforeEn),r.topicId);
 const addEn=r.afterEn.slice(r.beforeEn.length),addZh=r.afterZhTW.slice(r.beforeZhTW.length);
 assert(/not a categorical grammar rule|does not mean these forms are ungrammatical/.test(addEn),r.topicId);
 assert(/不是文法上的絕對限制|並不表示這些說法不合文法/.test(addZh),r.topicId);
 assert(!/\b(wrong|incorrect|cannot be used)\b/.test(addEn),r.topicId);
 // Japanese in the added English sentence appears in the added Chinese sentence too.
 for(const t of addEn.match(/[぀-ヿ一-鿿～]+/g)||[])assert(addZh.includes(t),r.topicId+' '+t);
 // Each example verb named really is excluded with this pattern by default (the note describes the live table).
 assert(help.getById(r.topicId).gpRefs.includes(r.guidanceRef.split(':')[1]),r.topicId);}
const g=require('../web/grammar-engine.js'),M=require('../web/data/master-vocabulary.js').entries;
const ex=(w,id)=>{const v=M.filter(x=>x.japanese===w&&/^V/.test(x.pos));return v.some(x=>(g.BASE_CLASS_EXCLUDE[x.id]||[]).includes(id));};
for(const [w,id] of [['晴れる','GP000001'],['晴れる','GP000003'],['壊れる','GP000004'],['壊れる','GP000005'],['晴れる','GP000006'],['ある','GP000002']])assert(ex(w,id),w+' '+id);
// Pending: help-topics.js shows the reviewed text; the browser file is current; the issued sheet matches the drafts.
const store=fs.existsSync(hr.STORE)?JSON.parse(fs.readFileSync(hr.STORE,'utf8')):{schema:hr.SCHEMA,decisions:[]};
assert.strictEqual(fs.readFileSync(path.join(root,'web','data','v270-help-browser.js'),'utf8'),hr.renderBrowser(store),'run node scripts/v270-help-revisions.js browser');
if(!store.decisions.length){
 assert.strictEqual(hr.accepted().length,0);
 for(const r of rows)assert.strictEqual(help.getById(r.topicId).summaryEn,r.beforeEn);
 const t=ratification.parseCsv(fs.readFileSync(path.join(root,'docs','reviews','owner-sheets','V270-HELP-SHEET-001.csv'),'utf8')).filter(c=>c.length>1);
 assert.deepStrictEqual(t[0],[...hr.COLUMNS]);assert.strictEqual(t.length,7);
 for(const c of t.slice(1))assert.strictEqual(c[hr.COLUMNS.indexOf('snapshot')],'sha256:'+hr.snapshot(rows.find(r=>r.topicId===c[2])));
}
// Live (2026-12-15): V270-HELP-SHEET-001 returned, 6 ACCEPT with notes; rows 2–6 apply the owner's exact replacements.
// HT000010 was redrafted from row 1's note and accepted on V270-HELP-SHEET-002 with one owner replacement (zh-TW 例如 wording).
if(store.decisions.length){
 assert.deepStrictEqual(hr.status(),{rows:6,decided:6,pending:0,accepted:6,rejected:0});
 const acc=new Map(hr.accepted().map(r=>[r.id,r]));assert.deepStrictEqual([...acc.keys()],rows.map(r=>r.topicId));
 // A later owner decision (v2.80 F28-001) may rewrite part of a replacement; tests/v280-help-wording.test.js checks it.
 const laterHit=(topic,to)=>hr.LATER_DECISIONS.some(x=>x.topic===topic&&x.zh.some(([f])=>f.includes(to)));
 for(const [k,x] of Object.entries(hr.OWNER_REPLACEMENTS)){const a=acc.get(x.topic);
  for(const [,to] of x.zh)assert(a.summaryZhTW.includes(to)||laterHit(x.topic,to),k);for(const [,to] of x.en)assert(a.summaryEn.includes(to),k);
  for(const [from] of x.zh.concat(x.en))if(!x.zh.concat(x.en).some(([,to])=>to.includes(from)))assert(!(a.summaryZhTW+a.summaryEn).includes(from),k+' '+from);}
 // HT000014: harm verbs are kept for ～てはいけません (HARMFUL × GP000005 is KEEP), so the text no longer lists them as excluded.
 assert.strictEqual(require('../web/data/v270-base-patterns.js').RULES.HARMFUL.GP000005[0],'KEEP');
 assert(!/verbs that describe harm/.test(acc.get('HT000014').summaryEn)&&/non-endorsing warnings or prohibitions/.test(acc.get('HT000014').summaryEn));
 for(const r of acc.values())assert(!/非自主動詞|involuntary/.test(r.summaryZhTW+r.summaryEn),r.id);
 // HT000010 takes the owner's smoothed wording (HELP-SHEET-002); HT000012/13/15 keep the owner's sheet-001 text as written.
 assert(acc.get('HT000010').summaryZhTW.includes('例如部分非意志動詞（如晴れる，')&&!acc.get('HT000010').summaryZhTW.includes('（例如晴れる'));
 // HT000010 names こだわる as a kept exception, and the engine does drill こだわってください.
 assert(acc.get('HT000010').summaryEn.includes('such as こだわる (細部にこだわってください)'));assert.strictEqual(acc.get('HT000010').summaryEn,rows[0].afterEn);
 assert(!(require('../web/grammar-engine.js').BASE_CLASS_EXCLUDE[M.find(v=>v.japanese==='こだわる').id]||[]).includes('GP000001'),'こだわる is drilled with ～てください');
 // v3.60 (V360-HELP-SHEET-001) may add a sentence to HT000011; its text is then served, and must keep the v2.70 practice note.
 const v360=require('../web/data/v360-help-browser.js').revisions;
 for(const r of hr.accepted())for(const f of ['summaryEn','summaryZhTW']){const later=v360.find(x=>x.id===r.id),live=help.getById(r.id)[f];
  assert.strictEqual(live,later?later[f]:r[f],r.id+' live');
  if(later)assert(live.endsWith(f==='summaryEn'?'This is a filter on the default drills, not a categorical grammar rule.':'這只是預設練習的篩選，不是文法上的絕對限制。'),r.id);}
}
// Synthetic ACCEPT: the overlay replaces only the six summaries; v2.60 revisions are unaffected.
const empty={schema:hr.SCHEMA,decisions:[]};
const sheet=hr.prepareSheet({number:99,source:empty});
const csv=ratification.toCsv({rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},hr.COLUMNS);
const acc={schema:hr.SCHEMA,decisions:hr.importSheet(csv,{reviewDate:'2026-12-14',source:empty}).entries};
assert.strictEqual(hr.accepted(acc).length,6);
assert.throws(()=>hr.importSheet(csv,{reviewDate:'2026-12-14',source:acc}),/already imported/);
const load=overlay=>{const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
 for(const f of ['data/v210-grammar-browser.js','data/v220-grammar-browser.js','data/v230-grammar-browser.js','data/v260-help-browser.js'])vm.runInContext(fs.readFileSync(path.join(root,'web',f),'utf8'),ctx);
 vm.runInContext(overlay,ctx);vm.runInContext(fs.readFileSync(path.join(root,'web','help-topics.js'),'utf8'),ctx);return ctx.JapaneseHelpTopics;};
const before=load(hr.renderBrowser(empty)),after=load(hr.renderBrowser(acc));
assert.strictEqual(before.topics.length,127);assert.strictEqual(after.topics.length,127);
const h=ts=>crypto.createHash('sha256').update(JSON.stringify(ts.filter(t=>!rows.some(r=>r.topicId===t.id)))).digest('hex');
assert.strictEqual(h(after.topics),h(before.topics),'other topics unchanged');
for(const r of rows){const a=after.getById(r.topicId),b=before.getById(r.topicId);
 assert.strictEqual(a.summaryZhTW,r.afterZhTW);assert.strictEqual(a.summaryEn,r.afterEn);
 assert.strictEqual(JSON.stringify({...a,summaryZhTW:0,summaryEn:0}),JSON.stringify({...b,summaryZhTW:0,summaryEn:0}));
 // After acceptance the drafts still check against the pre-revision text.
 assert.strictEqual(after.preRevision[r.topicId].summaryEn,r.beforeEn);}
// The overlay loads before help-topics.js.
const html=fs.readFileSync(path.join(root,'web','index.html'),'utf8');
assert(html.indexOf('data/v270-help-browser.js')>0&&html.indexOf('data/v270-help-browser.js')<html.indexOf('help-topics.js?v='));
console.log('PASS: v2.70 Help drill notes for HT000010–HT000015 drafted from the owner notes; hidden until accepted; other topics unchanged');
