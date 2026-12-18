'use strict';
// Shared owner review of AI-drafted grammar content (explanations → Help topics and Rule Explanations, grammar example
// sentences, reworded registry labels, generation decisions) on GRAMMAR-SHEET-nnn CSVs. Extracted from the v2.10
// F21-003 module (web/data/v210-grammar-review.js) for v2.20 F22-005 (AC-F22-007-02); the v2.10 output is hash-pinned
// by tests/grammar-review-pipeline.test.js.
// Only ACCEPTed items whose snapshot still matches, and whose note (if any) has a disposition in the release's
// revisions table, are learner-facing. A Help topic needs its explanation accepted; it shows only its accepted examples.
const crypto=require('crypto');
const ratification=require('./v170-owner-ratification.js');
const DECISIONS=Object.freeze(['ACCEPT','REVISE','REJECT']),AMBIGUOUS=Object.freeze(['AGREE','Y','YES','OK','APPROVE']);
const COLUMNS=Object.freeze(['sheet_id','row','item_id','kind','gp_id','pattern_ja','japanese','kana','zh_tw','en','links','checks',
 'snapshot','owner_decision','owner_note']);
const KIND_ORDER=['EXPLANATION','LABEL','EXAMPLE','GENERATION'];
const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
// Core Examples the v2.10 and v2.20 grammar reviews were drafted and owner-reviewed against (S000001–S003750): later
// promotions add Core Examples but must not change reviewed grammar items.
function coreSentences(last='S003750'){
 const fs=require('fs'),path=require('path'),web=path.join(__dirname,'..'),html=fs.readFileSync(path.join(web,'index.html'),'utf8'),out=new Map();
 for(const m of html.matchAll(/src="(data\/[^"?]*(?:examples|core-examples-coverage)[^"?]*\.js)/g))
  for(const s of require(path.join(web,m[1])).sentences||[])if(/^S\d{6}$/.test(s.id)&&s.id<=last)out.set(s.id,s.japanese);
 return out;
}
const snapshot=i=>crypto.createHash('sha256').update(JSON.stringify([i.id,i.kind,i.gpId,i.content])).digest('hex');
// config: release ('V210'), drafts ({prepare}), revisions ({REVISIONS}), storeData, schema, sheetOf(gpId, item) → part,
// detectOptions (for sentence-engine), relevant(id) → whether a detected pattern is reported on an example row,
// coreLabel (explanation-row text before the Core Examples), held() → Set of item IDs waiting for confirmation,
// topicLevel(pattern, registryEntry) → level fields of the Help topic, browserSchema, and optionally afterConfirm
// ({itemId: fields}): owner text from a confirmation-sheet reply, applied over the confirmed wording, and optionally
// coreLast: the last Core Example a release drafts against (v2.30: 'S004500'; default 'S003750').
function create(config){
 const {release,drafts,revisions,storeData,schema,sheetOf,detectOptions,relevant,coreLabel,held,topicLevel,browserSchema}=config,afterConfirm=config.afterConfirm||{};
 const SHEET=new RegExp('^'+release+'-GRAMMAR-SHEET-\\d{3}$');
 let itemCache=null;
 function items(){
  if(itemCache)return itemCache;
  const d=drafts.prepare(),gp=require('../grammar-patterns.js'),se=require('../sentence-engine.js'),checks=require('./v190-draft-checks.js');
  const core=coreSentences(config.coreLast),out=[];
  for(const p of d.patterns){
   const pj=gp.getById(p.gpId).patternJa,detected=[...core].filter(([,j])=>se.detectGrammarPatterns(j,detectOptions).some(x=>x.id===p.gpId)).length;
   // Earlier Help topics on the same pattern stay unchanged; the row names them so the owner sees the overlap.
   const earlier=require('../help-topics.js').topics.filter(t=>t.category!=='engine-concept'&&t.id<p.helpId&&(t.gpRefs||[]).includes(p.gpId)).map(t=>t.id+' "'+t.titleEn+'"');
   out.push({id:p.helpId,kind:'EXPLANATION',gpId:p.gpId,patternJa:pj,content:{titleJa:p.titleJa,titleZhTW:p.titleZhTW,titleEn:p.titleEn,
    summaryZhTW:p.summaryZhTW,summaryEn:p.summaryEn,coreRefs:p.coreRefs},
    links:'Help topic '+p.helpId+' and Rule Explanation for '+p.gpId+'; CF/AF: '+([...p.cfRefs,...p.afRefs].join(', ')||'none')+
     '; '+coreLabel+': '+(p.coreRefs.map(id=>id+' '+core.get(id)).join(' / ')||'none')+'; the rule detects this pattern in '+detected+' Core Examples'+
     (earlier.length?'; earlier short Help topic kept unchanged as an overview: '+earlier.join(', ')+'; this topic becomes the pattern\'s main topic':''),
    checks:'Drafted by '+d.drafter});
   for(const x of p.examples){
    const found=se.detectGrammarPatterns(x.japanese,detectOptions).map(q=>q.id).filter(relevant);
    out.push({id:x.id,kind:'EXAMPLE',gpId:p.gpId,patternJa:pj,content:{japanese:x.japanese,kana:x.kana,en:x.en,zhTW:x.zhTW},
     links:'Master: '+x.words.map(([w,id])=>w+' '+id).join(', ')+(x.outside.length?'; outside Master: '+x.outside.join(', '):'; no words outside Master'),
     checks:['kana line '+(checks.kanaRunCheck(x.japanese,x.kana)?'OK':'MISMATCH'),'detected as '+(found.includes(p.gpId)?p.gpId:'NOT DETECTED'),
      found.length>1?'also '+found.filter(i=>i!==p.gpId).join(','):null].filter(Boolean).join('; ')});
   }
  }
  for(const l of d.labels)out.push({id:l.id,kind:'LABEL',gpId:l.gpId,patternJa:l.patternJa,content:{proposed:l.proposed},
   links:'Selection-sheet text: '+l.sheetText,checks:l.note});
  for(const g of d.generation)out.push({id:g.id,kind:'GENERATION',gpId:g.gpId,patternJa:gp.getById(g.gpId).patternJa,content:{text:g.text},links:'',checks:'Claude\'s decision, not from an owner note'});
  itemCache=freeze(out.sort((a,b)=>a.gpId.localeCompare(b.gpId)||KIND_ORDER.indexOf(a.kind)-KIND_ORDER.indexOf(b.kind)||a.id.localeCompare(b.id)));
  return itemCache;
 }
 function validateEntry(e){
  if(!e||!SHEET.test(e.sheetId||'')||!Number.isInteger(e.sheetRow)||typeof e.itemId!=='string'||!DECISIONS.includes(e.decision)||e.reviewerType!=='OWNER'||
   e.reviewerId!=='PROJECT_OWNER'||!/^\d{4}-\d{2}-\d{2}$/.test(e.reviewDate||'')||!/^[a-f0-9]{64}$/.test(e.snapshot||'')||typeof e.ownerNote!=='string')
   throw new Error('Invalid owner grammar decision');
  return e;
 }
 function history(source=storeData){
  if(!source||source.schema!==schema||!Array.isArray(source.decisions))throw new Error('Unsupported owner grammar store');
  return freeze(source.decisions.map(e=>validateEntry(JSON.parse(JSON.stringify(e)))));
 }
 function latest(source=storeData){const m=new Map();for(const e of history(source))m.set(e.itemId,e);return m;}
 const disposition=new Map(revisions.REVISIONS.map(r=>[r[0],r]));
 // Learner-facing items with their effective content (owner revisions applied); items held for confirmation wait.
 function accepted(source=storeData,heldIds=held()){
  const d=latest(source);
  return freeze(items().filter(i=>{const e=d.get(i.id);return e&&e.decision==='ACCEPT'&&e.snapshot===snapshot(i)&&(!e.ownerNote||disposition.has(i.id))&&!heldIds.has(i.id);})
   .map(i=>{const r=disposition.get(i.id),c=r&&r[1]==='TEXT_REVISED'?{...i.content,...r[3]}:i.content;return {...i,content:afterConfirm[i.id]?{...c,...afterConfirm[i.id]}:c,revisedByOwnerNote:!!(r&&r[1]==='TEXT_REVISED')};}));
 }
 function status(source=storeData){
  const d=latest(source),all=items(),c={ACCEPT:0,REVISE:0,REJECT:0};let stale=0,waiting=0;
  for(const i of all){const e=d.get(i.id);if(!e)continue;if(e.snapshot!==snapshot(i)){stale++;continue;}c[e.decision]++;if(e.decision==='ACCEPT'&&e.ownerNote&&!disposition.has(i.id))waiting++;}
  return {items:all.length,decided:c.ACCEPT+c.REVISE+c.REJECT,pending:all.length-c.ACCEPT-c.REVISE-c.REJECT-stale,counts:c,stale,notesAwaitingDisposition:waiting,awaitingConfirmation:[...held()],learnerFacing:accepted(source).length};
 }
 // Help topics and examples for the browser: only accepted content.
 function browserData(source=storeData){
  const acc=accepted(source),d=drafts.prepare(),byId=new Map(acc.map(i=>[i.id,i])),gp=require('../grammar-patterns.js');
  const topics=[],examples=[];
  for(const p of d.patterns){
   const ex=p.examples.filter(x=>byId.has(x.id)).map(x=>{const {words,...c}=byId.get(x.id).content;return {id:x.id,gpId:p.gpId,...c,vocabularyIds:(words||x.words).map(w=>w[1])};});
   examples.push(...ex);
   const e=byId.get(p.helpId);if(!e)continue;const c=e.content;
   topics.push({id:p.helpId,key:p.key,category:'grammar',...topicLevel(p,gp.getById(p.gpId)),titleJa:c.titleJa,titleZhTW:c.titleZhTW,titleEn:c.titleEn,
    summaryZhTW:c.summaryZhTW,summaryEn:c.summaryEn,cfRefs:p.cfRefs,gpRefs:[p.gpId],afRefs:p.afRefs,sentenceRefs:c.coreRefs,examples:ex.map(x=>x.japanese),aiDrafted:true});
  }
  const labels={};for(const i of acc)if(i.kind==='LABEL')labels[i.gpId]=i.content.proposed;
  const generation=acc.filter(i=>i.kind==='GENERATION').map(i=>i.id);
  return freeze({schema:browserSchema,topics,examples,labels,generation});
 }
 // number is the sheet number; part selects the patterns (sheetOf); part defaults to number.
 function prepareSheet({number,part=number,source=storeData}={}){
  const id=release+'-GRAMMAR-SHEET-'+String(number).padStart(3,'0'),d=latest(source);
  const rows=items().filter(i=>sheetOf(i.gpId,i)===part).filter(i=>{const e=d.get(i.id);return !e||e.snapshot!==snapshot(i)||e.decision==='REVISE';})
   .map((i,n)=>{const c=i.content;
    const ja=i.kind==='EXPLANATION'?c.titleJa:i.kind==='EXAMPLE'?c.japanese:i.kind==='LABEL'?i.patternJa:'';
    const zh=i.kind==='EXPLANATION'?c.titleZhTW+'\n'+c.summaryZhTW:i.kind==='EXAMPLE'?c.zhTW:i.kind==='LABEL'?'(Chinese label unchanged)':'';
    const en=i.kind==='EXPLANATION'?c.titleEn+'\n'+c.summaryEn:i.kind==='EXAMPLE'?c.en:i.kind==='LABEL'?c.proposed:c.text;
    return freeze({sheet_id:id,row:String(n+1),item_id:i.id,kind:i.kind,gp_id:i.gpId,pattern_ja:i.patternJa,japanese:ja,kana:i.kind==='EXAMPLE'?c.kana:'',
     zh_tw:zh,en,links:i.links,checks:i.checks,snapshot:'sha256:'+snapshot(i),owner_decision:'',owner_note:''});});
  return freeze({sheetId:id,rows,approvalImplied:false});
 }
 function importSheet(csvText,{reviewDate,source=storeData}={}){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(reviewDate||''))throw new Error('Review date YYYY-MM-DD required');
  const table=ratification.parseCsv(csvText);
  if(!table.length||table[0].join(',')!==COLUMNS.join(','))throw new Error('Sheet header changed; re-export the sheet');
  const live=new Map(items().map(i=>[i.id,i])),prior=history(source),entries=[],seen=new Set();let id=null;
  table.slice(1).forEach((cells,k)=>{
   const line=k+2;if(cells.length!==COLUMNS.length)throw new Error('Sheet line '+line+': wrong column count');
   const r=Object.fromEntries(COLUMNS.map((c,j)=>[c,cells[j].trim()]));
   if(id===null){id=r.sheet_id;if(!SHEET.test(id))throw new Error('Not a '+release+' grammar sheet: '+id);if(prior.some(e=>e.sheetId===id))throw new Error(id+' was already imported');}
   if(r.sheet_id!==id)throw new Error('Sheet line '+line+': mixed sheet IDs');
   if(seen.has(r.item_id))throw new Error('Sheet line '+line+': duplicate row');seen.add(r.item_id);
   const i=live.get(r.item_id);if(!i||'sha256:'+snapshot(i)!==r.snapshot)throw new Error('Sheet line '+line+' ('+r.item_id+'): item changed since export; re-export');
   const dec=r.owner_decision.toUpperCase();if(!dec)return;
   if(AMBIGUOUS.includes(dec))throw new Error('Sheet line '+line+': "'+r.owner_decision+'" is ambiguous; write ACCEPT, REVISE or REJECT');
   if(!DECISIONS.includes(dec))throw new Error('Sheet line '+line+': owner_decision must be blank, ACCEPT, REVISE or REJECT');
   if(dec!=='ACCEPT'&&!r.owner_note)throw new Error('Sheet line '+line+': '+dec+' needs owner_note');
   entries.push(validateEntry({sheetId:id,sheetRow:Number(r.row),itemId:r.item_id,decision:dec,reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',
    reviewDate,snapshot:r.snapshot.slice(7),ownerNote:r.owner_note}));
  });
  if(id===null)throw new Error('Sheet has no rows');
  return freeze({sheetId:id,rows:seen.size,entries,pending:seen.size-entries.length,approvalImplied:false});
 }
 return Object.freeze({SCHEMA:schema,COLUMNS,DECISIONS,SHEET_OF:sheetOf,items,snapshot,history,latest,accepted,status,browserData,prepareSheet,importSheet});
}
module.exports=Object.freeze({COLUMNS,DECISIONS,coreSentences,snapshot,create});
