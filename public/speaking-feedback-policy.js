// A conservative guard, not a general language identifier. English answer plans,
// example answers, source quotes and correction replacements are not translated.
export function isForeignExplanation(text){
 if(typeof text!=='string'||!text.trim())return false;
 const plain=text.replace(/[“"][^”"]*[”"]/g,' ').replace(/`[^`]*`/g,' ');
 if(/[\u0370-\u052f\u0590-\u08ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/u.test(plain))return true;
 const s=plain.toLowerCase();
 if(/\b(?:vervang|onduidelijke|voornaamwoorden|lijdend|voorwerp|oorspronkelijke|verduidelijk)\b/u.test(s))return true;
 if(/\b(?:javob(?:ga)?|qayerda|ro[‘’']yxat\w*|qo[‘’']shing|ko[‘’']plikdagi|anglatadi|tekshiring|ma[‘’']nosi|daqiqa|foydalanishi)\b/u.test(s))return true;
 const count=regex=>(s.match(regex)||[]).length;
 if(count(/\b(?:het|een|voor|wordt|zijn|maar|blijft|gebruik|kies|maak|voeg|antwoord|behoud|leg|verduidelijk|geeft|welke|hoe|daarom|oefen|herhaal|zin|betreft)\b/g)>=2)return true;
 return false;
}
export function explanationEntries(result){
 const out=[];const add=(path,text)=>{if(typeof text==='string')out.push({path,text});};
 add('summary',result?.summary);
 for(const [i,item] of (result?.items||[]).entries()){
  const p='items.'+i;add(p+'.rationale',item.rationale);
  (item.improvements||[]).forEach((t,n)=>add(p+'.improvements.'+n,t));
  (item.corrections||[]).forEach((c,n)=>add(p+'.corrections.'+n+'.reason',c.reason));
  if(item.coaching){const c=item.coaching,q=p+'.coaching';
   for(const k of ['priority','drill','scoreReason'])add(q+'.'+k,c[k]);
   for(const k of ['higherBandAdvice','revisionNotes'])(c[k]||[]).forEach((t,n)=>add(q+'.'+k+'.'+n,t));
   for(const k of ['content','grammar','vocabulary'])for(const field of ['evidence','nextStep'])add(q+'.'+k+'.'+field,c[k]?.[field]);
  }
 }
 return out;
}
export function applyExplanationTranslations(result,translations){
 const allowed=new Map(explanationEntries(result).map(e=>[e.path,e.text]));
 const next=structuredClone(result);let count=0;
 for(const e of translations||[]){
  if(!allowed.has(e.path)||allowed.get(e.path)!==e.source||typeof e.text!=='string'||!e.text.trim()||isForeignExplanation(e.text))continue;
  const keys=e.path.split('.'),last=keys.pop();let target=next;
  for(const k of keys)target=target[k];target[last]=e.text;count++;
 }
 return {result:next,count};
}
export function mergeCoachingExplanations(original,incoming){
 if(!original||!incoming)return original;
 if(['content','grammar','vocabulary'].some(k=>original[k]?.score!==incoming[k]?.score)||JSON.stringify(original.answerPlan)!==JSON.stringify(incoming.answerPlan))throw Error('Açıklama çevirisi puanı veya cevap planını değiştiremez.');
 const wrapper={items:[{coaching:original}]};
 const entries=explanationEntries({items:[{coaching:incoming}]}).map(e=>({...e,source:explanationEntries(wrapper).find(x=>x.path===e.path)?.text}));
 return applyExplanationTranslations(wrapper,entries).result.items[0].coaching;
}
