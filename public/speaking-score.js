import {writingIndicator,bandLabel} from './writing-score.js';

// A study normalization, not an ETS raw-to-scale conversion or CEFR estimate.
export function speakingGroupScore(evaluation,items){
 if(!items.length||!Array.isArray(evaluation?.items))return null;
 const byId=new Map(evaluation.items.map(i=>[i.itemId,i]));
 const rows=items.map(i=>byId.get(i.id));
 if(rows.some(r=>!r||!Number.isInteger(r.score)||r.score<0||r.score>5))return null;
 const earned=rows.reduce((n,r)=>n+r.score,0),total=rows.length*5;
 return {earned,total,count:rows.length,average:earned/rows.length,percent:100*earned/total,indicator:writingIndicator(earned,total)};
}
export function repeatScoreBreakdown(evaluation,items){
 return {firstSeven:speakingGroupScore(evaluation,items.filter(i=>i.part==='exam-like')),
  challenge:speakingGroupScore(evaluation,items.filter(i=>i.part==='challenge')),
  allTen:speakingGroupScore(evaluation,items)};
}
export function speakingConversionRows(){
 const groups=new Map(Array.from({length:11},(_,i)=>[1+i/2,{indicator:1+i/2,firstSeven:[],allEight:[],allTen:[]}]));
 for(const [total,key]of [[35,'firstSeven'],[40,'allEight'],[50,'allTen']])for(let earned=0;earned<=total;earned++)groups.get(writingIndicator(earned,total))[key].push(earned);
 return [...groups.values()].reverse().map(row=>({...row,allEight:[row.allEight[0],row.allEight.at(-1)],firstSeven:[row.firstSeven[0],row.firstSeven.at(-1)],allTen:[row.allTen[0],row.allTen.at(-1)]}));
}
export function speakingConversionHtml(){
 const range=r=>r[0]===r[1]?String(r[0]):r[0]+'–'+r[1];
 return '<p><strong>Uygulama göstergesi:</strong> 1 + 5 × ham puan / mümkün ham puan; en yakın 0,5’e yuvarlanır. Eşdeğer ifade: 1 + ortalama 0–5 görev puanı. İlk 7 için payda 35, tüm 8 için 40 (arşivdeki 10 için 50). Yüzde ve /5 ortalama da aynı ham puandan hesaplanır.</p>'+
 '<p>ETS yalnız Listen and Repeat için /35 → /6 tablosu yayımlamıyor. Gerçek Speaking 7 tekrar + 4 mülakat yanıtını içerir; ETS toplam ham puanı ağırlıklı eş yüzdelikli ölçek bağlama yöntemiyle dönüştürür. Eski 0–30 bölüm puanları için yayımlanan karşılaştırma tablosu, /35 ham puan dönüşümü değildir. Reach120 aynı doğrusal formülü pratik tahmini olarak kullanır; bu, ETS kalibrasyonu veya doğruluk kanıtı değildir.</p>'+
 '<details data-speech-detail="speaking-score-table"><summary>Kaç ham puan hangi /6 çalışma göstergesini verir?</summary><p>Bu tablo yalnızca yukarıdaki uygulama formülünün matematiksel karşılığıdır. Resmî ETS puanı, CEFR seviyesi veya sınav sonucu tahmini değildir.</p><div class="speech-conversion-wrap"><table class="speech-conversion"><thead><tr><th scope="col">Çalışma göstergesi /6</th><th scope="col">İlk 7: ham puan /35</th><th scope="col">Tüm 8: ham puan /40</th><th scope="col">Arşiv 10: ham puan /50</th></tr></thead><tbody>'+
 speakingConversionRows().map(r=>'<tr><th scope="row">'+bandLabel(r.indicator)+'</th><td>'+range(r.firstSeven)+'</td><td>'+range(r.allEight)+'</td><td>'+range(r.allTen)+'</td></tr>').join('')+'</tbody></table></div></details>'+
 '<p>Kaynaklar: <a href="https://www.ets.org/content/dam/ets-org/pdfs/toefl/speaking-rubrics.pdf" target="_blank" rel="noreferrer">ETS 0–5 görev rubriği</a> · <a href="https://www.ets.org/content/dam/ets-org/pdfs/toefl/teacher-faq.pdf" target="_blank" rel="noreferrer">ETS öğretmen SSS, soru 11: ölçek bağlama</a> · <a href="https://www.reach120.com/tools/toefl-speaking-score-calculator" target="_blank" rel="noreferrer">Reach120: resmî olmayan doğrusal pratik tahmini</a>.</p>';
}
