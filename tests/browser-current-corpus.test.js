const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const web=path.join(__dirname,'..','web');
const html=fs.readFileSync(path.join(web,'index.html'),'utf8');
const nodes=new Map();
function node(selector){if(!nodes.has(selector))nodes.set(selector,{value:'',hidden:false,textContent:'',innerHTML:'',dataset:{},addEventListener(){},classList:{add(){},remove(){}}});return nodes.get(selector);}
node('#jlpt').value='all';node('#pos').value='all';
const document={documentElement:{lang:''},querySelector:node,querySelectorAll(){return[];},addEventListener(){}};
const context=vm.createContext({document,window:{scrollTo(){}}});context.globalThis=context;
const scripts=[...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)];
assert(scripts.length>0,'page must contain scripts');
for(const [,src,inline] of scripts){
  if(src){const file=src.split('?')[0];vm.runInContext(fs.readFileSync(path.join(web,file),'utf8'),context,{filename:file});}
  else vm.runInContext(inline,context,{filename:'index.html:inline'});
}
const vocabulary=context.JapaneseMasterVocabulary.entries,examples=context.JapaneseExampleSentences;
assert.strictEqual(vocabulary.length,320,'page must load current Master Vocabulary');
assert.strictEqual(examples.sentences.length,320,'page must load every current Core Example');
assert.strictEqual(examples.links.filter(l=>l.role==='primary').length,320,'page must load one primary link per vocabulary record');
assert.strictEqual(node('#count').textContent,'320 個單字','rendered unfiltered browser count must be 320');
assert(node('#list').innerHTML.includes('V000320'),'last current entry must be visible');
assert(node('#status').innerHTML.includes('320/320 (100%)'),'status must reflect current example coverage');
assert.strictEqual(context.JapaneseHelpEngine.getTopic('HT000030').key,'destinationMotion','new Help must load on the same page');
console.log('PASS: index.html browser startup renders 320 vocabulary entries, 320 linked examples, current status and HT000030');
