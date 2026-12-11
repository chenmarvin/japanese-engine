'use strict';
// v2.30 grammar-explanation wording confirmation: sheet | import SHEET.csv [--date YYYY-MM-DD]
// Import rewrites web/data/v230-grammar-browser.js, since confirmed explanations become learner-facing.
const path=require('path');
const cli=require('./grammar-confirm-cli.js').make({release:'V230',confirm:require('../web/data/v230-grammar-confirm.js'),
 store:'web/data/v230-owner-grammar-confirm-decisions.json',reviewScript:path.join(__dirname,'v230-grammar-review.js')});
if(require.main===module)cli.main(process.argv.slice(2));
module.exports=Object.freeze({sheet:cli.sheet,importFile:cli.importFile});
