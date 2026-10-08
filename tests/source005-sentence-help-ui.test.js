'use strict';

const assert=require('assert');
const fs=require('fs');
const path=require('path');

const read=p=>fs.readFileSync(
  path.join(__dirname,'..',p),
  'utf8'
);

const html=read('web/index.html');
const app=read('web/app.js');
const helpUI=read('web/help-ui.js');

const moduleTag='sentence-help-links.js';

const topicsAt=html.indexOf('src="help-topics.js');
const linksAt=html.indexOf('src="'+moduleTag);
const appAt=html.indexOf('src="app.js');

assert(topicsAt>=0,'Help topics script missing');

assert(
  linksAt>topicsAt,
  'Sentence Help module must load after Help Topics'
);

assert(
  appAt>linksAt,
  'Sentence Help module must load before app.js'
);

assert.strictEqual(
  html.split('src="'+moduleTag).length-1,
  1,
  'Sentence Help module must load exactly once'
);

assert(
  app.includes('JapaneseSentenceHelpLinks.getTopicsForSentence(s.id)'),
  'Example panel must resolve controlled Help by Sentence ID'
);

assert(
  app.includes('data-help-id="${t.id}"'),
  'Sentence Help links must expose controlled Help IDs'
);

assert(
  helpUI.includes("topic.dataset.helpId"),
  'Existing Help UI must handle direct Help links'
);

assert(
  helpUI.includes(
    "document.querySelector('#helpSearch').value=''"
  ),
  'Help navigation must clear stale search filters'
);

console.log(
  'PASS: Source005 sentence Help module load order, '+
  'example-panel wiring and direct Help navigation'
);
