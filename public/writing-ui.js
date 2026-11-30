import {restoreDiscussionAttempts} from './writing-discussion-history.js';
import {writingRevisionPanel} from './writing-revision.js';
import {writingWordCount as wordCount} from './writing-text.js';
import {writingGuide,writingReview} from './writing-coach.js';
import {eligible} from './learning-core.js';
import {sentenceParts,sentenceText,gradeSentence,sentenceChipText,writeSentenceSlot,firstEmptySentenceSlot} from './sentence-layout.js';
export {sentenceText,gradeSentence} from './sentence-layout.js';
import {matchesCompletion,completionFilter} from './completion-filter.js';
import {writingIndicator,bandLabel,writingScoreMethod,writingTaskScoreMethod,weightedWritingTestScore,weightedWritingMethod} from './writing-score.js';
import {writingPractice,writingTests,writingSources,WRITING_RULES,sentenceSets,legacyWritingSentences,availableEmailPractice,removedEmailTaskId,practiceSentenceScore,sentenceMarkedCorrect,writingSentenceItems,findSentenceSet,findWritingTest,findWritingPractice} from './writing-data.js';
export const emptyWriting=()=>({drafts:{},attempts:[]});
export function validateWriting(v){
 if(v===undefined)return emptyWriting();if(!v||typeof v.drafts!=='object'||!v.drafts||!Array.isArray(v.attempts))throw Error('Writing yedeği geçersiz.');
 const check=d=>{if(!d||typeof d.id!=='string'||!['test','sentence','sentence-set','email','discussion'].includes(d.kind)||typeof d.taskId!=='string'||!Number.isFinite(d.started)||!d.answers||typeof d.answers!=='object')throw Error('Writing oturumu geçersiz.');for(const [key,a]of Object.entries(d.answers)){if(key==='email'||key==='discussion'){if(typeof a!=='string'||a.length>20000)throw Error('Writing yanıtı geçersiz.');}else if(!Array.isArray(a)||a.length>30||a.some(n=>n!==null&&(!Number.isInteger(n)||n<0||n>30)))throw Error('Cümle yanıtı geçersiz.');}if((d.kind==='test'||d.kind==='sentence-set')&&(![0,1,2].includes(d.stage)||!Number.isFinite(d.stageStarted)))throw Error('Writing test aşaması geçersiz.');};
 Object.values(v.drafts).forEach(check);for(const [id,draft] of Object.entries(v.drafts)){if(draft.kind==='email'&&draft.taskId===removedEmailTaskId)delete v.drafts[id];}v.attempts.forEach(a=>{check(a);if(!Number.isFinite(a.date))throw Error('Writing sonuç tarihi geçersiz.');if(['test','sentence','sentence-set'].includes(a.kind)){const total=writingSentenceItems(a.kind,a.taskId,a.sentenceRevision||1).length;if(!total)throw Error('Cümle görevi bulunamadı.');if(!Number.isInteger(a.sentenceScore)||a.sentenceScore<0||a.sentenceScore>total)throw Error('Cümle sonucu geçersiz.');}for(const result of Object.values(a.evaluations||{})){if(!result||!Number.isInteger(result.score)||result.score<0||result.score>5||['rationale','taskAchievement','organization','language','revisedAnswer'].some(k=>typeof result[k]!=='string')||['strengths','improvements'].some(k=>!Array.isArray(result[k])||result[k].some(x=>typeof x!=='string'))||!Array.isArray(result.corrections)||result.corrections.some(c=>!c||['original','improved','reason'].some(k=>typeof c[k]!=='string')))throw Error('Writing değerlendirmesi geçersiz.');}});return v;
}
const lookup=(kind,id,revision)=>kind==='sentence-set'?findSentenceSet(id,revision):kind==='test'?findWritingTest(id,revision??4):kind==='sentence'?[...writingPractice.sentences,...legacyWritingSentences].find(t=>t.id===id):findWritingPractice(kind,id);
const shuffled=item=>{const a=item.chunks.map((_,i)=>i);let seed=[...item.id].reduce((n,c)=>n+c.charCodeAt(0),37);for(let i=a.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]];}if(a.length>1&&a.every((v,i)=>v===i))a.push(a.shift());return a;};
const taskNames={sentence:'Build a Sentence',email:'Write an Email',discussion:'Write for an Academic Discussion','sentence-set':'Build a Sentence'};
export function createWriting(ctx){
 const {getState,persist,go,esc,icon,time,toast,download,flush}=ctx;let active=null,sentenceDrag=null,timer=null,pollTimer=null,pollBusy=false,discussionHistoryBusy=false,writingCompletion='all',testCompletion='all';
 const submitting=new Set();
 const data=()=>getState().writing;const $=s=>document.querySelector(s);
 const stageType=d=>d.kind==='sentence-set'?'sentence':d.kind==='test'?['sentence','email','discussion'][d.stage]:d.kind;
 const seconds=[WRITING_RULES.sentenceSeconds,WRITING_RULES.emailSeconds,WRITING_RULES.discussionSeconds];
 const timed=d=>['test','sentence-set'].includes(d.kind)||d.timed===true;
 const remain=d=>Math.ceil((d.stageStarted+(d.kind==='email'?WRITING_RULES.emailSeconds:d.kind==='discussion'?WRITING_RULES.discussionSeconds:seconds[d.stage])*1000-Date.now())/1000);
 const sessionTask=d=>lookup(d.kind,d.taskId,d.sentenceRevision||1);
 const selectedTask=d=>{const t=sessionTask(d);return d.kind==='test'?stageType(d)==='sentence'?t.sentences:t[stageType(d)]:d.kind==='sentence'?[t]:d.kind==='sentence-set'?t.items:t;};
 const practiceAvailable=(kind,id)=>kind==='sentence-set'?sentenceSets.some(t=>t.id===id):kind==='sentence'?writingPractice.sentences.some(t=>t.id===id):kind==='email'?id!==removedEmailTaskId&&(writingPractice.email.some(t=>t.id===id)||data().attempts.some(a=>a.kind==='email'&&a.taskId===id)&&!!findWritingPractice('email',id)):kind==='discussion'?writingPractice.discussion.some(t=>t.id===id):kind==='test'?writingTests.some(t=>t.id===id):true;
 function emailLibrary(){
  const catalog=availableEmailPractice(data().attempts),pool=catalog.filter(t=>eligible(getState(),t.id));
  return '<a class="btn ghost" href="#writing">Writing</a><div class="page-heading"><h1 lang="en">Write an Email</h1><p class="subtext">'+pool.length+' özgün görev · Her görev 7 dakika. Konuyu görmeden bir numara seç. Bağlam ve üç istek, süre başladığında açılır.</p></div>'+writingGuide('email')+'<div class="completion-toolbar">'+completionFilter(writingCompletion,'writing-completion')+'</div><div class="email-blind-choices">'+(pool.filter(t=>matchesCompletion(writingCompletion,data().attempts.some(a=>a.taskId===t.id))).map(t=>{
   const n=catalog.indexOf(t)+1,done=data().attempts.some(a=>a.taskId===t.id);
   return '<div class="panel email-blind-choice"><button class="btn" aria-label="Email '+n+'" data-w-kind="email" data-w-start="'+t.id+'">'+n+'</button><small>'+(done?'✓ Tamamlandı':data().drafts['practice-'+t.id]?'Devam ediyor':'')+'</small></div>';
  }).join('')||'<p class="panel">Bu durumda bir görev yok.</p>')+'</div>'+history(data().attempts.filter(a=>a.kind==='email'));
 }
 function discussionLibrary(){
  const pool=writingPractice.discussion.filter(t=>eligible(getState(),t.id));
  const attempts=data().attempts.filter(a=>a.kind==='discussion');
  const latest=new Map(attempts.map(a=>[a.taskId,a]));
  const activeIds=new Set(pool.map(t=>t.id));
  const archived=writingCompletion==='completed'?[...latest.keys()].filter(id=>!activeIds.has(id)).map(id=>findWritingPractice('discussion',id)).filter(Boolean):[];
  const cards=[...pool,...archived].filter(t=>matchesCompletion(writingCompletion,latest.has(t.id))).map(t=>{
   const a=latest.get(t.id),active=activeIds.has(t.id),score=a?.evaluations?.discussion?.score;
   const status=Number.isInteger(score)?'✓ Tamamlandı · '+score+'/5':a?'✓ Gönderildi · '+(a.jobs?.discussion?.error?'değerlendirme bekliyor':'puan hazırlanıyor'):'Henüz tamamlanmadı';
   return '<article class="panel test-card"><div><h2 lang="en">'+esc(t.title)+'</h2>'+(active?'<p lang="en">'+esc(t.question)+'</p>':'<p>Önceki görev</p>')+'<p class="status-line">'+status+'</p><div class="actions-row">'+(active?'<button class="btn small" data-w-start="'+t.id+'" data-w-kind="discussion">'+(data().drafts['practice-'+t.id]?'Devam et':'Çalışmaya başla')+'</button>':'')+(a?'<a class="btn secondary small" href="#write-result/'+esc(a.id)+'">Sonucu gör</a>':'')+'</div></div></article>';
  }).join('');
  return '<a class="btn ghost" href="#writing">Writing’e dön</a><div class="page-heading"><h1 lang="en">'+taskNames.discussion+'</h1><p class="subtext">'+pool.length+' özgün görev · Her görev 10 dakika.</p></div>'+writingGuide('discussion')+'<div class="completion-toolbar">'+completionFilter(writingCompletion,'writing-completion')+'</div><div class="test-catalog">'+(cards||'<p class="panel completion-empty" role="status">Bu durumda bir görev yok.</p>')+'</div>'+history(attempts);
 }
 function begin(kind,id){if(!practiceAvailable(kind,id))return;const task=lookup(kind,id);if(!task||!eligible(getState(),id))return;const key=kind==='test'?id+'-v'+task.sentenceRevision:'practice-'+id;let d=data().drafts[key];if(!d){d={id:key,kind,taskId:id,...(kind==='test'?{sentenceRevision:task.sentenceRevision}:kind==='sentence-set'&&task.contentVersion===2?{sentenceRevision:2}:{}),timed:['email','discussion'].includes(kind),started:Date.now(),stageStarted:Date.now(),stage:0,cursor:0,answers:{email:'',discussion:''}};data().drafts[key]=d;persist();}go('write/'+key);}
 function catalog(){const attempts=data().attempts;return '<div class="page-heading"><div class="eyebrow">'+icon('pen')+' Writing · 2026</div><h1>Fikrini yaz. Nedenini öğren.</h1><p class="subtext">Build sentences, write emails and join academic discussions. Practice one task or take a full Writing test.</p><div class="actions-row"><a class="btn" href="#writing-tests">20 Writing tests '+icon('arrow')+'</a><a class="btn secondary" href="#writing-sources">Sources and scoring</a></div></div><div class="notice local-notice"><strong>Bilgisayarındaki çalışma alanı</strong><p>Your work is saved on this computer. Requesting AI feedback sends the task and your answer to OpenAI through your own Codex login. Email and discussion responses receive an estimated task score of 0–5. Sentence practice and full tests also show an app-defined 1–6 indicator without ETS or CEFR calibration.</p><p id="writing-connection" role="status">Codex bağlantısı kontrol ediliyor…</p></div><div class="reading-task-grid">'+[['sentence',sentenceSets],['email',availableEmailPractice(attempts)],['discussion',writingPractice.discussion]].map(([kind,pool])=>'<section class="panel reading-task-card"><span class="level">'+pool.length+' özgün alıştırma</span><h2 lang="en">'+taskNames[kind]+'</h2><p>'+(kind==='sentence'?(pool.length?'Arrange ten sentences in six minutes, then review the answers.':'Eski pratikler kaldırıldı. Yeni dengeli pilot henüz eklenmedi; Writing testleri kullanılabilir.'):kind==='email'?'Address each request and choose a tone that fits your reader.':'Support your position and get feedback on your explanation, examples and language.')+'</p><a class="btn secondary" href="#writing/'+kind+'">Open exercises</a></section>').join('')+'</div>'+writingScoreMethod()+history(attempts);}
 function library(kind){
  if(kind==='email')return emailLibrary();
  if(kind==='discussion')return discussionLibrary();
  if(kind!=='sentence')return catalog();
  const attempts=data().attempts.filter(a=>a.kind==='sentence'||a.kind==='sentence-set');
  const latest=new Map();
  for(const a of attempts){
   if(!latest.has(a.taskId)||latest.get(a.taskId).date<=a.date)latest.set(a.taskId,a);
  }
  const pool=sentenceSets.filter(set=>eligible(getState(),set.id)).sort((a,b)=>
   Number(b.id.startsWith('writing-sentence-expansion-'))-Number(a.id.startsWith('writing-sentence-expansion-')));
  const activeIds=new Set(pool.map(set=>set.id));
  const cards=pool.filter(set=>matchesCompletion(writingCompletion,latest.has(set.id))).map((set,index)=>{
   const last=latest.get(set.id),draft=data().drafts['practice-'+set.id];
   const number=set.id.startsWith('writing-sentence-balanced-')?Number(set.id.slice(-3)):pool.indexOf(set)+1;
   return '<article class="panel test-card"><span class="test-number">'+String(number).padStart(2,'0')+'</span><div>'+
    (set.practiceLevel?'<span class="level">'+esc(set.practiceLevel)+'</span>':'')+
    '<h2 lang="en">'+esc(set.title||'Sentence Practice '+(index+1))+'</h2><p>10 soru · 6 dakika</p>'+
    '<p class="status-line">'+(last?'✓ Tamamlandı':draft?'Devam ediyor':'Henüz tamamlanmadı')+'</p>'+
    '<div class="actions-row"><button class="btn small" data-w-start="'+set.id+'" data-w-kind="sentence-set">'+(draft?'Devam et':'Çalışmaya başla')+'</button>'+
    (last?'<a class="btn secondary small" href="#write-result/'+esc(last.id)+'">Sonucu gör</a>':'')+'</div></div></article>';
  }).join('');
  const archivedDone=attempts.filter(a=>!activeIds.has(a.taskId));
  const results=writingCompletion==='completed'?archivedDone:attempts;
  return '<a class="btn ghost" href="#writing">'+icon('back')+' Writing</a><div class="page-heading"><h1 lang="en">Build a Sentence</h1>'+
   '<p class="subtext">'+pool.length+' aktif set · '+pool.filter(set=>latest.has(set.id)).length+' tamamlandı</p></div>'+
   '<div class="completion-toolbar">'+completionFilter(writingCompletion,'writing-completion')+'</div>'+
   '<div class="test-catalog">'+(cards||(writingCompletion==='completed'&&archivedDone.length?'':'<p class="panel completion-empty" role="status">Bu durumda bir set yok.</p>'))+'</div>'+
   (writingCompletion==='uncompleted'||!results.length?'':history(results));
 }
 function tests(){
  const attempts=data().attempts.filter(a=>a.kind==='test');
  return '<a class="btn ghost" href="#writing">'+icon('back')+' Writing</a><div class="page-heading"><div class="eyebrow">Writing test modu</div><h1>'+writingTests.filter(t=>eligible(getState(),t.id)).length+' mevcut deneme. Üç görev, 23 dakika.</h1><p class="subtext">10 cümle → 1 e-posta → 1 akademik tartışma. 6 + 7 + 10 dakika. Bir sonraki göreve geçince önceki görev kilitlenir. Süre sekme kapalıyken de işler.</p></div><div class="notice">Özgün çalışma denemeleri. 6 dakikalık cümle süresi, 23 dakikalık toplamdan e-posta ve tartışma sürelerinin çıkarılmasıyla kullanılan simülasyon payıdır. Her doğru cümle 1 puan. Email ve Academic Discussion görev puanları ikiyle çarpılır. 30 üzerinden toplam ETS Writing karşılaştırma tablosuyla 1–6 çalışma tahminine çevrilir.</div><div class="completion-toolbar">'+completionFilter(testCompletion,'writing-test-completion')+'</div><div class="test-catalog">'+(writingTests.filter(t=>eligible(getState(),t.id)).filter(t=>matchesCompletion(testCompletion,data().attempts.some(a=>a.kind==='test'&&a.taskId===t.id))).map(t=>{const aa=data().attempts.filter(a=>a.kind==='test'&&a.taskId===t.id);return '<article class="panel test-card"><span class="test-number">'+t.id.slice(-2)+'</span><div><h2 lang="en">'+esc(t.title)+'</h2><p lang="en">'+esc(t.topic)+'</p><p class="status-line">10 + 1 + 1 görev · 23 dakika'+(aa.length?' · '+aa.length+' deneme':'')+'</p>'+'<p class="status-line">'+(aa.length?'✓ Tamamlandı':'Henüz tamamlanmadı')+'</p>'+(aa.length?'<a class="btn secondary small" href="#write-result/'+esc(aa.at(-1).id)+'">Sonucu gör</a>':'')+'<button class="btn small" data-w-start="'+t.id+'" data-w-kind="test">'+(data().drafts[t.id+'-v'+t.sentenceRevision]?'Devam et · süre işliyor':'Denemeyi başlat')+'</button>'+'</div></article>';}).join('')||(testCompletion==='completed'&&attempts.length?'':'<p class="panel completion-empty" role="status">Bu durumda bir kayıt yok. Diğer kayıtları görmek için Durum filtresini değiştirebilirsin.</p>'))+'</div>'+weightedWritingMethod()+(testCompletion==='uncompleted'?'':history(attempts));}
 function history(attempts){return '<section class="panel wide-panel history-list"><h2>Writing geçmişin</h2>'+(attempts.length?attempts.slice().reverse().map(a=>'<div class="history-row"><div><a class="text-link" href="#write-result/'+a.id+'">'+esc(a.kind==='test'?(sessionTask(a)?.title||'Writing Test')+(writingTests.some(t=>t.id===a.taskId)?'':' · önceki sürüm'):(a.kind==='sentence-set'?lookup(a.kind,a.taskId)?.title||taskNames[a.kind]:(a.kind==='discussion'?lookup('discussion',a.taskId)?.title||taskNames.discussion:taskNames[a.kind])))+'</a><small>'+new Date(a.date).toLocaleString('tr-TR')+'</small></div><span>'+(['sentence','sentence-set'].includes(a.kind)?practiceSentenceScore(a)+'/'+writingSentenceItems(a.kind,a.taskId,a.sentenceRevision||1).length:a.kind==='test'?a.sentenceScore+'/10 cümle':Number.isInteger(a.evaluations?.[a.kind]?.score)?a.evaluations[a.kind].score+'/5':'Değerlendirme bekleniyor')+'</span></div>').join(''):'<p>Henüz tamamlanmış Writing çalışması yok.</p>')+'</section>';}
 function stimulus(type,t){if(type==='email')return '<section class="panel writing-stimulus"><span class="eyebrow">Write an Email</span><h2 lang="en">'+esc(t.title)+'</h2><p lang="en">'+esc(t.scenario)+'</p><div class="email-address" lang="en"><strong>To:</strong> '+esc(t.recipient)+'<br><strong>Subject:</strong> '+esc(t.subject)+'</div><p lang="en"><strong>In your email, do the following:</strong></p><ul lang="en">'+t.requirements.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul></section>';
  return '<section class="panel writing-stimulus"><span class="eyebrow">Write for an Academic Discussion</span><h2 lang="en">'+esc(t.title)+'</h2><div class="professor-post" lang="en"><strong>'+esc(t.professor)+'</strong><p>'+esc(t.question)+'</p></div>'+t.posts.map(p=>'<div class="student-post" lang="en"><strong>'+esc(p.name)+'</strong><p>'+esc(p.text)+'</p></div>').join('')+'<p class="task-instruction" lang="en">Contribute to the discussion. State and support your opinion in your own words. An effective response will contain at least 100 words.</p></section>';}
 function exercise(id){active=null;const d=data().drafts[id];if(d&&!practiceAvailable(d.kind,d.taskId))return '<p class="panel">Bu görev arşivde. Taslak yanıtların korunuyor. <a href="#'+(d.kind==='test'?'writing-tests':'writing/'+(d.kind==='sentence-set'?'sentence':d.kind))+'">Kataloğa dön</a></p>';if(!d||!lookup(d.kind,d.taskId))return '<p>Writing taslağı bulunamadı. <a href="#writing">Writing’e dön</a></p>';active=d;
  const type=stageType(d),t=selectedTask(d),items=type==='sentence'?t:null,item=items?.[Math.min(d.cursor||0,items.length-1)];let main;
  if(type==='sentence'){const order=d.answers[item.id]||[];main='<section class="panel writing-stimulus"><p class="eyebrow">Question '+((d.cursor||0)+1)+' / '+items.length+'</p>'+(item.difficulty?'<p class="status-line">'+(item.difficulty<=3?'Başlangıç':item.difficulty<=7?'Orta':'İleri')+' düzey soru</p>':'')+'<h2 lang="en">'+esc(item.context)+'</h2><p class="task-instruction">Öbekleri cümle alanına sürükleyip bırak. Bir öbeği istediğin boşluğa bırakabilirsin. Yerini değiştirmek için cümle içinde, geri almak için havuza sürükle. Bazı sorularda bir veya daha fazla öbek kullanılmaz.</p><div class="sentence-answer" data-w-drop="answer" aria-label="Kurduğun cümle">'+sentenceParts(item,order).map(p=>p.fixed?'<span lang="en" class="sentence-fixed">'+esc(p.text)+'</span>':p.empty?'<span class="word-chip sentence-slot" data-w-slot="'+p.position+'" aria-label="Doldurulacak yer">____</span>':'<button class="word-chip selected" draggable="true" lang="en" data-w-slot="'+p.position+'" data-w-remove="'+p.position+'">'+esc(sentenceChipText(p.text))+'</button>').join('')+'</div><div class="sentence-bank" data-w-drop="bank" aria-label="Kullanılabilir kelime ve öbekler">'+shuffled(item).map(idx=>'<button class="word-chip" lang="en" data-w-chunk="'+idx+'" '+(order.includes(idx)?'disabled':'draggable="true"')+'>'+esc(sentenceChipText(item.chunks[idx]))+'</button>').join('')+'</div><div class="actions-row"><button class="btn secondary small" data-w-action="clear">Cümleyi temizle</button>'+(items.length>1?'<button class="btn secondary small" data-w-page="-1" '+(!d.cursor?'disabled':'')+'>Önceki</button><button class="btn secondary small" data-w-page="1" '+(d.cursor>=items.length-1?'disabled':'')+'>Sonraki</button>':'')+'</div></section>';}
  else main='<div class="writing-workspace">'+stimulus(type,t)+'<section class="panel writing-editor"><label for="writing-answer"><strong>Your response</strong></label><p class="task-instruction">Yazarken kaydedilir. Gönderince Codex değerlendirmesi başlar; önceki cevabın korunur.</p><textarea id="writing-answer" lang="en" spellcheck="false" autocomplete="off" maxlength="20000" placeholder="Write your response here…">'+esc(d.answers[type]||'')+'</textarea><div class="editor-meta"><span id="writing-words">'+wordCount(d.answers[type])+' kelime</span><span>Yazım denetimi kapalı</span></div><p class="footnote">Gönderdiğinde soru ve yanıtın değerlendirme için mevcut Codex hesabınla OpenAI’ye iletilir.</p></section></div>';
  return '<a class="btn ghost" href="#writing">'+icon('back')+' Writing’e dön · taslak korunur</a><div class="test-top"><div><div class="eyebrow">'+(d.kind==='test'?esc(lookup('test',d.taskId).title):(timed(d)?'Süreli Writing alıştırması':'Önceki süresiz taslak'))+'</div><h1 lang="en">'+taskNames[type]+'</h1></div>'+(timed(d)?'<div id="writing-clock" class="test-clock" role="timer">'+time(remain(d))+'</div>':'')+'</div>'+main+'<div class="writing-submit"><button class="btn" data-w-action="finish">'+(d.kind==='test'&&d.stage<2?'Görevi bitir ve sonraki göreve geç':'Gönder ve değerlendir')+' '+icon('arrow')+'</button><p>'+(d.kind==='test'?'Geçince bu göreve dönemezsin. Açıklamalar testin sonunda açılır.':''+(d.kind==='sentence-set'?'10 soru yerel anahtarla puanlanır. Somut yanlışlarını Hata defterim sayfasında AI ile ayrıca inceletebilirsin.':'Yazılı görevlerin değerlendirilmesi biraz sürebilir; sonuç sayfasını kapatıp sonra dönebilirsin.')+'')+'</p></div><div id="writing-confirm"></div>';
 }
 function advance(auto=false){if(!active)return;const d=active;if(d.kind==='test'&&d.stage<2){const deadline=d.stageStarted+seconds[d.stage]*1000;d.stage++;d.stageStarted=auto?deadline:Date.now();d.cursor=0;persist();if(remain(d)<=0){advance(true);return;}go('write/'+d.id);return;}complete(auto);}
 function complete(auto=false){const d=active;if(!d)return;const task=sessionTask(d),items=d.kind==='test'?task.sentences:writingSentenceItems(d.kind,d.taskId,d.sentenceRevision||1);
  const a={...structuredClone(d),id:crypto.randomUUID(),date:Date.now(),expired:auto,sentenceScore:items.filter(s=>gradeSentence(s,d.answers[s.id]||[])).length,evaluations:{},jobs:{}};data().attempts.push(a);delete data().drafts[d.id];active=null;persist();go('write-result/'+a.id);void flush?.();void evaluate(a);}
 async function evaluate(a,only=null){const types=a.kind==='test'?['email','discussion']:['sentence','sentence-set'].includes(a.kind)?[]:[a.kind];for(const type of types){if(only&&only!==type)continue;const submission=a.id+':'+type;if(submitting.has(submission)||a.evaluations[type]||a.jobs[type]?.id&&!a.jobs[type].error)continue;const task=a.kind==='test'?sessionTask(a)[type]:lookup(type,a.taskId);const requestId=a.jobs[type]?.requestId||crypto.randomUUID();a.jobs[type]={pending:true,requestId};submitting.add(submission);persist();try{const r=await fetch('/api/evaluate',{method:'POST',headers:{'Content-Type':'application/json','X-Wordwise-Local':'1'},body:JSON.stringify({taskId:task.id,type,text:a.answers[type]||'',requestId,...(a.kind==='discussion'?{attemptId:a.id}:{})})});const v=await r.json();if(!r.ok)throw Error(v.error);a.jobs[type]={id:v.id,status:v.status,requestId:a.jobs[type].requestId};}catch(e){a.jobs[type]={requestId,error:e.message||'Değerlendirme başlatılamadı.'};}finally{submitting.delete(submission);}persist();void flush?.();if(location.hash==='#write-result/'+a.id)go('write-result/'+a.id);} }
 function feedback(a,type){const v=a.evaluations?.[type],job=a.jobs?.[type],task=a.kind==='test'?sessionTask(a)[type]:lookup(type,a.taskId);if(!v)return '<section class="panel writing-feedback"><h2 lang="en">'+taskNames[type]+'</h2><p role="status">'+esc(job?.error||'Codex yanıtı değerlendiriyor. Bu sayfadan ayrılıp daha sonra dönebilirsin.')+'</p>'+(job?.error||!job?.id?'<button class="btn secondary" data-w-evaluate="'+type+'" data-w-attempt="'+a.id+'">Değerlendirmeyi yeniden dene</button>':'<span class="pill">'+esc(job.status||'Sıraya alınıyor')+'</span>')+'</section>';
  return '<section class="panel writing-feedback"><div class="review-heading"><h2 lang="en">'+taskNames[type]+'</h2><div class="result-score" style="font-size:42px">'+v.score+'<small> / 5</small></div></div><span class="level">Tahmini görev puanı: '+v.score+'/5</span><p class="status-line">Yanıtın: '+wordCount(a.answers[type])+' kelime · '+(type==='discussion'?(wordCount(a.answers[type])>=100?'ETS’nin 100+ kelimelik etkili yanıt yönergesi karşılanıyor.':'ETS’nin etkili yanıt için belirttiği 100 kelimenin altında.'):(wordCount(a.answers[type])>=100?'100+ kelimelik çalışma hedefin karşılanıyor.':'100+ kelimelik çalışma hedefinin altında.'))+(type==='email'?' Email için ETS’nin belirttiği 100 kelimelik alt sınır yoktur.':'')+'</p><p>'+esc(v.rationale)+'</p>'+(v.evidenceWarning?'<p class="notice" role="status">'+esc(v.evidenceWarning)+'</p>':'')+'<p class="status-line">'+esc(v.model||'Codex')+' · ekonomik değerlendirme'+(v.usage?' · '+Number(v.usage.input_tokens||0)+' girdi / '+Number(v.usage.output_tokens||0)+' çıktı tokenı':'')+'</p><div class="writing-feedback-grid">'+[['Görevi karşılama',v.taskAchievement],['Düzen ve bağlantı',v.organization],['Dil ve kelime kullanımı',v.language]].map(([t,s])=>'<div><h3>'+t+'</h3><p>'+esc(s)+'</p></div>').join('')+'</div><div class="word-comparison"><div><h3>Güçlü yanların</h3><ul>'+v.strengths.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div><div><h3>Bir sonraki denemede</h3><ul>'+v.improvements.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div></div>'+writingRevisionPanel(v,a.answers[type]||'',esc)+'<h3>Metnindeki düzeltmeler ('+v.corrections.length+')</h3><p>Hata düzeltmeleri, isteğe bağlı üslup önerileri ve içerik geliştirmeleri ayrı etiketlenir. Bunlar puan kesintisi listesi değildir.</p>'+(v.corrections.length?v.corrections.map(c=>'<article class="writing-correction"><span class="level">'+esc(c.category==='style'?'Üslup · isteğe bağlı':c.category==='development'?'İçerik geliştirme':'Hata düzeltmesi')+'</span><p lang="en"><del>'+esc(c.original)+'</del></p><p lang="en"><ins>'+esc(c.improved)+'</ins></p><p>'+esc(c.reason)+'</p></article>').join(''):'<p>Somut bir düzeltme işaretlenmedi. Gelişim önerilerini yukarıdan incele.</p>')+(v.coachingVersion==='personal-revision-v1'?'':'<details class="help-details"><summary>'+((wordCount(v.revisedAnswer)>=100)?'Geliştirilmiş örnek yanıtı gör':'Kısa taslak yanıtı gör')+'</summary><p>Bu metin Codex’in yeniden yazımıdır; senin gönderdiğin yanıt değildir. '+wordCount(v.revisedAnswer)+' kelime.</p>'+((wordCount(v.revisedAnswer)<100)?'<p class="notice">Bu taslak 100+ kelimelik örnek yanıt hedefinin altında; tam geliştirilmiş çalışma örneği olarak kullanılmamalı.</p>':'')+'<div class="submitted-writing" lang="en">'+esc(v.revisedAnswer)+'</div></details>')+'<details class="help-details"><summary>Soruyu ve gönderdiğim yanıtı gör</summary>'+stimulus(type,task)+'<div class="submitted-writing" lang="en">'+esc(a.answers[type]||'Boş bırakıldı')+'</div></details></section>';
 }
 function scoreSummary(a,items,types){
  const single=['email','discussion'].includes(a.kind),ready=types.every(t=>a.evaluations?.[t]);
  if(!ready)return '<section class="band-card"><span class="band-label">'+(single?'0–5 görev değerlendirmesi':'Writing 1–6 alıştırma göstergesi')+'</span><h2>Değerlendirmeler bekleniyor</h2><p>Eksik değerlendirme 0 sayılmaz.</p></section>';
  if(single)return '<section class="band-card"><span class="band-label">'+taskNames[a.kind]+' · tahmini görev puanı</span><div class="band-number">'+a.evaluations[a.kind].score+'<small> / 5</small></div><p class="band-limit">ETS görev rubriğine dayanan alıştırma tahminidir; resmî ETS puanı değildir.</p></section>';
  if(a.kind==='test'&&sessionTask(a).scoreMethod==='weighted-30'){
   const sentences=practiceSentenceScore(a),email=a.evaluations.email.score,discussion=a.evaluations.discussion.score;
   const score=weightedWritingTestScore(sentences,email,discussion);
   return '<section class="band-card"><span class="band-label">Writing · 1–6 alıştırma tahmini</span><div class="band-number">'+bandLabel(score.band)+'<small> / 6</small></div><p>'+sentences+'/10 cümle + '+email+' × 2 Email + '+discussion+' × 2 Discussion = <strong>'+score.earned+'/30</strong></p>'+weightedWritingMethod()+'</section>';
  }
  const earned=(items.length?practiceSentenceScore(a):0)+types.reduce((n,t)=>n+a.evaluations[t].score,0),total=items.length+types.length*5;
  return '<section class="band-card"><span class="band-label">Writing · 1–6 alıştırma göstergesi</span><div class="band-number">'+bandLabel(writingIndicator(earned,total))+'<small> / 6</small></div><p>Dayanak ham sonuç: '+earned+'/'+total+' · '+(a.kind==='test'?'Tam deneme':'Tek görev alıştırması')+'</p><p class="band-limit">Uygulamaya ait çalışma göstergesidir; resmî TOEFL Writing puanı veya CEFR ölçümü değildir.</p></section>';
 }
 function writtenNext(a){const pool=writingPractice[a.kind].filter(t=>eligible(getState(),t.id)),index=pool.findIndex(t=>t.id===a.taskId),next=[...pool.slice(index+1),...pool.slice(0,index+1)].find(t=>!data().attempts.some(x=>x.taskId===t.id));return (practiceAvailable(a.kind,a.taskId)?'<button class="btn secondary" data-w-start="'+esc(a.taskId)+'" data-w-kind="'+a.kind+'">Aynı soruyu yeniden yaz</button>':'')+(next?'<button class="btn" data-w-start="'+esc(next.id)+'" data-w-kind="'+a.kind+'">Sonraki alıştırmaya geç</button>':'')+'<a class="btn secondary" href="#writing/'+a.kind+'">Tüm alıştırmalar</a>';}
 function sentenceNext(a){const pool=sentenceSets.filter(t=>eligible(getState(),t.id)),index=pool.findIndex(t=>t.id===a.taskId),ordered=[...pool.slice(index+1),...pool.slice(0,index+1)],next=ordered.find(t=>!data().attempts.some(done=>done.taskId===t.id));return (next?'<button class="btn" data-w-start="'+next.id+'" data-w-kind="sentence-set">Sonraki alıştırmaya geç</button>':'')+'<a class="btn secondary" href="#writing/sentence">Tüm alıştırmalar ve tamamlananlar</a>';}
 function result(id){const a=data().attempts.find(x=>x.id===id);if(!a)return '<p>Writing sonucu bulunamadı.</p>';const task=sessionTask(a);if(!task)return '<p>Görev bu sürümde bulunamadı.</p>';const items=a.kind==='test'?task.sentences:writingSentenceItems(a.kind,a.taskId,a.sentenceRevision||1);const types=a.kind==='test'?['email','discussion']:['sentence','sentence-set'].includes(a.kind)?[]:[a.kind];
  return '<a class="btn ghost" href="#writing">'+icon('back')+' Writing’e dön</a><div class="page-heading"><div class="eyebrow">Writing değerlendirmesi</div><h1>Yazdığını geliştir.</h1><p class="subtext">'+new Date(a.date).toLocaleString('tr-TR')+' · '+(a.expired?'Süre sonunda tamamlandı':'Tamamlandı')+'</p></div><div class="notice">Cümleler cevap anahtarıyla, yazılı görevler ETS’nin 2025 rubriği temel alınarak kontrol edilir. '+(['email','discussion'].includes(a.kind)?'Bu yazı 0–5 görev rubriğiyle değerlendirilir; sonuç resmî ETS puanı değildir.':(task.scoreMethod==='weighted-30'?'1–6 çalışma tahmini 30 üzerinden ağırlıklı ham sonuçtan hesaplanır.':'1–6 alıştırma göstergesi uygulamanın normalizasyonudur; resmî TOEFL dönüşümü değildir.'))+'</div>'+scoreSummary(a,items,types)+(['email','discussion'].includes(a.kind)?writingTaskScoreMethod():task.scoreMethod==='weighted-30'?'':writingScoreMethod())+(items.length?'<section class="panel wide-panel"><h2>Build a Sentence · '+practiceSentenceScore(a)+'/'+items.length+'</h2>'+items.map((s,i)=>{const correct=sentenceMarkedCorrect(a,s),adjusted=a.sentenceCorrection===s.id;return '<article class="cloze-answer '+(correct?'correct':'wrong')+'"><div class="review-answer-head"><strong>'+(i+1)+'. cümle</strong><span class="answer-state">'+(adjusted?'✓ Doğru · puan düzeltildi':correct?'✓ Doğru':'✕ Yanlış / boş')+'</span></div><p lang="en">'+esc(s.context)+'</p><div class="word-comparison"><div><span class="comparison-label">Senin cümlen</span><p lang="en">'+esc(a.answers[s.id]?.length?sentenceText(s,a.answers[s.id]):'Boş bırakıldı')+'</p></div><div><span class="comparison-label">Doğru cümle</span><p lang="en"><strong>'+esc(sentenceText(s,s.answer))+'</strong></p></div></div><p><strong>'+esc(s.skill||'Cümle yapısı')+'</strong> · '+esc(s.explanation)+'</p></article>';}).join('')+'</section>':'')+(items.some(s=>a.answers[s.id]?.length&&!sentenceMarkedCorrect(a,s))?'<section class="panel wide-panel"><h2>Bu setteki gramer hatalarımı açıkla</h2><p>AI, yazdığın yanlış cümleyi doğru örnekle karşılaştırır; hata türünü, kuralı ve kısa bir çalışma örneğini Türkçe açıklar. GPT-6 Luna · low; aynı istek önbellekten kullanılır. Boşlar gönderilmez. Puan değişmez.</p><button class="btn" data-learning-attempt="'+esc(a.id)+'">Bu setteki yanlışları AI ile incele</button><a class="btn secondary" href="#error-notebook">Gramer hata defterim</a></section>':'')+types.map(t=>feedback(a,t)).join('')+(['email','discussion'].includes(a.kind)?writingReview(a.kind,task,esc):'')+'<div class="actions-row">'+(['sentence','sentence-set'].includes(a.kind)?sentenceNext(a):['email','discussion'].includes(a.kind)?writtenNext(a):'<a class="btn" href="#writing-tests">Yeni deneme seç</a>')+'<button class="btn secondary" data-w-export="'+a.id+'">Bu değerlendirmeyi indir</button></div>';
 }
 function sources(){return '<a class="btn ghost" href="#writing">'+icon('back')+' Writing</a><div class="page-heading"><h1>Örneklerden özgün havuza.</h1><p class="subtext">2026 görev biçimi esas alındı. İnternetteki bütün örnekleri kapsadığı iddia edilmez; erişilebilir resmî örnekler ve seçilmiş yayıncı kaynakları incelendi.</p></div><div class="notice">Soruların metinleri kopyalanmadı. Bir model eğitilmedi veya ince ayar yapılmadı. Kaynaklarda görev yapısı, yönerge ve puanlama incelendi; bunlara göre özgün alıştırmalar üretildi. 20 tam denemenin içeriği alıştırma havuzundan ayrıdır.</div><div class="source-grid">'+writingSources.map(s=>'<article class="panel source-card"><span class="source-tag">'+esc(s.type)+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.note)+'</p><a class="text-link" target="_blank" rel="noopener noreferrer" href="'+esc(s.url)+'">Kaynağı aç</a></article>').join('')+'</div><section class="panel method"><h2>Puanlama ve değerlendirme</h2><p>ETS’nin ayrı e-posta ve akademik tartışma rubriklerindeki görev başarısı, gelişim, dil çeşitliliği ve doğruluk esas alınır. E-postada nezaket ve üslup da değerlendirilir. Email ve Academic Discussion yalnızca 0–5 bütüncül görev tahminiyle gösterilir. Cümle ve tam test için kullanılan 1–6 çalışma göstergesi uygulamaya aittir, resmî bölüm puanı değildir.</p><p>Codex girişinin açık olması ve internet gerekir. Kelime sayısı otomatik puan vermez; alakasız veya kopya yanıtlar ayrıca değerlendirilir. Düzeltmelerin senin yazından birebir alıntı olması kontrol edilir. Çıktı kesin sınav puanı değildir.</p><p>'+esc(WRITING_RULES.note||'Süreler simülasyon için kullanılır; resmî sınav arayüzü birebir kopyalanmaz.')+'</p><button class="btn secondary" data-w-bank="1">Özgün Writing havuzunu indir</button></section>';}
 async function poll(id){if(pollBusy)return;const a=data().attempts.find(a=>a.id===id);if(!a)return;pollBusy=true;let changed=false;try{for(const [type,j]of Object.entries(a.jobs||{})){if(!j.id||j.error||a.evaluations?.[type])continue;const r=await fetch('/api/jobs/'+j.id);const v=await r.json();if(!r.ok){j.error=v.error;changed=true;continue;}j.status=v.status;if(v.status==='completed'){a.evaluations[type]=v.result;changed=true;}else if(v.status==='failed'){j.error=v.error;changed=true;}}if(changed){persist();void flush?.();if(location.hash==='#write-result/'+id)go('write-result/'+id);}}catch{}finally{pollBusy=false;}}
 async function refreshDiscussionHistory(route){
  if(discussionHistoryBusy)return;
  discussionHistoryBusy=true;
  try{
   const response=await fetch('/api/writing/discussion-history',{cache:'no-store'});
   if(!response.ok)return;
   const {attempts}=await response.json();
   if(!Array.isArray(attempts))return;
   const checked=attempts.filter(attempt=>{
    try{return attempt?.kind==='discussion'&&!!findWritingPractice('discussion',attempt.taskId)&&!!validateWriting({attempts:[attempt],drafts:{}});}
    catch{return false;}
   });
   if(!restoreDiscussionAttempts(data(),checked))return;
   persist();void flush?.();
   if(location.hash==='#'+route)ctx.redraw?.();
  }catch{/* Saved attempts remain available if the local server is unreachable. */}
  finally{discussionHistoryBusy=false;}
 }
 function render(route){clearInterval(timer);clearInterval(pollTimer);if(!route.startsWith('write/'))active=null;if(route==='writing')return catalog();if(route==='writing-tests')return tests();if(route==='writing-sources')return sources();if(route.startsWith('writing/'))return library(route.split('/')[1]);if(route.startsWith('write/'))return exercise(route.split('/')[1]);if(route.startsWith('write-result/'))return result(route.split('/')[1]);return null;}
 function afterRender(route){if(route==='writing')fetch('/api/status').then(r=>r.json()).then(v=>{if($('#writing-connection'))$('#writing-connection').textContent=v.message;}).catch(()=>{if($('#writing-connection'))$('#writing-connection').textContent='Yerel bağlantı kapalı. Wordwise başlatıcısını çalıştır.';});
  if(active&&timed(active)){const update=()=>{if(!active||!$('#writing-clock'))return;if(remain(active)<=0){advance(true);return;}$('#writing-clock').textContent=time(remain(active));$('#writing-clock').classList.toggle('urgent',remain(active)<=60);};timer=setInterval(update,500);update();}
  if(route==='writing'||route==='writing/discussion'||route.startsWith('write-result/'))void refreshDiscussionHistory(route);
  if(route==='writing/discussion'&&data().attempts.some(a=>a.kind==='discussion'&&!a.evaluations?.discussion&&a.jobs?.discussion&&!a.jobs.discussion.error))
   pollTimer=setInterval(()=>refreshDiscussionHistory(route),2500);
  if(route.startsWith('write-result/')){const id=route.split('/')[1];void poll(id);pollTimer=setInterval(()=>poll(id),2000);}
 }
 function merge(v){if(!v)return;const ids=new Set(data().attempts.map(a=>a.id));data().attempts.push(...v.attempts.filter(a=>!ids.has(a.id)));data().attempts.sort((a,b)=>a.date-b.date);for(const [id,d]of Object.entries(v.drafts))if(!data().drafts[id])data().drafts[id]=d;}
 function endSentenceDrag(){
  sentenceDrag?.classList.remove('sentence-dragging');
  sentenceDrag=null;
 }
 function sentenceDropZone(e){
  const zone=e.target.closest('[data-w-drop]');
  if(!sentenceDrag||!zone||!zone.parentElement.contains(sentenceDrag))return null;
  if(zone.dataset.wDrop==='bank'&&sentenceDrag.dataset.wRemove===undefined)return null;
  return zone;
 }
 document.addEventListener('dragstart',e=>{
  const source=e.target.closest('.word-chip[draggable="true"]');
  if(!source)return;
  endSentenceDrag();
  sentenceDrag=source;
  e.dataTransfer.effectAllowed='move';
  e.dataTransfer.setData('text/plain',source.textContent);
  source.classList.add('sentence-dragging');
 });
 document.addEventListener('dragend',endSentenceDrag);
 document.addEventListener('dragover',e=>{
  if(!sentenceDropZone(e))return;
  e.preventDefault();
  e.dataTransfer.dropEffect='move';
 });
 document.addEventListener('drop',e=>{
  const zone=sentenceDropZone(e);
  if(!zone)return;
  e.preventDefault();
  const source=sentenceDrag.dataset;
  endSentenceDrag();
  const d=active;
  if(!d||stageType(d)!=='sentence')return;
  if(timed(d)&&remain(d)<=0){advance(true);return;}
  const item=selectedTask(d)[d.cursor||0];
  const order=[...(d.answers[item.id]||[])];
  const from=source.wRemove===undefined?-1:Number(source.wRemove);
  const chunk=from<0?Number(source.wChunk):order[from];
  if(chunk==null||(from<0&&order.includes(chunk)))return;
  const slot=e.target.closest('[data-w-slot]');
  if(zone.dataset.wDrop==='bank'){
   writeSentenceSlot(order,from,null);
  }else{
   const to=slot?Number(slot.dataset.wSlot):firstEmptySentenceSlot(order);
   if(to===from||to>=Math.max(item.answer.length,order.length))return;
   const displaced=order[to]??null;
   writeSentenceSlot(order,to,chunk);
   if(from>=0)writeSentenceSlot(order,from,displaced);
  }
  d.answers[item.id]=order;
  persist();
  ctx.redraw();
 });
 document.addEventListener('change',e=>{if(e.target.id==='writing-completion'){writingCompletion=e.target.value;ctx.redraw();}else if(e.target.id==='writing-test-completion'){testCompletion=e.target.value;ctx.redraw();}});
 document.addEventListener('input',e=>{if(active&&e.target.id==='writing-answer'){active.answers[stageType(active)]=e.target.value;persist();if($('#writing-words'))$('#writing-words').textContent=wordCount(e.target.value)+' kelime';}});
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.wStart){begin(b.dataset.wKind,b.dataset.wStart);return;}if(b.dataset.wBank){download('wordwise-writing-havuzu.json',{version:1,writingPractice,writingTests,writingSources,WRITING_RULES,sentenceSets});return;}if(b.dataset.wExport){const a=data().attempts.find(a=>a.id===b.dataset.wExport);if(a)download('wordwise-writing-'+a.id+'.json',a);return;}if(b.dataset.wEvaluate){const a=data().attempts.find(a=>a.id===b.dataset.wAttempt);if(a){a.jobs??={};a.evaluations??={};void evaluate(a,b.dataset.wEvaluate);}return;}if(!active)return;if(timed(active)&&remain(active)<=0){advance(true);return;}const d=active;
  if(b.dataset.wChunk!==undefined||b.dataset.wRemove!==undefined){
   if(e.detail>0||stageType(d)!=='sentence')return;
   const item=selectedTask(d)[d.cursor||0],order=d.answers[item.id]||[];
   const position=b.dataset.wRemove===undefined?firstEmptySentenceSlot(order):Number(b.dataset.wRemove);
   if(b.dataset.wRemove===undefined){
    const chunk=Number(b.dataset.wChunk);
    if(position>=item.answer.length||order.includes(chunk))return;
    writeSentenceSlot(order,position,chunk);
   }else writeSentenceSlot(order,position,null);
   d.answers[item.id]=order;persist();ctx.redraw();
   const next=b.dataset.wRemove===undefined?'[data-w-remove="'+position+'"]':'[data-w-remove], [data-w-chunk]:enabled';
   $(next)?.focus({preventScroll:true});
  }
  else if(b.dataset.wPage){const items=selectedTask(d);d.cursor=Math.max(0,Math.min(items.length-1,(d.cursor||0)+ +b.dataset.wPage));persist();ctx.redraw();}
  else if(b.dataset.wAction==='clear'){const item=selectedTask(d)[d.cursor||0];d.answers[item.id]=[];persist();ctx.redraw();}
  else if(b.dataset.wAction==='finish'){$('#writing-confirm').innerHTML='<section class="panel module-confirm"><h2>Yanıtını tamamladın mı?</h2><p>'+(d.kind==='test'&&d.stage<2?'Sonraki göreve geçince bu göreve dönemezsin.':['sentence','sentence-set'].includes(d.kind)?'Cümlelerin yerel cevap anahtarıyla kontrol edilecek; Codex kredisi kullanılmaz.':'Gönderdiğin yanıt kayıtlı kalacak. Yazılı görevler Codex’e değerlendirmeye gönderilecek.')+'</p><div class="actions-row"><button class="btn secondary" data-w-action="cancel">Yazmaya dön</button><button class="btn" data-w-action="confirm">'+(d.kind==='test'&&d.stage<2?'Sonraki göreve geç':'Gönder ve değerlendir')+'</button></div></section>';$('#writing-confirm').scrollIntoView({block:'center',behavior:'smooth'});}
  else if(b.dataset.wAction==='cancel')$('#writing-confirm').innerHTML='';else if(b.dataset.wAction==='confirm')advance(false);
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&active&&timed(active)&&remain(active)<=0)advance(true);});
 return {render,afterRender,merge};
}
