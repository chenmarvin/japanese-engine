'use strict';
// v2.40 F24-001 / F24-002: candidate continuation and complete-entry drafts (AC-F24-001-01 .. 04, AC-F24-002-01 .. 07);
// review sheet columns (F24-003); v2.20 selection unchanged (AC-F24-007-02).
const assert=require('assert'),crypto=require('crypto');
const selMod=require('../web/data/v240-selection.js'),sel=selMod.prepare();
const cand=require('../web/data/v220-candidates.js').prepare(),v220=require('../web/data/v220-selection.js').prepare();
const draftsMod=require('../web/data/v240-drafts.js'),drafts=draftsMod.prepare(),checks=draftsMod.checks();
const master=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V004500');
const hira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const sha=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');

// AC-F24-001-01 / 04: the v2.20 order and selection are reused unchanged.
assert.strictEqual(cand.candidates.length,4289);
assert.strictEqual(cand.sourceRecordsSha256,'ca60f1074294f91dd90cfebba7b799af3db4fbd825a0ee245f6fa0c5036473ea');
assert.strictEqual(v220.selectedCount,750);assert.strictEqual(v220.overflow.length,110);assert.strictEqual(v220.judgedCount,1400);

// AC-F24-001-02: the 110 v2.20 overflow picks come first, in order, none now in Master.
assert.strictEqual(sel.carriedCount,110);
assert.deepStrictEqual(sel.selected.slice(0,110).map(s=>s.entryId),v220.overflow.map(o=>o.entryId));
assert(sel.selected.slice(0,110).every(s=>s.carriedFromV220));assert(sel.selected.slice(110).every(s=>!s.carriedFromV220));
const spellings=new Set(master.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
for(const s of [...sel.selected,...sel.overflow])assert(!spellings.has(s.headword)&&!spellings.has(s.sourceSpelling),'in Master: '+s.headword);

// AC-F24-001-03 / AC-F24-002-01: a contiguous run of judgements from candidate 1,401; deterministic; overflow.
assert.strictEqual(sel.firstJudged,1401);assert.strictEqual(sel.lastJudged,2880);assert.strictEqual(sel.judgedCount,1480);
assert.strictEqual(sel.selectedCount,750);assert.strictEqual(sel.remaining,0);
assert.deepStrictEqual(sel.levels,{N3:698,N4:31,N5:21});
assert.deepStrictEqual(sel.origins,{ICHI1_RANKED:445,BAND49:305});
assert.strictEqual(sel.lastSelectedCandidate,2691);assert.strictEqual(sel.overflow.length,84,'ranked overflow list for replacements');
assert(sel.selected.every((s,i)=>s.order===i+1));
const ordersOf=xs=>xs.map(s=>s.candidateOrder);
for(const xs of [sel.selected,sel.overflow])assert.deepStrictEqual(ordersOf(xs),[...ordersOf(xs)].sort((a,b)=>a-b));
assert(sel.overflow[0].candidateOrder>sel.lastSelectedCandidate);
const fresh=sel.selected.filter(s=>!s.carriedFromV220);
assert.strictEqual(sel.skipped.filter(s=>s.beforeLastSelected).length+fresh.length,sel.lastSelectedCandidate-1400);
assert(sel.skipped.every(s=>selMod.REASONS[s.code]&&s.reason===selMod.REASONS[s.code]));
for(const s of sel.selected){assert(/^N[345]$/.test(s.proposedLevel));assert(/Claude judgement/.test(s.levelReason)&&/ichi1/.test(s.levelReason),s.headword);assert(s.aiJudgement);}
delete require.cache[require.resolve('../web/data/v240-selection.js')];
assert.deepStrictEqual(require('../web/data/v240-selection.js').prepare().selected.map(s=>s.entryId),sel.selected.map(s=>s.entryId),'reproducible');
// Screen decisions recorded in the module: Master variants (M), irregular verbs the engine does not handle (X).
const code=h=>sel.skipped.find(s=>s.headword===h).code;
assert.deepStrictEqual(['風','兄さん','怪我','喧嘩','スーパーマーケット'].map(code),['M','M','M','M','M']);
assert.deepStrictEqual(["連れて行く","連れてくる","やって来る","為さる","恋する","夏バテ","らしい","何故ならば"].map(code),["X","X","X","X","X","X","X","X"]);

// AC-F24-002-02 / 03 (OD-3): uk entries take the kana headword; exceptions are listed with a reason; rare or misleading
// kanji spellings are search-only (the owner's rule on 型録, 混凝土, 護謨), carried picks included.
assert.deepStrictEqual(sel.headwordRules,{SOURCE006:635,KANA_HEADWORD_OD3:106,KANJI_KEPT:9});
const by=h=>sel.selected.find(s=>s.headword===h);
assert.deepStrictEqual(['おにぎり','にもかかわらず','ばら'].map(h=>by(h).alternateSpelling),['お握り','にも関わらず','薔薇']);
assert.deepStrictEqual(['ラーメン','レモン','おでこ','これから','どなた'].map(h=>[by(h).alternateSpelling,by(h).searchSpelling]),
 [[null,'拉麺'],[null,'檸檬'],[null,'お凸'],[null,'此れから'],[null,'何方']]);
assert.strictEqual(by('ワイシャツ').alternateSpelling,'Ｙシャツ');
for(const h of ['面倒くさい','継ぐ','挟む','鯛','蛙'])assert.strictEqual(by(h).headwordRule,'KANJI_KEPT',h);
for(const s of sel.selected){
 if(s.headwordRule==='KANA_HEADWORD_OD3'){assert.strictEqual(s.headword,s.kana);assert(!!s.alternateSpelling!==!!s.searchSpelling,s.headword);}
 else assert.strictEqual(s.alternateSpelling,null);
 if(s.headwordRule==='KANJI_KEPT'||s.searchSpelling)assert(s.headwordNote,s.headword);
}
const keys=new Set();for(const s of [...sel.selected,...sel.overflow]){const k=s.headword+'|'+s.kana;assert(!keys.has(k),k);keys.add(k);}

// AC-F24-002-04 .. 07: every draft passes the shared blocking checks against Master V000001–V004500, romaji has no
// kana, and drafts are AI-labelled and not learner-facing.
assert.strictEqual(checks.blocked,0,JSON.stringify(checks.results.filter(x=>x.blocked)));
assert(drafts.drafts.every((d,i,a)=>i===0||d.order>a[i-1].order),'drafted in selection order');
for(const d of drafts.drafts){
 assert(/^[a-z' -]+$/.test(d.romaji),d.headword);assert.strictEqual(d.romaji,draftsMod.romaji(d.kana));
 const k=hira(d.kana);assert(!master.some(e=>e.japanese===d.headword&&hira(e.kana)===k),'not a Master word: '+d.headword);
 assert(!/ として/.test(d.example.japanese),'として without a space: '+d.headword);
 assert(d.aiDrafted&&d.drafter.model==='claude-opus-5-5'&&d.draftSource==='V240_CLAUDE_DRAFT');
}
assert.strictEqual(drafts.learnerFacing,false);assert.strictEqual(sel.learnerFacing,false);assert.strictEqual(sel.promotionAllowed,false);

// F24-003 sheets: the shared pipeline with v2.20's extra draft columns.
const sheets=require('../web/data/v240-review-sheets.js');
assert.strictEqual(sheets.MAX_SHEETS,19);
assert.deepStrictEqual(sheets.COLUMNS.slice(14,17),['alternate_spelling','headword_note','level_reason']);
// Issued v2.40 sheets are never rewritten: each still matches the current drafts.
const fs=require('fs'),path=require('path'),parse=require('../web/data/v170-owner-ratification.js').parseCsv;
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');let issued=0;
for(const f of fs.readdirSync(dir).filter(f=>/^V240-REVIEW-SHEET-\d{3}\.csv$/.test(f))){
 const n=Number(f.slice(-7,-4)),t=parse(fs.readFileSync(path.join(dir,f),'utf8')),col=t[0].indexOf('snapshot');
 assert.deepStrictEqual(sheets.buildSheet(n).rows.map(x=>x.snapshot),t.slice(1).filter(x=>x.length>1).map(x=>x[col]),f);issued++;
}
console.log('v2.40 selection and drafts: '+sel.selectedCount+' selected ('+JSON.stringify(sel.levels)+'), '+sel.overflow.length+' overflow; '+drafts.draftedCount+' drafted, '+checks.blocked+' blocked; '+issued+' sheets issued; selection '+sha(sel.selected.map(s=>s.entryId)).slice(0,8));
