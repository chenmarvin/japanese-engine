'use strict';
// v2.70 F27-003 owner review sheets (shared runner, scripts/entry-review-sheets.js).
//   node scripts/v270-review-sheets.js export N            write docs/reviews/owner-sheets/V270-REVIEW-SHEET-NNN.csv
//   node scripts/v270-review-sheets.js import FILE --date YYYY-MM-DD   record the owner's decisions
//   node scripts/v270-review-sheets.js status              drafted / checked / reviewed counts
const runner=require('./entry-review-sheets.js');
const sheets=require('../web/data/v270-review-sheets.js');
function status(){
 const d=require('../web/data/v270-drafts.js'),p=d.prepare(),c=d.checks();
 return {target:p.target,drafted:p.draftedCount,blocked:c.blocked,flags:c.counts,sheets:sheets.MAX_SHEETS};
}
const run=argv=>runner.run(sheets,status,argv);
if(require.main===module)console.log(JSON.stringify(run(process.argv.slice(2))));
module.exports={run};
