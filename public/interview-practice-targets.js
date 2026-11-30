import {textObservations} from './speech-diagnostics.js';
import {personalInterviewFeedbackHtml} from './interview-personal-feedback.js';

// Descriptive practice targets only. Never used by the scorer or persisted.
export function interviewPracticeTargets(response={}){
 const ready=response.status==='completed'&&!response.skipped&&typeof response.transcript==='string'&&!!response.transcript.trim();
 const tokens=ready?(response.transcript.match(/[a-z]+(?:['’][a-z]+)*|\d+(?:[.,:]\d+)*/gi)||[]):[];
 const observations=ready?textObservations(response.transcript):null;
 const m=response.metrics;
 const pauses=ready&&m?.diagnosticsVersion&&Array.isArray(m.internalPauses)
  ?m.internalPauses.filter(p=>Number.isFinite(p.start)&&Number.isFinite(p.end)&&Number.isFinite(p.seconds)&&p.seconds>=1&&p.end>p.start):null;
 const wordCount=ready?tokens.filter(w=>!['um','uh','erm','hmm'].includes(w.toLowerCase())).length:null;
 return {wordCount,wordTargetMet:wordCount===null?null:wordCount>=100,pauses,
  pauseTargetMet:pauses===null?null:pauses.length<3,
  fillers:observations?.fillers??null,repetitions:observations?.repetitions.length??null};
}
export function interviewPracticeTargetsHtml(response){
 const t=interviewPracticeTargets(response);
 return '<section class="interview-practice-targets"><h3>Soru başına çalışma hedeflerin</h3>'+
 '<p><strong>100+ kelime:</strong> '+(t.wordCount===null?'Ölçülemedi':t.wordCount+' kelime — '+(t.wordTargetMet?'hedefe ulaştın':'hedefin altında'))+' (transkriptteki belirgin dolgu sesleri hariç).</p>'+
 '<p><strong>1 sn ve üzeri iç sessizlik:</strong> '+(t.pauses===null?'Ölçülemedi':t.pauses.length+' — '+(t.pauseTargetMet?'3’ten az':'3 veya daha fazla'))+'. Bu paneldeki 1 sn eşiği uygulamanın çalışma tanımıdır; TST veya ETS standardı değildir. Başlama beklemesi ve kayıt sonundaki sessizlik dahil değildir.</p>'+
 (t.pauses?.length?'<p>Kaydı şu aralıklarda dinle: '+t.pauses.map(p=>p.start.toFixed(1)+'–'+p.end.toFixed(1)+' sn').join('; ')+'.</p>':'')+
 '<p><strong>Metindeki adaylar:</strong> dolgu '+(t.fillers??'ölçülemedi')+'; art arda tekrar '+(t.repetitions??'ölçülemedi')+'. Bunlar sessizliklerle toplanmaz: aynı olay birden fazla ölçümde görünebilir. Doğal tekrarlar da aday olabilir; ASR bazı takılmaları yazmayabilir.</p>'+
 '<p>Kararsızlık veya doğal nefes arası otomatik olarak kesin ayırt edilemez. “3’ten az takılma” hedefini ham ses kaydıyla kontrol et. Bu sayılar akıcılık ya da telaffuz puanı değildir.</p>'+
 '<p><strong>Kelime kullanımı:</strong> yalnızca good, bad, thing gibi genel sözcüklere yaslanmak yerine anlamına uygun, daha kesin ifadeler kullan. Zor sözcük kotası yok; mevcut kelime geri bildirimini incele.</p>'+
 '<p><strong>Gramer:</strong> 3 veya daha az hata kişisel çalışma hedefindir. AI düzeltmesi sayısı toplam gramer hatası sayısı değildir; ASR de yanlış yazabilir. Bu panel doğrulanmış bir hata sayacı göstermez.</p>'+
 '<p class="footnote">100+ kelime, 3’ten az takılma ve en fazla 3 gramer hatası çalışma hedefleridir; resmî ETS puan eşikleri değildir. Puanı değiştirmez. 100 kelimeyi doldurmak için hızlanmak veya aynı fikri tekrarlamak yerine cevabını geliştir.</p></section>';
}

export function interviewGrammarFindings(response,grade,rubricVersion){
 if(!grade||response.status!=='completed'||response.skipped||!response.transcript?.trim()||!['ETS-2026-speaking-transcript-only-v7-interview-report','ETS-2026-speaking-transcript-only-v8-personal-revision'].includes(rubricVersion))return null;
 const transcript=response.transcript||'';
 return (grade.corrections||[]).filter(c=>c.category==='grammar'&&typeof c.original==='string'&&c.original.trim()&&transcript.includes(c.original))
  .filter((c,i,all)=>all.findIndex(v=>v.original===c.original&&v.replacement===c.replacement)===i);
}

export function interviewReportHtml(responses,items,evaluation,esc){
 const rows=items.map((item,i)=>({item,response:responses[i]||{},grade:evaluation?.items?.find(g=>g.itemId===item.id),number:i+1})).filter(r=>r.item.kind==='interview');
 if(!rows.length)return '';
 const data=rows.map(r=>({...r,targets:interviewPracticeTargets(r.response),grammar:interviewGrammarFindings(r.response,r.grade,evaluation?.rubricVersion)}));
 const known=data.filter(r=>r.targets.wordCount!==null),total=known.reduce((n,r)=>n+r.targets.wordCount,0);
 return '<section class="speech-general-report"><header><h2>Mülakat genel çıktısı</h2><p>Puanını anla, kendi cevabını geliştir, yeniden söyle.</p></header>'+
 '<div class="speech-report-table-wrap"><table class="speech-report-table"><thead><tr><th>Soru</th><th>Puan</th><th>Kelime</th><th>İç sessizlik ≥1 sn</th><th>Dolgu / tekrar adayı</th><th>Gramer noktası</th></tr></thead><tbody>'+
 data.map(r=>'<tr><td>'+r.number+'</td><td>'+(r.grade?r.grade.score+'/5':'Bekleniyor')+'</td><td>'+(r.targets.wordCount??'—')+'</td><td>'+(r.targets.pauses?.length??'—')+'</td><td>'+(r.targets.fillers??'—')+' / '+(r.targets.repetitions??'—')+'</td><td>'+(r.grammar===null?'Yeni rapor yok':r.grammar.length)+'</td></tr>').join('')+'</tbody></table></div>'+
 '<p class="speech-caption">'+known.length+'/'+rows.length+' yanıt ölçülebildi · Toplam '+total+' kelime'+(known.length?' · Yanıt başına '+(total/known.length).toFixed(1)+' kelime':'')+'. Sayaçlar puan formülü değildir.</p>'+
 '<div class="speech-report-answers">'+data.map((r,index)=>'<details class="speech-report-answer" data-speech-detail="'+esc(r.item.id)+'-personal"'+(index===0?' open':'')+'><summary><span>Soru '+r.number+' <small>'+(r.grade?r.grade.score+'/5':'Değerlendirme bekleniyor')+'</small></span><span>Gerekçe ve geliştirilmiş cevap</span></summary><div class="speech-report-answer-body"><p class="speech-report-prompt" lang="en">'+esc(r.item.text)+'</p>'+personalInterviewFeedbackHtml(r.grade,r.response,esc,r.item.id)+'</div></details>').join('')+'</div>'+
 '<details class="speech-disclosure speech-report-notes" data-speech-detail="interview-report-notes"><summary>Bu tabloyu nasıl okumalıyım?</summary><p>100+ kelime, 3’ten az takılma ve en fazla 3 gramer hatası kişisel çalışma hedefleridir; ETS puan eşikleri değildir. Gramer sütunu yalnız alıntısı transkriptte bulunan, AI tarafından gramer olarak sınıflandırılmış düzeltme noktalarını sayar; bütün hataların kesin toplamı değildir. 0, hatasızlık garantisi değildir. Eski sonuçlara yeni analiz uydurulmaz.</p><p>İç sessizlikler, dolgu ve tekrar adayları örtüşebilir; toplanmaz. Doğal duraklama ile kararsızlık kesin ayırt edilemez. Teknik çözümleme hatası sıfır puan veya sıfır kelime sayılmaz.</p></details></section>';
}
