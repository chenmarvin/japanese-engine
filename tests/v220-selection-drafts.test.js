'use strict';
// v2.20 F22-002: selection and complete-entry drafts (AC-F22-002-01 .. 08); review sheet columns (F22-003);
// shared code unchanged for v1.90 and v2.00 (AC-F22-007-02).
const assert=require('assert'),fs=require('fs'),path=require('path');
const selMod=require('../web/data/v220-selection.js'),sel=selMod.prepare();
const cand=require('../web/data/v220-candidates.js').prepare();
const draftsMod=require('../web/data/v220-drafts.js'),drafts=draftsMod.prepare(),checks=draftsMod.checks();
const master=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003750');
const hira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));

// AC-01: deterministic selection over a contiguous prefix of the F22-001 order, with overflow and evidence.
assert.strictEqual(sel.selectedCount,750);assert.strictEqual(sel.remaining,0);
assert.strictEqual(sel.judgedCount,1400);
assert.deepStrictEqual(sel.levels,{N3:665,N4:72,N5:13});
assert.deepStrictEqual(sel.origins,{BAND49:340,ICHI1_RANKED:410});
assert.strictEqual(sel.overflow.length,110,'ranked overflow list for replacements');
assert(sel.selected.every((s,i)=>s.order===i+1));
const ordersOf=xs=>xs.map(s=>s.candidateOrder);
for(const xs of [sel.selected,sel.overflow])assert.deepStrictEqual(ordersOf(xs),[...ordersOf(xs)].sort((a,b)=>a-b));
assert(sel.overflow[0].candidateOrder>sel.lastSelectedCandidate);
for(const s of sel.selected){
 assert(/^N[345]$/.test(s.proposedLevel));assert(s.levelReason&&/Claude judgement/.test(s.levelReason),s.headword);
 assert(s.aiJudgement);assert(/ichi1/.test(s.levelReason));
}
delete require.cache[require.resolve('../web/data/v220-selection.js')];
assert.deepStrictEqual(require('../web/data/v220-selection.js').prepare().selected.map(s=>s.entryId),sel.selected.map(s=>s.entryId),'reproducible');
// AC-F22-001-04: the v2.10 study codes are reused as drafts; 21 change: 17 X codes under the v2.20 headword rule and
// 4 verb-derived nouns of Master verbs (眠り, 叫び, 連れ, 借り) from the Master screen.
assert.strictEqual(sel.studyReused,598);assert.strictEqual(sel.studyChanged,21);

// AC-02 (OD-3): uk entries take their kana headword; the kanji spelling is an alternate spelling. Exceptions are listed
// with a reason; the headword–kana pair matches Source006 directly or by JMdict entry and reading.
assert.deepStrictEqual(sel.headwordRules,{SOURCE006:722,KANA_HEADWORD_OD3:22,KANJI_KEPT:4,SOURCE_SPELLING_REPLACED:2});
const by=h=>sel.selected.find(s=>s.headword===h);
assert.deepStrictEqual([by('カタログ').alternateSpelling,by('くり').alternateSpelling],['型録','栗']);
// Rare ateji after the issued sheets are search-only, by the owner's rule on 型録/混凝土/護謨.
assert.deepStrictEqual(['ジーパン','ドル','バケツ','ページ','ボタン','マッチ','メートル'].map(h=>[by(h).alternateSpelling,by(h).searchSpelling]),
 [[null,'Ｇパン'],[null,'弗'],[null,'馬穴'],[null,'頁'],[null,'釦'],[null,'燐寸'],[null,'米']]);
assert.strictEqual(by('目').headwordRule,'KANJI_KEPT');assert(by('目').headwordNote);
assert.deepStrictEqual([by('虹').sourceSpelling,by('アウト').sourceSpelling],['霓','ＯＵＴ']);
for(const s of sel.selected){
 if(s.headwordRule==='KANA_HEADWORD_OD3'){assert.strictEqual(s.headword,s.kana);assert(!!s.alternateSpelling!==!!s.searchSpelling);}
 else assert.strictEqual(s.alternateSpelling,null);
}

// AC-03: romaji convention — katakana read as hiragana, ー repeats the vowel, small vowels form one syllable.
const r=draftsMod.romaji;
assert.deepStrictEqual(['カード','メートル','アルファベット','パーティー','フォーク','ウェブ','チェック','ティッシュ','きっぷ'].map(r),
 ['kaado','meetoru','arufabetto','paatii','fooku','webu','chekku','tisshu','kippu']);
const v200=require('../web/data/v200-drafts.js');
for(const d of v200.prepare().drafts)assert.strictEqual(r(d.kana),v200.romaji(d.kana),'equals v2.00 romaji without small vowels: '+d.kana);
for(const d of drafts.drafts)assert.strictEqual(d.romaji,r(d.kana));

