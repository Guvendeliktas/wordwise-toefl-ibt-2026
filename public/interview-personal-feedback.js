import {highlightWritingRevision} from './writing-revision.js';
export const PERSONAL_INTERVIEW_RUBRIC='ETS-2026-speaking-transcript-only-v8-personal-revision';
const words=t=>(String(t||'').match(/[a-z]+(?:['’][a-z]+)*|\d+(?:[.,:]\d+)*/gi)||[]).length;
export function personalInterviewFeedbackHtml(grade,response,esc,itemId){
 if(!grade)return '<p class="speech-empty">Değerlendirme tamamlandığında puanın gerekçesi ve geliştirme önerisi burada görünecek.</p>';
 const c=grade.coaching,personal=!!(c&&typeof c.scoreReason==='string'&&Array.isArray(c.revisionNotes));
 const advice=c?.higherBandAdvice?.length?c.higherBandAdvice:grade.improvements?.length?grade.improvements:[c?.content?.nextStep].filter(Boolean);
 return '<div class="speech-band-feedback"><div><h4>Neden '+grade.score+'/5?</h4><p>'+esc(c?.scoreReason||grade.rationale||'Bu eski değerlendirmede ayrıntılı gerekçe bulunmuyor.')+'</p></div>'+
 '<div><h4>'+(grade.score===5?'Bu düzeyi nasıl korursun?':'Daha yüksek puan için')+'</h4>'+(advice.length?'<ul>'+[...new Set(advice)].map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'<p>Bu sonuçta ek geliştirme önerisi bulunmuyor.</p>')+'</div></div>'+
 (grade.modelAnswer?'<section class="speech-personal-revision"><div class="speech-revision-heading"><h4>'+(personal?'Senin cevabının geliştirilmiş hâli':'Önceki değerlendirmedeki örnek yanıt')+'</h4><span>'+words(grade.modelAnswer)+' kelime</span></div>'+
 '<p class="speech-caption">'+(personal?'Fikrin ve anlatımın korunarak düzenlendi. Değişen veya eklenen sözcükler vurgulu; ek ayrıntılar çalışma önerisidir.':'Bu tarihsel örneğin kişisel düzenleme olduğu doğrulanmış değil.')+' Bu metin için yeni bir puan verilmedi.</p>'+
 '<div class="speech-revision-answer" lang="en">'+(personal?highlightWritingRevision(response.transcript||'',grade.modelAnswer,esc):esc(grade.modelAnswer))+'</div>'+
 (personal&&c.revisionNotes.length?'<h4>Neleri geliştirdik?</h4><ul>'+c.revisionNotes.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'')+
 (words(grade.modelAnswer)<100?'<p class="speech-caption">100 kelimenin altında kısa örnek. Kelime sayısı tek başına puan belirlemez.</p>':'')+'</section>':'');
}
