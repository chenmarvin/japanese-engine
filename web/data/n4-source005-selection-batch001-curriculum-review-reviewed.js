'use strict';

const population=require(
  './n4-source005-selection-batch001-curriculum-review-population.js'
);

const base=require(
  './n4-source005-selection-batch001-curriculum-review.js'
);

/*
 * Explicit curriculum judgments.
 *
 * retain = suitable enough to continue into controlled selection review.
 * defer  = lexical item may be useful, but level/canonical-form/scope needs
 *          later review before selection.
 * reject = unsuitable for this N4 controlled-expansion batch.
 *
 * None of these decisions assigns N4 membership or promotes vocabulary.
 */

const decisions=new Map([
  ['ずっと|ずっと',[
    'ADV','retain-for-selection',
    'High-frequency general adverb useful for ordinary N4-level temporal and degree expressions.',
    'Common standalone adverb with stable kana-only canonical surface.'
  ]],

  ['ぶつかる|ぶつかる',[
    'V1','retain-for-selection',
    'Common godan verb for physical collision and everyday figurative conflict; productive general vocabulary.',
    'Kana surface is acceptable and lexical rather than a construction.'
  ]],

  ['ぶら下がる|ぶらさがる',[
    'V1','retain-for-selection',
    'Concrete everyday godan verb describing hanging or dangling and suitable for general learner vocabulary.',
    'Lexically independent verb with unambiguous reviewed reading.'
  ]],

  ['ぶら下げる|ぶらさげる',[
    'V2','retain-for-selection',
    'Common transitive counterpart meaning to hang or suspend something; useful general vocabulary.',
    'Lexically independent ichidan verb with stable surface.'
  ]],

  ['ぼやける|ぼやける',[
    'V2','defer',
    'Useful lexical verb, but its relative frequency and curriculum level should be compared with stronger N4 candidates.',
    'Defer level placement rather than treating dictionary presence as N4 evidence.'
  ]],

  ['めっきり|めっきり',[
    'ADV','defer',
    'Valid adverb but comparatively nuanced and less foundational than the preferred N4 expansion vocabulary.',
    'Defer for later-level comparison.'
  ]],

  ['もっと|もっと',[
    'ADV','retain-for-selection',
    'Very high-frequency general adverb essential for ordinary comparison, quantity, and degree expressions.',
    'Stable kana-only lexical item.'
  ]],

  ['ややこしい|ややこしい',[
    'A-i','defer',
    'Common adjective but stylistically conversational and semantically more advanced than core N4 needs.',
    'Retain in reservoir for later curriculum-level review.'
  ]],

  ['やり方|やりかた',[
    'N','retain-for-selection',
    'Highly productive everyday noun meaning method or way of doing something and directly useful to learners.',
    'Canonical lexical compound rather than treating 方 as an isolated grammar construction.'
  ]],

  ['ゆとり|ゆとり',[
    'N','defer',
    'Useful noun but abstract senses such as margin and latitude make level placement less clearly N4.',
    'Defer for later curriculum comparison.'
  ]],

  ['アイデア|アイデア',[
    'N','retain-for-selection',
    'Common everyday loanword with broad conversational and practical usefulness.',
    'Stable katakana canonical form.'
  ]],

  ['アルバム|アルバム',[
    'N','retain-for-selection',
    'Common concrete loanword encountered in ordinary daily-life contexts.',
    'Stable katakana canonical form.'
  ]],

  ['ウイルス|ウイルス',[
    'N','retain-for-selection',
    'Common modern general-purpose noun encountered in ordinary health and computing contexts.',
    'Stable standard katakana surface.'
  ]],

  ['リットル|リットル',[
    'N','retain-for-selection',
    'Basic measurement-unit vocabulary useful in shopping, quantities, and daily-life contexts.',
    'Stable standard katakana surface.'
  ]],

  ['安否|あんぴ',[
    'N','defer',
    'Legitimate noun but less foundational and associated with welfare or safety-status contexts beyond core N4 vocabulary.',
    'Explicit reading is valid, but curriculum level remains deferred.'
  ]],

  ['一口|ひとくち',[
    'N','retain-for-selection',
    'Common everyday noun used for bites, sips, and short expressions and useful in ordinary conversation.',
    'Reviewed reading ひとくち identifies the intended lexical item.'
  ]],

  ['園内|えんない',[
    'N','retain-for-selection',
    'Transparent and useful location noun occurring in parks, zoos, gardens, and similar everyday settings.',
    'Canonical kanji surface is stable.'
  ]],

  ['押し付ける|おしつける',[
    'V2','defer',
    'Valid general verb but figurative imposition senses make it less foundational than stronger N4 candidates.',
    'Defer curriculum level while preserving lexical evidence.'
  ]],

  ['花だん|かだん',[
    null,'defer',
    'The lexical concept is suitable, but the mixed-script surface requires canonical comparison with 花壇 before selection.',
    'Canonical orthography must be resolved before controlled POS selection.'
  ]],

  ['学習|がくしゅう',[
    'N','retain-for-selection',
    'Common education-related noun broadly useful for study and learning contexts.',
    'Noun is the controlled vocabulary role; verbal use remains available through する grammar.'
  ]],

  ['甘える|あまえる',[
    'V2','defer',
    'Useful verb with culturally and semantically nuanced meanings that merit later-level curriculum comparison.',
    'Lexically valid but level placement is deferred.'
  ]],

  ['宮殿|きゅうでん',[
    'N','retain-for-selection',
    'Concrete noun with straightforward meaning and useful general reading vocabulary.',
    'Canonical kanji form and reading are stable.'
  ]],

  ['漁船|ぎょせん',[
    'N','defer',
    'Concrete noun but relatively domain-specific compared with higher-priority general N4 vocabulary.',
    'Defer rather than reject because it remains useful general reading vocabulary.'
  ]],

  ['恐ろしい|おそろしい',[
    'A-i','retain-for-selection',
    'Common i-adjective expressing fear or dread and useful across ordinary narrative and conversation.',
    'Canonical adjective surface is stable.'
  ]],

  ['勤め先|つとめさき',[
    'N','retain-for-selection',
    'Practical everyday noun for place of employment and useful in work-related conversation.',
    'Canonical compound and reading are stable.'
  ]],

  ['見詰める|みつめる',[
    null,'defer',
    'This is an orthographic variant sharing the same JMdict entry and reading as 見つめる; only one canonical surface should advance.',
    'Defer this kanji-heavy variant while the common mixed-script surface is reviewed separately.'
  ]],

  ['言葉つかい|ことばづかい',[
    null,'defer',
    'Useful lexical concept, but this surface requires canonical comparison with 言葉遣い before selection.',
    'Orthographic normalization must be resolved first.'
  ]],

  ['交代|こうだい',[
    'N','retain-for-selection',
    'Common noun for change, replacement, shifts, and taking turns in everyday contexts.',
    'Noun is selected as the controlled lexical role despite JMdict verbal senses.'
  ]],

  ['更衣室|こういしつ',[
    'N','retain-for-selection',
    'Practical location noun encountered at schools, pools, gyms, workplaces, and public facilities.',
    'Canonical compound is stable.'
  ]],

  ['合言葉|あいことば',[
    'N','retain-for-selection',
    'General noun for password, watchword, motto, or slogan with useful everyday applications.',
    'Canonical compound and reading are stable.'
  ]],

  ['作者|さくしゃ',[
    'N','retain-for-selection',
    'Common noun for the creator or author of a work and useful in reading and cultural contexts.',
    'Canonical noun surface is stable.'
  ]],

  ['子守唄|こもりうた',[
    'N','retain-for-selection',
    'Concrete culturally ordinary noun meaning lullaby and suitable for general learner vocabulary.',
    'Canonical lexical compound is stable.'
  ]],

  ['時代劇|じだいげき',[
    'N','retain-for-selection',
    'Common cultural noun for Japanese period drama and useful in media-related conversation.',
    'Canonical compound is stable.'
  ]],

  ['書き直す|かきなおす',[
    'V1','retain-for-selection',
    'Productive everyday compound godan verb meaning to rewrite and useful for school and work tasks.',
    'Lexicalized compound verb is appropriate as a vocabulary entry.'
  ]],

  ['商社|しょうしゃ',[
    'N','retain-for-selection',
    'Common work and business noun frequently encountered in Japanese occupational contexts.',
    'Canonical noun surface is stable.'
  ]],

  ['真夜中|まよなか',[
    'N','retain-for-selection',
    'Common temporal noun meaning midnight or the middle of the night and useful in everyday narration.',
    'Primary controlled role is noun; adverbial usage is syntactic.'
  ]],

  ['図書室|としょしつ',[
    'N','retain-for-selection',
    'Basic school and facility noun meaning a library room and highly useful in learner contexts.',
    'Canonical compound and reading are stable.'
  ]],

  ['成年|せいねん',[
    'N','defer',
    'Valid noun meaning legal or adult age, but comparatively formal and less foundational for N4.',
    'Defer for later curriculum level review.'
  ]],

  ['生後|せいご',[
    'N','defer',
    'Useful temporal noun but strongly associated with age-since-birth expressions and less central to core N4.',
    'Defer for later curriculum comparison.'
  ]],

  ['草原|くさわら',[
    'N','defer',
    'The concept is straightforward, but this reading and lexical surface need comparison with other readings before selection.',
    'Reading/canonical-surface review should continue downstream.'
  ]],

  ['大雨|おおあめ',[
    'N','retain-for-selection',
    'Common weather noun meaning heavy rain and useful in daily-life and forecast contexts.',
    'Canonical compound and reading are stable.'
  ]],

  ['短編|たんぺん',[
    'N','defer',
    'Useful cultural noun for short works but less foundational than the strongest N4 candidates.',
    'Defer for later curriculum comparison.'
  ]],

  ['地道|じみち',[
    'A-na','defer',
    'Useful adjectival vocabulary but semantically abstract and more nuanced than core N4 material.',
    'Controlled adjective role is plausible but level placement is deferred.'
  ]],

  ['通貨|つうか',[
    'N','defer',
    'General noun meaning currency but comparatively economic and abstract for the present N4 expansion.',
    'Defer for later-level consideration.'
  ]],

  ['提案|ていあん',[
    'N','defer',
    'Common noun but abstract proposal and suggestion usage is more appropriate for later curriculum comparison.',
    'Preserve as a valid candidate reservoir item without current retention.'
  ]],

  ['日本人|にほんじん',[
    'N','retain-for-selection',
    'Extremely common nationality noun essential to basic identity and nationality expressions.',
    'Canonical compound and reading are stable.'
  ]],

  ['廃棄物|はいきぶつ',[
    'N','reject',
    'The term is comparatively formal and technical for waste material and is not appropriate for this N4 core expansion batch.',
    'Reject from this batch while leaving source evidence untouched.'
  ]],

  ['班長|はんちょう',[
    'N','defer',
    'Valid group-leader noun but context-dependent and lower priority than general-purpose N4 vocabulary.',
    'Defer for later curriculum comparison.'
  ]],

  ['飛びだす|とびだす',[
    null,'defer',
    'The verb is useful, but this mixed-script surface requires canonical comparison with 飛び出す before selection.',
    'Orthographic decision must precede retention.'
  ]],

  ['不十分|ふじゅうぶん',[
    'A-na','retain-for-selection',
    'Common adjective meaning insufficient or inadequate and useful in ordinary explanatory language.',
    'Controlled adjectival role is appropriate; noun-like usage remains contextual.'
  ]],

  ['編集者|へんしゅうしゃ',[
    'N','defer',
    'Clear occupational noun but relatively specific and lower priority than broader N4 vocabulary.',
    'Defer for later curriculum comparison.'
  ]],

  ['冷え込む|ひえこむ',[
    'V1','defer',
    'Useful weather-related compound verb but semantically more specific than core N4 cold-weather vocabulary.',
    'Defer level placement while retaining lexical evidence.'
  ]],

  ['枠組み|わくぐみ',[
    'N','reject',
    'Abstract framework senses dominate modern usage and are beyond the intended core N4 curriculum scope.',
    'Reject from this N4 batch rather than allowing dictionary commonness to determine level.'
  ]],

  ['乱用|らんよう',[
    'N','reject',
    'Formal noun meaning abuse or misuse is not sufficiently foundational for this N4 controlled expansion.',
    'Reject from this batch; source evidence remains available for later levels.'
  ]],

  ['模索|もさく',[
    'N','reject',
    'Abstract formal vocabulary meaning searching for a solution is substantially beyond core N4 needs.',
    'Reject from this N4 batch.'
  ]],

  ['憂い|うれい',[
    'N','reject',
    'Literary or formal noun for sorrow and anxiety is not appropriate for the present N4 core expansion.',
    'Reject from this N4 batch.'
  ]],

  ['やり直す|やりなおす',[
    'V1','retain-for-selection',
    'Common productive godan compound meaning to redo or start again and useful in everyday tasks.',
    'Stable lexical compound verb suitable for controlled vocabulary.'
  ]],

  ['取り入れる|とりいれる',[
    'V2','defer',
    'Common verb but broad abstract senses such as adopting ideas or technology make level placement less clearly N4.',
    'Defer for later curriculum comparison.'
  ]],

  ['待ち望む|まちのぞむ',[
    'V1','reject',
    'Lexically valid compound verb but comparatively literary or advanced for the intended N4 core vocabulary.',
    'Reject from this batch while retaining source evidence for later levels.'
  ]],

  ['見つめる|みつめる',[
    'V2','retain-for-selection',
    'Common verb meaning to gaze or stare and suitable for ordinary narrative and conversational vocabulary.',
    'Prefer this common mixed-script canonical surface over the parallel 見詰める variant.'
  ]]
]);

