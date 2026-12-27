const assert=require('assert');
const fs=require('fs');
const path=require('path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=read('web/index.html'),app=read('web/app.js'),ui=read('web/help-ui.js');
assert(html.includes('data-view="help"'),'Help tab missing');
assert(html.includes('id="helpView"'),'Help view missing');
assert(Number((html.match(/help-topics\.js\?v=(\d+)/)||[])[1])>=2601,'Help topics module not loaded');// v2.80 bumps the cache key
// v2.10: owner-accepted N3 grammar topics load before help-topics.js, which appends them.
assert(html.indexOf('data/v210-grammar-browser.js')>-1&&html.indexOf('data/v210-grammar-browser.js')<html.indexOf('help-topics.js'),'v2.10 grammar topics must load before Help topics');
// v2.20: owner-accepted N5/N4 grammar topics also load before help-topics.js.
assert(html.indexOf('data/v220-grammar-browser.js')>-1&&html.indexOf('data/v220-grammar-browser.js')<html.indexOf('help-topics.js'),'v2.20 grammar topics must load before Help topics');
assert(html.includes('help-engine.js?v=0501'),'Help engine module not loaded');
assert(html.includes('help-ui.js?v=3600'),'Help UI module not loaded');
assert(app.includes('data-form-id="${f.id}"'),'CF cards must expose form IDs');
assert(app.includes('data-grammar-id="${g.grammarPatternId}"'),'GP cards must expose grammar IDs');
assert(ui.includes('getTopicsForConjugation'),'Help UI must resolve CF references');
assert(ui.includes('getTopicsForGrammar'),'Help UI must resolve GP references');
assert(ui.includes("...(selected.spRefs||[])"),'Help detail must expose SP references');
assert(ui.includes("...(selected.epRefs||[])"),'Help detail must expose EP references');
assert(ui.includes("tab.dataset.view==='help'"),'Help UI must coordinate tab navigation');
assert(ui.includes("topic.dataset.helpId"),'Help UI must accept direct controlled Help links');
assert(ui.includes("document.querySelector('#helpSearch').value=''"),'direct Help links must clear stale search filters before opening');
const topics=require('../web/help-topics.js'),engine=require('../web/help-engine.js');
const conditional=topics.getById('HT000032');assert(conditional,'HT000032 must be available to browser Help UI');
assert(engine.search('急げば').some(t=>t.id==='HT000032'),'browser Help search source must expose ～ば topic');
assert(engine.search('止んだら').some(t=>t.id==='HT000032'),'browser Help search source must expose ～たら topic');
assert(engine.getTopicsForGrammar('GP000022').some(t=>t.id==='HT000032'),'GP000022 browser navigation must resolve HT000032');
assert(engine.getTopicsForGrammar('GP000023').some(t=>t.id==='HT000032'),'GP000023 browser navigation must resolve HT000032');
assert(ui.includes("engine.getTopicsForGrammar(grammar.dataset.grammarId)"),'grammar card clicks must use Help Engine GP lookup');
console.log('PASS: Help UI view, module loading, CF/GP cross-link wiring, HT000032 conditional discovery/navigation and tab coordination verified');
