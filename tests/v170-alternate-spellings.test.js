'use strict';
// Owner-accepted duplicates attach to approved Master words as alternate spellings.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const source=require('../web/data/v170-alternate-spellings-source.js');
const master=require('../web/data/v170-master-baseline.js').entries;
const owner=require('../web/data/v170-owner-editorial-decisions.js').latest();
const records=require('../web/data/v170-ai-editorial-packet.js').prepare().records;
// Owner-scoped identity links (V170-IDENTITY-SHEET-001: 火曜 -> 火曜日 short form, 才 -> 歳 age counter only).
const identityLinks=require('../web/data/v170-effective-entries.js').identityLinks();
assert.deepStrictEqual(identityLinks.map(l=>l.masterId).sort(),['V000197','V000388']);
const result=source.prepare({masterEntries:master,packetRecords:records,ownerDecisions:owner,identityLinks});
assert(result.byMaster.V000388.some(l=>l.spelling==='才'&&/age counter only/.test(l.note)),'才 links to 歳 for the age counter only');
const browserFile=path.join(__dirname,'..','web','data','v170-alternate-spellings.js');
assert.strictEqual(fs.readFileSync(browserFile,'utf8'),source.renderBrowser(result),'Alternate spellings are stale; run node scripts/v170-generate-alternate-spellings.js');

