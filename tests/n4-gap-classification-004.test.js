const assert=require('assert');
const {execFileSync}=require('child_process');
const path=require('path');
const vm=require('vm');

const root=path.resolve(__dirname,'..');

function loadHistoricalCommonJs(file){
  const source=execFileSync(
    'git',
    ['show',`v1.00.0:${file}`],
    {cwd:root,encoding:'utf8'}
  );

  const module={exports:{}};
  const dirname=path.dirname(path.join(root,file));

  const localRequire=request=>{
    if(!request.startsWith('.'))
      return require(request);

    const resolved=
      path.relative(
        root,
        path.resolve(dirname,request)
      ).replace(/\\/g,'/');

    return loadHistoricalCommonJs(resolved);
  };

  const wrapper=
    `(function(require,module,exports){${source}\n})`;

  vm.runInThisContext(
    wrapper,
    {filename:`v1.00.0:${file}`}
  )(localRequire,module,module.exports);

  return module.exports;
}

/*
 * Phase31D is a frozen release audit.
 *
 * Run its detector and Source005 reviewed examples from immutable v1.00.0
 * rather than allowing later detector improvements to rewrite the historical
 * 300/330 coverage result.
 */
const engine=
  loadHistoricalCommonJs('web/sentence-engine.js');

const slices=[
  'web/data/n4-batch004-examples-reviewed-001.js',
  'web/data/n4-batch004-examples-reviewed-002.js',
  'web/data/n4-batch004-examples-reviewed-003.js',
  'web/data/n4-batch004-examples-reviewed-004.js',
  'web/data/n4-batch004-examples-reviewed-005.js',
  'web/data/n4-batch004-examples-reviewed-006.js',
  'web/data/n4-batch004-examples-reviewed-007.js'
].map(loadHistoricalCommonJs);

const sentences=
  slices.flatMap(x=>x.sentences);

assert.strictEqual(sentences.length,330);

const rows=
  sentences.map(s=>({
    id:s.id,
    japanese:s.japanese,
    sp:engine
      .detectStructuralPatterns(s.japanese)
      .map(x=>x.id),
    gp:engine
      .detectGrammarPatterns(s.japanese)
      .map(x=>x.id),
    ep:engine
      .detectExpressions(s.japanese)
      .map(x=>x.id)
  }));

const covered=
  rows.filter(
    x=>
      x.sp.length ||
      x.gp.length ||
      x.ep.length
  );

const gaps=
  rows.filter(
    x=>
      !x.sp.length &&
      !x.gp.length &&
      !x.ep.length
  );

assert.strictEqual(rows.length,330);
assert.strictEqual(covered.length,300);
assert.strictEqual(gaps.length,30);

assert.ok(
  sentences.every(
    s=>
      Array.isArray(s.grammarLinks) &&
      s.grammarLinks.length===0
  ),
  'Source005 examples must keep grammarLinks unclaimed'
);

/*
 * Classification policy
 *
 * intentional-lexical:
 *   The sentence is valid as a contextual Core Example, but its
 *   uncovered material does not by itself justify a new controlled
 *   GP/SP/EP identifier.
 *
 * detector-capability:
 *   The sentence contains a construction or relation that merits
 *   later detector/architecture review, but this audit does not
 *   claim that an existing controlled ID applies and does not create
 *   a new stable ID.
 *
 * These are analytical backlog classifications only.
 */