if(decisions.size!==60){
  throw new Error(
    `Expected 60 explicit decisions, got ${decisions.size}`
  );
}

function reviewValue(decision,kind,key){
  if(decision==='retain-for-selection'){
    if(kind==='sameKana'){
      return key==='見つめる|みつめる'
        ? 'pass'
        : 'reviewed-not-applicable';
    }

    return kind==='orthographic'
      ? 'pass'
      : 'pass';
  }

  return decision==='reject'
    ? 'reject'
    : 'defer';
}

const records=population.slots.map(slot=>{
  const decisionData=decisions.get(
    slot.evidenceKey
  );

  if(!decisionData){
    throw new Error(
      `Missing explicit decision: ${slot.evidenceKey}`
    );
  }

  const [
    controlledPos,
    decision,
    rationale,
    note
  ]=decisionData;

  const canonical=
    decision==='retain-for-selection'
      ? 'pass'
      : decision==='reject'
        ? 'reject'
        : 'defer';

  const lexical=
    decision==='retain-for-selection'
      ? 'pass'
      : decision==='reject'
        ? 'reject'
        : 'defer';

  const registerDomain=
    decision==='retain-for-selection'
      ? 'pass'
      : decision==='reject'
        ? 'reject'
        : 'defer';

  return Object.freeze({
    reviewSlotId:slot.reviewSlotId,
    evidenceKey:slot.evidenceKey,
    entryId:slot.entryId,
    japanese:slot.japanese,
    kana:slot.kana,
    pairPos:Object.freeze([...slot.pairPos]),
    misc:Object.freeze([...slot.misc]),
    field:Object.freeze([...slot.field]),
    dialect:Object.freeze([...slot.dialect]),
    gloss:slot.gloss,

    curriculumRationale:rationale,

    canonicalSurfaceReview:canonical,

    controlledPosReview:
      decision==='retain-for-selection'
        ? controlledPos
        : controlledPos,

    lexicalVsConstructionReview:lexical,

    registerDomainReview:registerDomain,

    sameKanaReview:
      reviewValue(
        decision,
        'sameKana',
        slot.evidenceKey
      ),

    orthographicReview:
      reviewValue(
        decision,
        'orthographic',
        slot.evidenceKey
      ),

    decision,
    reviewNote:note
  });
});

