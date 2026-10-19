'use strict';
const assert=require('assert');
const fs=require('fs');
const os=require('os');
const path=require('path');
const vm=require('vm');
function load(filename,bindings){
 const file=path.join(__dirname,'..',filename),module={exports:{}};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{module,require:name=>
  Object.hasOwn(bindings,name)?bindings[name]:require(path.resolve(path.dirname(file),name))},{filename:file});
 return module.exports;
}
const clone=value=>JSON.parse(JSON.stringify(value));
const row=id=>({selectionId:'FIXTURE-'+id,sourceEntryId:'fixture-'+id,
 sourceRef:'Source005:fixture-'+id,japanese:'検証語'+id,kana:'けんしょうご',
 sourcePosEvidence:['N'],sameKanaMasterIds:[],status:'PROVISIONAL_CONTENT_PENDING_REVIEW',eligibleForPromotion:false,
 review:{canonicalHeadword:'検証語'+id,correctedKana:'',romaji:'kenshougo',
  meanings:{en:'fixture','zh-TW':'測試'},coreExampleJapanese:'検証語'+id+'です。',
  coreExampleKana:'けんしょうごです。',coreExampleTranslations:{en:'Fixture.','zh-TW':'測試。'},
  reviewerApproved:false,coreExampleReviewed:false,draftReviewNote:'Fixture only'}});
let liveRows=[row(1),row(2),row(3)];
const workbook={prepare:()=>({batches:[{records:liveRows}]})};
const handoff=load('web/data/v170-editorial-review-dossier.js',{
 './v170-expansion-review-workbook.js':workbook,
 './v170-linguistic-risk-triage.js':{prepare:()=>({records:[{selectionId:liveRows[0].selectionId,reasons:['SOURCE_READING_CONFLICT']}]})}
});
const exported=handoff.prepare(2),original=exported.batches[0].records[0];
assert.strictEqual(exported.recordCount,3);
assert.strictEqual(exported.batchCount,2);
assert.strictEqual(exported.batches[1].records.length,1);
assert.strictEqual(original.review.decision,'PENDING');
assert.strictEqual(original.source.review.reviewerApproved,false);
assert.strictEqual(original.linguisticRisks[0],'SOURCE_READING_CONFLICT');
assert(Object.isFrozen(original.source.review.meanings));
assert(!Object.isFrozen(liveRows[0]),'Export must not freeze caller source objects');
assert.strictEqual(handoff.importReviewed(exported).counts.PENDING,3);
const completed=()=>({...clone(original),review:{decision:'ACCEPT',reviewerId:'fixture-only',
 reviewDate:'2026-10-19',evidence:'Temporary test evidence, not production review'}});
const reviewed=handoff.importReviewed(exported,[completed()]);
assert.strictEqual(reviewed.counts.ACCEPT,1);
assert.strictEqual(reviewed.counts.PENDING,2);
assert.strictEqual(reviewed.reviewCoverage.complete,false);
assert.strictEqual(reviewed.promotionPerformed,false);
assert.strictEqual(reviewed.approvalImplied,false);
assert(Object.isFrozen(reviewed.decisions[0]));
for(const decision of ['ACCEPT','REVISE','REJECT','DEFER'])
 assert.strictEqual(handoff.importReviewed(exported,[{...completed(),review:{...completed().review,decision}}]).counts[decision],1);
for(const change of [{decision:'PENDING'},{decision:'UNKNOWN'},{reviewerId:''},{evidence:''},
 {reviewDate:'2026-02-30'},{reviewerId:42}])
 assert.throws(()=>handoff.importReviewed(exported,[{...completed(),review:{...completed().review,...change}}]));
for(const change of [
 r=>r.source.kana='べつ',r=>r.source.review.coreExampleKana='べつ',
 r=>r.source.review.meanings.en='changed',r=>r.source.review.meanings['zh-TW']='改變',
 r=>r.source.review.coreExampleTranslations.en='changed',
 r=>r.source.review.coreExampleJapanese='changed',r=>r.source.sourcePosEvidence.push('V1'),
 r=>r.source.review.romaji='changed',r=>r.source.review.draftReviewNote='changed',
 r=>r.linguisticRisks.push('NEW'),r=>r.canonicalCollisions.exactMasterIds.push('V000001'),
 r=>r.eligibleForPromotion=true,r=>r.sourceRef='Source005:FORGED'
]){const edited=completed();change(edited);assert.throws(()=>handoff.importReviewed(exported,[edited]),/snapshot mismatch/);}
const reordered=completed();
reordered.source.review.meanings={'zh-TW':original.source.review.meanings['zh-TW'],en:original.source.review.meanings.en};
assert.strictEqual(handoff.importReviewed(exported,[reordered]).decisions.length,1);
const forged=clone(exported);forged.batches[0].records[0].source.review.coreExampleKana='forged';
assert.throws(()=>handoff.importReviewed(forged,[{...completed(),source:forged.batches[0].records[0].source}]),/snapshot mismatch/);
liveRows[0].review.coreExampleKana='changed after export';
assert.throws(()=>handoff.importReviewed(exported,[completed()]),/snapshot mismatch/);
liveRows=[row(1),row(2),row(3)];liveRows[2].review.romaji='unrelated';
assert.strictEqual(handoff.importReviewed(exported,[completed()]).decisions.length,1);
assert.throws(()=>handoff.importReviewed(exported,[completed(),completed()]),/duplicate/);
assert.throws(()=>handoff.importReviewed(exported,[{...completed(),selectionId:'UNKNOWN'}]),/Unknown/);
const duplicate=clone(exported);duplicate.batches[1].records.push(clone(original));
assert.throws(()=>handoff.importReviewed(duplicate,[completed()]),/duplicate/);
for(const bad of [null,{...exported,schema:'OLD'},{...exported,snapshotVersion:2}])
 assert.throws(()=>handoff.importReviewed(bad,[completed()]),/fresh dossier/);
