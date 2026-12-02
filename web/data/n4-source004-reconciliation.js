'use strict';

/*
 * Source004 reconciliation artifact.
 *
 * This module derives the reviewable lexical-evidence reservoir from:
 *
 *   1. frozen Source004 evidence snapshot;
 *   2. immutable V000001-V001170 Master Vocabulary;
 *   3. historical N4 candidate pools.
 *
 * It performs reconciliation only.
 *
 * It does NOT:
 *   - assign new candidate IDs to Source004 records;
 *   - normalize controlled POS;
 *   - perform bilingual lexical review;
 *   - accept same-kana records automatically;
 *   - mutate Master Vocabulary;
 *   - authorize promotion.
 */

const snapshot=require(
  './n4-source-snapshot-004.js'
);

const master=require(
  './v170-master-baseline.js'
);

const candidateModules=[
  {
    sourceFile:
      'web/data/n4-candidates-001.js',
    value:require(
      './n4-candidates-001.js'
    )
  },
  {
    sourceFile:
      'web/data/n4-candidates-002.js',
    value:require(
      './n4-candidates-002.js'
    )
  },
  {
    sourceFile:
      'web/data/n4-candidates-003.js',
    value:require(
      './n4-candidates-003.js'
    )
  }
];

function compact(value){
  return String(value ?? '')
    .normalize('NFKC')
    .replace(/\s+/g,'')
    .trim();
}

function japaneseOf(x){
  return (
    x.japanese ??
    x.surfaceForm ??
    x.word ??
    ''
  );
}

function kanaOf(x){
  return (
    x.kana ??
    x.reading ??
    ''
  );
}

function lexicalKey(
  japanese,
  kana
){
  return (
    compact(japanese)+
    '|'+
    compact(kana)
  );
}

function collectArrays(
  value,
  seen=new Set()
){
  if(
    value===null ||
    typeof value!=='object'
  ){
    return [];
  }

  if(seen.has(value))
    return [];

  seen.add(value);

  const arrays=[];

  if(Array.isArray(value)){
    arrays.push(value);

    for(const x of value){
      arrays.push(
        ...collectArrays(
          x,
          seen
        )
      );
    }

    return arrays;
  }

  for(
    const x of
    Object.values(value)
  ){
    arrays.push(
      ...collectArrays(
        x,
        seen
      )
    );
  }

  return arrays;
}

function isHistoricalCandidate(x){
  if(
    !x ||
    typeof x!=='object' ||
    Array.isArray(x)
  ){
    return false;
  }

  const id=
    x.candidateId ??
    x.id ??
    '';

  return (
    typeof id==='string' &&
    /^N4[A-Z]\d{6}$/.test(id) &&
    typeof (
      x.japanese ??
      x.surfaceForm ??
      ''
    )==='string'
  );
}

/*
 * Build immutable Master indexes.
 */

const masterByExact=new Map();
const masterByKana=new Map();

for(const x of master.entries){
  const japanese=
    japaneseOf(x);

  const kana=
    kanaOf(x);

  const exact=
    lexicalKey(
      japanese,
      kana
    );

  if(!masterByExact.has(exact)){
    masterByExact.set(
      exact,
      []
    );
  }

  masterByExact.get(exact).push(x);

  const normalizedReading=
    compact(kana);

  if(normalizedReading){
    if(
      !masterByKana.has(
        normalizedReading
      )
    ){
      masterByKana.set(
        normalizedReading,
        []
      );
    }

    masterByKana
      .get(normalizedReading)
      .push(x);
  }
}

/*
 * Reconcile all 571 frozen Source004 records.
 */

const exactExisting=[];
const sameKanaReview=[];
const exactNew=[];

for(const x of snapshot.records){
  const exact=
    masterByExact.get(
      lexicalKey(
        x.japanese,
        x.kana
      )
    ) || [];

  if(exact.length){
    exactExisting.push({
      sourceIndex:
        x.sourceIndex,

      japanese:
        x.japanese,

      kana:
        x.kana,

      masterIds:
        exact.map(
          y=>y.id
        )
    });

    continue;
  }

  const sameKana=
    masterByKana.get(
      compact(x.kana)
    ) || [];

  if(sameKana.length){
    sameKanaReview.push({
      sourceIndex:
        x.sourceIndex,

      japanese:
        x.japanese,

      kana:
        x.kana,

      meaningEn:
        x.meaningEn,

      classification:
        'same-kana-review',

      master:
        sameKana.map(
          y=>({
            id:y.id,
            japanese:
              japaneseOf(y),
            kana:
              kanaOf(y)
          })
        )
    });

    continue;
  }

  exactNew.push({
    sourceIndex:
      x.sourceIndex,

    japanese:
      x.japanese,

    kana:
      x.kana,

    meaningEn:
      x.meaningEn,

    classification:
      'exact-new'
  });
}

/*
 * Discover historical candidate evidence.
 *
 * Candidate IDs are historical identities only.
 * No new Source004 candidate identity is assigned here.
 */

const historicalMap=new Map();

for(
  const {
    sourceFile,
    value
  } of candidateModules
){
  for(
    const array of
    collectArrays(value)
  ){
    for(const x of array){
      if(
        !isHistoricalCandidate(x)
      ){
        continue;
      }

      const candidateId=
        x.candidateId ??
        x.id;

      if(
        historicalMap.has(
          candidateId
        )
      ){
        continue;
      }

      historicalMap.set(
        candidateId,
        {
          candidateId,

          japanese:
            x.japanese ??
            x.surfaceForm ??
            '',

          kana:
            x.kana ??
            x.reading ??
            '',

          sourceFile
        }
      );
    }
  }
}