const classification=Object.freeze({

  S001180:{
    kind:'detector-capability',
    reason:
      'Quantity plus あります expresses measured existence or amount; '+
      'the current detector returns no controlled relation, so this '+
      'belongs in detector review rather than a new ID proposal.'
  },

  S001188:{
    kind:'detector-capability',
    reason:
      '更衣室で marks the location of 着替える and 運動着に marks the '+
      'resulting clothing state; the zero-match result warrants later '+
      'particle-domain detector review.'
  },

  S001216:{
    kind:'detector-capability',
    reason:
      'The sentence contains quotation content followed by と思います; '+
      'the current detector does not recognize the construction here, '+
      'so it remains detector backlog without claiming a grammar ID.'
  },

  S001232:{
    kind:'detector-capability',
    reason:
      '言葉では includes a contrastive では phrase inside a negative '+
      'potential lexical predicate; the zero-match result should be '+
      'reviewed as detector scope rather than treated as a new pattern.'
  },

  S001238:{
    kind:'detector-capability',
    reason:
      'からといって forms a concessive or dismissive construction whose '+
      'internal particles should not be assigned independently from this '+
      'audit; the sentence requires later grammar-detector review.'
  },

  S001244:{
    kind:'detector-capability',
    reason:
      'ことに気づく is a complement construction followed by a lexical '+
      'predicate; current controlled detection does not recognize it, '+
      'so the gap is retained for detector-capability review.'
  },

  S001246:{
    kind:'detector-capability',
    reason:
      'ことに憧れる contains a nominalized clause plus に-selected lexical '+
      'predicate; its zero-match status merits later detector review but '+
      'does not establish a new stable grammar identifier.'
  },

  S001259:{
    kind:'detector-capability',
    reason:
      'The sentence combines ～すぎる, causal ので, and 水で with 薄める; '+
      'the complete zero-match result indicates detector coverage work '+
      'rather than evidence for automatically creating an ID.'
  },

  S001264:{
    kind:'detector-capability',
    reason:
      '試合の後 is a temporal phrase and 笑顔で accompanies the action; '+
      'the sentence receives no controlled match, so particle and temporal '+
      'coverage should be reviewed later.'
  },

  S001265:{
    kind:'detector-capability',
    reason:
      '休日だったので contains an explicit causal ので clause before the '+
      'lexical predicate 朝寝坊しました; the zero-match result is retained '+
      'as grammar-detector capability backlog.'
  },

  S001275:{
    kind:'detector-capability',
    reason:
      'The sentence uses のか followed by a perception/evidential context '+
      'with 見えました; this combination is outside current detection and '+
      'requires later construction-level review.'
  },

  S001276:{
    kind:'detector-capability',
    reason:
      'あと少しで～ところ expresses a near-event situation and should be '+
      'reviewed as a construction-level detector gap; this audit does not '+
      'assign or invent a controlled grammar identifier.'
  },

  S001291:{
    kind:'detector-capability',
    reason:
      'The sentence contains 出ると followed by 遊び始める, combining a '+
      'conditional/temporal relation with an aspectual lexical compound; '+
      'the zero-match result merits detector review.'
  },

  S001315:{
    kind:'detector-capability',
    reason:
      '雨が降っていたので is an explicit causal clause and 屋根の下で '+
      'marks action location; receiving no controlled match indicates a '+
      'detector-domain gap to review later.'
  },

  S001327:{
    kind:'detector-capability',
    reason:
      'The sentence uses が to connect adversity before the lexical result '+
      'たどり着く; the current detector produces no match, so the relation '+
      'remains controlled-detector backlog.'
  },

  S001337:{
    kind:'detector-capability',
    reason:
      '涼しい地域で expresses the environment or location in which 育つ '+
      'occurs; the current semantic guard yields no controlled relation, '+
      'so this is retained for particle-domain review.'
  },

  S001348:{
    kind:'detector-capability',
    reason:
      '雨がひどくなったので is an explicit causal clause before the '+
      'lexical predicate 引き返す; the zero-match result warrants later '+
      'grammar-detector review.'
  },

  S001353:{
    kind:'detector-capability',
    reason:
      '雨が降り始めたので combines an aspectual compound with causal ので; '+
      'the sentence is valid but current detection misses the construction, '+
      'so it remains detector backlog.'
  },

  S001370:{
    kind:'detector-capability',
    reason:
      'The て-form links 改まる with a following change-of-state clause; '+
      'the current detector returns no controlled evidence, so this remains '+
      'a construction-level detector review item.'
  },

  S001371:{
    kind:'detector-capability',
    reason:
      '注意されても contains a concessive ても relation and 謝らずに adds '+
      'a negative connective before 開き直る; zero coverage warrants later '+
      'detector review without new IDs.'
  },

  S001378:{
    kind:'detector-capability',
    reason:
      '仕事は仕事だと contains quoted propositional content before 割り切る; '+
      'the quotation boundary is not detected here and should be reviewed '+
      'at the detector level.'
  },

  S001379:{
    kind:'detector-capability',
    reason:
      '濃すぎたので provides a causal clause and 水で marks the liquid used '+
      'for dilution; zero controlled coverage indicates a detector-domain '+
      'review item rather than an ID proposal.'
  },

  S001395:{
    kind:'detector-capability',
    reason:
      '予想からかけ離れる uses から as the lexical comparison or separation '+
      'source selected by the predicate; current detection returns no match, '+
      'so the relation needs later semantic review.'
  },

  S001397:{
    kind:'detector-capability',
    reason:
      '専門家に委ねる contains a に-selected participant and ことにしました '+
      'adds a decision construction; zero coverage merits later detector '+
      'review without asserting a stable pattern.'
  },

  S001405:{
    kind:'detector-capability',
    reason:
      '港町として marks the role or capacity in which the town prospered; '+
      'the current detector does not recognize this relation, so it remains '+
      'controlled-coverage backlog.'
  },

  S001415:{
    kind:'detector-capability',
    reason:
      '駅ができてから contains a temporal てから relation and 開けてきました '+
      'contains aspectual development; the zero-match result requires later '+
      'grammar-detector review.'
  },

  S001429:{
    kind:'detector-capability',
    reason:
      '困っていたとき supplies a temporal subordinate clause and 言葉に '+
      '救われました contains a に-selected cause/source-like participant; '+
      'current detection misses the sentence.'
  },

  S001475:{
    kind:'intentional-lexical',
    reason:
      '悔しいです is an adjective predicate used to contextualize the target '+
      'lexeme; lack of a GP/SP/EP match does not by itself justify adding a '+
      'controlled grammar identifier.'
  },

  S001486:{
    kind:'intentional-lexical',
    reason:
      '古臭いかもしれません contextualizes the adjective with an epistemic '+
      'expression, but this lexical example alone is not sufficient evidence '+
      'for creating or assigning a new controlled ID.'
  },

  S001488:{
    kind:'intentional-lexical',
    reason:
      '慌ただしい一日でした is an attributive adjective plus copular noun '+
      'predicate used primarily to realize the target lexeme; the uncovered '+
      'sentence does not require a new controlled ID.'
  }

});

