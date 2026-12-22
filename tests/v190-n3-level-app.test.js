'use strict';
// v1.90 F9-005 — N3 level in the app: filter, level chips, and level-agnostic learning features.
const assert=require('assert'),fs=require('fs'),path=require('path');
const C=require('./helpers/current-corpus.js');
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8');
const i=app.indexOf('function levelChips'),j=app.indexOf('function lexicalPanel');
assert(i>0&&j>i,'levelChips is defined before the word page');
const chips=locale=>new Function('locale',app.slice(i,j)+';return levelChips;')(locale);
// AC-F9-005-02: every N3-level word shows a provisional level; gap words show their real level as provisional.
assert.strictEqual(chips('zh-TW')({jlpt:'N3',curriculumLevel:'N3-provisional'}),'<span class="chip curriculum-level">N3（暫定）</span>');
assert.strictEqual(chips('en')({jlpt:'N4',curriculumLevel:'N3-provisional'}),'<span class="chip">N4</span><span class="chip curriculum-level">N3 (provisional)</span>');
assert.strictEqual(chips('bi')({jlpt:'N5',curriculumLevel:'N5-gap-provisional'}),'<span class="chip curriculum-level">N5（暫定）/ N5 (provisional)</span>');
assert.strictEqual(chips('zh-TW')({jlpt:'N4'}),'<span class="chip">N4</span>');
assert.strictEqual(chips('en')({jlpt:'<b>',curriculumLevel:'N5-gap-provisional'}),'<span class="chip curriculum-level"> (provisional)</span>','only controlled level values are rendered');
assert(app.includes('${levelChips(v)}')&&app.includes('levelChips(v)+'),'word page and list rows use the level chips');
// AC-F9-005-01: the "N3 (provisional)" filter matches the provisional N3 label; N5/N4 filters match jlpt.
assert(app.includes("(j==='all'||v.jlpt===j||(j==='N3P'&&v.curriculumLevel==='N3-provisional'))"));
const master=require('../web/data/master-vocabulary.js').entries;
const filter=j=>master.filter(v=>j==='all'||v.jlpt===j||(j==='N3P'&&v.curriculumLevel==='N3-provisional'));
if(C.promotedV190){
 assert.strictEqual(filter('N3P').length,79+923+(C.promotedV200?713:0)+(C.promotedV220?665:0)+(C.promotedV240?698:0)+(C.promotedV250?436:0)+(C.promotedV260?4:0)+(C.promotedV270?235:0)+(C.promotedV280?149:0)+(C.promotedV290?245:0)+(C.promotedV300?143:0)+(C.promotedV310?284:0),'v1.70 N3-tier words, v1.90, v2.00, v2.20, v2.40, v2.50, v2.60, v2.70, v2.80, v2.90, v3.00 and v3.10 N3 words');
 assert(master.filter(e=>/gap-provisional/.test(e.curriculumLevel||'')).every(e=>filter(e.jlpt).includes(e)),'gap words appear under their N5/N4 filter');
 assert.strictEqual(filter('N5').length+filter('N4').length+master.filter(e=>e.jlpt==='N3').length,master.length);
}else assert.strictEqual(filter('N3P').length,79);
// AC-F9-005-03/04: learning features are level-agnostic — no engine filters by a fixed set of JLPT levels.
for(const f of ['learning-goals.js','planned-session.js','practice-engine.js','adaptive-practice.js','learning-progress-summary.js']){
 const p=path.join(__dirname,'..','web',f);if(!fs.existsSync(p))continue;
 assert(!/jlpt\s*===?\s*['"]N[45]['"]/.test(fs.readFileSync(p,'utf8')),f+' does not depend on N5/N4 only');
}
console.log('PASS: v1.90 N3 level in the app — provisional level chips, N3 (provisional) filter'+(C.promotedV240?' (3,078 N3 words)':C.promotedV220?' (2,380 N3 words)':C.promotedV200?' (1,715 N3 words)':C.promotedV190?' (1,002 N3 words)':' (79 before promotion)')+', level-agnostic learning features');
