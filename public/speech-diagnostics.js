import {repeatScoreBreakdown} from './speaking-score.js';
import {bandLabel} from './writing-score.js';
export function recognitionNotice(response){
 if(!response.metrics?.lowConfidenceWords)return '';
 return '<p class="notice">Ses tanıma motoru bazı kelimelerden emin değil. Bu, telaffuzunun yanlış olduğunu göstermez. Kırmızı metin farklarını ham kaydı dinleyerek kontrol et; /5 sonucu transkripte dayalı geçici tahmindir.</p>';
}
export function voicePreviewHtml(items=null){
 return '<section class="panel"><h2>Soru sesini önce dene</h2><p>Aktif setteki üç soruda cümlenin doğal temposu korunur; uzun sessizlikler kısaltılır. Yaklaşık 4–4,6 hece/saniye çalışma hedefidir, resmî ETS hız standardı değildir. Sesin tınısı ve ritmi ETS kaydıyla aynı değildir. Bu üç örnek mevcut ilk setten gelir.</p>'+['Kısa cümle','Orta cümle','Uzun cümle'].map((name,i)=>'<p>'+name+'</p><audio controls preload="none" '+(items?'data-repeat-preview="'+items[[0,2,6][i]].id+'" src="/api/speech/prompt/'+items[[0,2,6][i]].id:'src="/api/speech/voice-preview/'+(i+1))+'"></audio>').join('')+'<p>Algılama yükseltmesi: Wordwise_Guclu_Algilama_Kur.cmd, seçtiğin medium.en modelini indirip doğruladıktan sonra etkinleştirir. İndirme yaklaşık 1,53 GB; sesler yerelde kalır, çözümleme daha uzun sürebilir. Kurulum bitince yeniden başlat ve sayfayı yenile. Model de hata yapabilir.</p></section>';
}
// Observations only: ASR can normalize repeats/fillers or invent tokens.
export function textObservations(text=''){
 const words=(text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[]),repetitions=[];
 for(let i=0;i<words.length;i++)for(let n=Math.min(4,Math.floor((words.length-i)/2));n>=1;n--){
  if(words.slice(i,i+n).join(' ')===words.slice(i+n,i+2*n).join(' ')){
   repetitions.push({phrase:words.slice(i,i+n).join(' '),tokenIndex:i});i+=2*n-1;break;
  }
 }
 return {repetitions,fillers:words.filter(w=>['um','uh','erm','hmm'].includes(w)).length};
}
export function diagnosticsHtml(response,esc,itemId='speech'){
 const m=response.metrics,o=textObservations(response.transcript);
 if(!m)return '';
 const pauses=m.internalPauses||[],seconds=v=>Number(v).toFixed(2);
 return '<details data-speech-detail="'+esc(itemId)+'-diagnostics" class="help-details"><summary>Bekleme, duraklama ve tekrar gözlemleri</summary><p>Bu ölçümler puanı değiştirmez. Konuşma akıcılığı veya telaffuz değerlendirmesi değildir.</p>'+
 (m.diagnosticsVersion?'<p>Kaydın başlangıcından ilk konuşma etkinliğine kadar: '+(m.startDelaySeconds===null?'saptanamadı':seconds(m.startDelaySeconds)+' sn')+'. İç duraklama (en az 0,5 sn): '+pauses.length+'. Kayıt sonundaki sessizlik bu sayıya katılmaz.</p>'+(pauses.length?'<ul>'+pauses.map(p=>'<li>'+seconds(p.start)+'–'+seconds(p.end)+' sn: '+seconds(p.seconds)+' sn sessizlik</li>').join('')+'</ul>':''):'<p>Eski kayıtta bağımsız ses etkinliği analizi yok; yalnızca ASR kelime zamanları mevcut.</p>')+
 '<p>Metinde art arda tekrar adayı: '+o.repetitions.length+'; dolgu sözcüğü (um/uh/erm/hmm): '+o.fillers+'.</p>'+
 (o.repetitions.length?'<p lang="en">'+o.repetitions.map(r=>esc(r.phrase)).join(' · ')+'</p>':'')+
 '<p>Whisper bazı tekrarları, yarım kelimeleri ve takılmaları yazmayabilir. Doğal sözcük tekrarları da aday sayılabilir. Ses etkinliği gürültüden etkilenir; ölçüm, neden beklediğini göstermez. Ham kaydı dinleyerek kontrol et.</p></details>';
}
export function challengeSummary(evaluation,items){
 if(!items.some(i=>i.part==='challenge'))return '';
 const {allTen:all,challenge:extra}=repeatScoreBreakdown(evaluation,items);
 return '<section class="panel speech-score speech-overall-score"><div><span class="eyebrow">Tüm '+items.length+' · genel pratik sonucu</span><h2>'+(all?bandLabel(all.indicator)+'<small> / 6</small>':'Değerlendirme bekleniyor')+'</h2><p>'+(all?'<strong>'+all.earned+'/'+all.total+'</strong> ham puan · %'+all.percent.toFixed(1)+' başarı · Ortalama '+all.average.toFixed(2)+'/5':'Tüm 10 cümlenin puanları tamamlandığında hesaplanır.')+'</p><p>Ek '+items.filter(i=>i.part==='challenge').length+': <strong>'+(extra?extra.earned+'/'+extra.total:'Bekleniyor')+'</strong>. İlk 7 ve ek bölüm ayrı değerlendirilir; tüm '+items.length+' göstergesinde her cümle eşit ağırlıktadır.</p><p>Bu /6 sayı uygulama çalışma göstergesidir; resmî TOEFL Speaking puanı değildir. Ek bölüm daha uzun olduğundan tüm 10 sonucu ilk 7 ile eş güçlükte bir ölçüm değildir. Genel değerlendirme sayfasındaki birleşik göstergeye yalnızca ilk 7 katılır.</p></div></section>';
}
