'use strict';
// All dimensions are assessed; recommendations, corrections and deferrals remain non-promoting.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const canonical=require('./v170-canonical-collision-gate.js');
const selections=require('./n4-source005-selection-batch003.js');
const plans=require('./v170-ai-full-entry-assessment-data.js');
const secondSelections=require('./n4-source005-selection-batch004.js');
const secondPlans=require('./v170-ai-full-entry-assessment-data-002.js');
const thirdPlans=require('./v170-ai-full-entry-assessment-data-003.js');
const fourthPlans=require('./v170-ai-full-entry-assessment-data-004.js');
const fifthPlans=require('./v170-ai-full-entry-assessment-data-005.js');
const sixthPlans=require('./v170-ai-full-entry-assessment-data-006.js');
const seventhPlans=require('./v170-ai-full-entry-assessment-data-007.js');
const eighthPlans=require('./v170-ai-full-entry-assessment-data-008.js');
const ninthPlans=require('./v170-ai-full-entry-assessment-data-009.js');
const tenthPlans=require('./v170-ai-full-entry-assessment-data-010.js');
const eleventhPlans=require('./v170-ai-full-entry-assessment-data-011.js');
const twelfthPlans=require('./v170-ai-full-entry-assessment-data-012.js');
const thirteenthPlans=require('./v170-ai-full-entry-assessment-data-013.js');
const fourteenthPlans=require('./v170-ai-full-entry-assessment-data-014.js');
const fifteenthPlans=require('./v170-ai-full-entry-assessment-data-015.js');
const sixteenthPlans=require('./v170-ai-full-entry-assessment-data-016.js');
const seventeenthPlans=require('./v170-ai-full-entry-assessment-data-017.js');
const eighteenthPlans=require('./v170-ai-full-entry-assessment-data-018.js');
const nineteenthPlans=require('./v170-ai-full-entry-assessment-data-019.js');
const twentiethPlans=require('./v170-ai-full-entry-assessment-data-020.js');
const exampleSurface=require('./v170-core-example-surface-evidence.js');
const senseAmendments=require('./v170-provisional-sense-amendments.js').records;
const master=require('./master-vocabulary.js');
function freeze(value){
 if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}
 return value;
}
freeze(plans);
freeze(secondPlans);
freeze(thirdPlans);
freeze(fourthPlans);
freeze(fifthPlans);
freeze(sixthPlans);
freeze(seventhPlans);
freeze(eighthPlans);
freeze(ninthPlans);
freeze(tenthPlans);
freeze(eleventhPlans);
freeze(twelfthPlans);
freeze(thirteenthPlans);
freeze(fourteenthPlans);
freeze(fifteenthPlans);
freeze(sixteenthPlans);
freeze(seventeenthPlans);
freeze(eighteenthPlans);
freeze(nineteenthPlans);
freeze(twentiethPlans);
const batches=new Map([[1,{plans,offset:0,baseline:'0d98eaa8ea373463d6baca690a41434022fb7385'}],
 [2,{plans:secondPlans,offset:25,baseline:'052bd52f7ac5ab85efabe6b50b73440a82d595f4'}],
 [3,{plans:thirdPlans,offset:50,baseline:'6db03bf64eed363fd6061496ab4fd49c361a1cd0'}],
 [4,{plans:fourthPlans,offset:75,baseline:'960b933d5feb84c81492480d8f1ade0ed6b63e67'}],
 [5,{plans:fifthPlans,offset:100,baseline:'c5498473d7994c0e4387622a062a23bd4ad00fe5'}],
 [6,{plans:sixthPlans,offset:125,baseline:'de33c07efe82920e828d1b400f5f905845b1169a'}],
 [7,{plans:seventhPlans,offset:150,baseline:'572a37f4f22874f82b8ba2482381abc61471aa6d'}],
 [8,{plans:eighthPlans,offset:175,baseline:'47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a'}],
 [9,{plans:ninthPlans,offset:200,baseline:'235851a139dfe89ca7b5f668bd3af65e71a24364'}],
 [10,{plans:tenthPlans,offset:225,baseline:'7667d7030a2c987deca6c1081efceae4a38af736'}],
 [11,{plans:eleventhPlans,offset:250,baseline:'3f0e37105796bc4ab18c7da387904c452fff0d37',date:'2026-10-24'}],
 [12,{plans:twelfthPlans,offset:275,baseline:'0c5912814721b6238c00e5b211aed9128ebcf13f',date:'2026-10-24'}],
 [13,{plans:thirteenthPlans,offset:300,baseline:'d62873838ce336ac355ce3b93b4202ebb71e0667',date:'2026-10-24'}],
 [14,{plans:fourteenthPlans,offset:325,baseline:'a2363206810af9c55ae15e74f46f4e8926bd5314',date:'2026-10-24'}],
 [15,{plans:fifteenthPlans,offset:350,baseline:'86f04f87a7958a491579f4e41557519d0a7ec635',date:'2026-10-24'}],
 [16,{plans:sixteenthPlans,offset:375,baseline:'c32f658398cf61dda5054e5aeb0916eb47f3cbc9',date:'2026-10-24'}],
 [17,{plans:seventeenthPlans,offset:400,baseline:'5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac',date:'2026-10-24'}],
 [18,{plans:eighteenthPlans,offset:425,baseline:'818025f1de15908f07acd6f9c71f881875babbd6',date:'2026-10-24'}],
 [19,{plans:nineteenthPlans,offset:450,baseline:'818025f1de15908f07acd6f9c71f881875babbd6',date:'2026-10-24'}],
 [20,{plans:twentiethPlans,offset:475,baseline:'818025f1de15908f07acd6f9c71f881875babbd6',date:'2026-10-24'}]]);
const selectionSources={'./n4-source005-selection-batch003.js':selections.records,
 './n4-source005-selection-batch004.js':secondSelections.selections};
function stable(value){
 if(Array.isArray(value))return value.map(stable);
 return value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])])):value;
}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
const requiredDimensions=Object.freeze(['headwordKana','romaji','orthographyPos','meanings','japaneseExample',
 'exampleKana','english','traditionalChinese','curriculumRegister','collisions','sourceTraceability']);