// AC-04/05/06: every draft passes the shared blocking checks (conjugation, example kana, example uses the word,
// translations); same-kana Master words are flagged for the owner, readings compared as hiragana.
assert(drafts.draftedCount>=240);
assert.strictEqual(checks.blocked,0,JSON.stringify(checks.results.filter(x=>x.blocked)));
assert(drafts.drafts.every((d,i)=>d.order===i+1),'drafted in selection order');
for(const d of drafts.drafts){
 const k=hira(d.kana);
 assert(!master.some(e=>e.japanese===d.headword&&hira(e.kana)===k),'not a Master word: '+d.headword);
 const res=checks.results.find(x=>x.order===d.order),same=master.filter(e=>hira(e.kana)===k).map(e=>e.id);
 assert.deepStrictEqual(res.info.sameKanaMaster||[],same,d.headword);
}
const keys=new Set();for(const s of [...sel.selected,...sel.overflow]){const k=s.headword+'|'+s.kana;assert(!keys.has(k),k);keys.add(k);}

// AC-07: every skipped candidate before the last selected one has a v1.90 reason code.
const skippedBefore=sel.skipped.filter(s=>s.beforeLastSelected);
assert.strictEqual(skippedBefore.length+sel.selectedCount,sel.lastSelectedCandidate);
assert(sel.skipped.every(s=>selMod.REASONS[s.code]&&s.reason===selMod.REASONS[s.code]));
// Verb-derived nouns of Master verbs are C and variants of Master words are M (screen 2026-12-10).
const code=h=>sel.skipped.find(s=>s.headword===h).code;
assert.deepStrictEqual(['眠り','乗り換え','出迎え','柔らか','ご馳走様'].map(code),['C','C','C','M','M']);

// AC-08: AI-drafted, not learner-facing.
assert(drafts.drafts.every(d=>d.aiDrafted&&d.drafter.model==='claude-opus-5-5'&&d.draftSource==='V220_CLAUDE_DRAFT'));
assert.strictEqual(drafts.learnerFacing,false);assert.strictEqual(sel.learnerFacing,false);assert.strictEqual(sel.promotionAllowed,false);

// F22-003 sheets: the shared pipeline with three extra draft columns.
const sheets=require('../web/data/v220-review-sheets.js'),pipeline=require('../web/data/entry-review-pipeline.js');
assert.strictEqual(sheets.MAX_SHEETS,19);
assert.deepStrictEqual(sheets.COLUMNS.slice(14,17),['alternate_spelling','headword_note','level_reason']);
assert.deepStrictEqual(sheets.DRAFT_COLUMNS.slice(-3),['alternate_spelling','headword_note','level_reason']);
const s1=sheets.buildSheet(1);assert.strictEqual(s1.rows.length,40);
const csv=sheets.toCsv(s1),filled=csv.replace(/\r?\n/g,'\n').split('\n').map((l,i)=>i===1?l.replace(/,,$/,',ACCEPT,'):l).join('\n');
const imp=sheets.importSheet(filled,{reviewDate:'2026-12-10',store:{schema:sheets.SCHEMA,decisions:[]}});
assert.strictEqual(imp.entries.length,1);assert.strictEqual(imp.pending,39);
assert.throws(()=>sheets.importSheet(csv.replace('Claude judgement','Owner judgement'),{reviewDate:'2026-12-10',store:{schema:sheets.SCHEMA,decisions:[]}}),/edited|changed/);
// v1.90 and v2.00 sheets keep their columns, and snapshots equal those on the issued sheets.
for(const [mod,file] of [['v200-review-sheets.js','V200-REVIEW-SHEET-001.csv'],['v190-review-sheets.js','V190-REVIEW-SHEET-001.csv']]){
 const m=require('../web/data/'+mod);assert.deepStrictEqual(m.COLUMNS,pipeline.COLUMNS);
 const issued=require('../web/data/v170-owner-ratification.js').parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets',file),'utf8'));
 const col=issued[0].indexOf('snapshot');
 assert.deepStrictEqual(m.buildSheet(1).rows.map(x=>x.snapshot),issued.slice(1).filter(x=>x.length>1).map(x=>x[col]),file);
}
// Issued v2.20 sheets are never rewritten: each still matches the current drafts.
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');
for(const f of fs.readdirSync(dir).filter(f=>/^V220-REVIEW-SHEET-\d{3}\.csv$/.test(f))){
 const n=Number(f.slice(-7,-4)),t=require('../web/data/v170-owner-ratification.js').parseCsv(fs.readFileSync(path.join(dir,f),'utf8'));
 const col=t[0].indexOf('snapshot');
 assert.deepStrictEqual(sheets.buildSheet(n).rows.map(x=>x.snapshot),t.slice(1).filter(x=>x.length>1).map(x=>x[col]),f);
}
console.log('v2.20 selection and drafts: '+sel.selectedCount+' selected ('+JSON.stringify(sel.levels)+'), '+sel.overflow.length+' overflow; '+drafts.draftedCount+' drafted, '+checks.blocked+' blocked');