for(const size of [0,501,1.5])assert.throws(()=>handoff.prepare(size),/Batch size/);

const script=load('scripts/v170-editorial-review.js',{
 fs,path,'../web/data/v170-editorial-review-dossier.js':handoff
});
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'v170-editorial-'));
try{
 const runCli=args=>{
  const module={exports:{}},output=[],errors=[],process={argv:['node','editorial-review.js',...args],exitCode:0};
  const requireCli=name=>name==='../web/data/v170-editorial-review-dossier.js'?handoff:require(name);
  requireCli.main=module;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/v170-editorial-review.js'),'utf8'),{
   module,require:requireCli,process,console:{log:value=>output.push(value),error:value=>errors.push(value)}});
  return {status:process.exitCode,stdout:output.join('\n'),stderr:errors.join('\n')};
 };
 for(const args of [[],['export'],['assess','one'],['unknown','one']]){
  const cli=runCli(args);assert.strictEqual(cli.status,2);assert(cli.stderr.includes('Usage:'));
 }
 const dossier=path.join(folder,'dossier.json'),edits=path.join(folder,'edits.json'),output=path.join(folder,'decisions.json');
 const exportedCli=runCli(['export',dossier]);assert.strictEqual(exportedCli.status,0);assert.strictEqual(JSON.parse(exportedCli.stdout).records,3);
 fs.writeFileSync(edits,JSON.stringify([completed()]));
 const before=[dossier,edits].map(file=>fs.readFileSync(file,'utf8'));
 const assessedCli=runCli(['assess',dossier,edits,output]);
 assert.strictEqual(assessedCli.status,0);
 const summary=JSON.parse(assessedCli.stdout);
 assert.strictEqual(summary.counts.ACCEPT,1);
 assert.strictEqual(summary.counts.PENDING,2);
 assert.strictEqual(JSON.parse(fs.readFileSync(output,'utf8'))[0].sourceRef,original.sourceRef);
 assert.throws(()=>script.exportReview(dossier),/EEXIST/);
 assert.strictEqual(runCli(['export',dossier]).status,1);
 assert.throws(()=>script.assessReviewFiles(dossier,edits,output),/EEXIST/);
 assert.throws(()=>script.assessReviewFiles(dossier,edits,dossier),/EEXIST/);
 assert.deepStrictEqual([dossier,edits].map(file=>fs.readFileSync(file,'utf8')),before);
 const invalid=path.join(folder,'invalid.json');
 fs.writeFileSync(edits,'{}');assert.throws(()=>script.assessReviewFiles(dossier,edits,invalid),/arrays required/);
 fs.writeFileSync(edits,'{broken');assert.throws(()=>script.assessReviewFiles(dossier,edits,invalid));
 assert(!fs.existsSync(invalid));
 assert.throws(()=>script.exportReview(''),/Output path/);
}finally{fs.rmSync(folder,{recursive:true,force:true});}
console.log('PASS: all-entry editorial dossiers bind complete bilingual drafts and evidence; partial decisions remain non-promoting and files are protected');

// Keep the established pending-packet/pagination/workstream API intact.
const legacyRows=Array.from({length:500},(_,index)=>({...row(index+1),flags:[]}));
const legacy=load('web/data/v170-editorial-review-handoff.js',{
 './v170-editorial-issue-register.js':{fullReviewQueue:(limit=100,offset=0)=>({records:legacyRows.slice(offset,offset+limit)})},
 './v170-expansion-review-workbook.js':workbook
});
assert.strictEqual(legacy.prepare(25,25).records[0].selectionId,'FIXTURE-26');
assert.strictEqual(legacy.prepare().records.length,100);
assert.strictEqual(legacy.prepare().records[0].reviewDecision.decision,'PENDING');
assert.strictEqual(legacy.evaluate().counts.PENDING,3);
assert.strictEqual(legacy.evaluateBatches([]).counts.PENDING,3);
assert.strictEqual(legacy.workstreams().total,500);
assert.strictEqual(legacy.workstreams().counts.ROUTINE_LINGUISTIC_REVIEW,500);
console.log('PASS: legacy editorial packet pagination, evaluation and workstream APIs remain compatible');
