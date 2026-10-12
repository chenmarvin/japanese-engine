const assert=require('assert');

const batches=[13,14,15,16].map(n=>
  require(
    `../web/data/n5-batch${String(n).padStart(3,'0')}-examples.js`
  )
);

const sentences=batches
  .flatMap(x=>x.sentences)
  .filter(x=>{
    const n=Number(x.id.slice(1));
    return n>=401 && n<=500;
  });

const links=batches
  .flatMap(x=>x.links)
  .filter(x=>{
    const n=Number(x.sentenceId.slice(1));
    return n>=401 && n<=500;
  });

assert.strictEqual(sentences.length,100);
assert.strictEqual(links.length,100);

const S=new Map(sentences.map(x=>[x.id,x]));
const L=new Map(links.map(x=>[x.sentenceId,x]));

const sentenceIds=new Set();
const vocabularyIds=new Set();

for(let n=401;n<=500;n++){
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
   * B013-B015 are fully reviewed.
   * B016 remains New because S501-S506 are outside this slice.
   */
  if(n<=479)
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

/* Protect the B016 partial-batch boundary. */
for(let n=480;n<=500;n++){
  const sid=`S${String(n).padStart(6,'0')}`;
  assert.strictEqual(
    S.get(sid).status,
    'New',
    `${sid}: B016 must remain New until S501-S506 are reviewed`
  );
}

console.log(
  'PASS: S000401-S000500 practical Core Examples preserve '+
  '100/100 stable IDs, bilingual content and exact traceability; '+
  'completed-batch review boundaries verified'
);
