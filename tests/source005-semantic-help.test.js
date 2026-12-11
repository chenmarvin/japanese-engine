const assert=require('assert');
const help=require('../web/help-topics.js');
const engine=require('../web/help-engine.js');
const sentence=require('../web/sentence-engine.js');

const cases=[
 ['S001232','HT000034','この景色の美しさは言葉では言い表せません。'],
 ['S001244','HT000033','財布がないことに気づいて、彼は青ざめました。'],
 ['S001246','HT000033','子どものころから、海外で働くことに憧れていました。'],
 ['S001264','HT000034','試合の後、二人の選手は笑顔で握手しました。'],
 ['S001378','HT000035','仕事は仕事だと割り切って、冷静に対応しました。'],
 ['S001395','HT000036','実際の結果は私たちの予想から大きくかけ離れていました。']
];

assert.strictEqual(help.topics.length,71+require('../web/data/v210-grammar-browser.js').topics.length+require('../web/data/v220-grammar-browser.js').topics.length+require('../web/data/v230-grammar-browser.js').topics.length); // v1.80 adds HT000064–HT000071; v2.10 adds accepted HT000072–HT000083; v2.20 adds accepted HT000084–HT000107
assert.deepStrictEqual(
 help.topics.slice(0,71).map(t=>t.id),
 Array.from({length:71},(_,i)=>'HT'+String(i+1).padStart(6,'0'))
);

for(const [id,helpId,ja] of cases){
 const topic=engine.getTopic(helpId);
 assert(topic,id+' Help topic missing');
 assert(topic.summaryZhTW && topic.summaryEn,id+' bilingual Help missing');
 assert(engine.search(topic.key).some(t=>t.id===helpId));
 assert(engine.search(topic.titleJa).some(t=>t.id===helpId));

 assert.deepStrictEqual(
  sentence.detectStructuralPatterns(ja).map(x=>x.id),[],
  id+' unexpected SP'
 );
 assert.deepStrictEqual(
  sentence.detectGrammarPatterns(ja).map(x=>x.id),[],
  id+' unexpected GP'
 );
 assert.deepStrictEqual(
  sentence.detectExpressions(ja).map(x=>x.id),[],
  id+' unexpected EP'
 );
}

for(const id of ['HT000033','HT000034','HT000035','HT000036']){
 const topic=help.getById(id);
 assert(topic.examples.length>=2,id+' examples missing');
 assert.deepStrictEqual(topic.cfRefs,[]);
 assert.deepStrictEqual(topic.gpRefs,[]);
 assert.deepStrictEqual(topic.spRefs,[]);
 assert.deepStrictEqual(topic.epRefs,[]);
}

for(const [q,id] of [
 ['気づく','HT000033'],
 ['憧れる','HT000033'],
 ['笑顔で','HT000034'],
 ['言葉では','HT000034'],
 ['割り切る','HT000035'],
 ['かけ離れる','HT000036']
]){
 assert(engine.search(q).some(t=>t.id===id),'Help search: '+q);
}

console.log('PASS: Source005 six semantic-review cases map to four bilingual Help topics; controlled zero-match boundaries preserved');
