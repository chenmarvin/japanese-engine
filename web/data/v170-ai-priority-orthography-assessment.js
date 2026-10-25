'use strict';
// Five newly authored, limited-scope AI recommendations. Never a full-entry or editorial approval.
const lexical=require('./v170-ai-priority-assessment.js');
const clone=x=>JSON.parse(JSON.stringify(x));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
const kana=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const indexUrl='https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/kanji/joyokanjisakuin/index.html';
const pdfUrl='https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/pdf/joyokanjihyo_20101130.pdf';
const plans=freeze([
 {selectionId:'V170S005D000286',sourceRef:'Source005:1264540',headword:'詞',reading:'ことば',
  rows:[{character:'詞',listedReadings:['シ'],selectedReading:'ことば',pdfPageNumber:66}],
  finding:'READING_NOT_LISTED_IN_MAIN_TABLE',
  rationale:'GPT-6 AI recommendation: distinguish the dictionary-attested 詞/ことば variant from the main-table シ reading. Main-table omission does not invalidate the lexeme. The current 歌詞/かし example still fails to demonstrate standalone ことば; literary/variant scope and Master 言葉 overlap remain pending.',
  remaining:['Review a matching standalone example with full kana and both translations.','Adjudicate literary/variant presentation and Master 言葉 linkage without automatic substitution.']},
 {selectionId:'V170S005D000291',sourceRef:'Source005:1268060',headword:'五',reading:'いつ',
  rows:[{character:'五',listedReadings:['ゴ','いつ','いつつ'],selectedReading:'いつ',examplesForSelectedReading:['五日'],pdfPageNumber:51}],
  finding:'READING_LISTED_IN_MAIN_TABLE',
  rationale:'GPT-6 AI recommendation: いつ is explicitly listed alongside ゴ and いつつ; do not label 五/いつ an out-of-table reading. The selected-reading example is 五日, not evidence that current 五つ demonstrates standalone 五/いつ. Counting-aloud usage, the unapplied numeral proposal and curriculum linkage still require separate review.',
  remaining:['Retain the distinction between source 五/いつ, current 五つ/いつつ and the unapplied counting-aloud example.','Adjudicate numeral curriculum placement; the table is not a lexical segmentation or JLPT authority.']},
 {selectionId:'V170S005D000347',sourceRef:'Source005:1294330',headword:'具',reading:'つま',
  rows:[{character:'具',listedReadings:['グ'],selectedReading:'つま',pdfPageNumber:42}],
  finding:'READING_NOT_LISTED_IN_MAIN_TABLE',
  rationale:'GPT-6 AI recommendation: the main table lists グ, not つま. This does not contradict dictionary attestation of the つま reading or license a spouse sense. Original Source005 selected-sense restrictions remain unreconstructed; the current ぐ character mention is not lexical つま evidence. Do not replace 具 with 妻 or close the source-reading flag.',
  remaining:['Recover exact original upstream spelling-reading-sense restrictions before licensing a spouse gloss.','Review a lexical example and bilingual sense only after resolving the selected identity; no automatic wife substitution.']},
 {selectionId:'V170S005D000376',sourceRef:'Source005:1307770',headword:'児',reading:'こ',
  rows:[{character:'児',listedReadings:['ジ','ニ'],selectedReading:'こ',pdfPageNumber:67}],
  finding:'READING_NOT_LISTED_IN_MAIN_TABLE',
  rationale:'GPT-6 AI recommendation: the main reading columns list ジ and ニ, not standalone こ. Dictionary-attested independent 児/こ remains valid evidence; table omission does not make it bound-only. Current じ character practice, the unapplied noun proposal, orthographic/register choice and Master 子 overlap remain separate pending issues.',
  remaining:['Keep independent noun attestation separate from main-table reading status and compound/name notes.','Review the existing proposed こ example, bilingual glosses and Master 子 linkage; retain the source-reading flag.']},
 {selectionId:'V170S005D000396',sourceRef:'Source005:1314510',headword:'事由',reading:'じゆう',
  rows:[{character:'事',listedReadings:['ジ','ズ','こと'],selectedReading:'じ',pdfPageNumber:67},
   {character:'由',listedReadings:['ユ','ユウ','ユイ','よし'],selectedReading:'ゆう',examplesForSelectedReading:['事由'],pdfPageNumber:149}],
  finding:'COMPONENT_READINGS_AND_WORD_EXAMPLE_LISTED',
  rationale:'GPT-6 AI recommendation: both selected component readings are listed, and 事由 itself appears under 由/ユウ. This strengthens the orthographic evidence beyond a merely inferred component combination. It does not certify the draft translations, formal/legal sense choice, curriculum level or separate-slot suitability relative to 理由.',
  remaining:['Review general reason versus legal sense coverage and formal-register learning objectives.','Retain current bilingual/source snapshots and compare 理由 curriculum coverage without inferring JLPT membership.']}
]);
function prepare(){
 const base=lexical.prepare();lexical.validate(base);
 if(base.totalAllocated!==500||base.records.length!==5||new Set(base.records.map(r=>r.selectionId)).size!==5||
  !same(base.records.map(r=>r.selectionId),plans.map(p=>p.selectionId)))throw new Error('Priority orthography allocation changed; reassess');
 const records=plans.map(p=>{
  const b=base.records.find(r=>r.selectionId===p.selectionId),s=b.sourceSnapshot;
  if(b.sourceRef!==p.sourceRef||s.sourceRef!==p.sourceRef||s.japanese!==p.headword||s.kana!==p.reading||
   b.original.sourceHeadword!==p.headword||b.original.sourceKana!==p.reading||b.reviewerType!=='AI'||
   b.reviewerId!=='GPT-6'||b.recommendation!=='DEFER_FOR_EVIDENCE'||b.reviewerApproved!==false||
   b.eligibleForPromotion!==false||!b.original.draft.linguisticRisks.includes('SOURCE_READING_CONFLICT'))
   throw new Error('Priority orthography source/draft/risk evidence changed; reassess '+p.selectionId);
  const rows=p.rows.map(row=>({...clone(row),selectedReadingListed:row.listedReadings.map(kana).includes(row.selectedReading)}));
  if(rows.map(r=>r.character).join('')!==p.headword||rows.map(r=>r.selectedReading).join('')!==p.reading)
   throw new Error('Orthographic component boundary changed');
  const allListed=rows.every(r=>r.selectedReadingListed);
  if(allListed===(p.finding==='READING_NOT_LISTED_IN_MAIN_TABLE'))throw new Error('Main-table reading finding contradicts inspected rows');
  return {selectionId:p.selectionId,sourceRef:p.sourceRef,sourceSnapshot:clone(s),
   reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-24',
   modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-24 five priority orthography recommendations'},
   assessmentScope:'PRIORITY_ORTHOGRAPHY_ONLY',issueCategory:'OFFICIAL_READING_TABLE_SCOPE',
   original:clone(b.original),proposed:{headword:p.headword,kana:p.reading,action:'RETAIN_PENDING_SEPARATE_LEXICAL_AND_CURRICULUM_REVIEW',sourcePreserved:true,contentChangeApplied:false},
   canonicalSnapshot:clone(b.canonicalSnapshot),recommendation:'DEFER_FOR_EVIDENCE',confidence:'HIGH',rationale:p.rationale,
   orthographicEvidence:{editionDate:'2010-11-30',scope:'MAIN_TABLE_CHARACTER_READING_COLUMNS',characterRows:rows,
    finding:p.finding,allSelectedComponentReadingsListed:allListed,wordExampleListed:p.headword==='事由',
    indexTextInspected:true,pdfTextInspected:true,pdfPageNumbersAreOneBased:true,
    dictionaryAttestationDecided:false,sourceSenseLicensingReconstructed:false,jlptLevel:'UNVERIFIED',curriculumApproved:false},
   citations:[{type:'OFFICIAL_ORTHOGRAPHIC_REFERENCE',publisher:'文化庁',title:'常用漢字表の音訓索引',url:indexUrl,verifiedOn:'2026-10-24',
    scope:'Six main-table character entries across five selected lexical pairs; not the entire 500-entry corpus.'},
    {type:'OFFICIAL_ORTHOGRAPHIC_REFERENCE',publisher:'文化庁',title:'常用漢字表（平成22年11月30日内閣告示）',url:pdfUrl,verifiedOn:'2026-10-24',
     pdfPageNumbers:[1,2,...new Set(rows.map(r=>r.pdfPageNumber))],scope:'Preface/use notes and selected main-table rows; PDF text inspected, no claim of original dictionary inspection.'}],
   remainingEvidence:clone(p.remaining),
   limitations:['Official general-writing guidance is not an exhaustive dictionary or a JLPT vocabulary list.',
    'The preface excludes blanket application to specialist/personal writing and does not deny past written usage.',
    'Nonlisting does not establish unattestedness, incorrectness or automatic rejection; listing does not establish approval.',
    'Main-table example/compound notes do not prove the selected standalone lexical usage or sense restrictions.',
    'This scoped AI recommendation leaves original full-entry assessments and all editorial decisions unchanged.'],
   editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,riskClosureApplied:false,approvalImplied:false,promotionPerformed:false};
 });
 return freeze({schema:'V170-AI-EDITORIAL-ASSESSMENT-1',batchId:'V170-AI-PRIORITY-ORTHOGRAPHY-001',
  assessmentDate:'2026-10-24',assessedAgainstCommit:'d2cd4436c9d898ee57cfb53f1d4f064690e35ee1',
  scope:'FIVE_PRIORITY_ORTHOGRAPHY_RECOMMENDATIONS_ONLY',totalAllocated:500,recommendationCount:5,entriesWithoutThisScopedAssessment:495,
  fullEntryAssessmentIncrement:0,distinctEntryCoverageIncrement:0,fullEntryApprovals:0,
  readingFindingCounts:{READING_NOT_LISTED_IN_MAIN_TABLE:3,READING_LISTED_IN_MAIN_TABLE:1,COMPONENT_READINGS_AND_WORD_EXAMPLE_LISTED:1},
  records,editorialDecisionsApplied:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report){if(!report||!same(report,prepare()))throw new Error('AI priority orthography content/provenance changed or stale; reassess');
 return Object.freeze({recommendations:5,fullEntryAssessmentIncrement:0,editorialDecisions:0,riskClosures:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
