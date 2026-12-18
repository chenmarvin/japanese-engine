'use strict';
// Controlled Master POS for v1.70 new words, derived from Source005 JMdict POS evidence with explicit,
// reviewed overrides where the evidence is ambiguous. Conventions follow existing Master entries:
// V1 godan, V2 ichidan, V3 irregular/する, A-i, A-na, N (incl. time words, する-nouns, counters, affixes),
// ADV, CONJ, PRON, EXP (set phrases and interjections).
const CONTROLLED=Object.freeze(['V1','V2','V3','A-i','A-na','N','ADV','CONJ','PRON','EXP']);
// Headword -> POS where the evidence tags alone do not decide (reason in the comment of each group).
const OVERRIDES=Object.freeze({
 // noun use is primary in the entry's sense and example
 自然:'N',親孝行:'N',結果:'N',世の中:'N',以来:'N',長い間:'N',家:'N',公:'N',みんな:'N',
 // adverbial use is primary in the sense and example
 一体:'ADV',相当:'ADV',もともと:'ADV',案外:'ADV',次々:'ADV',そのうち:'ADV',
 // conjunctions
 と:'CONJ',一方:'CONJ',かつ:'CONJ',そのうえ:'CONJ',
 // pronoun / set expressions
 我:'PRON',誰でも:'EXP',誰も:'EXP',
 // ichidan per the owner note on sheet 014 (JMdict also lists an archaic godan 駆ける)
 駆ける:'V2',
 // humble/visit verb (godan); evidence also lists aux-v/exp
 詣る:'V1',
 // owner note (sheet 003/017): taught as noun + する; Master V3 headwords include する
 愛用:'N'
});
function derive(headword,tags){
 if(Object.hasOwn(OVERRIDES,headword))return OVERRIDES[headword];
 const t=new Set(tags||[]);
 for(const c of CONTROLLED)if(t.has(c))return c;            // already controlled upstream
 if([...t].some(x=>/^v5/.test(x)))return 'V1';
 if(t.has('v1'))return 'V2';
 if(t.has('vk')||t.has('vs-i')||t.has('vs-s'))return 'V3';
 if(t.has('adj-i')||t.has('adj-ix'))return 'A-i';
 if(t.has('adj-na'))return 'A-na';
 if(t.has('n')||t.has('ctr')||t.has('n-suf')||t.has('suf')||t.has('pref')||t.has('num'))return 'N';
 if(t.has('pn'))return 'PRON';
 if(t.has('adv')||t.has('adv-to'))return 'ADV';
 if(t.has('conj'))return 'CONJ';
 if(t.has('exp')||t.has('int'))return 'EXP';
 throw new Error('No controlled POS for '+headword+' '+JSON.stringify(tags));
}
// Sanity of verb classes against the dictionary-form kana.
function checkVerb(pos,kana,headword){
 if(pos==='V1'&&!/[うくぐすつぬぶむる]$/.test(kana))throw new Error('Godan verb must end in an u-row kana: '+headword);
 if(pos==='V2'&&!/[いきぎしじちぢにひびぴみりえけげせぜてでねへべぺめれ]る$/.test(kana))throw new Error('Ichidan verb must end in i/e-row + る: '+headword);
 if(pos==='V3'&&!/(する|くる)$/.test(kana)&&!/する$/.test(headword))return 'SURU_NOUN_HEADWORD';
 return null;
}
module.exports=Object.freeze({CONTROLLED,OVERRIDES,derive,checkVerb});
