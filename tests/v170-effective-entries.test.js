'use strict';
// Owner-accepted identity changes (V170-IDENTITY-SHEET-001) and the slot ledger: every accepted change is
// implemented, the source identity stays traceable, the browser overlay is current, and the 500 new-word
// slots are filled by surviving main words plus accepted replacements in rank order.
const assert=require('assert'),fs=require('fs');
const effective=require('../web/data/v170-effective-entries.js');
const changes=require('../web/data/v170-owner-identity-changes.js');
const identity=require('../web/data/v170-owner-identity-decisions.js');
const result=effective.prepare();
// Every owner identity ACCEPT has exactly one implementation and vice versa.
const accepted=[...identity.latest()].filter(([,d])=>d.decision==='ACCEPT').map(([k])=>k).sort();
assert.deepStrictEqual(Object.keys(changes).sort(),accepted);
// Romaji follows kana for every respelled or replaced word.
for(const [key,ch] of Object.entries(changes))if(ch.kana&&ch.romaji)assert.strictEqual(effective.romaji(ch.kana),ch.romaji,key);
const all=[...result.main,...result.replacements];
const find=(store,headword)=>all.find(e=>e.store===store&&e.headword===headword);
// Source identity is retained.
const tem=find('MAIN','手短');
assert.strictEqual(tem.originalHeadword,'簡短');assert.strictEqual(tem.sourceRef.startsWith('Source005:'),true);
assert.strictEqual(find('MAIN','気').originalHeadword,'氣');
assert.strictEqual(find('MAIN','鶏').kana,'にわとり');
assert.deepStrictEqual(find('REPLACEMENT','なくす').alsoWritten,['無くす','失くす (losing a possession)']);
assert.strictEqual(find('REPLACEMENT','むしろ').coreExampleJapanese,'夏よりむしろ冬のほうが好きです。');
// Example kana lines of changed entries agree with the Japanese (kana runs appear in order).
for(const e of all.filter(e=>e.identityChange&&e.status==='ACTIVE')){
 const k=e.coreExampleKana.replace(/ /g,'');let pos=0;
 for(const run of e.coreExampleJapanese.match(/[぀-ヿー。、？！]+/g)||[]){const i=k.indexOf(run,pos);assert(i>=0,e.headword+': '+run);pos=i+run.length;}
}
// No surviving new word duplicates an approved Master word or another surviving entry (headword+kana).
const master=require('../web/data/v170-master-baseline.js').entries;
const masterKeys=new Set(master.map(m=>m.japanese+'|'+m.kana));
const assigned=new Set(result.slots.assignedReplacementIds);
const alt=new Set(require('../web/data/v170-alternate-spellings-source.js').current().links.map(l=>l.selectionId));
const dup=new Set(result.slots.mainExactMasterDuplicates);
assert.deepStrictEqual([...dup].map(id=>result.main.find(e=>e.id===id).headword).sort(),['客','机','極める'].sort(),'known exact Master duplicates');
const surviving=[...result.main.filter(e=>e.status==='ACTIVE'&&!alt.has(e.id)&&!dup.has(e.id)),...result.replacements.filter(e=>assigned.has(e.id))];
const keys=surviving.map(e=>e.headword+'|'+e.kana);
assert.strictEqual(new Set(keys).size,keys.length,'surviving new words are distinct');
assert(keys.every(k=>!masterKeys.has(k)),'no surviving new word duplicates Master');
// Ledger: 500 new words, dropped entries and the replacement duplicate do not count.
const s=result.slots;
assert.strictEqual(s.mainDropped,10);
assert.strictEqual(result.replacements.filter(e=>e.status==='DROPPED').length,1);
assert.strictEqual(s.mainNewWords+s.replacementsAssigned,500);
assert.strictEqual(s.newWordsTotal,500);assert.strictEqual(s.shortfall,0);
assert.strictEqual(surviving.length,500);
assert(result.main.concat(result.replacements).every(e=>e.eligibleForPromotion===false));
// Browser overlay is current and the study UI shows the effective identity.
const overlay=require('../scripts/v170-apply-owner-identity-changes.js');
assert.strictEqual(fs.readFileSync(overlay.target,'utf8'),overlay.render(result),'Identity overlay is stale; run node scripts/v170-apply-owner-identity-changes.js');
const ui=require('../web/v170-study-ui.js'),drafts=require('../web/v170-browser-drafts.js');
const show=id=>ui.explainAnswer(drafts.records.findIndex(r=>r.selectionId===id),'bi');
const tm=show('V170S005D000188');
assert.strictEqual(tm.headword,'手短');assert.strictEqual(tm.headwordReading.draftKana,'てみじか');assert.strictEqual(tm.headwordReading.sourceKana,'かんたん');
assert(tm.reviewNotice.includes('Owner replaced this entry (source entry: 簡短)'));
assert(show('V170S005D000158').reviewNotice.startsWith('已依擁有者決定移出 2,000 詞'));
assert(show('N4S005B004R109').reviewNotice.includes('Also written: 萎れる'));
const html=fs.readFileSync(require('path').join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v170-owner-identity-overlay.js')>html.indexOf('data/v170-owner-note-revisions.js')&&html.indexOf('data/v170-owner-identity-overlay.js')<html.indexOf('v170-study-ui.js'));
console.log('PASS: '+Object.keys(changes).length+' owner identity changes implemented; ledger '+s.mainNewWords+' main + '+s.replacementsAssigned+' replacements = 500 new words ('+s.replacementSurplus+' in reserve); source identity retained');
