import {matchesReadingGap} from './reading-answer-keys.js';
import {passages,compile} from './data.js';
import {activeReadingSets,readingSets,compileSet} from './reading-data.js';
import {findAttemptTestForm,testForms} from './test-data.js';
import {writingPractice,writingSentenceItems,sentenceMarkedCorrect,findWritingTest,findWritingPractice,sentenceSets,writingTests,availableEmailPractice} from './writing-data.js';
import {speakingPractice,speakingTests,speakingTask,speakingItems} from './speaking-data.js';
import {sentenceText} from './sentence-layout.js';
export const PATTERNS={
 'grammar.embedded-order':'Dolaylı soruda özne–fiil sırası','grammar.question-auxiliary':'Doğrudan soruda yardımcı fiil','grammar.agreement':'Özne–yüklem uyumu','grammar.tense-form':'Zaman ve fiil biçimi','grammar.passive':'Edilgen yapı ve üçüncü hâl','grammar.relative-clause':'İlgi cümlesi bağlayıcısı ve sırası','grammar.clause-link':'Yan cümle bağlantısı','grammar.article-countability':'Tanımlık ve sayılabilirlik','grammar.preposition-pattern':'Fiil/isim ile edat kalıbı','grammar.infinitive-gerund':'Mastar ve -ing kalıbı','grammar.modifier-position':'Zarf ve niteleyici konumu','grammar.collocation':'Sözcük birlikteliği',
 'reading.inflection':'Okumada çekim/ek biçimi','reading.context-word':'Bağlama uygun sözcük','reading.scope':'İddianın kapsamı ve kesinliği','reading.evidence':'Seçenek ile metin kanıtını eşleştirme','reading.cause-order':'Neden, sonuç ve zaman sırası','reading.purpose':'Yazar amacı ve paragraf işlevi',
 'writing.missing-requirement':'Yazıda eksik görev gerekliliği','writing.unsupported-claim':'Gerekçesiz görüş','writing.register':'Muhataba uygun ifade',
 'speaking.omitted-content':'Transkriptte eksik içerik — sesle doğrula','speaking.changed-meaning':'Transkriptte değişen anlam — sesle doğrula','speaking.response-development':'Mülakatta somut gerekçe/örnek',
 'listening.intent':'Konuşmacının kastı','listening.detail-condition':'Duyulan koşul/ayrıntı','listening.inference':'Ses kaydından desteklenen çıkarım',
 'response.blank':'Boş yanıt — dil bilgisi hatası sayılmaz','response.unclassified':'Somut örnek — AI sınıflandırması bekliyor'
};
export const emptyLearning=()=>({version:1,epoch:'initial',resetAt:0,retired:[],retiredFingerprints:[],events:[],analyses:[],reviewed:[]});
export const eligible=(state,id)=>!(state.learning?.retired||[]).includes(id);
export function validateLearning(value){
 const v=value||emptyLearning();if(v.version!==1||typeof v.epoch!=='string'||!Number.isFinite(v.resetAt)||['retired','retiredFingerprints','events','analyses','reviewed'].some(k=>!Array.isArray(v[k])))throw Error('Hata defteri yedeği geçersiz.');
 if(v.retired.some(id=>typeof id!=='string')||v.events.length>20000||v.events.some(e=>!e||typeof e.id!=='string'||typeof e.task!=='string'||typeof e.section!=='string'||typeof e.questionId!=='string'||!Number.isFinite(e.date)||typeof e.student!=='string'||typeof e.expected!=='string'||!Object.hasOwn(PATTERNS,e.code)))throw Error('Hata örneği geçersiz.');
 if(v.analyses.some(a=>!a||typeof a.id!=='string'||!Array.isArray(a.eventIds)||!Array.isArray(a.findings)||a.findings.some(f=>!f||!Object.hasOwn(PATTERNS,f.code)||typeof f.task!=='string'||typeof f.reason!=='string'||!Array.isArray(f.eventIds)||f.eventIds.some(id=>!v.events.some(e=>e.id===id&&e.task===f.task)))))throw Error('Hata analizi yedeği geçersiz.');
 if(v.reviewed.some(r=>!r||typeof r.key!=='string'||!Number.isFinite(r.date)))throw Error('Hata tekrar kaydı geçersiz.');return v;
}
export function mergeLearning(current,incoming){
 const a=validateLearning(current),b=validateLearning(incoming),unique=(xs,key)=>[...new Map(xs.map(x=>[key(x),x])).values()];
 return validateLearning({...a,retired:[...new Set([...a.retired,...b.retired])],retiredFingerprints:[...new Set([...a.retiredFingerprints,...b.retiredFingerprints])],events:unique([...a.events,...b.events],e=>e.id),analyses:unique([...a.analyses,...b.analyses],e=>e.id||JSON.stringify(e.eventIds)),reviewed:unique([...a.reviewed,...b.reviewed],e=>e.key+':'+e.date)});
}
const clean=s=>String(s??'').trim();
export function collectMistakes(state){
 const learning=validateLearning(state.learning),events=new Map(learning.events.map(e=>[e.id,e]));
 const add=(a,task,contentId,index,prompt,student,expected,evidence,code='response.unclassified',extra={})=>{
  const id=a.id+':'+task+':'+contentId+':'+index;if(events.has(id))return;
  events.set(id,{id,attemptId:a.id,task,section:task.split('.')[0],contentId,questionId:contentId+':'+index,date:a.date||Date.now(),prompt:clean(prompt).slice(0,1500),student:clean(student).slice(0,2500),expected:clean(expected).slice(0,2500),evidence:clean(evidence).slice(0,2000),code:clean(student)?code:'response.blank',source:'answer-key',...extra});
 };
 const word=(a,s,answers)=>s.gaps.forEach((g,i)=>{if(!matchesReadingGap(g,answers?.[i]))add(a,'reading.words',s.id,i,s.intro+' '+s.body,answers?.[i]?g.prefix+answers[i]:'',g.word,g.explanation,'reading.context-word');});
 const mc=(a,s,answers)=>s.questions.forEach((q,i)=>{if(answers?.[i]!==q.answer)add(a,s.task==='academic'?'reading.academic':'reading.daily',s.id,i,q.prompt,q.options[answers?.[i]]||'',q.options[q.answer],q.evidence+' — '+q.reasons[q.answer],['inference','negative'].includes(q.skill)?'reading.scope':q.skill==='purpose'||q.skill==='relation'?'reading.purpose':'reading.evidence');});
 const wp=[...passages,...(state.custom||[]).filter(r=>!passages.some(p=>p.id===r[0])).map(compile)],rp=[...readingSets,...(state.reading?.custom||[]).filter(s=>!readingSets.some(p=>p.id===s.id)).map(compileSet)];
 for(const a of state.attempts||[]){const s=wp.find(s=>s.id===a.passageId);if(s)word(a,s,a.answers);}
 for(const a of state.reading?.attempts||[]){const s=rp.find(s=>s.id===a.passageId);if(s)mc(a,s,a.answers);}
 for(const a of state.tests?.attempts||[]){const f=findAttemptTestForm(a);if(f&&f[a.branch])for(const e of [...f.router,...f[a.branch]])e.kind==='words'?word(a,e.set,a.answers[e.set.id]):mc(a,e.set,a.answers[e.set.id]);}
 for(const a of state.writing?.attempts||[]){
  for(const s of writingSentenceItems(a.kind,a.taskId,a.sentenceRevision||1)){const order=a.answers[s.id]||[];if(!sentenceMarkedCorrect(a,s))add(a,'writing.sentence',s.id,0,s.context,order.length?sentenceText(s,order):'',sentenceText(s,s.answer),s.explanation,'response.unclassified',{source:'local-sentence-key',skillHint:s.skill});}
  for(const [type,v]of Object.entries(a.evaluations||{})){
   if(!['email','discussion'].includes(type))continue;
   for(const [i,c]of (v.corrections||[]).entries())add(a,'writing.'+type,a.taskId,i,'Yazılı yanıttan birebir düzeltme',c.original,c.improved,c.reason,'response.unclassified',{source:'existing-model-correction'});
   const task=a.kind==='test'?findWritingTest(a.taskId,a.sentenceRevision||1)?.[type]:findWritingPractice(type,a.taskId),text=a.answers?.[type];
   if(task&&v.score<5&&clean(text))add(a,'writing.'+type,a.taskId,'development',type==='email'?task.scenario+' '+task.requirements.join(' '):task.question,text,v.revisedAnswer||'',v.taskAchievement+' '+v.organization,'response.unclassified',{source:'model-feedback-candidate',referenceIsExample:true});
  }
 }
 for(const a of state.speaking?.attempts||[]){const task=speakingTask(a.kind,a.taskId),items=task?speakingItems(a.kind,task):[];for(const r of a.responses||[]){const transcript=r.transcript||r.rawTranscript||'',item=items.find(i=>i.id===r.itemId),kind=item?.kind||a.kind;
  for(const v of a.evaluation?.items||[]){if(v.itemId!==r.itemId)continue;const extra={source:'asr-transcript',recordingId:r.recordingId||null,asrUncertain:true};
   for(const [i,c]of (v.corrections||[]).entries())add(a,'speaking.'+kind,r.itemId,i,item?.text||'Transkript; asıl kaydı dinleyerek doğrula',c.original,c.replacement,c.reason,'response.unclassified',extra);
   if(item&&v.score<5&&(clean(transcript)||r.skipped))add(a,'speaking.'+kind,r.itemId,'response',kind==='repeat'?'Duyulan cümleyi tekrar et.':item.text,transcript,kind==='repeat'?item.text:v.modelAnswer||'',v.rationale,'response.unclassified',{...extra,referenceIsExample:kind!=='repeat'});
  }
 }}
 for(const a of state.listening?.attempts||[])for(const [i,m]of (a.mistakes||[]).entries())add(a,'listening.'+a.task,a.contentId,i,m.prompt,m.student,m.expected,m.evidence,'listening.inference');
 return {...learning,events:[...events.values()]};
}
export function retiredIds(state){
 const ids=new Set(state.learning?.retired||[]);
 for(const a of [...(state.attempts||[]),...Object.values(state.drafts||{}),...(state.reading?.attempts||[]),...Object.values(state.reading?.drafts||{})])if(a.passageId)ids.add(a.passageId);
 for(const a of [...(state.tests?.attempts||[]),...Object.values(state.tests?.drafts||{})])ids.add(a.formId);
 for(const section of ['writing','speaking'])for(const a of [...(state[section]?.attempts||[]),...Object.values(state[section]?.drafts||{})])ids.add(a.taskId);
 return [...ids];
}
export function resetLearningState(state,epoch,now=Date.now()){
 const learning=collectMistakes(state);return {...state,attempts:[],drafts:{},mistakes:{},bookmarks:[],reading:{...(state.reading||{}),attempts:[],drafts:{},mistakes:{},bookmarks:[]},tests:{attempts:[],drafts:{}},writing:{attempts:[],drafts:{}},speaking:{attempts:[],drafts:{}},listening:{attempts:[],drafts:{}},learning:{...learning,epoch,resetAt:now,retired:retiredIds(state)}};
}
export function availableCounts(state){const count=pool=>pool.filter(t=>eligible(state,t.id)).length;return {
 'exam.reading':count(testForms),'exam.writing':count(writingTests),'exam.speaking':count(speakingTests),'exam.listening':0,'reading.words':count(passages),'reading.daily':count(activeReadingSets.filter(s=>s.task==='daily-life')),'reading.academic':count(activeReadingSets.filter(s=>s.task==='academic')),
 'writing.sentence':count(sentenceSets),'writing.email':count(availableEmailPractice(state.writing?.attempts)),'writing.discussion':count(writingPractice.discussion),'speaking.repeat':count(speakingPractice.repeat),'speaking.interview':count(speakingPractice.interview)
};}
export function reviewedReadingCounts(state){
 const reviewed=s=>eligible(state,s.id)&&s.status==='published'&&['formatChecked','keysChecked','distractorsChecked','originalityChecked'].every(k=>s.review?.[k]===true);
 return {'reading.words':passages.filter(reviewed).length,'reading.daily':activeReadingSets.filter(s=>s.task==='daily-life'&&reviewed(s)).length,'reading.academic':activeReadingSets.filter(s=>s.task==='academic'&&reviewed(s)).length};
}
export function patternGroups(learning){
 const groups=new Map();for(const a of learning.analyses)for(const f of a.findings||[]){if(!Object.hasOwn(PATTERNS,f.code))continue;const key=f.task+':'+f.code,g=groups.get(key)||{key,task:f.task,code:f.code,examples:new Map()};for(const id of f.eventIds){const e=learning.events.find(e=>e.id===id);if(e&&e.task===f.task)g.examples.set(id,{...e,reason:f.reason});}groups.set(key,g);}
 return [...groups.values()].map(g=>({...g,examples:[...g.examples.values()],independentQuestions:new Set([...g.examples.values()].map(e=>e.questionId)).size})).sort((a,b)=>b.independentQuestions-a.independentQuestions);
}
