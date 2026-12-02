'use strict';
// The existing conjugation engine validates dictionary-to-surface transformations.
// POS classifications below are provisional evidence, not reviewer approval.
const conjugation=require('../conjugation-engine.js');
const verbPos=Object.freeze({
 'V170S005D000077':'V1','V170S005D000078':'V1',
 'V170S005D000093':'V1','V170S005D000094':'V1',
 'V170S005D000095':'V1','V170S005D000096':'V1',
 'V170S005D000102':'V1','V170S005D000104':'V1',
 'V170S005D000105':'V1','V170S005D000114':'V1',
 'V170S005D000138':'V2','V170S005D000146':'V1',
 'V170S005D000155':'V2'
});
// Orthography and semantic irregularities require explicit, traceable evidence.
const orthographicSurfaces=Object.freeze({
 'V170S005D000118':Object.freeze(['下がりました']),
 'V170S005D000147':Object.freeze(['会社']),
 // Modern teaching surfaces for historical Source005 headwords; no lexical approval implied.
 'V170S005D000064':Object.freeze(['以下']),
 'V170S005D000065':Object.freeze(['以上']),
 'V170S005D000072':Object.freeze(['椅子']),
 'V170S005D000084':Object.freeze(['医者']),
 'V170S005D000087':Object.freeze(['一緒']),
 'V170S005D000103':Object.freeze(['映画']),
 'V170S005D000107':Object.freeze(['駅']),
 'V170S005D000108':Object.freeze(['円']),
 'V170S005D000111':Object.freeze(['汚い']),
 'V170S005D000117':Object.freeze(['音楽']),
 'V170S005D000131':Object.freeze(['果物'])
});
// Controlled lexical mismatches, not a general Japanese tokenizer. A source
// lexeme is unsupported when every occurrence belongs to a different compound.
const compoundCases=Object.freeze([
 Object.freeze({headword:'公',kana:'きみ',compound:'公園'}),
 Object.freeze({headword:'虚',kana:'そら',compound:'虚偽'}),
 Object.freeze({headword:'詞',kana:'ことば',compound:'歌詞'})
]);
function compoundOnly(row){
 const word=row?.japanese,kana=row?.correctedKana||row?.kana;
 const example=row?.review?.coreExampleJapanese;
 if(typeof word!=='string'||!word||typeof example!=='string')return false;
 const cases=compoundCases.filter(item=>item.headword===word&&item.kana===kana);
 if(!cases.length)return false;
 const positions=[];
 for(let index=example.indexOf(word);index>=0;index=example.indexOf(word,index+word.length))positions.push(index);
 return positions.length>0&&positions.every(index=>cases.some(item=>{
  for(let start=example.indexOf(item.compound);start>=0;start=example.indexOf(item.compound,start+1)){
   if(index>=start&&index+word.length<=start+item.compound.length)return true;
  }
  return false;
 }));
}
function result(valid,kind){return Object.freeze({valid,kind,assessmentScope:'MECHANICAL_SURFACE_EVIDENCE_ONLY',dictionaryVerified:false,lexicalUsageVerified:false});}
function evidence(row){
 const example=row?.review?.coreExampleJapanese;
 const word=row?.japanese;
 if(typeof example!=='string'||typeof word!=='string'||!example||!word)return result(false,'INVALID_INPUT');
 if(compoundOnly(row))return result(false,'COMPOUND_ONLY_REQUIRES_REVIEW');
 if(example.includes(word))return result(true,'LITERAL_SURFACE');
 const pos=verbPos[row.selectionId];
 if(pos){
  const forms=conjugation.surfaces({id:row.selectionId,japanese:word,kana:row.kana,pos});
  const candidates=Object.values(forms).filter(x=>typeof x==='string'&&x.length>1&&x!==word);
  if(candidates.some(form=>example.includes(form)))return result(true,'GENERATED_CONJUGATION');
 }
 if((orthographicSurfaces[row.selectionId]||[]).some(s=>example.includes(s)))return result(true,'ORTHOGRAPHIC_REVIEW');
 return result(false,'NO_EVIDENCE');
}
function hasHeadwordEvidence(row){return evidence(row).valid;}
module.exports=Object.freeze({hasHeadwordEvidence,evidence,verbPos,orthographicSurfaces,compoundOnly,compoundCases});

