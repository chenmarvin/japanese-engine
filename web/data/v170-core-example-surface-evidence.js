'use strict';
// Controlled evidence for source-orthography and conjugated Core Example surfaces.
// A substring of a headword is not sufficient evidence of its use.
const surfaces=Object.freeze({
 'V170S005D000093':Object.freeze(['依ります']),
 'V170S005D000094':Object.freeze(['曳きました']),
 'V170S005D000095':Object.freeze(['引越します']),
 'V170S005D000104':Object.freeze(['游いで']),
 'V170S005D000114':Object.freeze(['圧しました']),
 'V170S005D000096':Object.freeze(['呑みます']),
 'V170S005D000138':Object.freeze(['苛めて']),
 'V170S005D000146':Object.freeze(['逢いました']),
 'V170S005D000077':Object.freeze(['移しました']),
 'V170S005D000078':Object.freeze(['遷りました']),
 'V170S005D000102':Object.freeze(['映っています']),
 'V170S005D000105':Object.freeze(['詠みました']),
 'V170S005D000118':Object.freeze(['下がりました']),
 'V170S005D000147':Object.freeze(['会社']),
 'V170S005D000155':Object.freeze(['空けて'])
});
function hasHeadwordEvidence(row){
 const example=row?.review?.coreExampleJapanese;
 const word=row?.japanese;
 if(typeof example!=='string'||typeof word!=='string'||!example||!word)return false;
 if(example.includes(word))return true;
 const allowed=surfaces[row.selectionId]||[];
 return allowed.some(surface=>example.includes(surface));
}
module.exports=Object.freeze({hasHeadwordEvidence,surfaces});
