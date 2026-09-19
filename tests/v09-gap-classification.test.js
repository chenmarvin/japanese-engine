const assert=require('assert'),engine=require('../web/sentence-engine.js');
const batches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js'),require('../web/data/n5-batch007-examples.js'),require('../web/data/n5-batch008-examples.js'),require('../web/data/n5-batch009-examples.js'),require('../web/data/n5-batch010-examples.js'),require('../web/data/n5-batch011-examples.js'),require('../web/data/n5-batch012-examples.js'),require('../web/data/n5-batch013-examples.js'),require('../web/data/n5-batch014-examples.js'),require('../web/data/n5-batch015-examples.js'),require('../web/data/n5-batch016-examples.js'),require('../web/data/n5-batch017-examples.js'),require('../web/data/n5-batch018-examples.js'),require('../web/data/n5-batch019-examples.js'),require('../web/data/n5-batch020-examples.js'),require('../web/data/n5-batch021-examples.js'),require('../web/data/n5-batch022-examples.js'),require('../web/data/n5-batch023-examples.js'),require('../web/data/n5-batch024-examples.js'),require('../web/data/n5-batch025-examples.js')];
const rows=batches.flatMap(b=>b.sentences).map(s=>({id:s.id,japanese:s.japanese,sp:engine.detectStructuralPatterns(s.japanese).map(x=>x.id),gp:engine.detectGrammarPatterns(s.japanese).map(x=>x.id),ep:engine.detectExpressions(s.japanese).map(x=>x.id)}));
const gaps=rows.filter(x=>!x.sp.length&&!x.gp.length&&!x.ep.length);
const classification=Object.freeze({
 S000230:{kind:'intentional-lexical',reason:'directional adverbial 左へ with 曲がる is not the controlled destination-motion SP000004'},
 S000232:{kind:'intentional-lexical',reason:'temporal adverb 今 is not a に-marked time relation'},
 S000246:{kind:'intentional-lexical',reason:'weather event clause has no current controlled structural relation'},
 S000276:{kind:'intentional-lexical',reason:'copular 一緒です must not be misclassified as companion+verb SP000006'},
 S000280:{kind:'intentional-lexical',reason:'きっと is lexical adverb content and its と must not be treated as a particle'},
 S000325:{kind:'review-capability',reason:'二日休む uses an unmarked duration expression requiring duration-pattern review'},
 S000335:{kind:'intentional-lexical',reason:'bare nominal predicate 風邪です has no explicit topic relation'},
 S000337:{kind:'review-capability',reason:'来月結婚する uses an unmarked temporal expression requiring temporal-adverbial review'},
 S000461:{kind:'review-capability',reason:'日曜日は休む uses は-marked temporal topic requiring temporal-topic review'},
 S000467:{kind:'intentional-lexical',reason:'ゆっくり is an adverb modifying a verb without a controlled particle relation'},
 S000469:{kind:'intentional-lexical',reason:'全部 is an adverbial/quantificational modifier without a controlled particle relation'},
 S000519:{kind:'review-capability',reason:'いつ日本へ行きますか is an interrogative destination-motion clause; current SP000004 recognizes declarative motion endings but not the question ending か.'},
 S000523:{kind:'intentional-lexical',reason:'ええ is a response/discourse expression preceding a bare nominal predicate; no current controlled EP covers affirmative response ええ.'},
 S000549:{kind:'review-capability',reason:'水をください is a polite request with an を-marked requested object; current controlled patterns do not yet model noun-object + ください as a request construction.'},
 S000552:{kind:'intentional-lexical',reason:'明日は曇ります is a weather-event clause with a は-marked temporal topic and no current controlled structural relation; it parallels existing simple weather-event coverage gaps rather than justifying a new pattern.'},
 S000564:{kind:'review-capability',reason:'さあ、行きましょう begins with the discourse interjection さあ and uses a volitional invitation; current controlled EP inventory does not yet model さあ as a standalone discourse marker, so capability review is required rather than inventing coverage.'},
 S000584:{kind:'intentional-lexical',reason:'誰かいますか is a bare existential question with an indefinite pronoun subject and no currently controlled particle relation or productive grammar construction.'},
 S000585:{kind:'intentional-lexical',reason:'だんだん寒くなります uses the lexical adverb だんだん with an adjective change-of-state expression; the adverb itself does not justify a new controlled pattern.'},
 S000590:{kind:'intentional-lexical',reason:'ちょうど九時です is a bare nominal predicate modified by the lexical adverb ちょうど; no current controlled structural relation applies.'},
 S000592:{kind:'review-capability',reason:'午後、出かける uses an unmarked temporal adverbial before a verb, parallel to the existing unmarked-time capability question represented by S000337.'},
 S000594:{kind:'review-capability',reason:'では、始めます uses sentence-initial では as a discourse transition; current controlled EP inventory does not model this standalone transition use.'},
 S000596:{kind:'review-capability',reason:'どうして休みますか is a reason interrogative clause; current controlled inventory does not model interrogative adverb どうして plus question-final か as a productive question family.'}
});
assert.strictEqual(rows.length,600,'classification audit must preserve the full current denominator');
assert.deepStrictEqual(Object.keys(classification),gaps.map(x=>x.id),'classification must cover exactly every current analytical gap, without skipping or inventing IDs');
assert.strictEqual(Object.values(classification).filter(x=>x.kind==='intentional-lexical').length,13);
assert.strictEqual(Object.values(classification).filter(x=>x.kind==='review-capability').length,9);
for(const [id,x] of Object.entries(classification)){assert(x.reason&&x.reason.length>20,`${id} requires an explicit linguistic rationale`);}
console.log('PASS: all 22/22 current analytical gaps explicitly classified; intentional-lexical=13; review-capability=9; denominator=600/600');
