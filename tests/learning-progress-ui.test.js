'use strict';

const assert=require('assert');
const fs=require('fs');

const app=fs.readFileSync(
  require.resolve('../web/app.js'),'utf8'
);

const html=fs.readFileSync(
  require.resolve('../web/index.html'),'utf8'
);

const pkg=require('../package.json');

const scripts=[
  'practice-learning-evidence.js',
  'progress-engine.js',
  'learning-progress-evidence.js',
  'app.js'
];

const positions=scripts.map(name=>{
  const match=html.match(
    new RegExp(
      '<script\\s+src="'+
      name.replace(/\./g,'\\.')+
      '(?:\\?[^"]*)?"\\s*></script>'
    )
  );
  assert(match,'Missing '+name);
  return html.indexOf(match[0]);
});

for(let i=1;i<positions.length;i++){
  assert(positions[i]>positions[i-1]);
}

const practiceStart=app.indexOf(
  'function renderPractice('
);

const practiceEnd=app.indexOf(
  'function renderProgress(',practiceStart
);

const sessionStart=app.indexOf(
  'function renderSession('
);

const sessionEnd=app.indexOf(
  'function returnToVocabulary(',sessionStart
);

assert(practiceStart>=0&&practiceEnd>practiceStart);
assert(sessionStart>=0&&sessionEnd>sessionStart);

for(const section of [
  app.slice(practiceStart,practiceEnd),
  app.slice(sessionStart,sessionEnd)
]){
  const record=section.indexOf(
    'JapaneseProgressEngine.record(progressState,q,'
  );

  const trace=section.indexOf(
    'JapaneseLearningProgressEvidence.link(progressState,bundle)'
  );

  assert(record>=0&&trace>record);

  assert(
    section.slice(record,trace).includes('saveProgress()')
  );

  assert(
    section.slice(0,trace).includes(
      'const learningEvidence=bundle.evidence||null'
    )||
    section.slice(0,trace).includes(
      'learningEvidence=bundle.evidence||null'
    )
  );

  assert(
    section.includes('if(learningEvidence){')
  );
}

for(const command of [
  'node tests/learning-progress-evidence.test.js',
  'node tests/learning-progress-source005.test.js',
  'node tests/learning-progress-ui.test.js'
]){
  assert.strictEqual(
    pkg.scripts.test.split('&&')
      .map(x=>x.trim())
      .filter(x=>x===command).length,
    1
  );
}

console.log(
  'PASS: v1.50 Progress Evidence integrates into '+
  'Practice and Session after Progress recording, '+
  'preserving existing learning flows'
);
