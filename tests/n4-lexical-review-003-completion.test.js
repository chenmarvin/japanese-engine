const assert=require('assert');

const lexical=require('../web/data/n4-lexical-review-003.js');

const arrays=Array.isArray(lexical)
  ? [lexical]
  : Object.values(lexical).filter(Array.isArray);

const rows=arrays.flat();

const candidates=rows.filter(x=>
  typeof x?.id==='string' &&
  /^N4E\d+$/.test(x.id)
);

assert.strictEqual(
  candidates.length,
  170,
  'Expansion003 must retain exactly 170 controlled lexical candidates'
);

const ids=candidates.map(x=>x.id);

assert.strictEqual(
  new Set(ids).size,
  170,
  'Expansion003 candidate IDs must remain unique'
);

for(const x of candidates){
  assert.match(
    x.id,
    /^N4E\d{6}$/,
    `${x.id}: controlled candidate ID required`
  );

  assert.ok(
    typeof x.japanese==='string' &&
    x.japanese.trim(),
    `${x.id}: Japanese lexical form required`
  );

  assert.ok(
    typeof x.kana==='string' &&
    x.kana.trim(),
    `${x.id}: kana required`
  );

  assert.ok(
    typeof x.pos==='string' &&
    x.pos.trim(),
    `${x.id}: POS required`
  );

  assert.ok(
    typeof x.meaningEn==='string' &&
    x.meaningEn.trim(),
    `${x.id}: English lexical meaning required`
  );

  assert.ok(
    typeof x.meaningZhTW==='string' &&
    x.meaningZhTW.trim(),
    `${x.id}: Traditional Chinese lexical meaning required`
  );

  assert.ok(
    !x.meaningZhTW.includes('待審'),
    `${x.id}: Traditional Chinese lexical meaning must be reviewed`
  );

  assert.ok(
    typeof x.romaji==='string' &&
    x.romaji.trim(),
    `${x.id}: validated romaji required`
  );

  assert.match(
    x.romaji,
    /^[A-Za-z' -]+$/,
    `${x.id}: romaji must use validated Latin characters`
  );

  assert.strictEqual(
    x.status,
    'Reviewed',
    `${x.id}: lexical status must be Reviewed`
  );

  assert.strictEqual(
    x.confidence,
    'High',
    `${x.id}: lexical confidence must be High`
  );

  assert.ok(
    Array.isArray(x.evidenceRefs) &&
    x.evidenceRefs.includes('N4-SRC-003'),
    `${x.id}: N4-SRC-003 traceability required`
  );

  assert.ok(
    x.evidenceRefs.includes('N4-SRC-003-REMAINDER'),
    `${x.id}: source-remainder traceability required`
  );
}

console.log(
  'PASS: Expansion003 bilingual lexical review is complete for 170/170 controlled N4 candidates with zh-TW, validated romaji, Reviewed/High quality, and source traceability'
);
