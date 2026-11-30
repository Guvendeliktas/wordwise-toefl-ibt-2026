import {speakingProgress,speakingFailureHtml} from './speaking-progress.js';
import {bandLabel} from './writing-score.js';
import {repeatScoreBreakdown} from './speaking-score.js';
import {manualScoreHtml} from './speaking-manual-score.js';
import {reviewNumberFormScore} from './speech-numbers.js';
import {diagnosticsHtml,recognitionNotice} from './speech-diagnostics.js';
import {interviewCoachingHtml} from './interview-coaching.js';
import {interviewPracticeTargets,interviewReportHtml} from './interview-practice-targets.js';

const seconds=n=>Number.isFinite(n)?n.toFixed(1)+' sn':'Ölçülemedi';
const category={grammar:'Gramer',vocabulary:'Kelime',style:'Üslup önerisi',recognition:'Ses çözümleme belirsizliği','repeat-fidelity':'Tekrar doğruluğu'};
function correctionsHtml(grade,item,esc){
 if(!grade?.corrections?.length)return '';
 return '<details class="speech-disclosure" data-speech-detail="'+esc(item.id)+'-corrections"><summary>Dil düzeltmeleri <span>'+grade.corrections.length+' nokta</span></summary><div class="speech-corrections">'+grade.corrections.map(c=>'<div class="speech-correction"><span class="speech-caption">'+esc(category[c.category]||'Dil düzeltmesi')+'</span><p lang="en"><del>'+esc(c.original)+'</del><br><strong>'+esc(c.replacement)+'</strong></p><p>'+esc(c.reason||'')+'</p></div>').join('')+'</div></details>';
}
function questionCard(item,index,response,grade,a,esc,repeatDiff){
 const r=response||{},interview=item.kind==='interview',t=interviewPracticeTargets(r);
 const diff=!interview&&r.transcript!==undefined?repeatDiff(item.text,r.transcript):null;
 const transcript=esc(r.transcript||(r.skipped?'Yanıt boş bırakıldı.':r.status==='failed'?r.error||'Ses çözümlenemedi.':'Ses çözümlemesi bekleniyor.'));
 return '<article class="speech-question" id="speech-review-'+esc(item.id)+'"><header class="speech-question-heading"><div><span class="speech-caption">'+(interview?'Take an Interview':'Listen and Repeat')+'</span><h2>Soru '+(index+1)+'</h2></div><strong class="speech-task-score">'+(grade?grade.score+'<small>/5'+(grade.manualScoreReview?.active?' · elle düzeltildi':' · metin')+'</small>':'Bekleniyor')+'</strong></header>'+
 '<p class="speech-question-text" lang="en">'+esc(item.text)+'</p>'+
 (item.part?'<span class="speech-part-label">'+(item.part==='challenge'?'Ek zor çalışma':'İlk 7 · sınav biçiminde')+'</span>':'')+
 (r.recordingId?'<div class="speech-recording"><span>Kaydını dinle</span><audio controls preload="none" src="/api/speech/recordings/'+esc(r.recordingId)+'/audio"></audio></div>':'<p class="speech-caption">Bu soru için ses kaydı yok.</p>')+
 (interview?'<div class="speech-metric-strip"><span><strong>'+(t.wordCount??'—')+'</strong> kelime</span><span><strong>'+seconds(r.metrics?.speechSeconds)+'</strong> ses etkinliği</span><span><strong>'+(t.pauses?.length??'—')+'</strong> iç sessizlik ≥1 sn</span></div>':'')+
 (grade?'<div class="speech-short-feedback"><h3>Neden bu puan?</h3><p>'+esc(grade.rationale||grade.coaching?.scoreReason||'Ayrıntılı açıklama bulunmuyor.')+'</p>'+(interview&&grade.coaching?.priority?'<p class="speech-next-step"><strong>İlk geliştirilecek nokta:</strong> '+esc(grade.coaching.priority)+'</p>':'')+(!interview&&grade.improvements?.length?'<ul>'+grade.improvements.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'')+'</div>':'')+
 '<details class="speech-disclosure" data-speech-detail="'+esc(item.id)+'-transcript"><summary>Ham metni '+(interview?'gör':'ve karşılaştırmayı gör')+'</summary><blockquote lang="en">'+transcript+'</blockquote>'+
 (diff?'<div class="speech-diff" lang="en">'+diff.map(w=>'<span class="diff-'+w.kind+'">'+(w.kind==='missing'?'- ':w.kind==='added'?'+ ':'')+esc(w.text)+'</span>').join('')+'</div><p class="speech-caption">Kırmızı: eksik · Turuncu: farklı/fazla · Yeşil: eşleşen. Sayıların eşdeğer yazımları aynı kabul edilir.</p>':'')+'</details>'+
 (r.status==='failed'?'<p class="speech-error">Teknik çözümleme hatası 0 puan sayılmaz.</p><button class="btn secondary" data-sp-asr="'+esc(r.recordingId||'')+'">Bu kaydı yeniden çözümle</button>':'')+
 recognitionNotice(r)+correctionsHtml(grade,item,esc)+
 (interview?interviewCoachingHtml(grade,r,esc):'')+
 '<div class="speech-observations">'+diagnosticsHtml(r,esc,item.id)+'</div>'+
 (!interview?manualScoreHtml(grade,item,a.id,esc):'')+
 (!grade?.manualScoreReview?.active&&reviewNumberFormScore(grade,item,r)!==grade?'<button class="btn secondary" data-sp-number-review="'+esc(a.id)+'" data-sp-item="'+esc(item.id)+'">Sayı yazımı farkından etkilenen puanı düzelt</button>':'')+
 (!interview&&grade?'<details class="speech-disclosure" data-speech-detail="'+esc(item.id)+'-answer"><summary>Hedef cümle</summary><p lang="en">'+esc(grade.modelAnswer)+'</p></details>':'')+'</article>';
}
export function renderSpeakingResult({a,task,items,score,firstSeven,translationMissing,esc,repeatDiff,methodHtml}){
 const progress=speakingProgress(a);
 const failed=a.responses.some(r=>r.status==='failed'&&!r.skipped),challenge=items.some(i=>i.part==='challenge');
 const groups=challenge?repeatScoreBreakdown(a.evaluation,items):null;
 const summary=a.evaluation?.summary||(failed?'Bir kayıt çözümlenemedi. Kaydı yeniden çözümleyebilirsin.':a.gradeError||(!a.evaluation?progress.detail:''));
 return '<div class="speech-result"><a class="speech-back" href="#speaking">Speaking çalışmalarına dön</a><header class="speech-result-heading"><div><h1 lang="en">'+esc(task.title)+'</h1><p>'+new Date(a.date).toLocaleString('tr-TR')+' · '+items.length+' yanıt'+(a.assisted?' · tekrar dinlemeli':'')+(a.interrupted?' · kesintili oturum':'')+'</p></div><div class="actions-row"><button class="btn secondary" data-sp-export="'+esc(a.id)+'">Sonucu indir</button>'+(a.kind==='interview'?'<button class="btn" data-sp-start="'+esc(a.taskId)+'" data-sp-kind="interview">Geri bildirimle yeniden çalış</button>':'')+(a.gradeError?'<button class="btn" data-sp-regrade="'+esc(a.id)+'">Değerlendirmeyi yeniden dene</button>':'')+'</div></header>'+
 '<section class="speech-result-overview"><div class="speech-overview-score"><span>'+(challenge?'İlk 7 sonucu':'Alıştırma göstergesi')+'</span><strong>'+(score?bandLabel(score.indicator)+'<small>/6</small>':esc(progress.label))+'</strong><p>'+(score?score.earned+'/'+score.total+' içerik/dil ham puanı':esc(progress.detail))+'</p></div><div class="speech-overview-copy"><h2>Değerlendirme özeti</h2><p>'+esc(summary)+'</p><p class="speech-caption">Metne dayalı geçici tahmin. Telaffuz ve konuşma akıcılığı değerlendirilmedi. /6 dönüşümü uygulamaya özgüdür; resmî ETS/CEFR dönüşümü değildir.</p>'+(firstSeven?'<p class="speech-caption">İlk 7: %'+firstSeven.percent.toFixed(1)+' · Ortalama '+firstSeven.average.toFixed(2)+'/5</p>':'')+'</div></section>'+
 speakingFailureHtml(a,esc)+(groups?'<section class="speech-repeat-totals" aria-label="Repeat toplamları"><div><span>Tüm '+items.length+'</span><strong>'+(groups.allTen?groups.allTen.earned+'/'+groups.allTen.total:'Bekleniyor')+'</strong><p>'+(groups.allTen?bandLabel(groups.allTen.indicator)+'/6 · %'+groups.allTen.percent.toFixed(1)+' · Ortalama '+groups.allTen.average.toFixed(2)+'/5':'')+'</p></div><div><span>Ek '+items.filter(i=>i.part==='challenge').length+'</span><strong>'+(groups.challenge?groups.challenge.earned+'/'+groups.challenge.total:'Bekleniyor')+'</strong><p>Genel değerlendirmeye yalnız ilk 7 katılır.</p></div></section>':'')+
 (translationMissing?'<div class="notice" role="status">'+esc(a.feedbackError||'Türkçe açıklamalar alınıyor.')+(a.feedbackError?' <button class="btn small secondary" data-sp-feedback="'+esc(a.id)+'">Açıklamaları yeniden yükle</button>':'')+'</div>':'')+
 (a.evaluation?.items.some(v=>v.manualScoreReview?.active)?'<div class="notice">Elle düzeltilen puanlar toplamlara yansır. AI açıklamaları ilk değerlendirmeye aittir.</div>':'')+
 '<p class="speech-result-note">Ses çözümlemesi yanlış duyabilir. Bir düzeltmeyi değerlendirirken ham metni kaydınla karşılaştır.</p><section class="speech-question-list" aria-label="Soru bazında geri bildirim">'+items.map((item,i)=>questionCard(item,i,a.responses[i],a.evaluation?.items?.find(g=>g.itemId===item.id),a,esc,repeatDiff)).join('')+'</section>'+
 interviewReportHtml(a.responses,items,a.evaluation,esc)+'<footer class="speech-result-method">'+methodHtml+'</footer></div>';
}
