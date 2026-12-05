'use strict';
// v2.00 F20-003 owner review sheets.
//   node scripts/v200-review-sheets.js export N            write docs/reviews/owner-sheets/V200-REVIEW-SHEET-NNN.csv
//   node scripts/v200-review-sheets.js import FILE --date YYYY-MM-DD   record the owner's decisions
//   node scripts/v200-review-sheets.js status              drafted / checked / reviewed counts
//   node scripts/v200-review-sheets.js confirm-export N    write V200-CONFIRM-SHEET-NNN.csv (changes awaiting confirmation)
//   node scripts/v200-review-sheets.js confirm-import FILE --date YYYY-MM-DD
const runner=require('./entry-review-sheets.js');
const sheets=require('../web/data/v200-review-sheets.js');
function status(){
 const d=require('../web/data/v200-drafts.js'),p=d.prepare(),c=d.checks(),e=require('../web/data/v200-effective-entries.js').prepare();
 const done=new Set(require('../web/data/v200-confirm-sheets.js').readStore().decisions.map(x=>x.sourceRef));
 return {target:p.target,drafted:p.draftedCount,blocked:c.blocked,flags:c.counts,sheets:sheets.MAX_SHEETS,
  accepted:e.accepted,revisedByNote:e.revisedByNote,effectiveBlocked:e.checks.blocked,guidanceForV210:e.guidance.length,
  awaitingConfirmation:e.confirmPending.filter(r=>!done.has(r)).length};
}
const run=argv=>runner.run(sheets,status,argv,require('../web/data/v200-confirm-sheets.js'));
if(require.main===module)console.log(JSON.stringify(run(process.argv.slice(2))));
module.exports={run};
