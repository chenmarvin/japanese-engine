'use strict';

const assert=require('assert');
const fs=require('fs');
const path=require('path');

const app=fs.readFileSync(
  path.join(__dirname,'../web/app.js'),'utf8'
);

const html=fs.readFileSync(
  path.join(__dirname,'../web/index.html'),'utf8'
);

const exerciseStart=app.indexOf(
  'function makeSessionExercise('
);

const exerciseEnd=app.indexOf(
  'function sessionSelectionReason(',exerciseStart
);

assert(exerciseStart>=0&&exerciseEnd>exerciseStart);

const exercise=app.slice(exerciseStart,exerciseEnd);

assert(
  exercise.includes(
    'JapanesePracticeLearningEvidence.createVocabularyRecall('
  )
);

assert(
  exercise.includes(
    'JapanesePracticeEngine.createMorphologyRecall('
  )
);

assert(
  exercise.includes(
    'JapanesePracticeEngine.createGrammarRecall('
  )
);

const start=app.indexOf('function renderSession(');
const end=app.indexOf('function returnToVocabulary(',start);

assert(start>=0&&end>start);

const session=app.slice(start,end);

assert(
  session.includes('bundle=makeSessionExercise(item)')
);

assert(
  session.includes('q=bundle.exercise||bundle')
);

assert(
  session.includes('learningEvidence=bundle.evidence||null')
);

assert(
  session.includes('id="sessionLearningEvidence" hidden')
);

const check=session.indexOf(
  'JapanesePracticeEngine.check(q,'
);

const progress=session.indexOf(
  'JapaneseProgressEngine.record(progressState,q,'
);

const record=session.indexOf(
  'JapanesePlannedSession.record(learningSession,item,r)'
);

const reveal=session.indexOf(
  'renderSessionLearningEvidence(learningEvidence)'
);

assert(
  check>=0&&progress>check&&record>progress&&reveal>record
);

assert(
  session.includes('JapaneseLearningRecommendations.path(')
);

assert(session.includes('saveSession()'));
assert(session.includes('savePendingPath()'));

const helperStart=app.indexOf(
  'function renderSessionLearningEvidence('
);

assert(helperStart>=0&&helperStart<start);

const helper=app.slice(helperStart,start);

for(const name of [
  'sentencePatternIds',
  'grammarPatternIds',
  'expressionPatternIds',
  'helpIds'
]){
  assert(helper.includes(name),'Missing '+name);
}

assert(
  helper.includes(
    "typeof document.createElement!=='function'"
  )
);

assert(!helper.includes('innerHTML'));

assert(
  html.includes('practice-learning-evidence.js?v=1501')
);

console.log(
  'PASS: v1.50 Session Learning Evidence preserves '+
  'answer checking, Progress, Planned Session, '+
  'Guided Learning Path and Help separation'
);
