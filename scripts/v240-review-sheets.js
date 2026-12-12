'use strict';
// v2.40 F24-003 owner review sheets (shared runner, scripts/entry-review-sheets.js).
//   node scripts/v240-review-sheets.js export N            write docs/reviews/owner-sheets/V240-REVIEW-SHEET-NNN.csv
//   node scripts/v240-review-sheets.js import FILE --date YYYY-MM-DD   record the owner's decisions
//   node scripts/v240-review-sheets.js status              drafted / checked / reviewed counts
//   node scripts/v240-review-sheets.js confirm-export N    write V240-CONFIRM-SHEET-NNN.csv (changes awaiting confirmation)
//   node scripts/v240-review-sheets.js confirm-import FILE --date YYYY-MM-DD
const runner=require('./entry-review-sheets.js');
const sheets=require('../web/data/v240-review-sheets.js');
function status(){
 const d=require('../web/data/v240-drafts.js'),p=d.prepare(),c=d.checks(),e=require('../web/data/v240-effective-entries.js').prepare();
 const done=new Set(require('../web/data/v240-confirm-sheets.js').readStore().decisions.map(x=>x.sourceRef));
 return {target:p.target,drafted:p.draftedCount,blocked:c.blocked,flags:c.counts,sheets:sheets.MAX_SHEETS,
  accepted:e.accepted,revisedByNote:e.revisedByNote,effectiveBlocked:e.checks.blocked,guidanceForLater:e.guidance.length,
  awaitingConfirmation:e.confirmPending.filter(r=>!done.has(r)).length};
}
const run=argv=>runner.run(sheets,status,argv,require('../web/data/v240-confirm-sheets.js'));
if(require.main===module)console.log(JSON.stringify(run(process.argv.slice(2))));
module.exports={run};
