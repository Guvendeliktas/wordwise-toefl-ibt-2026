import {explanationEntries,isForeignExplanation,applyExplanationTranslations,mergeCoachingExplanations} from './speaking-feedback-policy.js';
export function needsTurkishFeedback(result){
 if(!result)return false;
 return explanationEntries(result).some(e=>isForeignExplanation(e.text));
}
export function assertTurkishFeedback(result){
 if(needsTurkishFeedback(result))throw Error('Model geri bildirimi Türkçe üretmedi. Yanlış dildeki açıklamalar gösterilmedi; kayıtların korundu.');
 return result;
}
export function feedbackForDisplay(result){
 if(!needsTurkishFeedback(result))return result;
 return {...result,summary:'',items:result.items.map(i=>({...i,coaching:null,rationale:'',improvements:[],corrections:i.corrections.map(c=>({...c,reason:''}))}))};
}
export function mergeTurkishFeedback(original,incoming){
 if(needsTurkishFeedback(incoming)||!incoming?.items||original.items.length!==incoming.items.length)throw Error('Türkçe açıklamalar sunucudan alınamadı.');
 for(const [i,item]of original.items.entries())if(item.itemId!==incoming.items[i].itemId||(item.manualScoreReview?.active?item.manualScoreReview.originalGrade.score:item.score)!==incoming.items[i].score)throw Error('Açıklama güncellemesi puanlarla eşleşmedi; mevcut sonuç korundu.');
 const result={...original,summary:incoming.summary,feedbackLanguage:'tr',feedbackLocalized:true,items:original.items.map((item,i)=>({...item,coaching:mergeCoachingExplanations(item.coaching,incoming.items[i].coaching),rationale:incoming.items[i].rationale,improvements:incoming.items[i].improvements,corrections:item.corrections.map((c,n)=>{const translated=incoming.items[i].corrections[n];return {...c,reason:translated?.original===c.original&&translated?.replacement===c.replacement?translated.reason:c.reason};})}))};
 return assertTurkishFeedback(result);
}
// A localization changes explanation text only; scores, answers and rubric stay intact.
export function localizedSpeakingResult(result,localization){
 if(!localization||localization.language!=='tr')return result;
 if(localization.explanationTranslations)return {...applyExplanationTranslations(result,localization.explanationTranslations).result,feedbackLanguage:'tr',feedbackLocalized:true};
 const translated=new Map((localization.items||[]).map(i=>[i.itemId,i]));
 return {...result,summary:localization.summary,feedbackLanguage:'tr',feedbackLocalized:true,
  items:result.items.map(i=>{const t=translated.get(i.itemId);return t?{...i,rationale:t.rationale,improvements:t.improvements,corrections:i.corrections.map((c,n)=>({...c,reason:t.correctionReasons[n]??c.reason}))}:i;})};
}
