'use strict';

const assert=require('assert');
const fs=require('fs');
const path=require('path');

const root=path.join(__dirname,'../web');

const app=fs.readFileSync(
  path.join(root,'app.js'),'utf8'
);

const html=fs.readFileSync(
  path.join(root,'index.html'),'utf8'
);

const scripts=[
  'sentence-learning-evidence.js',
  'practice-engine.js',
  'practice-learning-evidence.js',
  'app.js'
];

const positions=scripts.map(name=>{
  const escaped=name.replace(/\./g,'\\.');
  const match=html.match(
    new RegExp(
      '<script\\s+src="'+escaped+
      '(?:\\?[^"]*)?"\\s*></script>'
    )
  );
  assert(match,'Missing script '+name);
  return html.indexOf(match[0]);
});

for(let i=1;i<positions.length;i++){
  assert(
    positions[i]>positions[i-1],
    'Incorrect script order '+scripts[i]
  );
}

const start=app.indexOf('function practiceExercise(');
const end=app.indexOf('function renderProgress(',start);

assert(start>=0&&end>start);

const section=app.slice(start,end);

assert(
  section.includes(
    'JapanesePracticeLearningEvidence.createVocabularyRecall('
  )
);

assert(
  section.includes('const q=bundle.exercise||bundle;')
);

assert(
  section.includes('const learningEvidence=bundle.evidence||null;')
);

assert(
  section.includes('id="practiceLearningEvidence" hidden')
);

const check=section.indexOf(
  'JapanesePracticeEngine.check(q,'
);

const record=section.indexOf(
  'JapaneseProgressEngine.record(progressState,q,'
);

const reveal=section.indexOf(
  'renderPracticeLearningEvidence(learningEvidence)'
);

assert(check>=0&&record>check&&reveal>record);

assert(
  !section.slice(0,check).includes(
    'renderPracticeLearningEvidence(learningEvidence)'
  ),
  'Evidence must remain hidden before answer checking'
);

const helperStart=app.indexOf(
  'function renderPracticeLearningEvidence('
);

assert(helperStart>=0);

const helper=app.slice(helperStart,start);

for(const field of [
  'sentencePatternIds',
  'grammarPatternIds',
  'expressionPatternIds',
  'helpIds'
]){
  assert(helper.includes(field),'Missing '+field);
}

assert(helper.includes('root.hidden=false'));
assert(helper.includes('textContent='));
assert(!helper.includes('innerHTML'));

const sessionStart=app.indexOf(
  'function makeSessionExercise('
);

assert(sessionStart>=0);

const sessionEnd=app.indexOf(
  'function sessionSelectionReason(',sessionStart
);

assert(sessionEnd>sessionStart);

const session=app.slice(sessionStart,sessionEnd);

assert(
  session.includes(
    'JapanesePracticeLearningEvidence.createVocabularyRecall('
  ),
  'Session Vocabulary must use Learning Evidence Adapter'
);

console.log(
  'PASS: v1.50 Practice UI loads Learning Evidence, '+
  'reveals references after answer checking, '+
  'preserves progress recording and session boundary'
);
