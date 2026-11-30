// Comparison only. Never edit the raw ASR text or supply reference hints to ASR.
const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function cardinal(n){
 if(n<20)return small[n];
 if(n<100)return tens[Math.floor(n/10)]+(n%10?' '+small[n%10]:'');
 if(n<1000)return small[Math.floor(n/100)]+' hundred'+(n%100?' '+cardinal(n%100):'');
 for(const [scale,name]of [[1e12,'trillion'],[1e9,'billion'],[1e6,'million'],[1000,'thousand']])if(n>=scale)return cardinal(Math.floor(n/scale))+' '+name+(n%scale?' '+cardinal(n%scale):'');
}
const ordinal={one:'first',two:'second',three:'third',four:'fourth',five:'fifth',six:'sixth',seven:'seventh',eight:'eighth',nine:'ninth',ten:'tenth',eleven:'eleventh',twelve:'twelfth'};
function numberWords(raw,suffix=''){
 const digits=raw.replaceAll(',','');
 if(digits.length>15)return raw+suffix;
 if(/^0\d/.test(digits))return [...digits].map(d=>small[Number(d)]).join(' ');
 const words=cardinal(Number(digits));
 if(!suffix)return words;
 const parts=words.split(' '),last=parts.pop();
 parts.push(ordinal[last]||(last.endsWith('y')?last.slice(0,-1)+'ieth':last+'th'));
 return parts.join(' ');
}
export function speechComparisonText(text){
 let s=String(text).replace(/[’‘]/g,"'").toLowerCase();
 s=s.replace(/(^|\s)-(?=\d)/g,'$1minus ');
 // Clock spelling only; do not infer a.m./p.m., dates, years or missing units.
 s=s.replace(/\b([01]?\d|2[0-3]):([0-5]\d)\b/g,(_,h,m)=>numberWords(String(Number(h)))+(m==='00'?" o'clock":' '+(Number(m)<10?'oh '+numberWords(String(Number(m))):numberWords(String(Number(m))))));
 s=s.replace(/\b(\d+(?:,\d{3})*)\.(\d+)\b/g,(_,a,b)=>numberWords(a)+' point '+[...b].map(d=>small[Number(d)]).join(' '));
 s=s.replace(/\b(\d{1,3}(?:,\d{3})+|\d+)(st|nd|rd|th)?\b/g,(_,n,suffix)=>numberWords(n,suffix));
 s=s.replace(/%/g,' percent ');
 // Optional British "and" inside a hundred phrase, never general conjunctions.
 s=s.replace(/\b(hundred)\s+and\s+(?=(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b)/g,'$1 ');
 return (s.match(/[a-z0-9]+(?:'[a-z]+)?/g)||[]).join(' ');
}

export function numberFormExactMatch(item,response){
 const target=item.text??item.prompt,spoken=response.transcript;
 return item.kind==='repeat'&&typeof target==='string'&&typeof spoken==='string'&&
  /\d/.test(target+' '+spoken)&&!!speechComparisonText(target)&&speechComparisonText(target)===speechComparisonText(spoken);
}

export function reviewNumberFormScore(grade,item,response){
 if(!grade||grade.manualScoreReview?.active||grade.itemId!==item.id&&grade.itemId!==item.itemId||!Number.isInteger(grade.score)||grade.score<0||grade.score>=5||!numberFormExactMatch(item,response))return grade;
 return {...grade,score:5,
  rationale:'Rakam/yazı gösterimi eşitlendiğinde hedef cümle eksiksiz ve aynı sırayla tekrarlanmış. Metne dayalı puan 5/5; telaffuz ve tonlama değerlendirilmedi.',
  improvements:[],corrections:[],
  numberFormReview:{version:1,reason:'exact-transcript-after-number-format-normalization',originalGrade:grade}};
}