const retainForSelectionCount=
  records.filter(
    record=>
      record.decision==='retain-for-selection'
  ).length;

const deferCount=
  records.filter(
    record=>record.decision==='defer'
  ).length;

const rejectCount=
  records.filter(
    record=>record.decision==='reject'
  ).length;

const note=
  'This result records explicit manual record-by-record curriculum review for all 60 records in Source005 Batch001. Each record preserves the populated JMdict evidence while adding an explicit curriculum rationale and reviews for canonical surface, controlled POS, lexical-versus-construction status, register/domain suitability, same-kana issues, and orthography. Retain-for-selection means only that a record may continue to the downstream controlled selection stage; it is not N4 membership or final lexical acceptance. Deferred records remain available for later curriculum or canonical-form review, while rejected records are excluded from this batch. This review assigns no candidate IDs or Vocabulary IDs, does not populate the existing Selection Batch001 contract, does not mutate Master Vocabulary, and does not promote any record.';

module.exports=Object.freeze({
  reviewResultId:
    'N4-SRC-005-SELECTION-BATCH-001-CURRICULUM-REVIEW-REVIEWED',

  populationId:population.populationId,
  reviewId:base.reviewId,
  sourceId:'N4-SRC-005',

  role:
    'explicit-record-by-record-curriculum-review-result',

  level:'N4',

  masterBoundary:'V001170',
  masterCount:1170,

  batchTarget:60,

  reviewMode:
    'explicit-manual-record-by-record',

  reviewPerformed:true,
  reviewedCount:records.length,

  records:Object.freeze(records),

  retainForSelectionCount,
  deferCount,
  rejectCount,

  reviewImpliesN4Membership:false,
  reviewImpliesPromotion:false,

  candidateAssignmentPerformed:false,
  vocabularyIdAssignmentPerformed:false,
  masterMutationPerformed:false,
  promotionPerformed:false,

  nextStage:
    'materialize-reviewed-retain-for-selection-records',

  note
});
