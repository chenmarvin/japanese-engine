'use strict';
// Builds one self-contained HTML file from web/ for trying a branch without touching the published site.
// Usage: node scripts/build-test-page.js <output.html> [build number]
const fs=require('fs'),path=require('path'),web=path.join(__dirname,'..','web'),out=process.argv[2],build=process.argv[3]||'';
if(!out)throw new Error('output path required');
const read=f=>fs.readFileSync(path.join(web,f.split('?')[0]),'utf8');
let html=fs.readFileSync(path.join(web,'index.html'),'utf8');
html=html.replace(/<link rel="stylesheet" href="([^"]+)"\s*\/?>/g,(_,f)=>'<style>\n'+read(f)+'\n</style>');
html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>\n'+read(f).replace(/<\/(script)/gi,'<\\/$1').replace(/<!--/g,'<\\!--')+'\n</script>');
html=html.replace(/<title>[^<]*<\/title>/,()=>'<title>TEST - Japanese Engine unit study</title>');
html=html.replace(/<body[^>]*>/,m=>m+'<div style="background:#fff3cd;color:#5c4300;padding:8px 14px;text-align:center;font-size:.9rem">測試版 / Test version '+build+' · 與正式網站的進度分開 / separate from the live site</div>');
if(/<script src=|<link rel="stylesheet"/.test(html.replace(/<script>[\s\S]*?<\/script>/g,'')))throw new Error('unresolved asset');
fs.writeFileSync(out,html);console.log(out,(html.length/1e6).toFixed(1)+' M characters');
