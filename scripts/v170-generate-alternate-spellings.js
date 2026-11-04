'use strict';
// Regenerates web/data/v170-alternate-spellings.js from recorded owner ACCEPT decisions.
const fs=require('fs'),path=require('path');
const source=require('../web/data/v170-alternate-spellings-source.js');
const target=path.join(__dirname,'..','web','data','v170-alternate-spellings.js');
function generate(ownerDecisions){
 const result=source.current(ownerDecisions);
 fs.writeFileSync(target,source.renderBrowser(result));
 return {path:path.relative(path.join(__dirname,'..'),target),links:result.linkCount,masterWords:result.masterWordCount,unresolved:result.unresolved.length};
}
if(require.main===module)console.log(JSON.stringify(generate()));
module.exports=Object.freeze({generate,target});
