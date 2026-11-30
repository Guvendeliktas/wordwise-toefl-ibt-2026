import {readingEditorialNotes} from './reading-editorial-notes.js';
import {READING_KEY_REVISION} from './reading-answer-keys.js';
import {eligible} from './learning-core.js';
import {matchesCompletion,completionFilter} from './completion-filter.js';
import {bandCard,formatBand,readingTableEstimate} from './scoring.js';
import {clozeReview,scoringExplanation} from './review-ui.js';
import {testForms,TEST_RULES,countItems,gradeEntries,findTestForm,findAttemptTestForm,isActiveReadingTest,readingRoutingRule,READING_SCORING_REVISION} from './test-data.js';
import {writingIndicator} from './writing-score.js';
import {skillNames,taskNames} from './reading-data.js';
export const emptyTests=()=>({drafts:{},attempts:[]});
const form=findTestForm;
const entriesFor=(f,d)=>d.stage===0?f.router:f[d.branch];
const pageList=entries=>{let n=0;return entries.flatMap(e=>e.kind==='words'?[{entry:e,index:0,start:n,count:10,end:(n+=10)}]:e.set.questions.map((q,i)=>({entry:e,index:i,start:n,count:1,end:++n})));};
export function validateTests(input){
 if(input===undefined)return emptyTests();
 if(!input||!input.drafts||!Array.isArray(input.attempts))throw Error('Test yedeği geçersiz.');
 const check=(d,done=false)=>{
  if(!d||!form(d.formId)||!Number.isFinite(d.started)||![0,1].includes(d.stage)||!Number.isFinite(d.stageStarted)||!d.answers||typeof d.answers!=='object'||![null,'lower','upper'].includes(d.branch)||(d.stage===1&&!d.branch))throw Error('Geçersiz test oturumu.');
  if(d.scoringRevision!==undefined&&![1,2,3,READING_SCORING_REVISION].includes(d.scoringRevision))throw Error('Geçersiz Reading puanlama sürümü.');
  if(d.answerKeyRevision!==undefined&&![1,READING_KEY_REVISION].includes(d.answerKeyRevision))throw Error('Geçersiz cevap anahtarı sürümü.');
  const f=findAttemptTestForm(d);
  if(!f)throw Error('Geçersiz Reading puanlama sürümü.');
  const sets=[...f.router,...f.lower,...f.upper];
  for(const [id,aa]of Object.entries(d.answers)){
   const e=sets.find(e=>e.set.id===id);if(!e||!Array.isArray(aa)||aa.length!==(e.kind==='words'?10:e.set.questions.length))throw Error('Geçersiz test yanıtı.');
   if(e.kind==='words'?aa.some(v=>typeof v!=='string'||v.length>60):aa.some(v=>!Number.isInteger(v)||v< -1||v>3))throw Error('Geçersiz test yanıt değeri.');
  }
  if(done&&(typeof d.id!=='string'||!Number.isFinite(d.date)||!Number.isFinite(d.seconds)||!d.branch))throw Error('Geçersiz test sonucu.');
 };
 for(const [key,d]of Object.entries(input.drafts)){if(key!==d.formId)throw Error('Test kimliği uyuşmuyor.');check(d);}
 input.attempts.forEach(a=>check(a,true));return input;
}
export function createTests(ctx){
 const {getState,persist,go,esc,icon,time,reading,flush}=ctx;
 const $=s=>document.querySelector(s);
 let active=null,clock=null,testCompletion='all';
 const data=()=>getState().tests;
 function initAnswers(f){const result={};for(const e of [...f.router,...f.lower,...f.upper])result[e.set.id]=Array(e.kind==='words'?10:e.set.questions.length).fill(e.kind==='words'?'':-1);return result;}
 function answered(e,aa){return (aa||[]).filter(a=>e.kind==='words'?String(a).trim()!=='':a!==-1).length;}
 function remaining(d){
  const rules=form(d.formId).rules||TEST_RULES;
  return Math.ceil((d.stageStarted+(d.stage===0?rules.routerSeconds:rules.moduleSeconds)*1000-Date.now())/1000);
 }
 function start(id,fresh=false){
  const f=form(id);if(!f||!isActiveReadingTest(id)||!eligible(getState(),id))return;
  if(fresh||!data().drafts[id])data().drafts[id]={formId:id,answerKeyRevision:READING_KEY_REVISION,scoringRevision:READING_SCORING_REVISION,started:Date.now(),stageStarted:Date.now(),stage:0,branch:null,answers:initAnswers(f),cursor:0,moduleConfirm:false};
  persist();go('reading-test/'+id);
 }
 function finish(auto=false){
  if(!active)return;const {f,d}=active;
  if(d.stage===0){advance(auto);return;}
  const rules=f.rules||TEST_RULES;
  const a={...structuredClone(d),id:crypto.randomUUID(),date:Date.now(),seconds:Math.min(rules.routerSeconds+rules.moduleSeconds,Math.max(0,Math.round((Date.now()-d.started)/1000))),expired:auto};
  data().attempts.push(a);delete data().drafts[f.id];persist();void flush?.();clearInterval(clock);active=null;go('reading-test-result/'+a.id);
 }
 function advance(auto=false){
  if(!active)return;const {f,d}=active,route=readingRoutingRule(f),first=gradeEntries(f.router,d.answers,route.scoredOnly);
  const rules=f.rules||TEST_RULES,previousDeadline=d.stageStarted+rules.routerSeconds*1000;
  d.branch=rules.fixed||first.correct>=route.threshold?'upper':'lower';d.stage=1;d.stageStarted=auto?previousDeadline:Date.now();d.cursor=0;d.moduleConfirm=false;persist();
  if(remaining(d)<=0){finish(true);return;}go('reading-test/'+f.id);
 }
 function expire(){
  if(!active)return false;
  if(remaining(active.d)<=0){if(active.d.stage===0)advance(true);else finish(true);return true;}return false;
 }
 function catalog(){
  const available=testForms.filter(f=>eligible(getState(),f.id));
  const cards=available.filter(f=>matchesCompletion(testCompletion,data().attempts.some(a=>a.formId===f.id))).map(f=>{
   const attempts=data().attempts.filter(a=>a.formId===f.id),last=attempts.at(-1),draft=data().drafts[f.id];
   const saved=last&&findAttemptTestForm(last);
   const score=saved&&gradeEntries([...saved.router,...saved[last.branch]],last.answers,true);
   return '<article class="panel test-card"><span class="test-number">'+f.title.replace('Reading Test ','')+'</span><div><h2 lang="en">'+f.title+'</h2><div class="status-line">50 madde · 30 dakika</div>'+(last?'<p class="status-line">Son sonuç: '+score.correct+'/'+score.total+' doğru</p>':'<p class="status-line">Henüz tamamlanmadı</p>')+'<div class="actions-row"><button class="btn small" data-t-start="'+f.id+'">'+(draft?'Devam et':'Testi başlat')+'</button>'+(last?'<a class="btn secondary small" href="#reading-test-result/'+last.id+'">Sonucu gör</a>':'')+'</div></div></article>';
  }).join('');
  const history=data().attempts.filter(a=>testCompletion!=='uncompleted').slice().reverse().map(a=>{
   const f=findAttemptTestForm(a),score=gradeEntries([...f.router,...f[a.branch]],a.answers,true);
   return '<div class="history-row"><a class="text-link" href="#reading-test-result/'+a.id+'">'+f.title+(isActiveReadingTest(f.id)?'':' · önceki sürüm')+' · '+new Date(a.date).toLocaleString('tr-TR')+'</a><strong>'+score.correct+'/'+score.total+' doğru</strong></div>';
  }).join('');
  return '<div class="page-heading"><h1>'+available.length+' Reading denemesi</h1><p class="subtext">Her denemede iki modül ve üç Reading görevi var. Cevaplarını test sonunda metindeki kanıt ve Türkçe açıklamalarla inceleyebilirsin.</p></div>'+rules(false,READING_SCORING_REVISION)+'<div class="completion-toolbar">'+completionFilter(testCompletion,'reading-test-completion')+'</div><div class="test-catalog">'+(cards||(testCompletion==='completed'&&history?'':'<p class="panel completion-empty" role="status">Bu durumda bir kayıt yok.</p>'))+'</div>'+(history?'<section class="panel wide-panel history-list"><h2>Test geçmişi</h2>'+history+'</section>':'');
 }
 function rules(fixed,revision){
  if(fixed)return '<section class="panel method"><h3>Süre ve puanlama</h3><p>İlk modül 17, ikinci modül 18 madde. Her modül 12 dakika. Aynı modülde geri dönebilirsin. İkinci modüle geçince ilki kilitlenir. Süre sekme kapalıyken de işler.</p><p>Denemeler ETS’nin üç görev türünü kullanır. Her denemenin ikinci modülü önceden belirlenmiştir. Gerçek sınavın madde sayısı ve süresi uyarlamaya göre değişebilir. Her doğru 1 ham puan. 1–6 göstergesi Wordwise’a aittir ve ETS puanı veya CEFR kalibrasyonu değildir.</p></section>';
  return '<section class="panel method"><h3>Süre ve puanlama</h3><p>İlk modül 35 madde ve 21 dakika, ikinci modül 15 madde ve 9 dakika. Modül içinde geri dönebilirsin. İkinci modüle geçince ilki kilitlenir.</p><p>'+(revision>=4?'İlk modüldeki 35 maddenin tamamından en az 21 doğru (%60) yaparsan akademik metinli ikinci modüle geçersin.':'İlk modülde puanlanan 20 maddede en az 12 doğru yaparsan akademik metinli ikinci modüle geçersin.')+' Diğer yol günlük yaşam metinleri içerir. Ayrı gösterilen 35 maddelik ham sonuç için ilk modülde bir Complete the Words metni ve bir akademik metin sayılır. Bu metinlerin konumu denemeye göre değişir ve sonuçta açıklanır. Her doğru boşluk ve soru 1 puandır. Yeni denemelerde 1–6 tahmini 50 maddenin tamamından hesaplanır. Yönlendirme eşiği Wordwise’a aittir.</p></section>';
 }
 function exercise(id){
  const d=data().drafts[id],f=d&&findAttemptTestForm(d);if(!f||!d||!isActiveReadingTest(id))return '<div class="empty">Test başlamadı. <a href="#reading-tests">Testlere dön</a></div>';
  active={f,d};const es=entriesFor(f,d),pages=pageList(es);
  d.cursor=Math.max(0,Math.min(pages.length-1,d.cursor||0));persist();
  return '<div class="test-top"><div><div class="eyebrow">'+f.title+'</div><h1>Reading · Module '+(d.stage+1)+'</h1><p class="status-line">'+(d.stage===0?'İlk modül':'İkinci modül · önceki modül kilitli')+' · '+countItems(es)+' madde</p></div><div class="test-clock" role="timer" aria-label="Modülün kalan süresi" id="test-clock">'+time(remaining(d))+'</div></div><div class="notice test-notice">Test sürüyor. Süre durmaz; sekmeyi kapatsan da taslak ve geçen süre korunur. Açıklamalar test sonunda açılır.</div><div id="test-nav" class="test-nav"></div><div id="test-page"></div><section id="test-confirm"></section>';
 }
 function showPage(){
  if(!active||!$('#test-page'))return;const {f,d}=active,es=entriesFor(f,d),pages=pageList(es),p=pages[d.cursor],e=p.entry,s=e.set,aa=d.answers[s.id];
  let main;
  if(e.kind==='words'){
   main='<section class="panel exercise-card"><div class="exercise-toolbar"><span lang="en">Fill in the missing letters in the paragraph.</span><span>Complete the Words</span></div><p class="task-instruction">Yalnızca eksik harfleri yaz. ← / → doğrudan kelimeler arasında geçer.</p><div class="passage" lang="en">'+esc(s.intro)+' '+s.parts.map(part=>part.text!==undefined?esc(part.text):(()=>{const g=s.gaps[part.gap];return '<span class="gap-word"><span class="gap-no" aria-hidden="true">'+(p.start+g.index+1)+'</span><span class="prefix">'+esc(g.prefix)+'</span><input data-test-gap="'+g.index+'" aria-label="'+(g.index+1)+'. boşluk, '+g.suffix.length+' eksik harf" maxlength="'+g.suffix.length+'" autocomplete="off" spellcheck="false" autocapitalize="off" value="'+esc(aa[g.index])+'" style="width:'+(g.suffix.length*22-6)+'px"><span class="gap-count" aria-hidden="true">'+g.suffix.length+' harf</span></span>';})()).join('')+'</div></section>';
  }else{
   const q=s.questions[p.index];
   main='<div class="mc-workspace">'+reading.stimulus(s,q,aa[p.index])+'<section class="panel mc-question-panel"><p class="mc-question-type">'+taskNames[s.task]+' · Question '+(p.start+1)+'</p><h3 class="mc-prompt" lang="en">'+esc(q.prompt)+'</h3><fieldset class="mc-options"><legend class="sr-only">Choose one answer</legend>'+q.options.map((o,i)=>'<label class="mc-choice '+(aa[p.index]===i?'selected':'')+'"><input type="radio" id="test-option-'+i+'" name="test-answer" value="'+i+'" '+(aa[p.index]===i?'checked':'')+'><span class="choice-letter">'+String.fromCharCode(65+i)+'</span><span lang="en">'+esc(o)+'</span></label>').join('')+'</fieldset></section></div>';
  }
  $('#test-page').innerHTML=main+'<div class="test-controls"><button class="btn secondary" data-t-nav="-1" '+(d.cursor===0?'disabled':'')+'>'+icon('back')+' Önceki</button><span class="status-line">Module '+(d.stage+1)+' · '+(p.start+1)+(p.count===10?'–'+p.end:'')+'/'+countItems(es)+'</span>'+(d.cursor===pages.length-1?'<button class="btn" data-t-action="review">'+(d.stage===0?'Modülü tamamla':'Testi bitir')+'</button>':'<button class="btn" data-t-nav="1">Sonraki '+icon('arrow')+'</button>')+'</div><button class="text-link" data-t-action="review">Modülü gözden geçir / bitir</button>';
  showNav();
 }
 function showNav(){
  if(!active||!$('#test-nav'))return;const {f,d}=active,es=entriesFor(f,d),pages=pageList(es);
  $('#test-nav').innerHTML=pages.map((p,pi)=>Array.from({length:p.count},(_,offset)=>{const a=d.answers[p.entry.set.id]?.[p.entry.kind==='words'?offset:p.index],ok=p.entry.kind==='words'?!!String(a??'').trim():a!==-1;return '<button class="mc-number '+(pi===d.cursor?'active':'')+' '+(ok?'answered':'')+'" data-t-page="'+pi+'" data-t-offset="'+offset+'" aria-label="'+(p.start+offset+1)+'. maddeye git">'+(p.start+offset+1)+'</button>';}).join('')).join('');
 }
 function confirm(){
  if(!active)return;const {f,d}=active,es=entriesFor(f,d),unanswered=countItems(es)-es.reduce((n,e)=>n+answered(e,d.answers[e.set.id]),0);
  d.moduleConfirm=true;persist();
  $('#test-confirm').innerHTML='<div class="panel module-confirm" role="region" aria-label="Modülü bitirme onayı"><h2>'+(d.stage===0?'İkinci modüle geçilsin mi?':'Test bitirilsin mi?')+'</h2><p>'+unanswered+' madde boş. '+(d.stage===0?'Geçtikten sonra bu modüle dönemezsin.':'Bitirdikten sonra cevaplarını değiştiremezsin.')+' Süre işlemeye devam ediyor.</p><div class="actions-row"><button class="btn secondary" data-t-action="cancel">Cevaplara dön</button><button class="btn" data-t-action="confirm">'+(d.stage===0?'İkinci modüle geç':'Testi bitir ve değerlendir')+'</button></div></div>';
  $('#test-confirm').scrollIntoView({block:'center',behavior:'smooth'});
 }
 function currentBand(score,allScore,scoringRevision){
  if(scoringRevision>=3)return '<section class="band-card"><h2>'+allScore.correct+' / '+allScore.total+' doğru</h2><p>Uygulama çalışma göstergesi: '+formatBand(readingTableEstimate(allScore.correct,50).band)+'/6. 47–50 doğru 6/6 verir. ETS puanı veya CEFR kalibrasyonu değildir.</p></section>';
  const estimate=scoringRevision===2?readingTableEstimate(score.correct,score.total):null;
  const band=estimate?.band??writingIndicator(score.correct,score.total);
  return '<section class="band-card"><h2>'+score.correct+' / '+score.total+' doğru</h2><p>Uygulama çalışma göstergesi: '+formatBand(band)+'/6. ETS puanı veya CEFR kalibrasyonu değildir.</p>'+(estimate?'<p>48 puanlık deneme tablosuna göre hesaplamada '+score.correct+'/'+score.total+' ham puan, 48 üzerinden '+estimate.tablePoints+' olarak orantılandı ve en yakın tam sayıya yuvarlandı.</p>':'')+'</section>';
 }
 function result(id){
  const a=data().attempts.find(a=>a.id===id),f=a&&findAttemptTestForm(a);if(!f)return '<div class="empty">Test sonucu bulunamadı.</div>';
  const fixed=!!f.rules?.fixed,route=readingRoutingRule(f),es=[...f.router,...f[a.branch]],score=gradeEntries(es,a.answers,true),allScore=gradeEntries(es,a.answers),first=gradeEntries(f.router,a.answers,fixed||route.scoredOnly);
  const blanks=es.reduce((n,e)=>n+(e.kind==='words'?e.set.gaps.filter((g,i)=>!String(a.answers[e.set.id]?.[i]??'').trim()).length:e.set.questions.filter((q,i)=>!Number.isInteger(a.answers[e.set.id]?.[i])||a.answers[e.set.id][i]<0).length),0);
  const errors=allScore.total-allScore.correct,wrong=errors-blanks;
  const byTask=['words','daily-life','academic'].map(task=>{const items=es.filter(e=>task==='words'?e.kind==='words':e.kind==='mc'&&e.set.task===task),v=gradeEntries(items,a.answers,true);return {task,name:task==='words'?'Complete the Words':taskNames[task],...v};});
  const weak=byTask.filter(t=>t.total&&t.correct/t.total<.8).sort((a,b)=>a.correct/a.total-b.correct/b.total);
  const reviews=es.map((e,ei)=>{
   const s=e.set,aa=a.answers[s.id]||[],v=gradeEntries([e],a.answers),hasErrors=v.correct<v.total;
   const body=e.kind==='words'?clozeReview(s,aa):reading.stimulus(s)+s.questions.map((q,i)=>{
    const chosen=Number.isInteger(aa[i])&&aa[i]>=0&&aa[i]<4?aa[i]:-1,status=chosen===q.answer?'correct':chosen<0?'blank':'wrong';
    return '<article class="mc-result review-question '+status+'"><div class="review-answer-head"><strong>Question '+(i+1)+'</strong><span class="answer-state">'+(status==='correct'?'✓ Doğru':status==='blank'?'— Boş bırakıldı':'✕ Yanlış')+'</span></div><h3 lang="en">'+esc(q.prompt)+'</h3><div class="word-comparison"><div><span class="comparison-label">Senin cevabın</span><p lang="en">'+(chosen<0?'Boş bırakıldı':String.fromCharCode(65+chosen)+'. '+esc(q.options[chosen]))+'</p></div><div><span class="comparison-label">Doğru cevap</span><p lang="en"><strong>'+String.fromCharCode(65+q.answer)+'. '+esc(q.options[q.answer])+'</strong></p></div></div><p class="comparison-label">Metindeki kanıt</p><blockquote lang="en">'+esc(q.evidence)+'</blockquote><p>'+esc(q.reasons[q.answer])+'</p>'+(status==='wrong'?'<p><strong>Seçtiğin şık neden yanlış?</strong> '+esc(q.reasons[chosen])+'</p>':'')+'<details><summary>Tüm seçeneklerin açıklamaları</summary>'+q.options.map((o,j)=>'<p><strong lang="en">'+String.fromCharCode(65+j)+'. '+esc(o)+'</strong><br>'+esc(q.reasons[j])+'</p>').join('')+'</details></article>';
   }).join('');
   return '<details class="panel test-review-set '+(hasErrors?'has-errors':'all-correct')+'" '+(hasErrors?'open':'')+'><summary><span class="review-set-name">'+(ei+1)+'. <span lang="en">'+esc(s.title)+'</span></span><span class="review-set-score">'+v.correct+'/'+v.total+' doğru · '+(hasErrors?(v.total-v.correct)+' yanlış/boş':'✓ Tamamı doğru')+'</span><small>'+(f.scoringRevision>=3?(e.scored?'35 maddelik ham sonuca dahil':'Yalnızca 50 maddelik sonuca dahil'):(e.scored?'Puana dahil':'Puan dışı deneme maddeleri'))+'</small></summary>'+(readingEditorialNotes[s.id]?'<p><strong>Editoryal not:</strong> '+esc(readingEditorialNotes[s.id])+'</p>':'')+body+'</details>';
  }).join('');
  return '<a class="btn ghost" href="#reading-tests">'+icon('back')+' Testlere dön</a><div class="page-heading"><div class="eyebrow">'+f.title+(isActiveReadingTest(f.id)?'':' · önceki sürüm')+' · Reading değerlendirmesi</div><h1>Sonucun ve hataların.</h1></div>'+(f.contentRevision>=3?currentBand(score,allScore,f.scoringRevision):bandCard(score,a.branch,data().attempts.findIndex(x=>x.formId===a.formId)!==data().attempts.indexOf(a)))+'<div class="notice score-status"><strong>Ham sonuç ve oturum</strong><p>Cevap anahtarı v'+(a.answerKeyRevision||1)+' · '+((a.answerKeyRevision||1)>=2?'İncelenmiş alternatif kelime tamamlamaları kabul edilir.':'Bu kayıt başladığı tarihteki anahtarla korunur; yeni denemelerde incelenmiş alternatifler kabul edilir.')+'</p><p>'+score.correct+'/35 puanlanan doğru · %'+Math.round(score.correct/35*100)+' · '+time(a.seconds)+'</p><p>İlk modül: '+first.correct+'/'+first.total+(fixed?'. İkinci modül: '+(score.correct-first.correct)+'/'+(score.total-first.total)+'.':'; uygulamanın yönlendirme eşiği: '+route.threshold+'/'+route.total+'. 50 maddenin tamamı: '+allScore.correct+'/50 doğru.')+'</p></div><div class="reading-task-grid">'+byTask.map(t=>'<section class="panel reading-task-card"><h3 lang="en">'+t.name+'</h3><div class="result-score" style="font-size:30px">'+t.correct+'<small> / '+t.total+'</small></div><p>Puanlanan maddelerde '+(t.total?Math.round(t.correct/t.total*100):0)+'% doğruluk.</p></section>').join('')+'</div><section class="panel method"><h3>Bir sonraki adımın</h3><p>'+(weak.length?'Öncelik: '+weak.map(t=>t.name).join(', ')+'. Aşağıdaki yanlışlarda önce kendi cevabını doğru cevapla karşılaştır, sonra metindeki ipucunu bul.':'Bu formda görevler güçlü görünüyor. Farklı bir testte ilk deneme başarını kontrol et; bu sonuç tek başına seviye belirlemez.')+'</p><p>Yanlışlarını ertesi gün yeniden incele. Sonraki oturumda yeni bir metne geç; boş bıraktıklarını ayrıca çalış.</p><div class="actions-row"><a class="btn" href="#reading-plan">Çalışma rotam</a>'+(isActiveReadingTest(f.id)?'<button class="btn secondary" data-t-retry="'+f.id+'">Aynı testi yeniden başlat</button>':'')+'</div></section><section class="review-area" data-filter="'+(errors?'errors':'all')+'"><div class="review-heading"><div><h2>Cevaplarını incele</h2><p>'+allScore.total+' maddenin tamamı: <strong>'+allScore.correct+' doğru</strong> · <strong class="wrong-text">'+wrong+' yanlış</strong> · <strong class="blank-text">'+blanks+' boş</strong></p></div><div class="actions-row"><button class="btn secondary small" data-review-filter="errors" aria-pressed="'+!!errors+'">Yanlışlar ve boşlar ('+errors+')</button><button class="btn secondary small" data-review-filter="all" aria-pressed="'+!errors+'">Tüm cevaplar ('+allScore.total+')</button></div></div><p class="review-help">Hata içeren metinler açık gelir. Complete the Words için senin kelimen ve doğru kelime yan yana; farklı harfler kutularla işaretli.</p><div class="test-review">'+reviews+'</div></section>'+(f.contentRevision>=3?'':scoringExplanation())+rules(fixed,f.scoringRevision);
 }
 function afterRender(route){
  if(!route.startsWith('reading-test/')||!active||!$('#test-clock'))return;showPage();const update=()=>{if(!active||!$('#test-clock'))return;if(expire())return;$('#test-clock').textContent=time(remaining(active.d));$('#test-clock').classList.toggle('urgent',remaining(active.d)<=60);};update();clock=setInterval(update,500);if(active?.d.moduleConfirm)confirm();
 }
 function render(route){
  clearInterval(clock);active=null;
  if(route==='reading-tests')return catalog();if(route.startsWith('reading-test/'))return exercise(route.split('/')[1]);if(route.startsWith('reading-test-result/'))return result(route.split('/')[1]);return null;
 }
 function merge(input){
  if(!input)return;const ids=new Set(data().attempts.map(a=>a.id));data().attempts.push(...input.attempts.filter(a=>!ids.has(a.id)));data().attempts.sort((a,b)=>a.date-b.date);for(const [id,d]of Object.entries(input.drafts))if(!data().drafts[id])data().drafts[id]=d;
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tStart){start(b.dataset.tStart);return;}if(b.dataset.tRetry){start(b.dataset.tRetry,true);return;}if(!active||expire())return;
  const {f,d}=active;
  if(b.dataset.tPage!==undefined){d.cursor=+b.dataset.tPage;d.moduleConfirm=false;persist();$('#test-confirm').innerHTML='';showPage();const gap=$('[data-test-gap="'+b.dataset.tOffset+'"]');if(gap)gap.focus();}
  else if(b.dataset.tNav){d.cursor=Math.max(0,Math.min(pageList(entriesFor(f,d)).length-1,d.cursor+(+b.dataset.tNav)));persist();showPage();$('#test-page').scrollIntoView({block:'start'});}
  else if(b.dataset.tAction==='review')confirm();
  else if(b.dataset.tAction==='cancel'){d.moduleConfirm=false;persist();$('#test-confirm').innerHTML='';}
  else if(b.dataset.tAction==='confirm'){if(d.stage===0)advance(false);else finish(false);}
 });
 document.addEventListener('input',e=>{
  if(!active||e.target.dataset.testGap===undefined||expire())return;const {f,d}=active,p=pageList(entriesFor(f,d))[d.cursor];e.target.value=e.target.value.replace(/[^a-zA-Z]/g,'');d.answers[p.entry.set.id][+e.target.dataset.testGap]=e.target.value;persist();showNav();
 });
 document.addEventListener('change',e=>{
  if(e.target.id==='reading-test-completion'){testCompletion=e.target.value;go('reading-tests');return;}
  if(!active||e.target.name!=='test-answer'||expire())return;const {f,d}=active,p=pageList(entriesFor(f,d))[d.cursor];d.answers[p.entry.set.id][p.index]=+e.target.value;persist();document.querySelectorAll('.mc-choice').forEach(label=>label.classList.toggle('selected',label.querySelector('input').checked));document.querySelectorAll('[data-reading-option]').forEach(label=>label.classList.toggle('selected',label.dataset.readingOption===e.target.value));showNav();
 });
 document.addEventListener('keydown',e=>{
  if(!active||e.target.dataset.testGap===undefined||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const i=+e.target.dataset.testGap,delta=e.key==='ArrowLeft'?-1:['ArrowRight','Enter'].includes(e.key)?1:0;if(!delta)return;const next=$('[data-test-gap="'+(i+delta)+'"]');if(next){e.preventDefault();next.focus();next.setSelectionRange(0,0);}
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)expire();});
 return {render,afterRender,merge,finish,advance};
}

