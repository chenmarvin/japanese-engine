'use strict';
// v2.60 F26-001: this check covers the pre-v2.60 outputs; ignoreKeigoDrill bypasses the accepted honorific drill table
// (v2.70 F27-001: ignoreBaseClass likewise bypasses the accepted verb-class table, AC-F27-001-03)
// (tests/v260-keigo.test.js pins the exclusions).
// v2.10 F21-002: detection of the N3 (provisional) patterns GP000037–GP000048 and the AC-F21-002-03/05 checks.
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const se=require('../web/sentence-engine.js'),g=require('../web/grammar-engine.js');
const M=require('../web/data/master-vocabulary.js').entries,limits=require('../web/data/v210-verb-limits.js').effective();
const web=path.join(__dirname,'..','web'),html=fs.readFileSync(path.join(web,'index.html'),'utf8');
const core=new Map();
for(const m of html.matchAll(/src="(data\/[^"?]*(?:examples|core-examples-coverage)[^"?]*\.js)/g))
 for(const s of require(path.join(web,m[1])).sentences||[])if(/^S\d{6}$/.test(s.id)&&s.id<='S003750')core.set(s.id,s.japanese); // Core Examples as at v2.10
assert.strictEqual(core.size,3750);
const n3=j=>se.detectGrammarPatterns(j,{includeV210:true}).map(p=>p.id).filter(id=>+id.slice(2)>=37);
// AC-F21-002-05: GP000001–036 detection over all Core Examples is unchanged (hash taken before v2.10 rules were added).
const h=crypto.createHash('sha256');for(const [id,j] of [...core].sort())h.update(id+':'+se.detectGrammarPatterns(j).map(p=>p.id).join(',')+'\n');
assert.strictEqual(h.digest('hex'),'31006bff09a7b71f37fc4ef3f25e78f43f74a931b161272c5d705cd22f543af6');
// Without includeV210 nothing N3 is reported; with it, the N5/N4 results are a prefix-preserving subset.
for(const j of core.values()){const a=se.detectGrammarPatterns(j).map(p=>p.id),b=se.detectGrammarPatterns(j,{includeV210:true}).map(p=>p.id);
 assert(a.every(id=>+id.slice(2)<=36));assert.deepStrictEqual(b.filter(id=>+id.slice(2)<=36),a);}
// Positive and negative boundaries per pattern.
const CASES={
 GP000037:[['お茶を飲むために湯を沸かします。','健康のために毎朝歩いています。'],['雨のために試合が中止になりました。','日本に住んでいるために日本語が上手です。']],
 GP000038:[['雨に降られました。','先生に名前を呼ばれます。','この教会は十五世紀に建てられました。','蚊に刺されて、腕がかゆいです。'],['この建物は大きな地震にも耐えられます。','午後五時以降は電話に出られません。','壁にもたれないでください。','秘密が友達にばれた。','七時に生まれました。','医者になれる。']],
 GP000039:[['暑い日は喉が渇くことがあります。','朝ごはんを食べないことがあります。'],['富士山に登ったことがあります。']],
 GP000040:[['パンが少し焦げてしまいました。','宿題を忘れちゃった。'],['ドアが閉まっています。','しまった！']],
 GP000041:[['人によって見方が違います。','大雨による被害が出ました。','結果は努力によります。'],['天気予報によると明日は雨です。','ニュースによれば事故があったそうです。']],
 GP000042:[['机の上に箱が置いてあります。','窓が開けてあります。'],['これはペンである。','きれいであります。']],
 GP000043:[['旅行の間、犬を預かりました。','寝ている間に雨が降りました。'],['間に合いました。','この間、駅で会いました。','いつの間にか雨がやんでいました。','駅と銀行の間にあります。','時間に遅れました。']],
 GP000044:[['水を買っておきました。','予定を書いておきます。'],['ちょっとくらい大丈夫です。','ておいしい。']],
 GP000045:[['野菜を食べるようにしています。','遅れないようにしましょう。'],['日本語が話せるようになりました。']],
 GP000046:[['来月引っ越すことになりました。'],['来月引っ越すことにしました。']],
 GP000047:[['雨が降りそうです。','彼は忙しそうです。','このケーキはおいしそうだ。','よさそうな店ですね。'],['雨が降るそうです。','明日は寒いそうです。','ごちそうさまでした。','かわいそうな犬。','そうですね。']],
 GP000048:[['日本語が話せるようになりました。','毎朝走るようになった。'],['野菜を食べるようにしています。']],
};
for(const [id,[pos,neg]] of Object.entries(CASES)){for(const j of pos)assert(n3(j).includes(id),id+' should match: '+j);for(const j of neg)assert(!n3(j).includes(id),id+' should not match: '+j);}
// Core Example detections, pinned (counts reviewed by hand 2026-12-07; every hit checked to be the pattern).
const counts={};for(const j of core.values())for(const id of n3(j))counts[id]=(counts[id]||0)+1;
assert.deepStrictEqual(counts,{GP000037:24,GP000038:32,GP000039:14,GP000040:12,GP000041:5,GP000042:4,GP000043:6,GP000044:6,GP000045:5,GP000046:5,GP000047:4,GP000048:3});
// AC-F21-002-03: every applicable Master word generates each generative pattern without error and with a kana reading;
// refusals are only owner-confirmed verb limits, そうだ adjective exclusions, or a potential the Conjugation Engine
// marks not applicable or restricted (ようになる).
const VARIANTS={GP000039:[null,'negative'],GP000045:[null,'negative'],GP000046:[null,'negative'],GP000048:[null,'negative','potential']};
for(const id of g.V210_IDS){const pos=id==='GP000047'?['V1','V2','V3','A-i','A-na']:['V1','V2','V3'];
 for(const v of M.filter(e=>pos.includes(e.pos)))for(const variant of VARIANTS[id]||[null]){
  let r;try{r=g.apply(v,id,{limits,variant,ignoreKeigoDrill:true,ignoreBaseClass:true});}catch(e){assert(/verb limit|not generated for|not applicable: CF010|restricted for/.test(e.message),id+' '+v.japanese+': '+e.message);continue;}
  assert(r.reading&&r.surface&&r.inputFormId,id+' '+v.japanese);}}
console.log('v2.10 grammar detection: 12 N3 rules opt-in; GP000001–036 detection unchanged over 3,750 Core Examples; '+Object.values(counts).reduce((a,b)=>a+b)+' N3 detections in Core Examples');
