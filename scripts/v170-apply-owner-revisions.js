'use strict';
// Regenerates web/data/v170-owner-revisions.js (browser overlay) from owner "apply AI proposal" REVISE
// decisions. Draft files and AI reports are not modified; promotion is not performed.
const fs=require('fs'),path=require('path');
const revisions=require('../web/data/v170-owner-applied-revisions.js');
const target=path.join(__dirname,'..','web','data','v170-owner-revisions.js');
function generate(store){
 const records=require('../web/data/v170-ai-editorial-packet.js').prepare().records;
 const result=revisions.prepare(records,store);
 fs.writeFileSync(target,revisions.renderBrowser(result));
 return {path:path.relative(path.join(__dirname,'..'),target),revisions:result.count,
  fields:result.revisions.reduce((n,r)=>n+r.changedFields.length,0),draftFilesChanged:0,promotionPerformed:false};
}
if(require.main===module)console.log(JSON.stringify(generate()));
module.exports=Object.freeze({generate,target});
