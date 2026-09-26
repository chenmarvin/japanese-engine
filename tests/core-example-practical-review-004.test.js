const assert=require('assert');

const batches=[10,11,12,13].map(n=>
  require(
    `../web/data/n5-batch${String(n).padStart(3,'0')}-examples.js`
  )
);

const sentences=batches
  .flatMap(x=>x.sentences)
  .filter(x=>{
    const n=Number(x.id.slice(1));
    return n>=301 && n<=400;
  });

const links=batches
  .flatMap(x=>x.links)
  .filter(x=>{
    const n=Number(x.sentenceId.slice(1));
    return n>=301 && n<=400;
  });

assert.strictEqual(sentences.length,100);
assert.strictEqual(links.length,100);

const S=new Map(sentences.map(x=>[x.id,x]));
const L=new Map(links.map(x=>[x.sentenceId,x]));

const sentenceIds=new Set();
const vocabularyIds=new Set();

for(let n=301;n<=400;n++){
  const sid=`S${String(n).padStart(6,'0')}`;
  const vid=`V${String(n).padStart(6,'0')}`;

  const s=S.get(sid);
  const l=L.get(sid);

  assert.ok(s,`${sid}: sentence required`);
  assert.ok(l,`${sid}: link required`);

  assert.strictEqual(l.vocabularyId,vid);
  assert.strictEqual(l.role,'primary');
  assert.strictEqual(s.confidence,'High');

  /*
   * B010-B012 are now fully reviewed batches.
   * B013 remains New until its remaining S401+ records
   * receive semantic review.
   */
  if(n<=385)
    assert.strictEqual(
      s.status,
      'Reviewed',
      `${sid}: completed batch must be Reviewed`
    );

  for(const [field,value] of [
    ['Japanese',s.japanese],
    ['kana',s.kana],
    ['zh-TW',s.translations['zh-TW']],
    ['English',s.translations.en],
    ['surfaceForm',l.surfaceForm]
  ]){
    assert.ok(value,`${sid}: ${field} required`);

    assert.strictEqual(
      value,
      value.trim(),
      `${sid}: dirty ${field}`
    );
  }

  assert.ok(
    s.japanese.includes(l.surfaceForm),
    `${sid}: exact target ${JSON.stringify(l.surfaceForm)} required`
  );

  assert.ok(
    !/「.+」という言葉/.test(s.japanese),
    `${sid}: metalinguistic Core Example not allowed`
  );

  sentenceIds.add(s.id);
  vocabularyIds.add(l.vocabularyId);
}

assert.strictEqual(sentenceIds.size,100);
assert.strictEqual(vocabularyIds.size,100);

/* Protect the partial-batch boundary. */
for(let n=386;n<=400;n++){
  const sid=`S${String(n).padStart(6,'0')}`;
  assert.strictEqual(
    S.get(sid).status,
    'New',
    `${sid}: B013 must remain New until whole batch is reviewed`
  );
}

console.log(
  'PASS: S000301-S000400 practical Core Examples preserve '+
  '100/100 stable IDs, bilingual content and exact traceability; '+
  'completed-batch review boundaries verified'
);
