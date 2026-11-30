import {testForms} from './test-data.js';
import {readingPilotPanel} from './reading-pilot-ui.js';
import {eligible} from './learning-core.js';
import {matchesCompletion,completionFilter} from './completion-filter.js';
import {readingSets,isActiveReadingSet,rawReadingSets,compileSet,validateSet,skillNames,taskNames,emptyReading,gradeReading} from './reading-data.js';
export function createReading(ctx){
 const {getState,getWords,persist,go,esc,icon,time,levelBadge,startWords,download,toast,flush}=ctx;
 let current=null,clock=null,taskFilter='Tümü',search='',readingCompletion='all';
 const $=s=>document.querySelector(s);
 const all=()=>[...readingSets,...getState().reading.custom.filter(s=>!readingSets.some(p=>p.id===s.id)).map(compileSet)];
 const active=()=>all().filter(isActiveReadingSet);
 const data=()=>getState().reading;
 const find=id=>all().find(s=>s.id===id);
 const pct=(n,d)=>d?Math.round(n/d*100):null;
 const date=t=>new Date(t).toLocaleDateString('tr-TR',{day:'numeric',month:'short'});
 const limit=s=>s.task==='academic'?420:s.questions.length*60;
 const elapsed=d=>Math.max(0,Math.floor((Date.now()-d.started)/1000));
 function firstAttempts(task){
  const seen=new Set();
  return data().attempts.filter(a=>{if(find(a.passageId)?.task!==task||seen.has(a.passageId))return false;seen.add(a.passageId);return true;});
 }
 function choose(task){
  const candidates=active().filter(s=>eligible(getState(),s.id)&&s.task===task),attempted=new Set(data().attempts.map(a=>a.passageId));
  return candidates.find(s=>!attempted.has(s.id))||candidates.slice().sort((a,b)=>(data().attempts.filter(r=>r.passageId===a.id).at(-1)?.date||0)-(data().attempts.filter(r=>r.passageId===b.id).at(-1)?.date||0))[0];
 }
 function hub(){
  const words=getWords();
  return '<section class="reading-hero"><div class="eyebrow">'+icon('book')+' Reading</div><h1>Reading çalışma alanı</h1><p class="subtext">Practice completing words in context or take one of '+testForms.length+' Reading tests covering three task types.</p><div class="actions-row"><a class="btn" href="#reading-tests">Reading testleri '+icon('clock')+'</a><a class="btn secondary" href="#reading/complete-words">Complete the Words · '+words.length+' passages</a></div></section>'+readingPilotPanel(getState(),words,[],esc);
 }
 function dailyPlan(){
  return '<section class="panel study-route"><h2>Çalışma rotası</h2><div class="actions-row"><a class="btn secondary" href="#reading/complete-words">Complete the Words</a><a class="btn secondary" href="#reading-tests">Reading denemeleri</a></div></section>';
 }
 function library(task){
  const sets=active().filter(s=>eligible(getState(),s.id)&&s.task===task);
  if(!sets.length)return '<div class="page-heading"><h1 lang="en">'+taskNames[task]+'</h1><p class="subtext">Bu görev yeni Reading denemelerinde yer alıyor.</p><a class="btn" href="#reading-tests">Reading testlerine git</a></div>';
  return '<div class="page-heading"><a class="btn ghost" href="#reading">'+icon('back')+' Reading</a><div class="eyebrow">'+icon('book')+' '+taskNames[task]+'</div><h1>'+(task==='daily-life'?'Günlük metinlerde ayrıntıyı yakala.':'Ana fikri kanıtıyla birlikte bul.')+'</h1><p class="subtext">'+(task==='daily-life'?'Kısa gerçek yaşam durumları. Her metinde 2 veya 3 soru.':'Yaklaşık 200 kelimelik özgün metinler. Her metinde 5 soru.')+' Metin çözüm sırasında görünür kalır.</p></div><section class="panel library"><div class="section-head"><h2>Metin kütüphanesi</h2><small>'+sets.length+' metin · '+sets.reduce((n,s)=>n+s.questions.length,0)+' soru</small></div><div class="search">'+icon('search')+'<input id="reading-search" placeholder="Search titles or topics..." aria-label="Metin başlığı veya konusu ara" value="'+esc(search)+'"></div><div class="filter-row">'+['Tümü','Başlangıç','Orta','İleri'].map(l=>'<button class="chip '+(taskFilter===l?'active':'')+'" data-r-filter="'+l+'">'+l+'</button>').join('')+completionFilter(readingCompletion,'reading-completion')+'<button class="btn small secondary" data-r-choose="'+task+'">Sıradaki yeni metin</button></div><div id="reading-library-list" data-task="'+task+'"></div></section><p class="footnote">Kendi hızında veya süre hedefiyle çalışabilirsin. Süre hedefleri bu uygulamaya aittir. 2026 Reading test akışını denemek için ayrı test modunu kullan.</p>';
 }
 function list(){
  const root=$('#reading-library-list');if(!root)return;
  const task=root.dataset.task,term=search.toLowerCase(),attempted=new Set(data().attempts.map(a=>a.passageId));
  const sets=active().filter(s=>eligible(getState(),s.id)&&s.task===task&&(taskFilter==='Tümü'||s.level===taskFilter)&&matchesCompletion(readingCompletion,attempted.has(s.id))&&(s.title+' '+s.topic).toLowerCase().includes(term));
  root.innerHTML=sets.length?sets.map((s,i)=>{const last=data().attempts.filter(a=>a.passageId===s.id).at(-1),saved=data().bookmarks.includes(s.id);return '<article class="passage-row"><div class="passage-num">'+String(i+1).padStart(2,'0')+'</div><div class="passage-row-content"><button class="passage-title" data-r-start="'+s.id+'" lang="en">'+esc(s.title)+'</button><div class="passage-info">'+levelBadge(s.level)+'<span lang="en">'+esc(s.topic)+'</span><span>'+s.wordCount+' kelime</span><span>'+s.questions.length+' soru</span></div></div><div class="row-end">'+(last?'<span class="score-mini">'+last.correct+'/'+last.total+'</span>':'<span class="new-label">Yeni</span>')+'<button class="icon-btn '+(saved?'saved':'')+'" data-r-bookmark="'+s.id+'" aria-label="'+esc(s.title)+' kaydını değiştir" aria-pressed="'+saved+'">'+icon('star')+'</button><button class="start-arrow" data-r-start="'+s.id+'" aria-label="'+esc(s.title)+' çalışmasını aç">'+icon('arrow')+'</button></div></article>';}).join(''):'<div class="empty">Bu filtrelerde metin bulunamadı.</div>';
 }
 function start(id,fresh=false){
  const s=find(id);if(!s||!isActiveReadingSet(s)||!eligible(getState(),id))return;
  if(fresh||!data().drafts[id])data().drafts[id]={passageId:id,answers:Array(s.questions.length).fill(-1),unsure:Array(s.questions.length).fill(false),started:Date.now(),mode:'practice',cursor:0};
  current={s,d:data().drafts[id]};persist();go('read/'+id);
 }
 function stimulus(s, question, selected){
  const inline = question && ['insert','select'].includes(question.skill);
  const text = question && s.id.startsWith('reading-test-v5-') && question.skill !== 'insert' ? s.text.replace(/\[[1-4]\][ \t]?/g,'') : s.text;
  function paragraph(value){
   if(!inline)return esc(value).replace(/\n/g,'<br>');
   const matches=question.options.map((option,index)=>({option,index,start:value.indexOf(option)}))
    .filter(match=>match.start>=0).sort((a,b)=>a.start-b.start);
   let html='',cursor=0;
   for(const {option,index,start} of matches){
    html+=esc(value.slice(cursor,start))+'<label for="test-option-'+index+'" data-reading-option="'+index+'" class="reading-inline-choice'+(index===selected?' selected':'')+'">'+esc(option)+'</label>';
    cursor=start+option.length;
   }
   return html+esc(value.slice(cursor));
  }
  return '<section class="panel mc-stimulus" id="reading-stimulus"><div class="mc-document-top"><span lang="en">'+esc(s.format||s.topic)+'</span><span>'+s.wordCount+' words</span></div><h2 lang="en">'+esc(s.title)+'</h2><div class="mc-text '+(s.task==='daily-life'?'daily-text':'')+'" lang="en">'+text.split(/\n\n/).map(p=>'<p>'+paragraph(p)+'</p>').join('')+'</div></section>';
 }
 function exercise(id){
  const s=find(id);if(!s||!isActiveReadingSet(s)||!eligible(getState(),id))return '<div class="empty">Metin bulunamadı. <a href="#reading">Reading’e dön</a></div>';
  if(!data().drafts[id])data().drafts[id]={passageId:id,answers:Array(s.questions.length).fill(-1),unsure:Array(s.questions.length).fill(false),started:Date.now(),mode:'practice',cursor:0};
  current={s,d:data().drafts[id]};current.d.cursor=Math.max(0,Math.min(s.questions.length-1,current.d.cursor||0));persist();
  return '<a class="btn ghost" href="#reading/'+s.task+'">'+icon('back')+' Kütüphaneye dön</a><div class="exercise-head"><div><div class="eyebrow">'+taskNames[s.task]+'</div><h1 lang="en">'+esc(s.title)+'</h1><div class="status-line">'+levelBadge(s.level)+' &nbsp; '+esc(s.topic)+' · '+s.questions.length+' soru</div></div><div class="mode-tabs" role="group" aria-label="Anlama çalışması modu"><button data-r-mode="practice" class="'+(current.d.mode==='practice'?'active':'')+'">Kendi hızımda</button><button data-r-mode="timed" class="'+(current.d.mode==='timed'?'active':'')+'">Süreli · '+Math.floor(limit(s)/60)+' dk</button></div></div><div class="mc-workspace">'+stimulus(s)+'<section class="panel mc-question-panel"><div class="exercise-toolbar"><span id="mc-status"></span><span class="timer">'+icon('clock')+' <span id="mc-time">00:00</span></span></div><div id="mc-numbers" class="mc-numbers"></div><form id="reading-form"><div id="mc-question-host"></div><div class="mc-controls"><button class="btn secondary small" type="button" data-r-nav="-1" aria-label="Önceki soru">'+icon('back')+'</button><button class="btn secondary small" type="button" data-r-nav="1" aria-label="Sonraki soru">'+icon('arrow')+'</button><button class="btn small" type="submit">Çalışmayı bitir</button></div></form><p class="footnote">Boş cevaplar yanlış sayılır. İstersen “Emin değilim” işaretle; doğru yapsan bile tekrar listene eklenir. '+(current.d.mode==='timed'?'Süre dolunca otomatik değerlendirilir.':'Çalışman bu tarayıcıda taslak olarak saklanır.')+'</p></section></div>';
 }
 function status(){
  if(!current||!$('#mc-status'))return;const {s,d}=current;
  $('#mc-status').textContent=d.answers.filter(a=>a!==-1).length+'/'+s.questions.length+' yanıtlandı';
  $('#mc-numbers').innerHTML=s.questions.map((q,i)=>'<button type="button" class="mc-number '+(i===d.cursor?'active':'')+' '+(d.answers[i]!==-1?'answered':'')+'" data-r-question="'+i+'" aria-label="'+(i+1)+'. soruya git" '+(i===d.cursor?'aria-current="step"':'')+'>'+(i+1)+'</button>').join('');
 }
 function question(){
  if(!current||!$('#mc-question-host'))return;const {s,d}=current,q=s.questions[d.cursor];
  $('#mc-question-host').innerHTML='<p class="mc-question-type">'+skillNames[q.skill]+' · '+(d.cursor+1)+'/'+s.questions.length+'</p><h3 class="mc-prompt" lang="en" tabindex="-1">'+esc(q.prompt)+'</h3><fieldset class="mc-options"><legend class="sr-only">Choose one answer</legend>'+q.options.map((o,j)=>'<label class="mc-choice '+(d.answers[d.cursor]===j?'selected':'')+'"><input type="radio" name="reading-answer" value="'+j+'" '+(d.answers[d.cursor]===j?'checked':'')+'><span class="choice-letter">'+String.fromCharCode(65+j)+'</span><span lang="en">'+esc(o)+'</span></label>').join('')+'</fieldset><label class="confidence"><input type="checkbox" id="mc-unsure" '+(d.unsure[d.cursor]?'checked':'')+'> Emin değilim, sonra tekrar etmek istiyorum</label>';
  $('[data-r-nav="-1"]').disabled=d.cursor===0;$('[data-r-nav="1"]').disabled=d.cursor===s.questions.length-1;status();
 }
 function finish(expired=false){
  if(!current)return;const {s,d}=current,marks=gradeReading(s,d.answers),a={id:crypto.randomUUID(),passageId:s.id,answers:[...d.answers],unsure:[...d.unsure],correct:marks.filter(Boolean).length,total:s.questions.length,date:Date.now(),seconds:d.mode==='timed'?Math.min(limit(s),elapsed(d)):elapsed(d),mode:d.mode,expired};
  marks.forEach((ok,i)=>{const key=s.id+':'+i;if(!ok||d.unsure[i])data().mistakes[key]={passageId:s.id,index:i,last:Date.now(),count:(data().mistakes[key]?.count||0)+1,uncertain:ok};else delete data().mistakes[key];});
  data().attempts.push(a);delete data().drafts[s.id];persist();void flush?.();clearInterval(clock);current=null;go('read-result/'+a.id);if(expired)toast('Süre doldu. Cevapların değerlendirildi.');
 }
 function result(id){
  const a=data().attempts.find(a=>a.id===id),s=a&&find(a.passageId);if(!s)return '<div class="empty">Çalışma bulunamadı.</div>';
  const marks=gradeReading(s,a.answers),prior=data().attempts.findIndex(b=>b.passageId===s.id)===data().attempts.indexOf(a);
  const weak=[...new Set(s.questions.filter((q,i)=>!marks[i]).map(q=>skillNames[q.skill]))];
  return '<a class="btn ghost" href="#reading/'+s.task+'">'+icon('back')+' Metin kütüphanesi</a><div class="page-heading"><div class="eyebrow">'+taskNames[s.task]+'</div><h1 lang="en">'+esc(s.title)+'</h1></div><div class="result-banner"><div><div class="result-score">'+a.correct+'<small> / '+a.total+'</small></div><h2>'+(a.correct===a.total?'Cevapların yerini buldu.':'Şimdi kanıta geri dön.')+'</h2><p>'+time(a.seconds)+' · '+(prior?'Bu metindeki ilk denemen':'Aynı metinde tekrar denemesi')+' · '+a.unsure.filter(Boolean).length+' emin olunmayan cevap</p></div><div class="round-icon">'+icon('target')+'</div></div><div class="notice">'+(weak.length?'Öncelikli çalışma alanları: '+weak.join(', ')+'. Her yanlışta seçtiğin şıkkın metne eklediği veya metinden eksilttiği şeyi bul.':'Bu sette hata yok. Başarıyı yeni bir metinde de dene; aynı soruları hatırlamak ile yeni metni anlamak farklıdır.')+'</div><div class="mc-result-layout">'+stimulus(s)+'<section class="panel mc-results">'+s.questions.map((q,i)=>'<article class="mc-result '+(marks[i]?'correct':'incorrect')+'"><div class="mc-result-heading"><span class="answer-symbol">'+(marks[i]?'✓':i+1)+'</span><span>'+skillNames[q.skill]+(a.unsure[i]?' · Emin değildin':'')+'</span></div><h3 lang="en">'+esc(q.prompt)+'</h3><p class="answer-summary">Cevabın: '+(a.answers[i]===-1?'Boş':String.fromCharCode(65+a.answers[i]))+' · Doğru cevap: '+String.fromCharCode(65+q.answer)+'</p><p lang="en"><strong>'+esc(q.options[q.answer])+'</strong></p><blockquote lang="en">'+esc(q.evidence)+'</blockquote><p>'+esc(q.reasons[q.answer])+'</p><details><summary>Diğer seçenekler neden elenir?</summary>'+q.options.map((o,j)=>j===q.answer?'':'<div class="distractor-note"><strong lang="en">'+String.fromCharCode(65+j)+'. '+esc(o)+'</strong><p>'+esc(q.reasons[j])+'</p></div>').join('')+'</details></article>').join('')+'</section></div><div class="actions-row">'+(isActiveReadingSet(s)?'<button class="btn" data-r-choose="'+s.task+'">Yeni metin '+icon('arrow')+'</button><button class="btn secondary" data-r-retry="'+s.id+'">Aynı metni tekrar çöz</button>':'<a class="btn" href="#reading-tests">Reading testlerine git</a>')+'<a class="btn secondary" href="#reading-review">Tekrar listem</a></div><p class="footnote">Her doğru cevaba 1 alıştırma puanı verilir. Bu küçük set resmî TOEFL 1–6 puanına dönüştürülmez.</p>';
 }
 function review(){
  const list=Object.values(data().mistakes).filter(m=>find(m.passageId)).sort((a,b)=>b.last-a.last);
  return '<div class="page-heading"><div class="eyebrow">'+icon('repeat')+' Anlama sorularında tekrar</div><h1>Yanlışın adını koy.</h1><p class="subtext">Yanlış veya “emin değilim” işaretli soruların burada. Kayıtlı soruları ve metinleri burada inceleyebilirsin.</p></div><div class="actions-row"><a class="btn secondary" href="#notebook">Complete the Words kelime defterim</a><a class="btn secondary" href="#reading-plan">Çalışma yöntemim</a></div><section class="panel wide-panel">'+(list.length?list.map(m=>{const s=find(m.passageId),q=s.questions[m.index];return '<article class="review-row"><div><h3 lang="en">'+esc(s.title)+'</h3><p>'+skillNames[q.skill]+' · '+(m.uncertain?'Doğru ama emin değildin':'Yanlış / boş')+' · '+date(m.last)+'</p><p class="explanation" lang="en">'+esc(q.prompt)+'</p></div>'+(isActiveReadingSet(s)?'<button class="btn secondary small" data-r-retry="'+s.id+'">Metinde yeniden çöz</button>':'')+'</article>';}).join(''):'<div class="empty">İlk anlama çalışmandan sonra yanlışların veya emin olmadıkların burada görünecek.</div>')+'</section>';
 }
 function plan(){
  return '<div class="page-heading"><div class="eyebrow">'+icon('bulb')+' Çalışma yöntemin</div><h1>Sadece daha çok soru değil,<br>daha iyi geri bildirim.</h1><p class="subtext">Hedef: aynı cevabı hatırlamak yerine yeni bir metinde aynı beceriyi kullanabilmek. Aşağıdaki sıra uygulama için öneridir; resmî ETS çalışma programı değildir.</p></div>'+dailyPlan()+'<div class="source-grid">'+[
   ['Complete the Words','Önce tüm paragrafı oku. Eksik kelimenin türünü belirle: isim, fiil, sıfat veya bağlaç. Sayı, zaman ve ekleri kontrol et. Yanlışını “kelimeyi bilmiyordum”, “biçimi yanlıştı” veya “yazımı karıştırdım” diye kendin adlandır. Yeni kelime için bir kelime ailesi ve kısa örnek cümle yaz.'],
   ['Read in Daily Life','İlk okumada yazar, alıcı, amaç ve yapılacak işi bul. Sonra saat, tarih, except / only / until gibi koşulları işaretle. Soruyu kendi sözcüklerinle yanıtlamadan seçeneklere bağlanma. Benzer kelimeleri tekrarlayan ama koşulu bozan şıkları ele.'],
   ['Read an Academic Passage','Her paragrafın görevini tek cümleyle özetle. Ana fikir bütün metni kapsamalı; yalnızca bir örneği anlatmamalı. Çıkarım için metinden küçük bir adım at; may / can ifadesini always / must düzeyine büyüten seçeneğe dikkat et. Kelime sorusunda seçeneği aynı cümleye yerleştir.'],
   ['Tekrarı aralıklı yap','Yanlışın açıklamasını okuduktan sonra kapat ve gerekçeyi kendin söyle. Ertesi gün, yaklaşık 3 gün ve 1 hafta sonra yeniden dene. Bunlar uygulanabilir başlangıç aralıklarıdır; bilimsel olarak herkes için tek doğru takvim değildir. Sonra aynı beceriyi farklı bir metinde kullan.']
  ].map(([title,text])=>'<section class="panel source-card"><h3 lang="en">'+title+'</h3><p>'+text+'</p></section>').join('')+'</div><section class="panel method"><h3>Doğruluk kadar şunu da izle</h3><p>Yeni bir metindeki ilk denemeni ve tekrar denemelerini ayrı değerlendir. Hızlanmak için doğruluğundan vazgeçme; önce kendi hızında kanıt bul, ardından süreli set çöz. Tam Reading testini her gün üst üste bitirmek yerine aralara hata incelemesi ve yeni metinlerde hedefli çalışma koy.</p><p>Hatırlayarak cevaplama, geri bildirim ve zaman aralığı bırakma önerileri için: <a target="_blank" rel="noopener noreferrer" href="https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/retrievalpractice/index.html">CMU · Retrieval practice</a> ve <a target="_blank" rel="noopener noreferrer" href="https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/spacedopractice/index.html">CMU · Spaced practice</a>.</p></section>';
 }
 function progress(){
  return '<section class="panel wide-panel history-list"><div class="section-head"><h2>Anlama sorularında gelişim</h2><a class="text-link" href="#reading-review">Tekrar listem</a></div><div class="reading-metrics">'+['daily-life','academic'].map(t=>{const a=data().attempts.filter(a=>find(a.passageId)?.task===t),f=firstAttempts(t),n=f.reduce((n,a)=>n+a.total,0),c=f.reduce((n,a)=>n+a.correct,0);return '<div><h3 lang="en">'+taskNames[t]+'</h3><p>'+(n?'%'+pct(c,n):'—')+' ilk deneme doğruluğu · '+f.length+' yeni metin · '+a.length+' toplam deneme</p></div>';}).join('')+'</div>'+data().attempts.slice().reverse().slice(0,30).map(a=>'<div class="history-row"><div><a class="text-link" href="#read-result/'+a.id+'" lang="en">'+esc(find(a.passageId)?.title||a.passageId)+'</a><small>'+date(a.date)+' · '+time(a.seconds)+' · '+(a.mode==='timed'?'Süreli':'Kendi hızında')+'</small></div><strong>'+a.correct+'<small style="display:inline"> / '+a.total+'</small></strong></div>').join('')+'<p class="footnote">İlk deneme metriği her metnin ilk kaydını kullanır. Tekrarlardaki artış ayrı geçmişte görünür. Resmî seviye veya TOEFL puanı ölçmez.</p></section>';
 }
 function settings(){
  return '<section class="panel method"><h3>Diğer Reading soru havuzları</h3><p>Günlük yaşam ve akademik metinleri, dört seçenek, metinde bulunan kanıt ve her seçenek için açıklamayla genişletebilirsin. İndirilen dosya örnek şemadır. Mevcut kimlikler ve çalışmalar korunur.</p><div class="actions-row"><button class="btn secondary" data-r-action="export-bank">'+icon('download')+' Anlama havuzunu indir</button><label class="btn secondary upload-btn" for="mc-bank-input">'+icon('upload')+' Anlama metni ekle</label><input id="mc-bank-input" class="file-input" type="file" accept=".json,application/json"></div><p class="footnote">Yedekleme düğmesi artık tüm Reading çalışmalarını içerir. Soru havuzu dosyası bir model eğitimi değildir.</p></section>';
 }
 function merge(incoming){
  if(!incoming)return;const d=data(),known=new Set(all().map(s=>s.id)),extra=incoming.custom.filter(s=>!known.has(s.id));
  if(d.custom.length+extra.length>300)throw Error('Reading ek metin sınırı 300.');
  d.custom.push(...extra);const ids=new Set(d.attempts.map(a=>a.id));d.attempts.push(...incoming.attempts.filter(a=>!ids.has(a.id)&&find(a.passageId)));d.attempts.sort((a,b)=>a.date-b.date);
  for(const [id,v]of Object.entries(incoming.drafts))if(!d.drafts[id]&&find(id))d.drafts[id]=v;
  for(const [key,m]of Object.entries(incoming.mistakes))if(!d.mistakes[key]||d.mistakes[key].last<m.last)d.mistakes[key]=m;
  d.bookmarks=[...new Set([...d.bookmarks,...incoming.bookmarks])].filter(id=>find(id));
  for(const [key,m]of Object.entries(d.mistakes)){const a=d.attempts.filter(a=>a.passageId===m.passageId&&a.date>m.last).at(-1);if(a&&gradeReading(find(m.passageId),a.answers)[m.index]&&!a.unsure[m.index])delete d.mistakes[key];}
 }
 function afterRender(route){
  if($('#reading-library-list'))list();
  if(route.startsWith('read/')&&current&&$('#mc-time')){question();const update=()=>{if(!current||!$('#mc-time'))return;const left=current.d.mode==='timed'?limit(current.s)-elapsed(current.d):elapsed(current.d);$('#mc-time').textContent=time(left);if(current.d.mode==='timed'&&left<=0)finish(true);};update();clock=setInterval(update,500);}
 }
 function render(route){
  clearInterval(clock);current=null;
  if(route==='reading')return hub();if(route==='reading/daily-life')return library('daily-life');if(route==='reading/academic')return library('academic');
  if(route.startsWith('read/'))return exercise(route.split('/')[1]);if(route.startsWith('read-result/'))return result(route.split('/')[1]);
  if(route==='reading-review')return review();if(route==='reading-plan')return plan();return null;
 }
 function expired(){if(current&&current.d.mode==='timed'&&elapsed(current.d)>=limit(current.s)){finish(true);return true;}return false;}
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.rStart)start(b.dataset.rStart);
  else if(b.dataset.rRetry)start(b.dataset.rRetry,true);
  else if(b.dataset.rChoose){const next=choose(b.dataset.rChoose);if(next)start(next.id);}
  else if(b.dataset.rBookmark){const id=b.dataset.rBookmark;data().bookmarks=data().bookmarks.includes(id)?data().bookmarks.filter(v=>v!==id):[...data().bookmarks,id];persist();list();}
  else if(b.dataset.rFilter){taskFilter=b.dataset.rFilter;go(location.hash.slice(1));}
  else if(b.dataset.rQuestion!==undefined&&current){current.d.cursor=+b.dataset.rQuestion;persist();question();}
  else if(b.dataset.rNav&&current){current.d.cursor=Math.max(0,Math.min(current.s.questions.length-1,current.d.cursor+(+b.dataset.rNav)));persist();question();}
  else if(b.dataset.rMode&&current){if(current.d.answers.some(a=>a!==-1)){toast('Modu ilk cevabı seçmeden önce değiştir.');return;}current.d.mode=b.dataset.rMode;current.d.started=Date.now();persist();go(location.hash.slice(1));}
  
  else if(b.dataset.rAction==='export-bank')download('wordwise-reading-anlama.json',{version:1,description:'Özgün anlama alıştırmaları; model eğitimi yapılmadı.',sets:[...rawReadingSets.filter(isActiveReadingSet),...data().custom]});
 });
 document.addEventListener('change',async e=>{
 if(e.target.id==='reading-completion'){readingCompletion=e.target.value;list();return;}
  if(current&&e.target.name==='reading-answer'){if(expired())return;current.d.answers[current.d.cursor]=+e.target.value;persist();document.querySelectorAll('.mc-choice').forEach(label=>label.classList.toggle('selected',label.querySelector('input').checked));status();}
  if(current&&e.target.id==='mc-unsure'){if(expired())return;current.d.unsure[current.d.cursor]=e.target.checked;persist();}
  if(e.target.id==='mc-bank-input'){const input=e.target,file=input.files[0];if(!file)return;try{if(file.size>5*1024*1024)throw Error('En fazla 5 MB.');const raw=JSON.parse(await file.text());if(!Array.isArray(raw.sets)||raw.sets.length>300)throw Error('En fazla 300 metin gerekli.');raw.sets.forEach(validateSet);const ids=new Set(all().map(s=>s.id)),extra=[];for(const s of raw.sets)if(!ids.has(s.id)){ids.add(s.id);extra.push(s);}if(data().custom.length+extra.length>300)throw Error('En fazla 300 ek metin.');data().custom.push(...extra);persist();toast(extra.length+' metin eklendi.');}catch(error){toast('İçe aktarılamadı: '+error.message);}finally{input.value='';}}
 });
 document.addEventListener('input',e=>{if(e.target.id==='reading-search'){search=e.target.value;list();}});
 document.addEventListener('submit',e=>{if(e.target.id==='reading-form'){e.preventDefault();finish(expired());}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)expired();});
 return {render,afterRender,progress,settings,merge,all,find,stimulus,choose};
}

