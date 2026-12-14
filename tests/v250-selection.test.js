'use strict';
// v2.50 F25-005: candidate continuation (AC-F25-005-01 / 03 / 06) and the draft-check irregular classes (F25-002).
const assert=require('assert'),crypto=require('crypto');
const selMod=require('../web/data/v250-selection.js'),sel=selMod.prepare();
const cand=require('../web/data/v220-candidates.js').prepare(),v240=require('../web/data/v240-selection.js').prepare();
const master=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V005250');
const sha=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');

// AC-F25-005-01: the v2.20 order and the v2.40 selection are reused unchanged.
assert.strictEqual(cand.candidates.length,4289);
assert.strictEqual(cand.sourceRecordsSha256,'ca60f1074294f91dd90cfebba7b799af3db4fbd825a0ee245f6fa0c5036473ea');
assert.strictEqual(v240.selectedCount,750);assert.strictEqual(v240.overflow.length,84);assert.strictEqual(v240.lastJudged,2880);

// The 5 recorded verbs first (OD-3 (a)), each a v2.40 X judgement; then the 84 overflow picks in order; then fresh picks.
assert.deepStrictEqual(sel.selected.slice(0,5).map(s=>s.headword),['連れて行く','連れてくる','やってくる','なさる','恋する']);
assert(sel.selected.slice(0,5).every(s=>s.recordedFromV240&&!s.carriedFromV240));
for(const s of sel.selected.slice(0,5))assert.strictEqual(v240.skipped.find(k=>k.entryId===s.entryId).code,'X');
assert.strictEqual(sel.carriedCount,84);
assert.deepStrictEqual(sel.selected.slice(5,89).map(s=>s.entryId),v240.overflow.map(o=>o.entryId));
assert(sel.selected.slice(5,89).every(s=>s.carriedFromV240));assert(sel.selected.slice(89).every(s=>!s.carriedFromV240&&!s.recordedFromV240));
const spellings=new Set(master.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
for(const s of sel.selected)assert(!spellings.has(s.headword)&&!spellings.has(s.sourceSpelling),'in Master: '+s.headword);

// Judgements: a contiguous run from candidate 2,881 to the end of the pool.
assert.strictEqual(sel.firstJudged,2881);assert.strictEqual(sel.lastJudged,4289);assert.strictEqual(sel.judgedCount,1409);
assert.strictEqual(sel.freshCount,401);
assert.deepStrictEqual(sel.skipCounts,{H:887,J:7,M:45,X:49,N:8,C:6,D:4,P:2});
assert(sel.skipped.every(s=>selMod.REASONS[s.code]&&s.reason===selMod.REASONS[s.code]));
// AC-F25-005-06: the pool cannot supply OD-1's 500; the shortfall is reported, the bar is not lowered.
assert.strictEqual(sel.target,500);assert.strictEqual(sel.selectedCount,490);assert.strictEqual(sel.shortfall,10);
assert(sel.poolExhausted);assert.strictEqual(sel.overflow.length,0);
assert.deepStrictEqual(sel.levels,{N4:48,N3:436,N5:6});
assert.deepStrictEqual(sel.origins,{BAND49:303,ICHI1_RANKED:187});
assert(sel.selected.every((s,i)=>s.order===i+1));
for(const s of sel.selected){assert(/^N[345]$/.test(s.proposedLevel));assert(/Claude judgement/.test(s.levelReason),s.headword);}
assert.strictEqual(sha(sel.selected.map(x=>[x.entryId,x.headword,x.kana,x.proposedLevel])),'852936f8961831b9fcfa7bd020ab5dbb980f32bd7bb1a1c361281cb950c37a00');
delete require.cache[require.resolve('../web/data/v250-selection.js')];
assert.deepStrictEqual(require('../web/data/v250-selection.js').prepare().selected.map(s=>s.entryId),sel.selected.map(s=>s.entryId),'reproducible');
// Screen decisions recorded in the module.
const code=h=>sel.skipped.find(s=>s.headword===h).code;
assert.deepStrictEqual(['辞める','有難う','お休み','お医者さん','止まる'].map(code),['M','M','M','M','M']);
assert.deepStrictEqual(['最中','度','所為','違いない','込む','豚カツ','損する','得する'].map(code),['X','X','X','X','X','X','X','X']);

// AC-F25-005-03 (OD-6): uk picks take the kana headword; exceptions with a reason; rare kanji search-only.
const by=h=>sel.selected.find(s=>s.headword===h);
assert.deepStrictEqual(sel.headwordRules,{SOURCE006:349,KANA_HEADWORD_OD3:130,KANJI_KEPT:10,SOURCE_SPELLING_REPLACED:1});
assert.deepStrictEqual([by('落とし物').headwordRule,by('落とし物').searchSpelling],['SOURCE_SPELLING_REPLACED','落し物']);
for(const h of ['蜘蛛','海苔','剥く','点く','物','品'])assert.strictEqual(by(h).headwordRule,'KANJI_KEPT',h);
assert.deepStrictEqual(['やってくる','もったいない'].map(h=>by(h).alternateSpelling),['やって来る','勿体ない']);
assert.deepStrictEqual(['でたらめ','なさる','にきび','とにかく'].map(h=>[by(h).alternateSpelling,by(h).searchSpelling]),
 [[null,'出鱈目'],[null,'為さる'],[null,'面皰'],[null,'兎に角']]);
for(const s of sel.selected){
 if(s.headwordRule==='KANA_HEADWORD_OD3'){assert.strictEqual(s.headword,s.kana);assert(!!s.alternateSpelling!==!!s.searchSpelling,s.headword);}
 else if(!s.carriedFromV240)assert.strictEqual(s.alternateSpelling,null);
 if(s.headwordRule==='KANJI_KEPT'||s.searchSpelling)assert(s.headwordNote,s.headword);
}
const keys=new Set();for(const s of sel.selected){const k=s.headword+'|'+s.kana;assert(!keys.has(k),k);keys.add(k);}
assert.strictEqual(sel.learnerFacing,false);assert.strictEqual(sel.promotionAllowed,false);

// F25-002: the draft checks accept the verb classes the engine now handles, and still flag others.
const dc=require('../web/data/v190-draft-checks.js');
const d=(h,k,pos,jpos)=>({entryId:'T'+h,headword:h,kana:k,romaji:'x',pos,meanings:{en:'x','zh-TW':'x'},
 example:{japanese:h+'。',kana:k+'。',en:'x','zh-TW':'x'}});
const flags=(h,k,pos,jpos)=>dc.check([d(h,k,pos)],{foldKana:true,master:[],selection:{selected:[{entryId:'T'+h,pos:jpos}]}}).results[0].flags;
for(const [h,k,p,j] of [['連れて行く','つれていく','V1','v5k-s'],['連れてくる','つれてくる','V3','vk'],['なさる','なさる','V1','v5aru'],['恋する','こいする','V3','vs-i']])
 assert(!flags(h,k,p,[j]).includes('IRREGULAR_VERB_UNHANDLED'),h);
// v2.60 F26-005 handles 損する (vs-i) and 得する (vs-s); 愛する (vs-s) is still not on the list, so it is still flagged.
assert(flags('愛する','あいする','V3',['vs-s']).includes('IRREGULAR_VERB_UNHANDLED'));
console.log('v2.50 selection: ok');
