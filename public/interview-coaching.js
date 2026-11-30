import {interviewPracticeTargetsHtml} from './interview-practice-targets.js';
// Acoustic observations stay separate from provisional transcript scores.
const finite=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
const average=values=>values.length?values.reduce((a,b)=>a+b,0)/values.length:null;
export function interviewTiming(response){
 const m=response.metrics||{},activity=m.speechActivity||[];
 const speechSeconds=finite(m.speechSeconds)?m.speechSeconds:null;
 const span=activity.length?activity.at(-1).end-activity[0].start:null;
 const pauses=Array.isArray(m.internalPauses)?m.internalPauses:[];
 return {recordingSeconds:finite(response.duration)?response.duration:null,speechSeconds,
  responseSpanSeconds:finite(span)?span:null,startDelaySeconds:finite(m.startDelaySeconds)?m.startDelaySeconds:null,
  pauseCount:m.diagnosticsVersion?pauses.length:null,pauseSeconds:m.diagnosticsVersion?pauses.reduce((n,p)=>n+(finite(p.seconds)?p.seconds:0),0):null,
  longestPause:pauses.length?Math.max(...pauses.map(p=>p.seconds)):m.diagnosticsVersion?0:null};
}
export function interviewSummary(responses,items){
 const rows=responses.filter((r,i)=>items[i]?.kind==='interview'&&r.status==='completed'&&!r.skipped).map(interviewTiming);
 return {count:rows.length,averageSpeechSeconds:average(rows.map(r=>r.speechSeconds).filter(finite)),
  averageResponseSpan:average(rows.map(r=>r.responseSpanSeconds).filter(finite)),averageStartDelay:average(rows.map(r=>r.startDelaySeconds).filter(finite))};
}
const seconds=v=>v===null?'ölçülmedi':v.toFixed(1)+' sn';
export function interviewSummaryHtml(responses,items){
 if(!items.some(i=>i.kind==='interview'))return '';
 const s=interviewSummary(responses,items);
 return '<section class="panel"><h2>Mülakat: süre ve çalışma planı</h2><p>'+s.count+' çözümlenen yanıt · Ortalama ses etkinliği: <strong>'+seconds(s.averageSpeechSeconds)+'</strong> · İlk–son konuşma aralığı: '+seconds(s.averageResponseSpan)+' · Başlama beklemesi: '+seconds(s.averageStartDelay)+'</p><p>Her soruda 45 saniyen var. Ses etkinliği, kayıttaki konuşma benzeri seslerin tahmini toplamıdır; aradaki sessizlikleri içermez. İlk–son konuşma aralığı iç duraklamaları içerir. Kayıt süresi tek başına konuşma süren değildir.</p><p>ETS doğal duraklamalara izin verir; sık veya uzun beklemeler akışı bozabilir. Burada beklemeler gözlemdir, otomatik puan kesintisi değildir. Önce kaydı dinle; sonra en önemli bir dil düzeltmesini ve bir geliştirme adımını seçerek cevabı yeniden söyle. Aynı cevaptaki tekrarlar bağımsız hata eğilimi sayılmaz.</p></section>';
}
export function interviewCoachingHtml(grade,response,esc){
 const t=interviewTiming(response),c=grade?.coaching;
 return '<details class="speech-disclosure" data-speech-detail="'+esc(grade?.itemId||response.itemId||'interview')+'-language"><summary>İçerik, gramer ve kelime analizi</summary>'+
 (c?'<div class="speech-language-grid">'+[['content','İçerik ve geliştirme'],['grammar','Dil bilgisi'],['vocabulary','Kelime kullanımı']].map(([key,label])=>'<section><h4>'+label+' <span>'+c[key].score+'/5</span></h4><p>'+esc(c[key].evidence)+'</p><p class="speech-next-step">'+esc(c[key].nextStep)+'</p></section>').join('')+'</div><h4>Öncelikli çalışma</h4><p>'+esc(c.priority)+'</p><p>'+esc(c.drill)+'</p>':'<p>Bu eski sonuçta ayrıntılı dil analizi bulunmuyor.</p>')+
 '<p class="speech-caption">Alan puanları tanısaldır; genel puanın ortalaması değildir. Hepsi transkripte dayanır.</p></details>'+
 '<details class="speech-disclosure" data-speech-detail="'+esc(grade?.itemId||response.itemId||'interview')+'-targets"><summary>Çalışma hedefleri ve süre ayrıntıları</summary><p>Ses etkinliği: '+seconds(t.speechSeconds)+' · İlk-son konuşma: '+seconds(t.responseSpanSeconds)+' · Başlama: '+seconds(t.startDelaySeconds)+'</p>'+interviewPracticeTargetsHtml(response)+'</details>';
}
