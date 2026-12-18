'use strict';
// v2.30 F23-001: the 20 deferred N3 (provisional) patterns GP000049–GP000068 in the registry, and their opt-in detection
// rules with near-miss tests (AC-F23-001-01..05; OD-5).
const assert=require('assert'),crypto=require('crypto');
const gp=require('../web/grammar-patterns.js'),se=require('../web/sentence-engine.js');
const sel=require('../web/data/v210-grammar-selection.js'),inv=require('../web/data/v210-grammar-inventory.js').prepare();
// AC-01: GP000049 onward are the owner's NOT NOW candidates in inventory rank order; GP000001–048 are unchanged.
const deferred=[...sel.latest().values()].filter(d=>d.decision==='NOT NOW').map(d=>inv.candidates.find(c=>c.key===d.candidateKey)).sort((a,b)=>a.rank-b.rank);
assert.strictEqual(deferred.length,20);
const v230=gp.patterns.slice(48);
assert.deepStrictEqual(v230.map(p=>p.key),deferred.map(c=>c.key));
assert.deepStrictEqual(v230.map(p=>p.id),Array.from({length:20},(_,i)=>'GP'+String(49+i).padStart(6,'0')));
assert.strictEqual(gp.patterns.length,68);
for(const p of v230){assert.strictEqual(p.jlpt,'N3');assert.strictEqual(p.curriculumLevel,'N3-provisional');assert.strictEqual(p.generation,['saseteKudasai','zuNi','taBakari','teHoshii','tokoroDa','uchiNi','baHodo','tabiNi','saichuuNi'].includes(p.key)||require('../web/grammar-engine.js').V280_IDS.includes(p.id)||require('../web/grammar-engine.js').V290_IDS.includes(p.id)||require('../web/grammar-engine.js').V300_IDS.includes(p.id)?'generative':'detection-only');assert(p.labelZhTW&&p.labelEn&&p.patternJa);}
// v2.80 F28-004 changes only the generation field of GP000041/042 (detection-only → generative); the pin is unchanged.
// v2.90 F29-002 does the same for GP000043.
const V280G=[...require('../web/grammar-engine.js').V280_IDS,...require('../web/grammar-engine.js').V290_IDS],asBefore=gp.patterns.slice(0,48).map(p=>V280G.includes(p.id)?(assert.strictEqual(p.generation,'generative',p.id),{...p,generation:'detection-only'}):p);
assert.strictEqual(crypto.createHash('sha256').update(JSON.stringify(asBefore)).digest('hex'),'322307fcf672ee87e2a4f4118f50c32fdc09233497e5857a6cc4e81d5fe7f3dc','GP000001–048 registry unchanged');
// AC-02: owner-corrected forms (V210-GRAMMAR-SELECTION-SHEET-001).
assert(gp.getByKey('zuNi').patternJa.includes('せずに')&&gp.getByKey('zuNi').patternJa.includes('来ずに'));
assert(gp.getByKey('souDaHearsay').patternJa.includes('Nだ／A-naだ'));
assert(gp.getByKey('youDa').patternJa.includes('Nの＋ようだ')&&gp.getByKey('youDa').patternJa.includes('みたいだ'));
assert(gp.getByKey('baHodo').patternJa.includes('高ければ高いほど')&&gp.getByKey('baHodo').patternJa.includes('静かなら静かなほど'));
assert(gp.getByKey('uchiNi').patternJa.startsWith('Vる／Vている／Vない／A-i／A-na＋な／Nの'));
assert(/not an obligation/.test(gp.getByKey('hazuDa').labelEn)&&gp.getByKey('hazuDa').labelZhTW.includes('理應'));
// AC-03: opt-in; GP000001–048 detection over S000001–S004500 is unchanged (hash taken before the v2.30 rules).
const core=require('../web/data/grammar-review-pipeline.js').coreSentences('S004500');assert.strictEqual(core.size,4500);
const h=crypto.createHash('sha256');for(const [id,j] of [...core].sort())h.update(id+':'+se.detectGrammarPatterns(j,{includeV210:true}).map(p=>p.id).join(',')+'\n');
assert.strictEqual(h.digest('hex'),'942c094044f52b0616746028e6adbf8b5990f9848900a84afaab5b535263b014','GP000001–048 detection unchanged');
const d=j=>se.detectGrammarPatterns(j,{includeV230:true}).map(p=>p.id).filter(id=>id>='GP000049');
assert.deepStrictEqual(se.detectGrammarPatterns('雨が降るそうです。').map(p=>p.id).filter(id=>id>='GP000049'),[],'not detected without the option');
// AC-04: positives and near misses, per pattern.
const cases={
 GP000049:[['この本を読ませてください。','話させてください。','映画の感想を聞かせてください。'],['写真を見せてください。','結果を知らせてください。','時間を合わせてください。']],
 GP000050:[['雨が降るようだ。','彼は行くようだ。','天使のようです。','子どもみたいだ。','彼は疲れているみたいです。'],['このような本','ケーキを食べてみたい。','コーラが飲みたいです。','大学院に進みたいです。','旅行を楽しみたい。','忘れないようにします。']],
 GP000051:[['明日は雨が降るそうです。','元気だそうだ。','高いそうです。','なりたいそうです。'],['雨が降りそうです。','猫がいそうだ。','かわいそうです。','おいしそうです。']],
 GP000052:[['朝ご飯を食べずに出かけた。','勉強せずに寝た。'],['来るはずになっている。']],
 GP000053:[['天気予報によると、雨です。','話によれば、本当らしい。'],['場所によって違う。']],
 GP000054:[['私にとって大切です。'],['本を手に取って読む。']],
 GP000055:[['先生のおかげで合格した。'],['おかげさまで元気です。']],
 GP000056:[['彼はもう着いたはずだ。','静かなはずです。','荷物は今日届くはずです。'],['恥ずかしい。','はずかしいです。','ボタンがはずれた。']],
 GP000057:[['彼は来ないらしい。','明日は寒いらしい。'],['新しい本','男らしい人','あたらしいかばん','かわいらしい花']],
 GP000058:[['若いうちに勉強しなさい。','書くうちに上手になった。','暗くならないうちに帰ろう。','使っているうちに慣れた。'],['うちに帰ります。','そのうちに分かる。','私のうちに来てください。']],
 GP000059:[['年齢とともに変わる。','家族と共に暮らす。'],['友達と遊ぶ。']],
 GP000060:[['学生に対して優しい。','質問に対する答え'],['対話が大切だ。']],
 GP000061:[['今来たばかりです。','読んだばかりの本'],['遊んでばかりいる。','肉ばかり食べる。']],
 GP000062:[['高ければ高いほどいい。','読めば読むほど面白い。','静かなら静かなほどいい。'],['行けば分かるほどではない。']],
 GP000063:[['手伝ってほしい。','早く来てほしかった。'],['水がほしい。']],
 GP000064:[['今出かけるところです。','ご飯を食べているところだ。','今帰ったところです。','今から行くところです。'],['もう少しで遅れるところだった。','ところで、元気？','静かなところです。']],
 GP000065:[['嫌いなわけではない。','全部分かるわけじゃありません。'],['わけが分からない。']],
 GP000066:[['雨のせいで遅れた。','寝坊したせいで遅刻した。','彼が遊ぶせいで眠れない。'],['せんせいです。','性格がいい。']],
 GP000067:[['会うたびに話す。','旅行のたびにお土産を買う。'],['旅に出る。']],
 GP000068:[['食事の最中に電話が鳴った。','話しているさいちゅうに寝た。'],['最中を食べた。']],
};
for(const [id,[pos,neg]] of Object.entries(cases)){
 for(const j of pos)assert(d(j).includes(id),id+' should detect: '+j);
 for(const j of neg)assert(!d(j).includes(id),id+' should not detect: '+j);}
// Owner OD-5 / AC-05: the Core Example detections are listed for the grammar sheet; every rule is precise on them.
const hits={};for(const [id,j] of core)for(const p of d(j))(hits[p]=hits[p]||[]).push(id);
assert.deepStrictEqual(Object.fromEntries(Object.entries(hits).map(([k,v])=>[k,v.length]).sort()),{GP000049:2,GP000050:3,GP000051:7,GP000052:4,GP000053:2,GP000054:3,GP000055:2,GP000056:1,GP000058:1,GP000059:1,GP000060:1,GP000063:1});
console.log('v2.30 grammar detection: GP000049–068 in the registry (owner rank order), 20 opt-in rules, '+Object.values(cases).reduce((n,[p,q])=>n+p.length+q.length,0)+' positive/near-miss cases; GP000001–048 detection unchanged over 4,500 Core Examples');
