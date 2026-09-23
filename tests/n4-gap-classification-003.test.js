const assert=require('assert'),engine=require('../web/sentence-engine.js'),sp=require('../web/sentence-patterns.js'),gp=require('../web/grammar-patterns.js'),ep=require('../web/expression-patterns.js');
const batches=[require('../web/data/n4-batch003-examples-reviewed-001.js'),require('../web/data/n4-batch003-examples-reviewed-002.js'),require('../web/data/n4-batch003-examples-reviewed-003.js'),require('../web/data/n4-batch003-examples-reviewed-004.js')],byId=new Map(batches.flatMap(x=>x.sentences).map(s=>[s.id,s]));
const classification=Object.freeze({
S001011:{kind:'existing-pattern-detector-gap',target:'SP000011',reason:'教室に marks the location/endpoint associated with 残る; this belongs to the existing に-target/stay architecture rather than a new grammar construction.'},
S001042:{kind:'existing-pattern-detector-gap',target:'SP000011',reason:'友達に会う is an explicitly documented SP000011 target relation; the detector misses it because 会う is not covered in this inflected surface.'},
S001045:{kind:'intentional-lexical-construction',target:null,reason:'音がする plus びっくりする is a lexical predicate and clause sequence; one example does not justify a new controlled productive pattern.'},
S001060:{kind:'existing-pattern-detector-gap',target:'SP000011',reason:'駅に止まる is already documented by SP000011 as a に-marked endpoint; the detector misses the embedded topic/限定 form.'},
S001071:{kind:'intentional-lexical-construction',target:null,reason:'まだ＋よく＋分からない is lexical/aspectual here and is not the narrower GP000009 まだ～ていません construction.'},
S001090:{kind:'productive-grammar-candidate',target:'GP000022',reason:'急げば～ is the productive conditional ～ば construction; retain as a candidate pending broader corpus evidence before assigning a stable GP ID.'},
S001115:{kind:'expression-candidate',target:null,reason:'もちろん functions as a discourse stance/adverbial expression; retain as an EP candidate pending repeated corpus evidence.'},
S001129:{kind:'productive-grammar-candidate',target:'GP000023',reason:'止んだら～ is the productive conditional ～たら construction; retain as a candidate pending broader corpus evidence before assigning a stable GP ID.'},
S001147:{kind:'intentional-lexical-construction',target:null,reason:'よろしいですか is a polite lexical predicate/question and does not by itself require a new GP, SP, or EP.'},
S001170:{kind:'existing-pattern-detector-gap',target:'SP000004',reason:'スーパーへ寄る expresses movement toward a destination; evaluate extending the existing destination-motion detector rather than creating a new stable pattern.'}
});
const remediated=new Set(['S001011','S001042','S001060','S001170','S001090','S001129']),currentGaps=[];for(const [id,x] of Object.entries(classification)){const s=byId.get(id);assert(s,id+' must exist');const hits=[...engine.detectStructuralPatterns(s.japanese),...engine.detectGrammarPatterns(s.japanese),...engine.detectExpressions(s.japanese)];if(remediated.has(id)){assert(hits.some(h=>h.id===x.target),id+' must resolve through its classified existing pattern '+x.target);}else{assert.strictEqual(hits.length,0,id+' classification is only valid while the sentence remains uncovered');currentGaps.push(id);}assert(x.reason.length>40,id+' requires explicit rationale');}
assert.deepStrictEqual(currentGaps,['S001045','S001071','S001115','S001147']);
assert.strictEqual(currentGaps.length,4,'post-promotion analytical gap baseline must remain exactly four examples');assert.deepStrictEqual({sp:sp.patterns.length,gp:gp.patterns.length,ep:ep.patterns.length},{sp:22,gp:23,ep:9});
const kinds=Object.values(classification).reduce((a,x)=>(a[x.kind]=(a[x.kind]||0)+1,a),{});
assert.deepStrictEqual(kinds,{'existing-pattern-detector-gap':4,'intentional-lexical-construction':3,'productive-grammar-candidate':2,'expression-candidate':1});
console.log('PASS: v0.35 final-N4 gap classification retained with 4 detector gaps remediated and 4 analytical gaps remaining; '+Object.entries(kinds).map(([k,v])=>k+'='+v).join(', ')+'; GP000022/GP000023 promoted; no SP/EP IDs added');
for(const [id,x] of Object.entries(classification))console.log(id+'\t'+x.kind+'\t'+(x.target||'-')+'\t'+byId.get(id).japanese);
