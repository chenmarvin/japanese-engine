'use strict';
// v2.60 F26-004: Help revisions for HT000117, HT000121, HT000126 and HT000127 (AC-F26-004-01..03).
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const hr=require('../web/data/v260-help-revisions.js'),ratification=require('../web/data/v170-owner-ratification.js');
const root=path.join(__dirname,'..');
const rows=hr.rows();
assert.deepStrictEqual(rows.map(r=>r.topicId),['HT000117','HT000121','HT000126','HT000127']);
for(const r of rows){assert.deepStrictEqual(r.drafter,{by:'AI',model:'claude-opus-5-5',date:'2026-12-12'});
 // The revision keeps the reviewed text's examples and adds the owner's point; Japanese terms align across languages.
 for(const t of r.afterEn.match(/[぀-ヿ一-鿿～]+[぀-ヿ一-鿿、。～]*/g))assert(r.afterZhTW.includes(t.replace(/[、。]$/,'')),r.topicId+' '+t);
 assert(/not|does not/.test(r.afterEn.slice(-260)),r.topicId+': practice limits are not presented as grammar rules');}
assert(/Vないうちに/.test(rows[0].afterEn)&&/Vているうちに/.test(rows[0].afterEn));
assert(/second clause must express a corresponding change/.test(rows[1].afterEn));
// Pending: help-topics.js shows the reviewed v2.30 text; the issued sheet matches the drafts.
const store=JSON.parse(fs.readFileSync(path.join(root,'web','data','v260-owner-help-decisions.json'),'utf8'));
const browserFile=path.join(root,'web','data','v260-help-browser.js');
assert.strictEqual(fs.readFileSync(browserFile,'utf8'),hr.renderBrowser(),'run node scripts/v260-help-revisions.js browser');
const help=require('../web/help-topics.js');
if(!store.decisions.length){
 assert.strictEqual(hr.accepted().length,0);
 for(const r of rows)assert.strictEqual(help.getById(r.topicId).summaryEn,r.beforeEn);
 const t=ratification.parseCsv(fs.readFileSync(path.join(root,'docs','reviews','owner-sheets','V260-HELP-SHEET-001.csv'),'utf8'));
 assert.deepStrictEqual(t[0],[...hr.COLUMNS]);assert.strictEqual(t.length,5);
 for(const c of t.slice(1))assert.strictEqual(c[hr.COLUMNS.indexOf('snapshot')],'sha256:'+hr.snapshot(rows.find(r=>r.topicId===c[2])));
}
if(store.decisions.length){
 // 2026-12-12: V260-HELP-SHEET-001, 4 ACCEPT; rows 1–3 TEXT_REVISED, row 4 NO_CHANGE. help-topics.js shows the accepted text.
 assert.deepStrictEqual(hr.status(),{rows:4,decided:4,pending:0,accepted:4,rejected:0});
 const t=id=>help.getById(id);
 assert(/日本に住んでいるうちに京都へ行きたい/.test(t('HT000117').summaryEn)&&/日本に住んでいるうちに京都へ行きたい/.test(t('HT000117').summaryZhTW));
 assert(/With a noun \+ する verb, the second occurrence normally repeats just する, as in 練習すればするほど\./.test(t('HT000121').summaryEn));
 assert(/する複合動詞通常第二次只重複「する」，例如「練習すればするほど」。/.test(t('HT000121').summaryZhTW));
 assert(/会うたびに印象が変わる/.test(t('HT000126').summaryEn)&&!/the same every time/.test(t('HT000126').summaryEn));
 assert.strictEqual(t('HT000127').summaryEn,rows[3].afterEn);
 for(const id of ['HT000117','HT000121','HT000126']){const x=t(id);
  for(const m of x.summaryEn.match(/[぀-ヿ一-鿿～]+[぀-ヿ一-鿿、。～]*/g))assert(x.summaryZhTW.includes(m.replace(/[、。]$/,'')),id+' '+m);}
}
// Synthetic ACCEPT: the browser overlay replaces only the four summaries (AC-F26-004-03).
const empty={schema:hr.SCHEMA,decisions:[]};
const sheet=hr.prepareSheet({number:99,source:empty});
const csv=ratification.toCsv({rows:sheet.rows.map(r=>({...r,owner_decision:'ACCEPT'}))},hr.COLUMNS);
const acc={schema:hr.SCHEMA,decisions:hr.importSheet(csv,{reviewDate:'2026-12-12',source:empty}).entries};
assert.strictEqual(hr.accepted(acc).length,4);
assert.throws(()=>hr.importSheet(csv,{reviewDate:'2026-12-12',source:acc}),/already imported/);
const load=overlay=>{const ctx={};vm.createContext(ctx);ctx.globalThis=ctx;
 for(const f of ['data/v210-grammar-browser.js','data/v220-grammar-browser.js','data/v230-grammar-browser.js'])vm.runInContext(fs.readFileSync(path.join(root,'web',f),'utf8'),ctx);
 vm.runInContext(overlay,ctx);vm.runInContext(fs.readFileSync(path.join(root,'web','help-topics.js'),'utf8'),ctx);return ctx.JapaneseHelpTopics.topics;};
const before=load(hr.renderBrowser(empty)),after=load(hr.renderBrowser(acc));
assert.strictEqual(before.length,127);assert.strictEqual(after.length,127);
const h=ts=>crypto.createHash('sha256').update(JSON.stringify(ts.filter(t=>!rows.some(r=>r.topicId===t.id)))).digest('hex');
assert.strictEqual(h(after),h(before),'other topics unchanged');
for(const r of rows){const a=after.find(t=>t.id===r.topicId),b=before.find(t=>t.id===r.topicId);
 assert.strictEqual(a.summaryZhTW,r.afterZhTW);assert.strictEqual(a.summaryEn,r.afterEn);
 assert.strictEqual(JSON.stringify({...a,summaryZhTW:0,summaryEn:0}),JSON.stringify({...b,summaryZhTW:0,summaryEn:0}));}
// The overlay loads before help-topics.js.
const html=fs.readFileSync(path.join(root,'web','index.html'),'utf8');
assert(html.indexOf('data/v260-help-browser.js')>0&&html.indexOf('data/v260-help-browser.js')<html.indexOf('help-topics.js?v='));
console.log('PASS: v2.60 Help revisions for 4 topics drafted from the v2.50 guidance; hidden until accepted; other topics unchanged');