const gapIds=
  gaps.map(x=>x.id);

const classifiedIds=
  Object.keys(classification);

assert.deepStrictEqual(
  classifiedIds,
  gapIds,
  'classification must cover exactly the current 30 Source005 detector gaps'
);

for(const id of classifiedIds){
  const c=classification[id];

  assert.ok(
    [
      'intentional-lexical',
      'detector-capability'
    ].includes(c.kind),
    `${id}: unsupported classification kind`
  );

  assert.ok(
    typeof c.reason==='string' &&
    c.reason.length>80,
    `${id}: explicit linguistic rationale required`
  );
}

const counts=
  Object.values(classification)
    .reduce(
      (out,x)=>{
        out[x.kind]=
          (out[x.kind]||0)+1;
        return out;
      },
      {}
    );

assert.deepStrictEqual(
  counts,
  {
    'detector-capability':27,
    'intentional-lexical':3
  }
);

console.log(
  'PASS: Phase31D Source005 controlled-coverage audit '+
  'classifies exactly all 30 detector gaps without inventing GP/SP/EP IDs; '+
  `covered=${covered.length}, gaps=${gaps.length}, `+
  `classification=${JSON.stringify(counts)}`
);

console.log(
  'CONTROLLED_COVERAGE=300/330'
);

console.log(
  'DETECTOR_GAPS=30'
);

console.log(
  'DETECTOR_CAPABILITY=27'
);

console.log(
  'INTENTIONAL_LEXICAL=3'
);

console.log(
  'NEW_STABLE_IDS=0'
);

console.log(
  'GRAMMAR_LINKS_CLAIMED=0'
);

console.log(
  'DETECTOR_BACKLOG='+
  Object.entries(classification)
    .filter(([,x])=>x.kind==='detector-capability')
    .map(([id])=>id)
    .join(',')
);
