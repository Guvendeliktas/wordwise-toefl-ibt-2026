// A reference-form lookup, NOT an IRT calibration of Wordwise items.
// ETS-authored Pocket Edition (2026), pp. 293–294, read in the public text
// transcription linked below. The publisher-hosted original was not available
// for independent verification. Preserve this provenance when updating.
export const READING_SCORE_MODEL=Object.freeze({
 id:'reading-pocket-reference-v1',version:'1.0',checked:'2026-10-23',total:35,
 guide:'https://toeflibt.ets.org/test-prep/6109',
 transcription:'https://www.scribd.com/document/1057918091/TOEFL-2026-Updated',
 teacherFaq:'https://www.ets.org/content/dam/ets-india/pdfs/toefl/teacher-faq.pdf',
 ranges:Object.freeze([
  {min:0,max:5,band:1},{min:6,max:6,band:2},{min:7,max:7,band:2.5},
  {min:8,max:11,band:3},{min:12,max:17,band:3.5},{min:18,max:24,band:4},
  {min:25,max:27,band:4.5},{min:28,max:31,band:5},
  {min:32,max:33,band:5.5},{min:34,max:35,band:6}
 ].map(Object.freeze))
});
export function referenceBand(raw){
 if(!Number.isInteger(raw)||raw<0||raw>35)throw RangeError('Reading ham puanı 0–35 arasında tam sayı olmalı.');
 return READING_SCORE_MODEL.ranges.find(r=>raw>=r.min&&raw<=r.max).band;
}
export function estimateReading(score,branch){
 if(score?.total!==35||!['lower','upper'].includes(branch))throw RangeError('Bant tahmini yalnızca tamamlanmış 35 puanlık Reading testi içindir.');
 const band=referenceBand(score.correct),lowRaw=Math.max(0,score.correct-3),highRaw=Math.min(35,score.correct+3);
 return {band,raw:score.correct,total:35,branch,model:READING_SCORE_MODEL.id,scenario:{lowRaw,highRaw,low:referenceBand(lowRaw),high:referenceBand(highRaw)}};
}
export const formatBand=band=>Number(band).toFixed(1);
export function bandCard(score,branch,repeated=false){
 const e=estimateReading(score,branch),s=e.scenario;
 return '<section class="band-card" aria-labelledby="band-title"><div class="band-main"><div><span class="band-label">Puanlanan maddelerde doğru sayısı</span><div class="band-number">'+e.raw+'<small> / 35</small></div><h2 id="band-title">%'+Math.round(e.raw/35*100)+' doğruluk</h2><p>Referans tablo sonucu: <strong>'+formatBand(e.band)+'/6 · doğrulanmamış tahmin</strong> · '+(branch==='upper'?'Akademik ağırlıklı ikinci yol':'Günlük yaşam ağırlıklı ikinci yol')+'</p></div><span class="band-tag">Doğrulanmamış tahmin</span></div><p class="band-limit">Referans tablo sonucu, Pocket Edition denemesine ait tablonun Wordwise sonucuna doğrudan uygulanmasıdır. Sorularımız ETS ölçeğine eşitlenmedi; gerçek sınav puanın daha düşük veya yüksek olabilir. Ölçülmüş bir tahmin doğruluğumuz yok. Genel değerlendirmedeki 1–6 çalışma göstergesi farklı bir formül kullanır; iki sayı karşılaştırılabilir sınav puanları değildir. Burada 4.5 görmek gerçek sınavda 4.5 alacağını göstermez.</p><div class="band-sensitivity"><strong>±3 doğru senaryosu: '+formatBand(s.low)+'–'+formatBand(s.high)+'</strong><p>Ham sonuç '+s.lowRaw+'–'+s.highRaw+'/35 olsaydı referans tablo bu bantları verirdi. Bu, seçilmiş bir hassasiyet kontrolüdür; güven aralığı veya puan garantisi değildir.</p></div>'+(repeated?'<p class="band-repeat">Bu formu daha önce çözdün. Cevapları hatırlamak sonucu yükseltebilir; ilerlemeni yeni formlardaki ilk denemelerle izle.</p>':'')+'<a class="text-link" href="#score-method" data-review-jump="score-method">Hesabı, tabloyu ve kaynak kalitesini incele ↓</a><small class="band-version">Yöntem v'+READING_SCORE_MODEL.version+' · 23 Ekim 2026</small></section>';
}

// The user-supplied practice table uses a maximum of 48 raw points.
const practiceBands=[[47,6],[43,5.5],[39,5],[35,4.5],[29,4],[19,3.5],[10,3],[6,2.5],[4,2],[3,1.5],[0,1]];
export function readingTableEstimate(correct,total){
 if(!Number.isInteger(correct)||!Number.isInteger(total)||total<=0||correct<0||correct>total)throw RangeError('Geçersiz Reading ham puanı.');
 const tablePoints=total===50?correct:Math.round(correct*48/total);
 return {tablePoints,band:practiceBands.find(([minimum])=>tablePoints>=minimum)[1]};
}
