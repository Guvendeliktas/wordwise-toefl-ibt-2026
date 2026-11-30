// Learning guidance is separate from the timed exam and never assigns a score.
export function writingGuide(kind){
 if(!['email','discussion'].includes(kind))return '';
 const email=kind==='email';
 return '<section class="panel wide-panel"><h2>Oku → planla → yaz → düzelt</h2><p>'+(email?'7 dakika: yaklaşık 1 dakika durumu ve üç isteği oku, 5 dakika yaz, son 1 dakika kontrol et.':'10 dakika: yaklaşık 2 dakika hocanın sorusunu ve iki görüşü oku, 7 dakika yaz, son 1 dakika kontrol et.')+'</p><p>'+(email?'Kime yazıyorsun, amacın ne, hangi üç noktayı karşılamalısın? Her noktayı somut bir ayrıntıyla tamamla; alıcıya uygun hitap ve kapanış kullan.':'Doğrudan soruya cevap ver; bir gerekçeyi açıkla ve somut bir örnekle geliştir. Arkadaşlarının söylediklerini yalnız tekrar etme: yeni bir neden, koşul veya karşı görüş ekle.')+'</p><p>'+(email?'Sabit bir kelime alt sınırı dayatılmaz; görevleri açık ve yeterince geliştirilmiş cümlelerle karşıla.':'En az 100 kelime önerilir; kelime sayısı tek başına puan kazandırmaz. İki öğrenciye de adıyla cevap vermek zorunda değilsin.')+'</p><p>Gönderdikten sonra kendi cümlendeki düzeltmeleri incele. Ardından aynı soruyu yeniden yazıp önceki denemenle karşılaştır; eski yanıtın korunur. Bu süre dağılımı çalışma önerisidir.</p></section>';
}
export function writingReview(kind,task,esc){
 if(!['email','discussion'].includes(kind))return '';
 const checks=kind==='email'?task.requirements:['Did I answer the professor’s exact question?','Did I develop a reason with a specific example or explanation?','Did I add a contribution rather than merely repeat the student posts?'];
 return '<section class="panel wide-panel"><h2>Yeniden yazmadan önce kontrol et</h2><p>Bu liste kendi kontrolün içindir; otomatik görev başarısı veya ek puan anlamına gelmez.</p><ul lang="en">'+checks.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p>Bir sonraki denemede tek bir gelişim hedefi seç: eksik ayrıntı, düşünceler arası bağlantı veya geri bildirimdeki somut gramer kuralı.</p></section>';
}