/*
 * Identify already-promoted historical candidate IDs.
 */

const promotedRefs=
  new Set();

for(const x of master.entries){
  for(const field of [
    'candidateRef',
    'candidateId'
  ]){
    const value=x[field];

    if(
      typeof value==='string' &&
      /^N4[A-Z]\d{6}$/.test(
        value
      )
    ){
      promotedRefs.add(value);
    }
  }
}

const historicalUnpromoted=[
  ...historicalMap.values()
].filter(
  x=>!promotedRefs.has(
    x.candidateId
  )
);

const historicalExactMaster=[];
const historicalSameKanaMaster=[];
const historicalNovelNonSameKana=[];

for(
  const x of
  historicalUnpromoted
){
  const key=
    lexicalKey(
      x.japanese,
      x.kana
    );

  if(masterByExact.has(key)){
    historicalExactMaster.push(x);
    continue;
  }

  const sameKana=
    masterByKana.get(
      compact(x.kana)
    ) || [];

  if(sameKana.length){
    historicalSameKanaMaster.push({
      ...x,

      master:
        sameKana.map(
          y=>({
            id:y.id,
            japanese:
              japaneseOf(y),
            kana:
              kanaOf(y)
          })
        )
    });

    continue;
  }

  historicalNovelNonSameKana.push(x);
}

/*
 * Measure historical overlap with Source004.
 */

const source004ExactKeys=
  new Set(
    snapshot.records.map(
      x=>lexicalKey(
        x.japanese,
        x.kana
      )
    )
  );

const source004Kana=
  new Set(
    snapshot.records.map(
      x=>compact(x.kana)
    )
  );

const historicalExactInSource004=
  historicalUnpromoted.filter(
    x=>source004ExactKeys.has(
      lexicalKey(
        x.japanese,
        x.kana
      )
    )
  );

const historicalSameKanaInSource004=
  historicalUnpromoted.filter(
    x=>
      !source004ExactKeys.has(
        lexicalKey(
          x.japanese,
          x.kana
        )
      ) &&
      source004Kana.has(
        compact(x.kana)
      )
  );

/*
 * Build the Source004 reviewable set.
 *
 * Preserve frozen Source004 order.
 */

const source004Reviewable=[
  ...sameKanaReview,
  ...exactNew
].sort(
  (a,b)=>
    a.sourceIndex-
    b.sourceIndex
);

/*
 * Build union reservoir.
 *
 * Source004 reviewable evidence has precedence.
 * Historical unpromoted evidence is added only when:
 *
 *   - it is not exact-existing in Master; and
 *   - its exact lexical key is absent from Source004 reviewable evidence.
 *
 * Same-kana historical evidence is deliberately not auto-rejected.
 * It remains reviewable lexical evidence.
 */

const unionKeys=new Set(
  source004Reviewable.map(
    x=>lexicalKey(
      x.japanese,
      x.kana
    )
  )
);

const historicalAdded=[];

for(
  const x of
  historicalUnpromoted
){
  const key=
    lexicalKey(
      x.japanese,
      x.kana
    );

  if(masterByExact.has(key))
    continue;

  if(unionKeys.has(key))
    continue;

  historicalAdded.push({
    candidateId:
      x.candidateId,

    japanese:
      x.japanese,

    kana:
      x.kana,

    sourceFile:
      x.sourceFile
  });

  unionKeys.add(key);
}

const targetAcceptedCount=330;

const unionReviewableCount=
  source004Reviewable.length+
  historicalAdded.length;

const additionalEvidenceNeeded=
  Math.max(
    0,
    targetAcceptedCount-
    unionReviewableCount
  );

module.exports={
  reconciliationId:
    'N4-SRC-004-RECONCILIATION',

  sourceId:
    'N4-SRC-004',

  snapshotId:
    'N4-SRC-004-SNAPSHOT',

  role:
    'candidate-reconciliation',

  masterBoundary:
    'V001170',

  masterCount:
    master.entries.length,

  sourceRecordCount:
    snapshot.records.length,

  exactExistingCount:
    exactExisting.length,

  sameKanaReviewCount:
    sameKanaReview.length,

  exactNewCount:
    exactNew.length,

  historicalUnpromotedCount:
    historicalUnpromoted.length,

  historicalExactMasterCount:
    historicalExactMaster.length,

  historicalSameKanaMasterCount:
    historicalSameKanaMaster.length,

  historicalNovelNonSameKanaCount:
    historicalNovelNonSameKana.length,

  historicalExactInSource004Count:
    historicalExactInSource004.length,

  historicalSameKanaInSource004Count:
    historicalSameKanaInSource004.length,

  source004ReviewableCount:
    source004Reviewable.length,

  historicalAddedToUnionCount:
    historicalAdded.length,

  unionReviewableCount,

  targetAcceptedCount,

  additionalEvidenceNeeded,

  sufficientForTarget:
    unionReviewableCount>=
    targetAcceptedCount,

  masterMutationAllowed:
    false,

  promotionAllowed:
    false,

  sameKanaPolicy:
    'Same-kana evidence requires explicit lexical and orthographic review before acceptance. A shared reading may represent a distinct homophone, a kanji/kana spelling variant, an orthographic variant, or another lexical distinction; reconciliation therefore must not automatically accept or reject such records.',

  source004Reviewable,

  historicalAdded
};
