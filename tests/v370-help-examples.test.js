'use strict';
// v3.70 F37-002: the drafted Help example translations, their reading check, the owner sheets and the accepted-only browser file.
const assert=require('assert'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const h=require('../web/data/v370-help-examples.js'),c=require('../web/data/v370-reading-check.js'),cli=require('../scripts/v370-examples.js'),o=require('../web/data/v170-owner-ratification.js');
assert.strictEqual(h.ROWS.length,118);assert.strictEqual(new Set(h.ROWS.map(r=>r.japanese)).size,118);
// Every draft belongs to a Help example; one sentence is in two topics.
assert.strictEqual(h.ROWS.reduce((n,r)=>n+h.topicsOf(r).length,0),119);
assert.deepStrictEqual(h.ROWS.filter(r=>h.topicsOf(r).length!==1).map(r=>r.japanese),['秘密がばれる。']);
for(const r of h.ROWS){assert(r.kana&&r.zhTW&&r.en,r.id);assert(!/[\u3400-\u9fff]/.test(r.kana),r.id+' kana');assert(/[。？）]$/.test(r.zhTW)&&/[.?)]$/.test(r.en),r.id);}
// Readings: all but four are confirmed from Master Vocabulary, and those four name the word it lacks. A wrong reading is refused.
const open=h.ROWS.filter(r=>!c.check(r.proposed||r.japanese,r.kana).ok);
assert.deepStrictEqual(open.map(r=>c.OUTSIDE.find(w=>r.japanese.includes(w))),['東京','東京','愛用品','萎れる']);
assert(!c.check('窓が開いています。','まどが といて います。').ok&&!c.check('今日は寒いです。','きょうは さむいでした。').ok);
// The issued sheets hold the current drafts, in order.
const dir=path.join(root,'docs/reviews/owner-sheets'),snaps=[];
for(const s of cli.sheets()){const [head,...rows]=o.parseCsv(fs.readFileSync(path.join(dir,s.sheetId+'.csv'),'utf8')).filter(x=>x.length>1);
 assert.deepStrictEqual(head,[...h.COLUMNS]);assert.strictEqual(rows.length,cli.SIZE);snaps.push(...rows.map(x=>x[head.indexOf('snapshot')]));}
assert.deepStrictEqual(snaps,h.ROWS.map(r=>'sha256:'+h.snapshot(r)));
// The page gets accepted items only; the file is current and loads before help-ui.js.
assert.strictEqual(fs.readFileSync(cli.BROWSER_FILE,'utf8'),cli.browserText(),'run node scripts/v370-examples.js browser');
const html=fs.readFileSync(path.join(root,'web/index.html'),'utf8'),at=html.indexOf('data/v370-help-translations-browser.js?v=');assert(at>0&&at<html.indexOf('help-ui.js?v='));
assert.strictEqual(h.accepted(h.empty()).length,0);
// A simulated return: one row rejected, one with a note (held until its outcome is recorded), one left blank, the rest accepted.
const s=h.prepareSheet({number:99,source:h.empty()}),csv=h.toCsv({rows:s.rows.map((r,i)=>({...r,owner_decision:i===0?'REJECT':i===2?'':'ACCEPT',owner_note:i===1?'note':''}))});
const got=h.accepted({...h.empty(),decisions:[...h.importSheet(csv,{reviewDate:'2026-12-27',source:h.empty()}).entries]});
assert.deepStrictEqual(got.map(x=>x.id),h.ROWS.slice(3).map(r=>r.id));
const changed=got.filter(x=>x.shown);assert.deepStrictEqual(changed.map(x=>[x.japanese,x.shown]),h.ROWS.filter(r=>r.proposed).map(r=>[r.japanese,r.proposed]));
console.log('PASS: v3.70 Help examples: 118 drafts, 114 readings confirmed from Master Vocabulary, 2 sheets; '+h.accepted().length+' accepted');
