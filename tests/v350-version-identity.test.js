'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pkg = require('../package.json');
const html = fs.readFileSync(
  path.join(root, 'web/index.html'), 'utf8'
);

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const expected = 'v' + pkg.version;
const escaped = escapeRegex(expected);

assert(
  pkg.version === '3.50.0',
  'Unapproved version identity: ' + pkg.version
);

assert(
  new RegExp('<title>Japanese Engine ' + escaped + '</title>')
    .test(html),
  'Browser title does not match package version'
);

assert(
  new RegExp(
    '<span class="version">' + escaped + '</span>'
  ).test(html),
  'Browser header does not match package version'
);

assert(
  new RegExp(
    '<footer>Japanese Engine · JE-SRS-001 · ' +
    escaped + '</footer>'
  ).test(html),
  'Browser footer does not match package version'
);

assert.strictEqual(
  html.split(expected).length - 1,
  3,
  'Expected exactly three current browser version labels'
);

console.log(
  'PASS: package/browser version identity consistent: ' +
  pkg.version
);
