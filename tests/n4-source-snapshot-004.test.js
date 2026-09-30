const assert=require('assert');

const source=require(
  '../web/data/n4-source-004.js'
);

const snapshot=require(
  '../web/data/n4-source-snapshot-004.js'
);

const master=require(
  '../web/data/master-vocabulary.js'
);

assert.strictEqual(
  snapshot.snapshotId,
  'N4-SRC-004-SNAPSHOT',
  'Source004 snapshot must have a stable ID'
);

assert.strictEqual(
  snapshot.sourceId,
  'N4-SRC-004',
  'snapshot must trace directly to Source004'
);

assert.strictEqual(
  snapshot.provider,
  source.provenance.provider,
  'snapshot provider must match Source004 provenance'
);

assert.strictEqual(
  snapshot.sourceUrl,
  source.provenance.url,
  'snapshot URL must match Source004 provenance'
);

assert.strictEqual(
  snapshot.official,
  false,
  'snapshot must not claim official JLPT status'
);

assert.strictEqual(
  snapshot.role,
  'frozen-source-evidence',
  'snapshot must contain frozen source evidence only'
);

assert.ok(
  typeof snapshot.capturedOn==='string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(
    snapshot.capturedOn
  ),
  'snapshot must record capture date'
);

assert.ok(
  typeof snapshot.note==='string' &&
  snapshot.note.length>=80,
  'snapshot must document evidence limitations'
);

assert.ok(
  Array.isArray(snapshot.records),
  'snapshot.records must be an array'
);

assert.strictEqual(
  snapshot.records.length,
  source.provenance.reportedEntryCount,
  'snapshot must freeze the complete reported Source004 boundary'
);

assert.strictEqual(
  snapshot.records.length,
  571,
  'Source004 frozen snapshot boundary must currently be 571 records'
);

assert.ok(
  snapshot.records.length>=
    source.selection.minimumNormalizedCandidates,
  'snapshot must satisfy the pre-reconciliation reservoir requirement'
);

const allowedKeys=new Set([
  'sourceIndex',
  'japanese',
  'kana',
  'meaningEn'
]);

/*
 * Source004 reading policy:
 *
 * The live source provides an explicit secondary reading surface for
 * 496/571 records. For the remaining 75 records, the displayed Japanese
 * headword itself is already the source reading surface (for example,
 * kana-only and Katakana headwords).
 *
 * Snapshot ingestion therefore MUST use:
 *
 *   explicit source reading when present;
 *   otherwise japanese itself.
 *
 * It MUST NOT derive kana from romaji.
 *
 * At this evidence stage, the field name `kana` means the preserved
 * source reading surface. It is not a claim that every character in the
 * field is Hiragana/Katakana; mixed source forms such as 消しゴム remain
 * lossless source evidence.
 */
assert.strictEqual(
  snapshot.readingPolicy,
  'explicit-source-reading-else-japanese',
  'snapshot must declare the deterministic Source004 reading policy'
);

assert.strictEqual(
  snapshot.explicitReadingCount,
  496,
  'Source004 audit established 496 explicit secondary readings'
);

assert.strictEqual(
  snapshot.fallbackReadingCount,
  75,
  'Source004 audit established 75 headword-as-reading fallbacks'
);

assert.strictEqual(
  snapshot.romajiDerivedReadingCount,
  0,
  'snapshot must never derive reading from romaji'
);

const lexicalKeys=new Set();

for(
  let i=0;
  i<snapshot.records.length;
  i++
){
  const x=snapshot.records[i];

  assert.deepStrictEqual(
    Object.keys(x).sort(),
    [...allowedKeys].sort(),
    `record ${i+1}: snapshot must contain source evidence fields only`
  );

  assert.strictEqual(
    x.sourceIndex,
    i+1,
    `record ${i+1}: source order must remain contiguous`
  );

  assert.ok(
    Number.isInteger(x.sourceIndex),
    `record ${i+1}: sourceIndex must be integer`
  );

  assert.ok(
    typeof x.japanese==='string' &&
    x.japanese.trim().length>0,
    `record ${i+1}: Japanese evidence required`
  );

  assert.ok(
    typeof x.kana==='string' &&
    x.kana.trim().length>0,
    `record ${i+1}: source reading surface required`
  );

  assert.ok(
    typeof x.meaningEn==='string' &&
    x.meaningEn.trim().length>0,
    `record ${i+1}: English meaning evidence required`
  );

  assert.strictEqual(
    'id' in x,
    false,
    `record ${i+1}: snapshot must not assign candidate IDs`
  );

  assert.strictEqual(
    'pos' in x,
    false,
    `record ${i+1}: snapshot must not assign controlled POS`
  );

  assert.strictEqual(
    'status' in x,
    false,
    `record ${i+1}: snapshot must not assign review status`
  );

  assert.strictEqual(
    'confidence' in x,
    false,
    `record ${i+1}: snapshot must not assign review confidence`
  );

  assert.strictEqual(
    'meaningZhTW' in x,
    false,
    `record ${i+1}: snapshot must not invent zh-TW review metadata`
  );

  assert.strictEqual(
    'romaji' in x,
    false,
    `record ${i+1}: snapshot must not invent normalized romaji`
  );

  assert.strictEqual(
    'decision' in x,
    false,
    `record ${i+1}: snapshot must not contain reconciliation decisions`
  );

  const key=
    `${x.japanese}|${x.kana}`;

  assert.ok(
    !lexicalKeys.has(key),
    `record ${i+1}: duplicate source lexical key ${key}`
  );

  lexicalKeys.add(key);
}

assert.strictEqual(
  lexicalKeys.size,
  571,
  'Source004 snapshot lexical keys must be unique'
);

/*
 * Snapshot creation is evidence ingestion only.
 * It must not mutate the controlled corpus.
 */
assert.strictEqual(
  master.entries.length,
  1170,
  'Source004 snapshot stage must not mutate Master Vocabulary'
);

assert.strictEqual(
  master.entries[0].id,
  'V000001'
);

assert.strictEqual(
  master.entries.at(-1).id,
  'V001170'
);

const n4=master.entries.filter(
  x=>x.jlpt==='N4'
);

assert.strictEqual(
  n4.length,
  570,
  'Source004 snapshot stage must preserve current N4 boundary'
);

assert.strictEqual(
  n4[0].id,
  'V000601'
);

assert.strictEqual(
  n4.at(-1).id,
  'V001170'
);

console.log(
  'PASS: N4-SRC-004-SNAPSHOT freezes 571 ordered unique JLPT Sensei source-evidence records using deterministic explicit-reading-else-Japanese policy (496 explicit + 75 fallback, 0 romaji-derived); no candidate IDs, POS normalization, bilingual review metadata, reconciliation decisions, or Master Vocabulary mutation'
);