function prepare(batchNumber=1){
 const batch=batches.get(batchNumber);
 if(!batch)throw new Error('Unsupported full-entry practice batch');
 const plans=batch.plans;
 const rows=workbook.prepare().batches.flatMap(batch=>batch.records);
 if(rows.length!==500||new Set(rows.map(row=>row.selectionId)).size!==500)throw new Error('Expected 500 distinct allocated drafts');
 if(!same(rows.slice(batch.offset,batch.offset+25).map(row=>row.selectionId),plans.map(plan=>plan.selectionId)))
  throw new Error('Practice batch '+batchNumber+' allocation changed; reassess');
 const risks=new Map(triage.prepare().records.map(row=>[row.selectionId,row.reasons]));
 // Discovery packets preserve raw Source005 POS, not an invented controlled decision.
 const packetSelections=plans.some(p=>p.selectionSourcePath==='./v170-review-packets.js')?
  require('./v170-review-packets.js').prepare().records.map(p=>({selectionId:p.selectionId,...p.source})):null;
 const records=plans.map(plan=>{
  if(batchNumber>=7&&!plan.expectedWorkbookRow)throw new Error('Missing native workbook snapshot');
  const row=rows.find(row=>row.selectionId===plan.selectionId),draft=row?.review;
  const source=row&&Object.fromEntries(Object.keys(plan.expectedSource).map(key=>[key,row[key]]));
  const snapshot=draft&&{selectionId:row.selectionId,romaji:draft.romaji,baseForm:draft.baseForm,
   canonicalHeadword:draft.canonicalHeadword||row.japanese,meanings:draft.meanings,reviewNote:draft.draftReviewNote,
   coreExampleJapanese:draft.coreExampleJapanese,coreExampleKana:draft.coreExampleKana,
   coreExampleTranslations:draft.coreExampleTranslations,status:'Draft',eligibleForPromotion:false,
   linguisticRisks:risks.get(row.selectionId)||[],correctedKana:draft.correctedKana||''};
  if(!row||(plan.expectedWorkbookRow&&!same(row,plan.expectedWorkbookRow))||!same(source,plan.expectedSource)||!same(snapshot,plan.expectedDraft)||
   !same((plan.selectionSourcePath==='./v170-review-packets.js'?packetSelections:selectionSources[plan.selectionSourcePath||'./n4-source005-selection-batch003.js']).find(s=>(s.selectionId||s.reviewId)===plan.selectionId),plan.expectedSelection)||
   row.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW'||row.eligibleForPromotion!==false||draft.reviewerApproved!==false)
   throw new Error('AI full-entry source/draft/risk snapshot changed; reassess '+plan.selectionId);
  const collision=canonical.inspect({canonicalHeadword:snapshot.canonicalHeadword,kana:snapshot.correctedKana||row.kana});
  if(snapshot.correctedKana&&snapshot.linguisticRisks.includes('SOURCE_READING_CONFLICT')&&
   !['DEFER_FOR_EVIDENCE','REJECT_CANDIDATE'].includes(plan.recommendation))
   throw new Error('Pending source-reading amendment requires full-entry deferral or rejection');
  const sense=senseAmendments.find(item=>item.selectionId===plan.selectionId);
  if(sense||plan.expectedSenseAmendment){
   if(!sense||!same(sense,plan.expectedSenseAmendment)||sense.headword!==snapshot.canonicalHeadword||
    sense.kana!==(snapshot.correctedKana||row.kana)||!same(sense.meanings,snapshot.meanings)||
    !same(sense.translations,snapshot.coreExampleTranslations)||sense.exampleJapanese!==snapshot.coreExampleJapanese||
    sense.exampleKana!==snapshot.coreExampleKana||sense.status!=='PROVISIONAL_AMENDMENT_PENDING_REVIEW'||
    sense.reviewerApproved!==false||sense.eligibleForPromotion!==false||!snapshot.linguisticRisks.includes('MEANING_REQUIRES_REVIEW'))
    throw new Error('Existing sense amendment evidence changed; reassess '+plan.selectionId);
   if(!['DEFER_FOR_EVIDENCE','REJECT_CANDIDATE'].includes(plan.recommendation))
    throw new Error('Pending sense amendment requires full-entry deferral or rejection');
  }
  // Bind the existing pure lexical-gap detector to the retained current example, not an unapplied proposal.
  const currentExample={...row,correctedKana:snapshot.correctedKana};
  const compoundOnly=exampleSurface.compoundOnly(currentExample);
  // Preserve the historical two-field snapshot; newer mechanical scope metadata is exported separately.
  const currentSurfaceEvidence=compoundOnly?exampleSurface.evidence(currentExample):null;
  const compoundEvidence=compoundOnly?{
   surfaceEvidence:{valid:currentSurfaceEvidence.valid,kind:currentSurfaceEvidence.kind},
   controlledCases:exampleSurface.compoundCases.filter(c=>c.headword===row.japanese&&c.kana===(snapshot.correctedKana||row.kana)),
   exampleJapanese:snapshot.coreExampleJapanese,exampleKana:snapshot.coreExampleKana}:null;
  if(compoundOnly||plan.expectedCompoundExampleEvidence){
   if(!compoundOnly||!same(compoundEvidence,plan.expectedCompoundExampleEvidence)||
    !snapshot.linguisticRisks.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION'))
    throw new Error('Current compound-only example evidence changed; reassess '+plan.selectionId);
   if(!['DEFER_FOR_EVIDENCE','REJECT_CANDIDATE'].includes(plan.recommendation))
    throw new Error('Compound-only example requires full-entry deferral or rejection');
  }
  if(!same(collision,plan.expectedCollision)||
   (collision.blockers.length&&!['DEFER_FOR_EVIDENCE','REJECT_CANDIDATE'].includes(plan.recommendation)))
   throw new Error('AI full-entry collision changed; reassess '+plan.selectionId);
  const related=plan.relatedMasterSnapshots?.map(expected=>{
   const entry=master.entries.find(row=>row.id===expected.id);
   const current=entry&&{id:entry.id,japanese:entry.japanese,kana:entry.kana,pos:entry.pos,meanings:entry.meanings};
   if(!same(current,expected))throw new Error('AI full-entry related Master snapshot changed; reassess '+plan.selectionId);
   return current;
  });
  const comparison=plan.masterComparison;
  if(batchNumber>=5&&!comparison)throw new Error('Missing authored Master sense comparison');
  if(comparison){
   const localeLimitations=(related||[]).flatMap(row=>Object.entries(row.meanings)
    .filter(([locale,value])=>!value.trim()||/^待審[:：]/.test(value))
    .map(([locale,value])=>({masterId:row.id,locale,value,status:'EXISTING_MASTER_MEANING_UNVERIFIED'})));
   if(!same(comparison.masterLocaleLimitations||[],localeLimitations))
    throw new Error('Master locale evidence limitation changed or omitted');
   if(localeLimitations.length&&comparison.evidenceScope!=='SELECTED_SENSE_IDENTITY_ONLY')
    throw new Error('Unverified Master meanings cannot establish complete bilingual equivalence');
   if(!['DUPLICATE_SELECTED_SENSE','DISTINCT_HOMOPHONE','DISTINCT_SELECTED_SENSES','RELATED_POLYSEMOUS_SENSES','RELATED_DOMAIN_SENSES','NO_CURRENT_SAME_KANA_MATCH','AMBIGUOUS_SOURCE_SENSE','AMBIGUOUS_SOURCE_READING'].includes(comparison.relationship)||
    !same(comparison.masterIds,(related||[]).map(row=>row.id))||
    (comparison.relationship==='NO_CURRENT_SAME_KANA_MATCH'?
     comparison.masterIds.length!==0||collision.sameKanaMasterIds.length!==0:!comparison.masterIds.length)||
    comparison.masterIds.some(id=>!collision.sameKanaMasterIds.includes(id))||
    typeof comparison.rationale!=='string'||!comparison.rationale.trim()||comparison.adjudicated!==false)
    throw new Error('Invalid authored Master sense comparison');
   if(plan.recommendation==='REJECT_CANDIDATE'&&comparison.relationship!=='DUPLICATE_SELECTED_SENSE')
    throw new Error('Distinct or ambiguous homophones require adjudication, not duplicate rejection');
  }
  // Different readings can still overlap semantically; mixed homophones need per-identity comparisons.
  const additional=plan.additionalMasterComparisons;
  if(additional){
   const ids=additional.map(c=>c.masterSnapshot?.id);
   if(!additional.length||new Set(ids).size!==ids.length||ids.some(id=>comparison?.masterIds.includes(id)))
    throw new Error('Invalid additional Master comparison identities');
   for(const item of additional){
    const entry=master.entries.find(row=>row.id===item.masterSnapshot?.id);
    const current=entry&&{id:entry.id,japanese:entry.japanese,kana:entry.kana,pos:entry.pos,meanings:entry.meanings};
    if(!current||!same(current,item.masterSnapshot))throw new Error('Additional Master snapshot changed; reassess '+plan.selectionId);
    const limitations=Object.entries(current.meanings).filter(([locale,value])=>!value.trim()||/^待審[:：]/.test(value))
     .map(([locale,value])=>({masterId:current.id,locale,value,status:'EXISTING_MASTER_MEANING_UNVERIFIED'}));
    if(!same(item.masterLocaleLimitations,limitations)||
     (limitations.length&&item.evidenceScope!=='SELECTED_SENSE_IDENTITY_ONLY'))
     throw new Error('Additional Master locale evidence limitation changed');
    if(!['RELATED_SELECTED_SENSES','DISTINCT_SELECTED_SENSES'].includes(item.relationship)||
     !['SAME_KANA','DIFFERENT_KANA_SEMANTIC_OVERLAP','ORIGINAL_SOURCE_KANA'].includes(item.basis)||
     (item.basis==='SAME_KANA'&&!collision.sameKanaMasterIds.includes(current.id))||
     (item.basis==='DIFFERENT_KANA_SEMANTIC_OVERLAP'&&(current.kana===collision.kana||item.relationship!=='RELATED_SELECTED_SENSES'))||
     (item.basis==='ORIGINAL_SOURCE_KANA'&&(current.kana!==row.kana||row.kana===collision.kana||snapshot.correctedKana!==collision.kana))||
     typeof item.rationale!=='string'||!item.rationale.trim()||item.adjudicated!==false)
     throw new Error('Invalid additional Master sense comparison');
    if(item.relationship==='RELATED_SELECTED_SENSES'&&plan.recommendation!=='DEFER_FOR_EVIDENCE')
     throw new Error('Unadjudicated semantic overlap requires deferral');
   }
  }
  if(batchNumber>=8&&!same([...comparison.masterIds,...(additional||[])
   .filter(item=>item.basis==='SAME_KANA').map(item=>item.masterSnapshot.id)].sort(),[...collision.sameKanaMasterIds].sort()))
   throw new Error('Incomplete same-kana Master comparisons; reassess '+plan.selectionId);
  const peers=plan.provisionalPeerComparisons;
  if(peers){
   if(!peers.length||new Set(peers.map(peer=>peer.selectionId)).size!==peers.length)
    throw new Error('Invalid provisional peer comparison');
   for(const peer of peers){
    const current=rows.find(row=>row.selectionId===peer.selectionId);
    if(peer.selectionId===plan.selectionId||!current||!same(current,peer.sourceSnapshot)||
     !same(risks.get(peer.selectionId)||[],peer.linguisticRisks)||
     !['RELATED_SELECTED_SENSES','OVERLAPPING_SELECTED_SENSES'].includes(peer.relationship)||
     typeof peer.rationale!=='string'||!peer.rationale.trim()||peer.adjudicated!==false)
     throw new Error('Provisional peer snapshot or relationship changed; reassess '+plan.selectionId);
   }
   if(plan.recommendation==='REJECT_CANDIDATE')
    throw new Error('Unadjudicated provisional peers require a separate-slot decision before rejection');
  }
  // Controlled evidence case, not a productive numeral/suffix or pronunciation rule.
  const numeralContext=row.japanese==='五'&&row.kana==='いつ';
  const numeral=plan.numeralLexemeEvidence;
  if(numeralContext||numeral){
   if(!numeralContext||!numeral||numeral.kind!=='SOURCE_NUMERAL_IN_CURRENT_LEXEME'||
    numeral.scope!=='CURRENT_DRAFT_EXAMPLE_ONLY'||numeral.sourceHeadword!==row.japanese||numeral.sourceKana!==row.kana||
    numeral.sourcePos!=='num'||!row.sourcePosEvidence.includes('num')||snapshot.correctedKana||
    numeral.exampleJapaneseSegment!=='五つ'||numeral.exampleKanaSegment!=='いつつ'||
    !snapshot.coreExampleJapanese.includes(numeral.exampleJapaneseSegment)||!snapshot.coreExampleKana.includes(numeral.exampleKanaSegment)||
    !snapshot.linguisticRisks.includes('SOURCE_READING_CONFLICT')||
    numeral.standaloneEvidenceClaimed!==false||numeral.canonicalReadingChangeApplied!==false||
    numeral.sourcePreserved!==true||numeral.adjudicated!==false||
    Object.hasOwn(plan.proposedChanges,'correctedKana')||Object.hasOwn(plan.proposedChanges,'canonicalHeadword')||
    typeof numeral.rationale!=='string'||!numeral.rationale.trim()||numeral.dictionaryUrl===numeral.lexemeDictionaryUrl||
    ![numeral.dictionaryUrl,numeral.lexemeDictionaryUrl].every(url=>plan.citations.some(c=>c.type==='DICTIONARY'&&c.url===url&&c.verifiedOn)))
    throw new Error('Invalid current numeral/lexeme evidence; preserve source reading and separate dictionary scopes');
   if(plan.recommendation!=='DEFER_FOR_EVIDENCE')throw new Error('Current numeral/lexeme placement remains pending; defer');
  }
  // A teaching-role proposal is an AI synthesis, not an official syllabus or dictionary equivalence.
  const curriculumCase=row.sourceEntryId==='1314510'&&row.japanese==='事由'&&row.kana==='じゆう';
  const curriculum=plan.curriculumRegisterEvidence;
  if(curriculumCase||curriculum){
   const g=curriculum?.glossary,m=curriculum?.municipalGuidance,p=curriculum?.pedagogy,l=curriculum?.aiLearningRoleProposal,f=curriculum?.failedRelatedReference;
   if(!curriculumCase||!curriculum||curriculum.kind!=='SCOPED_REGISTER_AND_LEARNING_ROLE_EVIDENCE'||curriculum.scope!=='ONE_ENTRY_FOUR_INSPECTED_DOCUMENTS'||
    curriculum.sourceEntryId!==row.sourceEntryId||curriculum.sourceForm!==row.japanese||curriculum.sourceKana!==row.kana||
    curriculum.reviewerType!=='AI'||curriculum.reviewerId!=='GPT-6'||curriculum.inspectedOn!=='2026-10-25'||curriculum.evidenceAddedAgainstCommit!=='e73212578acc4d332ab7ffe92e9039aa31a23795'||
    g?.publisher!=='厚生労働省'||g.entryNumber!=='03'||g.japaneseTerm!=='事由'||g.japaneseReading!=='じゆう'||g.japaneseDefinition!=='理由（りゆう）。'||
    g.scope!=='EMPLOYMENT_GLOSSARY_ENTRY_ONLY'||g.currentExampleTranslationsCertified!==false||
    !same(g.english,{url:'https://www.mhlw.go.jp/yougosyu/english/index.html',term:'Reason',definition:'Reason.'})||
    !same(g.traditionalChinese,{url:'https://www.mhlw.go.jp/yougosyu/traditional_chinese/index.html',term:'事由',definition:'理由。'})||
    m?.url!=='https://www.city.yame.fukuoka.jp/section/reiki/reiki_honbun/q012RG00000078.html'||m.section!=='別記第1 5(4)'||m.quote!=='事由、理由→理由'||m.scope!=='LOCAL_OFFICIAL_WRITING_GUIDANCE_ONLY'||m.universalInterchangeabilityClaimed!==false||
    p?.url!=='https://alce.jp/annual/2016/iori.pdf'||p.author!=='庵 功雄'||p.reportedPresentationDate!=='2017-02-25'||p.pdfPageNumber!==16||p.pdfPageNumberIsOneBased!==true||p.pdfTextInspected!==true||
    p.scope!=='PRESENTATION_FRAMEWORK_AND_EXAMPLE_PAIR_ONLY'||p.individualWordRolesExplicitlyAssigned!==false||!same(p.contrastLabels,['理解レベル','産出レベル'])||!same(p.examplePair,['事由','理由'])||
    l?.reviewerType!=='AI'||l.reviewerId!=='GPT-6'||l.basis!=='AI_PEDAGOGICAL_SYNTHESIS_NOT_AUTHOR_QUOTATION'||l.confidence!=='MEDIUM'||l.proposedRole!=='RECEPTIVE_FORMAL_RECOGNITION_WITH_PRODUCTIVE_RIYUU_PRIORITY'||
    !l.learningObjective?.en?.trim()||!l.learningObjective?.['zh-TW']?.trim()||l.appliesToAllLegalSenses!==false||l.jlptLevel!=='UNVERIFIED'||l.slotAllocationApproved!==false||l.adjudicated!==false||
    !same(curriculum.relatedMasterSnapshot,plan.additionalMasterComparisons?.[0]?.masterSnapshot)||!same(curriculum.relatedMasterLocaleLimitations,plan.additionalMasterComparisons?.[0]?.masterLocaleLimitations)||
    curriculum.relatedMasterSnapshot?.id!=='V001148'||curriculum.relatedMasterSnapshot.meanings['zh-TW']!=='待審：reason'||curriculum.masterBilingualValidationPerformed!==false||
    curriculum.originalSource005Licensing!=='NOT_RECONSTRUCTED'||curriculum.currentDraftChangeApplied!==false||curriculum.riskClosureApplied!==false||curriculum.sourcePreserved!==true||curriculum.adjudicated!==false||
    f?.url!=='https://tabunka.tokyo-tsunagari.or.jp/info/files/forum_h23.pdf'||f.attemptedOn!=='2026-10-25'||f.verifiedOn!==null||f.status!=='HTTP_503_UNVERIFIED'||f.fullDocumentInspected!==false||f.snippetUsedAsVerifiedEvidence!==false||
    !snapshot.linguisticRisks.includes('SOURCE_READING_CONFLICT')||Object.keys(plan.proposedChanges).length||typeof curriculum.rationale!=='string'||!curriculum.rationale.trim()||
    ![[g.english.url,'PRIMARY_OFFICIAL_GLOSSARY'],[g.traditionalChinese.url,'PRIMARY_OFFICIAL_GLOSSARY'],[m.url,'PRIMARY_OFFICIAL_WRITING_GUIDANCE'],[p.url,'PRIMARY_PEDAGOGY_PRESENTATION']].every(([url,type])=>plan.citations.some(c=>c.url===url&&c.type===type&&c.verifiedOn===curriculum.inspectedOn)&&!plan.citations.some(c=>c.url===url&&c.type!==type))||
    !plan.citations.some(c=>c.url===f.url&&c.type==='UNVERIFIED'&&c.verifiedOn===null)||plan.citations.some(c=>c.url===f.url&&c.type!=='UNVERIFIED'))
    throw new Error('Invalid register/curriculum evidence; preserve source scopes, AI attribution and Master locale limitation');
   if(plan.recommendation!=='DEFER_FOR_EVIDENCE')throw new Error('Learning-role proposal does not adjudicate curriculum slot or source licensing; defer');
  }
  // External exact-reading contexts cannot repair the retained compound-only draft example.
  const lexicalContextCase=row.sourceEntryId==='1264540'&&row.japanese==='詞'&&row.kana==='ことば';
  const lexicalContexts=plan.lexicalContextEvidence;
  if(lexicalContextCase||lexicalContexts){
   const h=lexicalContexts?.contexts?.[0],d=lexicalContexts?.contexts?.[1];
   if(!lexicalContextCase||!lexicalContexts||lexicalContexts.kind!=='EXACT_FORM_READING_CONTEXT_ATTESTATIONS'||
    lexicalContexts.scope!=='TWO_INSPECTED_CONTEXTS_NOT_CURRENT_DRAFT_EXAMPLE'||lexicalContexts.contexts?.length!==2||
    lexicalContexts.sourceEntryId!==row.sourceEntryId||lexicalContexts.sourceForm!==row.japanese||lexicalContexts.sourceKana!==row.kana||
    lexicalContexts.reviewerType!=='AI'||lexicalContexts.reviewerId!=='GPT-6'||lexicalContexts.inspectedOn!=='2026-10-25'||
    lexicalContexts.evidenceAddedAgainstCommit!=='c60eb200cf68e28ba5788a5d433f91b52d7c79e3'||
    h?.kind!=='HISTORICAL_DIGITAL_TRANSCRIPTION'||h.sourceUrl!=='https://www.aozora.gr.jp/cards/000129/files/13201_17873.html'||
    h.workTitle!=='『新訳源氏物語』初版の序'||h.displayedAuthor!=='森林太郎'||h.reportedDocumentDate!=='1912-01'||
    h.quoteWithReading!=='詞（ことば）から意に達する'||h.printedEditionInspected!==false||
    !same(h.transcriptionReportedBaseEdition,{title:'源氏物語上巻　日本文学全集1',publisher:'河出書房新社',firstEditionDate:'1965-06-03',reportedEditionDate:'1971-07-15',reportedEdition:'24版'})||
    d?.kind!=='CONTEMPORARY_DOMAIN_ARTICLE'||d.sourceUrl!=='https://haiku.jp/tsukuru/2430/'||d.title!=='俳句入門講座-1'||
    d.publisher!=='日本伝統俳句協会'||d.reportedPublicationDate!=='2017-10-02'||d.domain!=='HAIKU_TERMINOLOGY'||
    d.quoteWithReading!=='四季の詞(ことは\u3099)'||h.targetReadingOriginal!=='ことば'||d.targetReadingOriginal!=='ことは\u3099'||
    ![h,d].every(c=>c.renderedTextInspected===true&&c.readingNormalization==='NFC'&&c.targetReadingNormalized===row.kana&&c.targetReadingOriginal.normalize('NFC')===row.kana)||
    lexicalContexts.originalSource005Licensing!=='NOT_RECONSTRUCTED'||lexicalContexts.generalModernFrequency!=='UNVERIFIED'||
    lexicalContexts.generalCurriculumApproved!==false||lexicalContexts.currentExampleEvidenceSupplied!==false||
    lexicalContexts.currentDraftChangeApplied!==false||lexicalContexts.sourcePreserved!==true||lexicalContexts.adjudicated!==false||
    !snapshot.linguisticRisks.includes('SOURCE_READING_CONFLICT')||!snapshot.linguisticRisks.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION')||
    Object.keys(plan.proposedChanges).length||typeof lexicalContexts.rationale!=='string'||!lexicalContexts.rationale.trim()||
    ![[h,'PRIMARY_TEXT_TRANSCRIPTION'],[d,'PRIMARY_DOMAIN_ARTICLE']].every(([context,type])=>
     plan.citations.some(c=>c.type===type&&c.url===context.sourceUrl&&c.verifiedOn===lexicalContexts.inspectedOn)&&
     !plan.citations.some(c=>c.url===context.sourceUrl&&c.type!==type)))
    throw new Error('Invalid lexical context evidence; preserve inspected scope, original readings and current example gap');
   if(plan.recommendation!=='DEFER_FOR_EVIDENCE')throw new Error('Lexical context attestation does not adjudicate current draft or curriculum; defer');
  }
  // Literary occurrence is separate from modern dictionary licensing and current source applicability.
  const historicalCase=row.sourceEntryId==='1293810'&&row.japanese==='最后'&&row.kana==='さいご';
  const historical=plan.historicalUsageEvidence;
  if(historicalCase||historical){
   if(!historicalCase||!historical||historical.kind!=='EXACT_FORM_READING_TEXT_ATTESTATION'||
    historical.scope!=='SINGLE_AOZORA_TRANSCRIPTION_OCCURRENCE'||historical.sourceEntryId!==row.sourceEntryId||
    historical.sourceForm!==row.japanese||historical.sourceKana!==row.kana||
    historical.workTitle!=='イギリス海岸'||historical.author!=='宮沢賢治'||
    historical.quoteWithReading!=='最后（さいご）の一人'||
    historical.sourceUrl!=='https://www.aozora.gr.jp/cards/000081/files/50766_40548.html'||
    historical.evidenceStatus!=='ATTESTED_IN_DIGITAL_TRANSCRIPTION'||historical.inspectedOn!=='2026-10-24'||
    historical.evidenceAddedAgainstCommit!=='490a6f2f30c3f9b86569d0b30862835e21f1e8a3'||
    !same(historical.transcriptionReportedBaseEdition,{title:'イーハトーボ農学校の春',publisher:'角川文庫、角川書店',publicationDate:'1996-03-25'})||
    historical.printedEditionInspected!==false||historical.originalSource005Licensing!=='NOT_RECONSTRUCTED'||
    historical.modernUseFrequency!=='UNVERIFIED'||historical.regularDisplayApproved!==false||
    historical.currentDraftChangeApplied!==false||historical.sourcePreserved!==true||historical.adjudicated!==false||
    Object.hasOwn(plan.proposedChanges,'canonicalHeadword')||Object.hasOwn(plan.proposedChanges,'correctedKana')||
    (typeof historical.rationale!=='string'||!historical.rationale.trim())||
    !plan.citations.some(c=>c.type==='PRIMARY_TEXT_TRANSCRIPTION'&&c.url===historical.sourceUrl&&c.verifiedOn===historical.inspectedOn)||
    plan.citations.some(c=>c.url===historical.sourceUrl&&c.type!=='PRIMARY_TEXT_TRANSCRIPTION')||
    !plan.citations.some(c=>c.type==='UNVERIFIED'&&c.url==='https://www.japandict.com/最后'&&c.verifiedOn===null))
    throw new Error('Invalid historical usage evidence; preserve transcription-only scope and failed lookup');
   if(plan.recommendation!=='DEFER_FOR_EVIDENCE')throw new Error('Historical attestation does not adjudicate modern/source licensing; defer');
  }
  // A current mirror's form/sense restriction cannot be flattened into a source-wide lexical license.
  // This controlled case preserves the unavailable original Source005 restriction metadata explicitly.
  const restrictedSource=row.sourceEntryId==='1294330'&&row.japanese==='具'&&row.kana==='つま';
  const restriction=plan.sourceSenseRestrictionEvidence;
  if(restrictedSource||restriction){
   if(!restrictedSource||!restriction||restriction.kind!=='MIRROR_SELECTED_SENSE_FORM_RESTRICTION'||
    restriction.scope!=='CURRENT_MIRROR_SELECTED_SENSE_ONLY'||restriction.dictionary!=='JMdict'||
    restriction.access!=='TAKOBOTO_MIRROR'||restriction.sourceEntryId!==row.sourceEntryId||
    restriction.sourceForm!==row.japanese||restriction.sourceKana!==row.kana||
    restriction.restrictedSenseGloss!=='wife'||!same(restriction.senseRestrictedToForms,['妻'])||
    restriction.sourceFormLicensedForSelectedSense!==false||restriction.originalSource005Restrictions!=='NOT_RECONSTRUCTED'||
    restriction.primaryVerification!=='UNVERIFIED_SITE_ACCESS'||restriction.sourcePreserved!==true||restriction.adjudicated!==false||
    restriction.mirrorUrl!=='https://takoboto.jp/?w=1294330'||
    restriction.primaryUrl!=='https://www.edrdg.org/jmwsgi/entr.py?q=1294330&sid=&svc=jmdict'||
    !snapshot.linguisticRisks.includes('SOURCE_READING_CONFLICT')||snapshot.correctedKana||
    Object.hasOwn(plan.proposedChanges,'correctedKana')||Object.hasOwn(plan.proposedChanges,'canonicalHeadword')||
    !plan.citations.some(c=>c.type==='DICTIONARY'&&c.url===restriction.mirrorUrl&&c.verifiedOn)||
    !plan.citations.some(c=>c.type==='UNVERIFIED'&&c.url===restriction.primaryUrl&&c.verifiedOn===null)||
    plan.citations.some(c=>c.url===restriction.primaryUrl&&(c.type!=='UNVERIFIED'||c.verifiedOn!==null))||
    typeof restriction.rationale!=='string'||!restriction.rationale.trim())
    throw new Error('Invalid source sense restriction evidence; preserve mirror scope and unverified original licensing');
   if(plan.recommendation!=='DEFER_FOR_EVIDENCE')throw new Error('Source sense restriction remains pending; defer');
  }
  const usage=plan.targetUsageEvidence,display=plan.headwordDisplayEvidence,contextual=plan.contextualSuffixEvidence;
  if(plan.dimensions.exampleKana.finding==='CONTEXTUAL_SUFFIX_READING_DEFERRED'&&!contextual)
   throw new Error('Missing contextual suffix reading evidence');
  if(contextual){
   // A dictionary-attested suffix reading in the retained example does not amend the source noun.
   if(contextual.kind!=='VOICED_SUFFIX_IN_CURRENT_EXAMPLE'||contextual.scope!=='CURRENT_DRAFT_EXAMPLE_ONLY'||
    contextual.sourceHeadword!==row.japanese||contextual.sourceKana!==row.kana||contextual.sourcePos!=='n'||
    !row.sourcePosEvidence.includes('n')||snapshot.correctedKana||
    Object.hasOwn(plan.proposedChanges,'correctedKana')||Object.hasOwn(plan.proposedChanges,'canonicalHeadword')||
    typeof contextual.contextualKana!=='string'||!contextual.contextualKana.trim()||contextual.contextualKana===row.kana||
    typeof contextual.exampleJapaneseSegment!=='string'||contextual.exampleJapaneseSegment.length<=row.japanese.length||
    !contextual.exampleJapaneseSegment.endsWith(row.japanese)||!snapshot.coreExampleJapanese.includes(contextual.exampleJapaneseSegment)||
    typeof contextual.exampleKanaSegment!=='string'||contextual.exampleKanaSegment.length<=contextual.contextualKana.length||
    !contextual.exampleKanaSegment.endsWith(contextual.contextualKana)||!snapshot.coreExampleKana.includes(contextual.exampleKanaSegment)||
    contextual.standaloneEvidenceClaimed!==false||contextual.canonicalReadingChangeApplied!==false||contextual.adjudicated!==false||
    typeof contextual.rationale!=='string'||!contextual.rationale.trim()||
    !plan.citations.some(c=>c.type==='DICTIONARY'&&c.url===contextual.dictionaryUrl&&c.verifiedOn))
    throw new Error('Invalid contextual suffix evidence; retained source noun reading must remain unchanged');
   if(plan.recommendation!=='DEFER_FOR_EVIDENCE')throw new Error('Contextual suffix reading and noun-example placement remain pending; defer');
  }
  if(batchNumber>=9&&row.sourcePosEvidence.length===1&&row.sourcePosEvidence[0]==='suf'&&!usage)
   throw new Error('Missing bound suffix usage evidence');
  if(batchNumber>=11&&row.sourcePosEvidence.length===1&&row.sourcePosEvidence[0]==='pref'&&!usage)
   throw new Error('Missing bound prefix usage evidence');
  if(usage){
   const japanese=Object.hasOwn(plan.proposedChanges,'coreExampleJapanese')?plan.proposedChanges.coreExampleJapanese:snapshot.coreExampleJapanese;
   const kana=Object.hasOwn(plan.proposedChanges,'coreExampleKana')?plan.proposedChanges.coreExampleKana:snapshot.coreExampleKana;
   const expectedPos=usage.kind==='BOUND_SUFFIX_IN_EXAMPLE'?'suf':usage.kind==='COUNTER_IN_NUMERAL_EXAMPLE'?'ctr':usage.kind==='BOUND_PREFIX_IN_EXAMPLE'?'pref':null;
   const prefix=expectedPos==='pref';
   if(batchNumber>=18){
    const proposed=Object.hasOwn(plan.proposedChanges,'coreExampleJapanese')||Object.hasOwn(plan.proposedChanges,'coreExampleKana');
    if(usage.exampleScope!==(proposed?'PROPOSED_EXAMPLE_ONLY':'CURRENT_DRAFT_EXAMPLE_ONLY'))
     throw new Error('Bound usage evidence must distinguish current from unapplied proposed example');
   }
   if(!expectedPos||usage.sourceHeadword!==row.japanese||usage.sourceKana!==row.kana||
    usage.sourcePos!==expectedPos||!row.sourcePosEvidence.includes(expectedPos)||
    typeof usage.exampleJapaneseSegment!=='string'||usage.exampleJapaneseSegment.length<=row.japanese.length||
    !(prefix?usage.exampleJapaneseSegment.startsWith(row.japanese):usage.exampleJapaneseSegment.endsWith(row.japanese))||typeof japanese!=='string'||!japanese.includes(usage.exampleJapaneseSegment)||
    typeof usage.exampleKanaSegment!=='string'||usage.exampleKanaSegment.length<=row.kana.length||
    !(prefix?usage.exampleKanaSegment.startsWith(row.kana):usage.exampleKanaSegment.endsWith(row.kana))||typeof kana!=='string'||!kana.includes(usage.exampleKanaSegment)||
    (expectedPos==='ctr'&&!/^[〇零一二三四五六七八九十百千万億兆0-9０-９]+$/.test(usage.exampleJapaneseSegment.slice(0,-row.japanese.length)))||
    usage.standaloneEvidenceClaimed!==false||usage.adjudicated!==false||
    typeof usage.rationale!=='string'||!usage.rationale.trim()||
    !plan.citations.some(c=>c.type==='DICTIONARY'&&c.url===usage.dictionaryUrl&&c.verifiedOn))
    throw new Error('Invalid '+(expectedPos==='ctr'?'counter':prefix?'bound prefix':'bound suffix')+' usage evidence; no standalone approval is implied');
   if(plan.recommendation!=='DEFER_FOR_EVIDENCE')throw new Error((expectedPos==='ctr'?'Counter':prefix?'Bound prefix':'Bound suffix')+' placement remains pending; defer');
  }
  if(display){
   if(display.dictionary!=='JMdict'||display.sourceEntryId!==row.sourceEntryId||display.sourceForm!==row.japanese||
    display.sourceKana!==row.kana||display.tag!=='sK'||display.status!=='SEARCH_ONLY_KANJI_FORM'||
    display.regularDisplayRecommended!==false||display.adjudicated!==false||
    !plan.citations.some(c=>c.type==='DICTIONARY'&&c.url===display.entryUrl&&c.verifiedOn)||
    !plan.citations.some(c=>c.type==='DICTIONARY_DOCUMENTATION'&&c.url===display.documentationUrl&&c.verifiedOn))
    throw new Error('Invalid search-only form evidence; reassess');
   if(!['DEFER_FOR_EVIDENCE','REJECT_CANDIDATE'].includes(plan.recommendation))
    throw new Error('Search-only form evidence cannot approve regular display');
  }
  const dimensions={...plan.dimensions,
   ...(curriculum?{curriculumRegister:{...plan.dimensions.curriculumRegister,curriculumRegisterEvidence:curriculum}}:{}),
   ...(lexicalContexts?{headwordKana:{...plan.dimensions.headwordKana,lexicalContextEvidence:lexicalContexts}}:{}),
   ...(historical?{headwordKana:{...plan.dimensions.headwordKana,historicalUsageEvidence:historical}}:{}),
   ...(restriction?{meanings:{...plan.dimensions.meanings,sourceSenseRestrictionEvidence:restriction}}:{}),
   ...(numeral?{exampleKana:{...plan.dimensions.exampleKana,numeralLexemeEvidence:numeral}}:{}),
   ...((usage||contextual||compoundEvidence)?{japaneseExample:{...plan.dimensions.japaneseExample,...(compoundEvidence?{compoundOnlyEvidence:{...compoundEvidence,assessmentScope:'CURRENT_DRAFT_EXAMPLE_ONLY',standaloneEvidenceClaimed:false,sourcePreserved:true}}:{}),...(usage?{targetUsageEvidence:usage}:{}),...(contextual?{contextualSuffixEvidence:contextual}:{})}}:{}),
   ...(display?{orthographyPos:{...plan.dimensions.orthographyPos,headwordDisplayEvidence:display}}:{}),
   collisions:{finding:collision.blockers.length?'CANONICAL_REVIEW_REQUIRED':'NO_CURRENT_CANONICAL_COLLISION',basis:'REPOSITORY_COMPARISON',evidence:collision,
    rationale:'Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.',
    ...(comparison?{authoredComparison:comparison}:{}),
    ...(peers?{relatedProvisionalComparisons:peers}:{}),
    ...(additional?{additionalMasterComparisons:additional}:{}),
    ...(related?{relatedMasterSnapshots:related,relatedEvidenceScope:'Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection.'}:{})},
   sourceTraceability:{finding:'REPOSITORY_MATCH',basis:'REPOSITORY_COMPARISON',sourceRef:row.sourceRef,
    sourceSelection:plan.expectedSelection,rationale:'Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership.'}};
  if(!same(Object.keys(dimensions).sort(),[...requiredDimensions].sort()))throw new Error('Missing assessment dimension');
  if(plan.recommendation==='AI_RECOMMEND_ACCEPT'&&(
   !plan.citations.some(c=>c.type==='DICTIONARY'&&c.verifiedOn&&c.url)||
   plan.citations.some(c=>c.type==='UNVERIFIED')||
   Object.values(dimensions).some(d=>/^(CORRECTION_|DEFER_FOR_EVIDENCE$)/.test(d.finding))))
   throw new Error('Unresolved evidence cannot yield an acceptance recommendation');
  return {selectionId:row.selectionId,sourceRef:row.sourceRef,sourceSnapshot:row,
   reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:batch.date||'2026-10-23',
   legacyReviewerDesignation:'GPT-6',
   modelProvenance:{family:'NOT_EXPOSED',agent:'Codex',exactModelId:'NOT_EXPOSED',session:(batch.date||'2026-10-23')+' full-entry practice batch '+batchNumber},
   assessmentScope:'FULL_ENTRY_AI_ASSESSMENT',issueCategory:plan.issueCategory,
   original:{sourceHeadword:row.japanese,sourceKana:row.kana,draft:plan.expectedDraft},
   proposed:{headword:snapshot.canonicalHeadword,kana:snapshot.correctedKana||row.kana,draft:{...plan.expectedDraft,...plan.proposedChanges},
    ...(snapshot.correctedKana?{existingReadingAmendment:{sourceKana:row.kana,effectiveKana:snapshot.correctedKana,
     status:'PREEXISTING_CONTEXTUAL_AMENDMENT_NOT_EDITORIAL_ACCEPT',appliedByThisAssessment:false,sourcePreserved:true}}:{}),
    ...(sense?{existingSenseAmendment:{evidence:sense,status:'PREEXISTING_SENSE_AMENDMENT_NOT_EDITORIAL_ACCEPT',
     appliedByThisAssessment:false,sourcePreserved:true}}:{}),
    changes:plan.proposedChanges,sourcePreserved:true,contentChangeApplied:false},
   recommendation:plan.recommendation,confidence:plan.confidence,dimensions,
   rationale:plan.rationale,citations:plan.citations,remainingEvidence:plan.remainingEvidence,
   limitations:['Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.',
    'Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.',
    'Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.',
    'Canonical collision checks do not prove that synonym or curriculum overlap is absent.',
    'Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied.'],
   reviewerApproved:false,eligibleForPromotion:false,approvalImplied:false,promotionPerformed:false};
 });
 const recommendationCounts={AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:0,REJECT_CANDIDATE:0};
 records.forEach(row=>recommendationCounts[row.recommendation]++);
 return freeze(JSON.parse(JSON.stringify({schema:'V170-AI-EDITORIAL-ASSESSMENT-1',
  batchId:'V170-AI-FULL-ENTRY-'+String(batchNumber).padStart(3,'0'),practiceBatchNumber:batchNumber,assessmentDate:batch.date||'2026-10-23',
  assessedAgainstCommit:batch.baseline,totalAllocated:500,
  recommendationCount:records.length,fullEntryAssessmentCount:records.length,
  entriesWithoutThisScopedAssessment:500-records.length,
  ...(batchNumber===1?{entriesWithoutFullEntryAssessment:500-records.length}:{entriesWithoutThisFullEntryBatch:500-records.length}),
  recommendationCounts,fullEntryApprovals:0,records,approvalImplied:false,promotionPerformed:false})));
}
function validate(report){
 if(!report||report.schema!=='V170-AI-EDITORIAL-ASSESSMENT-1')throw new Error('Unsupported AI assessment schema');
 if(!batches.has(report.practiceBatchNumber)||!same(report,prepare(report.practiceBatchNumber)))throw new Error('AI full-entry assessment content/provenance changed or stale; reassess');
 return Object.freeze({recommendations:report.records.length,fullEntryAssessments:report.records.length,
  editorialDecisions:0,riskClosures:0,promotionPerformed:false});
}
function coverage(){
 const reports=[...batches.keys()].map(prepare),records=reports.flatMap(report=>report.records);
 const ids=new Set(records.map(row=>row.selectionId));
 if(ids.size!==records.length)throw new Error('Overlapping full-entry assessment batches');
 const recommendationCounts={AI_RECOMMEND_ACCEPT:0,AI_RECOMMEND_CORRECT:0,DEFER_FOR_EVIDENCE:0,REJECT_CANDIDATE:0};
 records.forEach(row=>recommendationCounts[row.recommendation]++);
 return freeze({schema:'V170-AI-FULL-ENTRY-COVERAGE-1',scope:'REGISTERED_FULL_ENTRY_BATCHES_ONLY',
  batchIds:reports.map(report=>report.batchId),totalAllocated:500,recommendationCount:records.length,
  fullEntryAssessmentCount:ids.size,entriesWithoutFullEntryAssessment:500-ids.size,recommendationCounts,
  correctionSelectionIds:records.filter(row=>row.recommendation==='AI_RECOMMEND_CORRECT').map(row=>row.selectionId),
  proposedChangeSelectionIds:records.filter(row=>Object.keys(row.proposed.changes).length).map(row=>row.selectionId),
  peerComparisonSelectionIds:records.filter(row=>row.dimensions.collisions.relatedProvisionalComparisons?.length).map(row=>row.selectionId),
  additionalMasterComparisonSelectionIds:records.filter(row=>row.dimensions.collisions.additionalMasterComparisons?.length).map(row=>row.selectionId),
  boundSuffixEvidenceSelectionIds:records.filter(row=>row.dimensions.japaneseExample.targetUsageEvidence?.kind==='BOUND_SUFFIX_IN_EXAMPLE').map(row=>row.selectionId),
  boundPrefixEvidenceSelectionIds:records.filter(row=>row.dimensions.japaneseExample.targetUsageEvidence?.kind==='BOUND_PREFIX_IN_EXAMPLE').map(row=>row.selectionId),
  contextualSuffixEvidenceSelectionIds:records.filter(row=>row.dimensions.japaneseExample.contextualSuffixEvidence?.kind==='VOICED_SUFFIX_IN_CURRENT_EXAMPLE').map(row=>row.selectionId),
  counterUsageEvidenceSelectionIds:records.filter(row=>row.dimensions.japaneseExample.targetUsageEvidence?.kind==='COUNTER_IN_NUMERAL_EXAMPLE').map(row=>row.selectionId),
  existingReadingAmendmentSelectionIds:records.filter(row=>row.proposed.existingReadingAmendment).map(row=>row.selectionId),
  numeralLexemeEvidenceSelectionIds:records.filter(row=>row.dimensions.exampleKana.numeralLexemeEvidence).map(row=>row.selectionId),
  compoundOnlyExampleSelectionIds:records.filter(row=>row.dimensions.japaneseExample.compoundOnlyEvidence).map(row=>row.selectionId),
  existingSenseAmendmentSelectionIds:records.filter(row=>row.proposed.existingSenseAmendment).map(row=>row.selectionId),
  sourceSenseRestrictionSelectionIds:records.filter(row=>row.dimensions.meanings.sourceSenseRestrictionEvidence).map(row=>row.selectionId),
  historicalUsageEvidenceSelectionIds:records.filter(row=>row.dimensions.headwordKana.historicalUsageEvidence).map(row=>row.selectionId),
  lexicalContextEvidenceSelectionIds:records.filter(row=>row.dimensions.headwordKana.lexicalContextEvidence).map(row=>row.selectionId),
  curriculumRegisterEvidenceSelectionIds:records.filter(row=>row.dimensions.curriculumRegister.curriculumRegisterEvidence).map(row=>row.selectionId),
  searchOnlyFormSelectionIds:records.filter(row=>row.dimensions.orthographyPos.headwordDisplayEvidence?.status==='SEARCH_ONLY_KANJI_FORM').map(row=>row.selectionId),
  deferredSelectionIds:records.filter(row=>row.recommendation==='DEFER_FOR_EVIDENCE').map(row=>row.selectionId),
  rejectedSelectionIds:records.filter(row=>row.recommendation==='REJECT_CANDIDATE').map(row=>row.selectionId),
  masterMeaningLimitationSelectionIds:records.filter(row=>row.dimensions.collisions.authoredComparison?.masterLocaleLimitations?.length||
   row.dimensions.collisions.additionalMasterComparisons?.some(item=>item.masterLocaleLimitations.length)).map(row=>row.selectionId),
  fullEntryApprovals:0,editorialDecisions:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validateCoverage(report){
 if(!same(report,coverage()))throw new Error('AI full-entry coverage changed or stale; reassess');
 return Object.freeze({recommendations:report.recommendationCount,fullEntryAssessments:report.fullEntryAssessmentCount,
  editorialDecisions:0,riskClosures:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,validate,coverage,validateCoverage,requiredDimensions});
