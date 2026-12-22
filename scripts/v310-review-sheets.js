'use strict';
// v3.10 F31-005 owner review sheets (shared runner, scripts/entry-review-sheets.js).
//   node scripts/v310-review-sheets.js export N            write docs/reviews/owner-sheets/V310-REVIEW-SHEET-NNN.csv
//   node scripts/v310-review-sheets.js import FILE --date YYYY-MM-DD   record the owner's decisions
//   node scripts/v310-review-sheets.js status              drafted / checked counts
// The effective-entry and confirmation modules (as v300-effective-entries.js and v300-confirm-sheets.js) are added when
// the sheets are returned, together with the confirm-export / confirm-import actions.
const runner=require('./entry-review-sheets.js');
const sheets=require('../web/data/v310-review-sheets.js');
function status(){
 const d=require('../web/data/v310-drafts.js'),p=d.prepare(),c=d.checks();
 return {target:p.target,drafted:p.draftedCount,blocked:c.blocked,flags:c.counts,sheets:sheets.MAX_SHEETS,reviewed:sheets.readStore().decisions.length};
}
const run=argv=>runner.run(sheets,status,argv);
if(require.main===module)console.log(JSON.stringify(run(process.argv.slice(2))));
module.exports={run};
