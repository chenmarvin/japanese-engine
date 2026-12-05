'use strict';
// v1.90 F9-003 owner review sheets.
//   node scripts/v190-review-sheets.js export N            write docs/reviews/owner-sheets/V190-REVIEW-SHEET-NNN.csv
//   node scripts/v190-review-sheets.js import FILE --date YYYY-MM-DD   record the owner's decisions
//   node scripts/v190-review-sheets.js status              drafted / checked / reviewed counts
const runner=require('./entry-review-sheets.js');
const sheets=require('../web/data/v190-review-sheets.js');
function status(){
 const d=require('../web/data/v190-drafts.js').prepare(),c=require('../web/data/v190-draft-checks.js').prepare();
 return {target:d.target,drafted:d.draftedCount,blocked:c.blocked,flags:c.counts};
}
const run=argv=>runner.run(sheets,status,argv);
if(require.main===module)console.log(JSON.stringify(run(process.argv.slice(2))));
module.exports={run};
