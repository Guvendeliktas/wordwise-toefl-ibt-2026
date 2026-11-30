export function speakingProgress(attempt){
 const failed=attempt.responses.map((r,i)=>({r,n:i+1})).filter(({r})=>r.status==='failed'&&!r.skipped);
 const pending=attempt.responses.filter(r=>!r.skipped&&r.status!=='completed'&&r.status!=='failed').length;
 const ready=attempt.responses.filter(r=>r.skipped||r.status==='completed').length;
 if(attempt.evaluation)return {label:'Tamamlandı',detail:'',failed:[]};
 if(failed.length)return {label:'Ses çözümleme hatası',detail:failed.map(x=>x.n+'. soru').join(', ')+' çözümlenemedi. Puanlama başlamadı; bu teknik hata 0 puan sayılmaz.',failed};
 if(attempt.gradeError)return {label:'Değerlendirme hatası',detail:attempt.gradeError,failed:[]};
 if(pending)return {label:'Sesler çözümleniyor',detail:ready+'/'+attempt.responses.length+' yanıt hazır; '+pending+' kayıt bekleniyor.',failed:[]};
 return {label:attempt.jobId?'Puanlanıyor':'Puanlama başlatılıyor',detail:'Tüm yanıtların metni hazır.',failed:[]};
}
export function speakingFailureHtml(attempt,esc){
 const {failed}=speakingProgress(attempt);
 if(!failed.length||attempt.evaluation)return '';
 return '<div class="speech-error" role="alert"><strong>Puanlama başlayamadı.</strong><p>'+esc(failed.map(x=>x.n+'. soru').join(', '))+' için ses çözümlemesi başarısız. Yanıt verdiysen kaydı yeniden çözümle; hiç yanıt vermediysen boş say. Kayıt korunur.</p>'+failed.map(({r,n})=>'<button class="btn secondary" data-sp-asr="'+esc(r.recordingId)+'">'+n+'. kaydı yeniden çözümle</button> <button class="btn secondary" data-sp-empty-answer="'+esc(attempt.id)+'" data-sp-item="'+esc(r.itemId)+'">'+n+'. soru: Yanıt vermedim, boş say</button>').join(' ')+'</div>';
}
export function declareEmptyResponse(response){
 return {...response,skipped:true,declaredEmpty:true,status:'declared-empty',error:undefined};
}