// Every link: owner ACCEPT, cited Master ID, same kana, different spelling; Master itself unchanged.
const byId=new Map(master.map(e=>[e.id,e])),accepted=new Map(owner.filter(d=>d.decision==='ACCEPT').map(d=>[d.selectionId,d]));
assert.strictEqual(master.length,1500);
for(const l of result.links){
 const m=byId.get(l.masterId),r=records.find(x=>x.selectionId===l.selectionId);
 if(l.source==='OWNER_IDENTITY_DECISION'){
  // Owner identity decision: link scope is the owner's note, not the AI citation or same-kana rule.
  assert(m&&accepted.has(l.selectionId)&&l.note&&/^V170-OWNER-SHEET-\d{3}#\d+$/.test(l.ownerDecision),l.selectionId);
  continue;
 }
 assert(m&&accepted.has(l.selectionId)&&m.kana===l.kana&&r.identity.currentKana===l.kana&&r.identity.currentHeadword===l.spelling&&m.japanese!==l.spelling,l.selectionId);
 assert(JSON.stringify(r.fullEntryAssessment).includes(l.masterId),'link must be cited by the AI assessment');
 assert.strictEqual(l.ownerDecision,accepted.get(l.selectionId).sheetId+'#'+accepted.get(l.selectionId).sheetRow);
}
assert.strictEqual(new Set(result.links.map(l=>l.selectionId)).size,result.links.length);
assert.deepStrictEqual({n:result.newVocabularyEntries,m:result.masterEntriesChanged,p:result.promotionPerformed},{n:0,m:0,p:false});

// Synthetic cases: shared kana without a cited ID is unresolved; non-ACCEPT never links; multiple cited uses rationale order.
const fake=(id,headword,kana,text,rationale='')=>({selectionId:id,sourceRef:'Fixture:'+id,primaryAIRecommendation:'REJECT_CANDIDATE',identity:{currentHeadword:headword,currentKana:kana},currentDraft:{meanings:{en:'x (variant spelling)'}},fullEntryAssessment:{rationale,notes:text}});
const m1={id:'V900001',japanese:'記者',kana:'きしゃ'},m2={id:'V900002',japanese:'引く',kana:'ひく'},m3={id:'V900003',japanese:'弾く',kana:'ひく'};
const syn=source.prepare({masterEntries:[m1,m2,m3],
 packetRecords:[fake('A','汽車','きしゃ','no citation'),fake('B','曳く','ひく','V900003','overlapping V900002 rather than V900003'),fake('C','轢く','ひく','V900002 V900003'),fake('D','惹く','ひく','V900002')],
 ownerDecisions:[{selectionId:'A',decision:'ACCEPT',sheetId:'S',sheetRow:1},{selectionId:'B',decision:'ACCEPT',sheetId:'S',sheetRow:2},{selectionId:'C',decision:'ACCEPT',sheetId:'S',sheetRow:3},{selectionId:'D',decision:'REJECT',sheetId:'S',sheetRow:4}]});
assert.deepStrictEqual(syn.links.map(l=>[l.selectionId,l.masterId]),[['B','V900002']]);
assert.deepStrictEqual(syn.unresolved.map(u=>[u.selectionId,u.reason]),[['A','NO_CITED_MASTER_ID'],['C','MULTIPLE_CITED_MASTER_IDS']]);
assert.strictEqual(syn.links[0].note,'variant spelling');
// Explicit match phrase and English-meaning tie-breaks (呉れる → くれる not 暮れる; 齒 → 歯 not 葉).
const m4={id:'V900004',japanese:'くれる',kana:'くれる',meanings:{en:'give to me/us'}},m5={id:'V900005',japanese:'暮れる',kana:'くれる',meanings:{en:'get dark; end'}};
const m6={id:'V900006',japanese:'歯',kana:'は',meanings:{en:'tooth; teeth'}},m7={id:'V900007',japanese:'葉',kana:'は',meanings:{en:'leaf'}};
const tie=(id,h,k,en,text)=>({...fake(id,h,k,text),currentDraft:{meanings:{en}}});
const syn2=source.prepare({masterEntries:[m4,m5,m6,m7],
 packetRecords:[tie('E','呉れる','くれる','to give (to me/us)','呉れる matches Master くれる V900004. Same-kana Master 暮れる V900005 is separate'),tie('F','齒','は','tooth (historical spelling)','sameKana V900006 V900007'),tie('G','𦥑','は','mortar','V900006 V900007')],
 ownerDecisions:['E','F','G'].map((x,i)=>({selectionId:x,decision:'ACCEPT',sheetId:'S',sheetRow:i+1}))});
assert.deepStrictEqual(syn2.links.map(l=>[l.selectionId,l.masterId,l.basis]),[['E','V900004','AI_EXPLICIT_MATCH_PHRASE'],['F','V900006','CITED_ID_ENGLISH_MEANING_MATCH']]);
assert.deepStrictEqual(syn2.unresolved.map(u=>u.selectionId),['G']);
// DEFER entries never auto-link: a bare citation (各 vs 書く) is a new word; an explicit match phrase goes to the owner.
const m8={id:'V900008',japanese:'書く',kana:'かく',meanings:{en:'write'}};
const defer=(id,h,en,text)=>({...tie(id,h,'かく',en,text),primaryAIRecommendation:'DEFER_FOR_EVIDENCE'});
const syn3=source.prepare({masterEntries:[m8],packetRecords:[defer('H','各','each; every','Same-kana Master 書く V900008 is a different verb'),defer('I','畫く','to write (historical spelling)','matches Master 書く V900008')],
 ownerDecisions:[{selectionId:'H',decision:'ACCEPT',sheetId:'S',sheetRow:1},{selectionId:'I',decision:'ACCEPT',sheetId:'S',sheetRow:2}]});
assert.deepStrictEqual(syn3.links,[]);assert.deepStrictEqual(syn3.ownerChoice.map(c=>[c.selectionId,c.possibleMasterIds]),[['I',['V900008']]]);
assert(result.links.every(l=>l.basis==='OWNER_NOTE_ALT'||l.source==='OWNER_IDENTITY_DECISION'||records.find(x=>x.selectionId===l.selectionId).primaryAIRecommendation==='REJECT_CANDIDATE'));
// Owner note "alt: <approved headword>" links any ACCEPT; an unknown target is unresolved, never guessed.
const syn4=source.prepare({masterEntries:[m8],packetRecords:[defer('J','畫く','to write','no phrase'),defer('K','掻く','to scratch','x')],
 ownerDecisions:[{selectionId:'J',decision:'ACCEPT',sheetId:'S',sheetRow:1,ownerNote:'alt: 書く'},{selectionId:'K',decision:'ACCEPT',sheetId:'S',sheetRow:2,ownerNote:'ALT：搔く'}]});
assert.deepStrictEqual(syn4.links.map(l=>[l.selectionId,l.masterId,l.basis]),[['J','V900008','OWNER_NOTE_ALT']]);
assert.deepStrictEqual(syn4.unresolved.map(u=>[u.selectionId,u.reason]),[['K','OWNER_ALT_TARGET_NOT_FOUND']]);

// Browser integration: detail panel and search use the generated data.
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v170-alternate-spellings.js')>0&&html.indexOf('data/v170-alternate-spellings.js')<html.indexOf('src="app.js'));
assert(app.includes('...alternateSpellings(v).map(a=>a.spelling)')&&app.includes('${alternateSpellingPanel(v)}'));
const start=app.indexOf('function alternateSpellings('),end=app.indexOf('function lexicalPanel(');
const ctx={globalThis:{JapaneseV170AlternateSpellings:require(browserFile)},locale:'bi'};vm.createContext(ctx);
vm.runInContext(app.slice(start,end)+';this.panel=alternateSpellingPanel;',ctx);
const sample=result.links[0],html1=ctx.panel({id:sample.masterId});
assert(html1.includes(sample.spelling)&&html1.includes('其他寫法 / Also written')&&html1.includes('v1.70'));
assert.strictEqual(ctx.panel({id:'V999999'}),'');
console.log('PASS: '+result.linkCount+' owner-accepted alternate spellings on '+result.masterWordCount+' approved words; cited-ID only, unresolved='+result.unresolved.length+', no new vocabulary');
