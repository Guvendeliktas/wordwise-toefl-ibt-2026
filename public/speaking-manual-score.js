// User review changes only the effective score. Audio, ASR and model feedback stay intact.
export function setManualRepeatScore(grade,item,score,now=Date.now()){
 if(item?.kind!=='repeat'||!grade||grade.itemId!==item.id||!Number.isInteger(score)||score<0||score>5)throw Error('Tekrar puanı 0–5 arasında bir tam sayı olmalı.');
 if(grade.score===score&&!grade.manualScoreReview?.active)return grade;
 if(grade.manualScoreReview?.active&&grade.score===score)return grade;
 const originalGrade=grade.manualScoreReview?.originalGrade||structuredClone(grade);
 return {...grade,score,manualScoreReview:{version:1,active:true,originalGrade,
  history:[...(grade.manualScoreReview?.history||[]),{action:'set',score,date:now}]}};
}
export function restoreRepeatScore(grade,item,now=Date.now()){
 if(item?.kind!=='repeat'||grade?.itemId!==item.id||!grade.manualScoreReview?.active)return grade;
 const review=grade.manualScoreReview;
 return {...structuredClone(review.originalGrade),manualScoreReview:{...review,active:false,
  history:[...review.history,{action:'restore',score:review.originalGrade.score,date:now}]}};
}
export function validateManualScoreReview(grade,item){
 const r=grade.manualScoreReview;if(!r)return;
 const validScore=n=>Number.isInteger(n)&&n>=0&&n<=5;
 if(item.kind!=='repeat'||r.version!==1||typeof r.active!=='boolean'||!r.originalGrade||r.originalGrade.itemId!==grade.itemId||!validScore(r.originalGrade.score)||r.originalGrade.manualScoreReview||!Array.isArray(r.history)||r.history.some(h=>!['set','restore'].includes(h.action)||!validScore(h.score)||!Number.isFinite(h.date)))throw Error('Manuel Speaking puan kaydı geçersiz.');
}
export function manualScoreHtml(grade,item,attemptId,esc){
 if(item.kind!=='repeat'||!grade)return '';
 const active=grade.manualScoreReview?.active,original=grade.manualScoreReview?.originalGrade;
 return '<details data-speech-detail="'+esc(item.id)+'-manual-score" class="help-details"><summary>Puanı elle düzenle</summary><p>Kaydını dinleyip hedef cümleyle karşılaştır. Algılama hatası varsa bu cümlenin puanını düzeltebilirsin. İlk 7, tüm 10 ve genel değerlendirme uygun kapsamda yeniden hesaplanır; bu senin düzeltmendir, yeni AI değerlendirmesi değildir.</p>'+
  '<label for="manual-score-'+esc(item.id)+'">Bu cümle için puanın (0–5)</label> <select id="manual-score-'+esc(item.id)+'">'+Array.from({length:6},(_,n)=>'<option value="'+n+'"'+(grade.score===n?' selected':'')+'>'+n+'/5</option>').join('')+'</select> <button class="btn small secondary" data-sp-manual-score="'+esc(attemptId)+'" data-sp-item="'+esc(item.id)+'">Puanı kaydet</button>'+
  (active?' <button class="btn small secondary" data-sp-manual-restore="'+esc(attemptId)+'" data-sp-item="'+esc(item.id)+'">Önceki puana dön ('+original.score+'/5)</button>':'')+'</details>'+
  (active?'<p class="notice"><strong>Elle düzeltildi: '+grade.score+'/5.</strong> Düzeltme öncesi puan: '+original.score+'/5. Aşağıdaki AI açıklamaları ilk değerlendirmeye aittir; ham transkript ve kayıt değiştirilmedi.</p>':'');
}
