const assert=require('assert');
const fs=require('fs');
const path=require('path');

const adaptive=require('../web/adaptive-practice.js');
const planned=require('../web/planned-session.js');

const verb={id:'V000600',pos:'V1'};
const adjective={id:'V000601',pos:'A-i'};
const lexical={id:'V001170',pos:'ADV'};

const source=fs.readFileSync(
  path.join(__dirname,'../web/planned-session.js'),
  'utf8'
);

assert(
  source.includes("require('./adaptive-practice.js')"),
  'CommonJS Planned Session must depend on Adaptive Practice'
);

assert(
  source.includes('root.JapaneseAdaptivePractice'),
  'browser Planned Session must depend on JapaneseAdaptivePractice'
);

assert(
  source.includes('adaptivePractice.evidence('),
  'mode decisions must consume the controlled evidence API'
);

assert(
  !source.includes("'vocabulary-recall'") &&
  !source.includes("'morphology-recall'") &&
  !source.includes("'grammar-recall'"),
  'Planned Session must no longer duplicate attempt-type mapping'
);

assert.deepStrictEqual(
  adaptive.modes,
  ['vocabulary','morphology','grammar']
);

/*
 * No history: preserve deterministic fallback behavior.
 *
 * A fallback is labelled rotation only when that positional fallback
 * is applicable to the vocabulary item. If the positional fallback
 * is not applicable, inherited v0.60 behavior selects the first
 * applicable unattempted mode and labels it coverage.
 */
const noHistory=planned.create(
  [verb,adjective,lexical],
  {
    mode:'mastery',
    vocabularyIds:[
      'V000600',
      'V000601',
      'V001170'
    ]
  },
  {attempts:[]}
);

assert.deepStrictEqual(
  noHistory.items.map(x=>({
    vocabularyId:x.vocabularyId,
    mode:x.mode,
    reason:x.reason,
    accuracy:x.reasonAccuracy,
    attempts:x.reasonAttempts
  })),
  [
    {
      vocabularyId:'V000600',
      mode:'vocabulary',
      reason:'rotation',
      accuracy:null,
      attempts:0
    },
    {
      vocabularyId:'V000601',
      mode:'morphology',
      reason:'rotation',
      accuracy:null,
      attempts:0
    },
    {
      vocabularyId:'V001170',
      mode:'vocabulary',
      reason:'coverage',
      accuracy:null,
      attempts:0
    }
  ],
  'empty history must preserve inherited deterministic rotation'
);

/*
 * Partial evidence: preserve coverage-before-repeat behavior.
 */
const coverage=planned.create(
  [verb],
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  {
    attempts:[
      {
        type:'vocabulary-recall',
        vocabularyId:'V000600',
        correct:false
      }
    ]
  }
);

assert.deepStrictEqual(
  {
    mode:coverage.items[0].mode,
    reason:coverage.items[0].reason,
    accuracy:coverage.items[0].reasonAccuracy,
    attempts:coverage.items[0].reasonAttempts
  },
  {
    mode:'morphology',
    reason:'coverage',
    accuracy:null,
    attempts:0
  }
);

/*
 * Complete evidence: preserve weakest-mode selection.
 */
const weakness=planned.create(
  [verb],
  {
    mode:'accuracy',
    vocabularyIds:['V000600']
  },
  {
    attempts:[
      {
        type:'vocabulary-recall',
        vocabularyId:'V000600',
        correct:true
      },
      {
        type:'vocabulary-recall',
        vocabularyId:'V000600',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000600',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000600',
        correct:false
      },
      {
        type:'grammar-recall',
        vocabularyId:'V000600',
        correct:true
      }
    ]
  }
);

assert.deepStrictEqual(
  {
    mode:weakness.items[0].mode,
    reason:weakness.items[0].reason,
    accuracy:weakness.items[0].reasonAccuracy,
    attempts:weakness.items[0].reasonAttempts
  },
  {
    mode:'morphology',
    reason:'weakness',
    accuracy:.5,
    attempts:2
  }
);

/*
 * Equal accuracy: more attempts wins.
 */
const tie=planned.create(
  [verb],
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  {
    attempts:[
      {
        type:'vocabulary-recall',
        vocabularyId:'V000600',
        correct:true
      },
      {
        type:'vocabulary-recall',
        vocabularyId:'V000600',
        correct:false
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000600',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000600',
        correct:false
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000600',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000600',
        correct:false
      },
      {
        type:'grammar-recall',
        vocabularyId:'V000600',
        correct:true
      }
    ]
  }
);

assert.strictEqual(tie.items[0].mode,'morphology');
assert.strictEqual(tie.items[0].reason,'weakness');
assert.strictEqual(tie.items[0].reasonAccuracy,.5);
assert.strictEqual(tie.items[0].reasonAttempts,4);

/*
 * Applicable modes remain controlled by Planned Session.
 */
const restricted=planned.create(
  [adjective,lexical],
  {
    mode:'mastery',
    vocabularyIds:['V000601','V001170']
  },
  {
    attempts:[
      {
        type:'vocabulary-recall',
        vocabularyId:'V000601',
        correct:true
      },
      {
        type:'morphology-recall',
        vocabularyId:'V000601',
        correct:false
      },
      {
        type:'grammar-recall',
        vocabularyId:'V000601',
        correct:false
      },
      {
        type:'vocabulary-recall',
        vocabularyId:'V001170',
        correct:false
      },
      {
        type:'grammar-recall',
        vocabularyId:'V001170',
        correct:false
      }
    ]
  }
);

assert.strictEqual(
  restricted.items[0].mode,
  'morphology'
);

assert.strictEqual(
  restricted.items[1].mode,
  'vocabulary'
);

/*
 * Unknown attempt types do not contribute controlled mode evidence,
 * but inherited v0.60 behavior still recognizes their existence as
 * prior vocabulary history for rotation-versus-coverage semantics.
 */
const unknownIgnored=planned.create(
  [verb],
  {
    mode:'mastery',
    vocabularyIds:['V000600']
  },
  {
    attempts:[
      {
        type:'unknown-recall',
        vocabularyId:'V000600',
        correct:false
      }
    ]
  }
);

assert.strictEqual(
  unknownIgnored.items[0].mode,
  'vocabulary'
);

assert.strictEqual(
  unknownIgnored.items[0].reason,
  'coverage'
);

assert.strictEqual(
  unknownIgnored.items[0].reasonAccuracy,
  null
);

assert.strictEqual(
  unknownIgnored.items[0].reasonAttempts,
  0
);

/*
 * Browser must load evidence before Planned Session.
 */
const html=fs.readFileSync(
  path.join(__dirname,'../web/index.html'),
  'utf8'
);

const adaptiveIndex=html.indexOf(
  '<script src="adaptive-practice.js'
);

const plannedIndex=html.indexOf(
  '<script src="planned-session.js'
);

assert(
  adaptiveIndex>=0,
  'browser must load Adaptive Practice'
);

assert(
  plannedIndex>=0,
  'browser must load Planned Session'
);

assert(
  adaptiveIndex<plannedIndex,
  'Adaptive Practice must load before Planned Session'
);

console.log(
  'PASS: Planned Session consumes Adaptive Practice evidence while ' +
  'preserving v0.60 rotation, coverage, weakness, applicability and ' +
  'deterministic tie-breaking behavior'
);
