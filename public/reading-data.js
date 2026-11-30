import {dailySets} from './daily-life.js';
import {academicSets} from './academic.js';
import {pilotDailySets,pilotAcademicSets} from './reading-pilot-001-020.js';
import {expansionDailySets,expansionAcademicSets} from './reading-expansion-001-020.js';
export const skillNames={'main-idea':'Ana fikir',purpose:'Amaç',detail:'Ayrıntı',inference:'Çıkarım',vocabulary:'Bağlamda kelime',relation:'Fikir ilişkisi',negative:'Olumsuz soru',select:'Kanıt cümlesini seçme',simplify:'Cümleyi sadeleştirme',reference:'Gönderme',insert:'Cümle yerleştirme'};
export const taskNames={'complete-words':'Complete the Words','daily-life':'Read in Daily Life',academic:'Read an Academic Passage'};
export const rawReadingSets=[...dailySets,...academicSets,...pilotDailySets,...pilotAcademicSets,...expansionDailySets,...expansionAcademicSets];
export function validateSet(s){
 if(!s||typeof s!=='object'||!(/^[a-z0-9][a-z0-9-]{0,79}$/).test(s.id)||['constructor','prototype'].includes(s.id))throw Error('Geçersiz metin kimliği.');
 if(!['daily-life','academic'].includes(s.task))throw Error('Görev daily-life veya academic olmalı.');
 for(const key of ['title','topic','text'])if(typeof s[key]!=='string'||!s[key].trim()||s[key].length>(key==='text'?12000:150))throw Error('Başlık, konu ve metni kontrol et.');
 if(!['Başlangıç','Orta','İleri'].includes(s.level))throw Error('Geçersiz zorluk.');
 const words=s.text.match(/\b[\w'-]+\b/g)?.length||0;
 if(s.task==='academic'&&(words<170||words>240))throw Error('Akademik metin 170–240 kelime olmalı (yaklaşık 200).');
 if(s.task==='daily-life'&&(words<15||words>200))throw Error('Günlük yaşam metni 15–200 kelime olmalı.');
 if(!Array.isArray(s.questions)||(s.task==='academic'?s.questions.length!==5:![2,3].includes(s.questions.length)))throw Error('Günlük yaşam için 2–3; akademik için 5 soru gerekli.');
 for(const q of s.questions){
  if(!q||!Object.hasOwn(skillNames,q.skill)||typeof q.prompt!=='string'||!q.prompt.trim()||q.prompt.length>600)throw Error('Geçersiz soru veya beceri.');
  if(!Array.isArray(q.options)||q.options.length!==4||q.options.some(o=>typeof o!=='string'||!o.trim()||o.length>700)||new Set(q.options).size!==4)throw Error('Dört farklı seçenek gerekli.');
  if(!Number.isInteger(q.answer)||q.answer<0||q.answer>3)throw Error('Doğru seçenek 0–3 olmalı.');
  if(typeof q.evidence!=='string'||q.evidence.length<5||!s.text.includes(q.evidence))throw Error(s.id+': kanıt metin içinde aynen bulunmalı.');
  if(!Array.isArray(q.reasons)||q.reasons.length!==4||q.reasons.some(r=>typeof r!=='string'||!r.trim()||r.length>1500))throw Error('Her seçenek için açıklama gerekli.');
 }
 return s;
}
function hash(str){let n=2166136261;for(const c of str)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;}
export function compileSet(raw){
 const s=validateSet(raw);
 return {...s,wordCount:(s.text.match(/\b[\w'-]+\b/g)||[]).length,questions:s.questions.map((q,i)=>{
  const indices=[0,1,2,3];let h=hash(s.id+':'+i);
  for(let j=3;j>0;j--){const k=h%(j+1);[indices[j],indices[k]]=[indices[k],indices[j]];h=hash(String(h));}
  return {...q,options:indices.map(j=>q.options[j]),reasons:indices.map(j=>q.reasons[j]),answer:indices.indexOf(q.answer)};
 })};
}
export const readingSets=rawReadingSets.map(compileSet);
// Keep historical passage IDs resolvable for saved results and imported backups.
const archivedPassageIds = new Set(readingSets.map(set => set.id));
export const isActiveReadingSet = set => !archivedPassageIds.has(set.id);
export const activeReadingSets = readingSets.filter(isActiveReadingSet);
export const emptyReading=()=>({attempts:[],drafts:{},mistakes:{},bookmarks:[],custom:[]});
export function validateReadingState(input){
 if(input===undefined)return emptyReading();
 if(!input||!Array.isArray(input.attempts)||!Array.isArray(input.custom)||input.custom.length>300||!Array.isArray(input.bookmarks)||!input.drafts||!input.mistakes)throw Error('Reading yedeğinin yapısı geçersiz.');
 input.custom.forEach(validateSet);
 const all=[...readingSets,...input.custom.map(compileSet)],known=new Map(all.map(s=>[s.id,s]));
 const vector=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(a=>Number.isInteger(a)&&a>=-1&&a<=3);
 for(const a of input.attempts){
  const set=known.get(a.passageId);
  if(!set||typeof a.id!=='string'||!Number.isFinite(a.date)||!Number.isFinite(a.seconds)||a.seconds<0||!['practice','timed'].includes(a.mode)||a.total!==set.questions.length||!vector(a.answers,a.total)||!Array.isArray(a.unsure)||a.unsure.length!==a.total||a.unsure.some(v=>typeof v!=='boolean')||!Number.isInteger(a.correct)||a.correct<0||a.correct>a.total)throw Error('Reading çalışma kaydı geçersiz.');
 }
 for(const [id,d]of Object.entries(input.drafts)){
  const set=known.get(id);
  if(!set||d.passageId!==id||!Number.isFinite(d.started)||!['practice','timed'].includes(d.mode)||!vector(d.answers,set.questions.length)||!Array.isArray(d.unsure)||d.unsure.length!==set.questions.length||d.unsure.some(v=>typeof v!=='boolean'))throw Error('Reading taslağı geçersiz.');
 }
 for(const [key,m]of Object.entries(input.mistakes)){
  const set=known.get(m.passageId);
  if(!set||!Number.isInteger(m.index)||m.index<0||m.index>=set.questions.length||key!==m.passageId+':'+m.index||!Number.isFinite(m.last)||!Number.isFinite(m.count))throw Error('Reading tekrar kaydı geçersiz.');
 }
 if(input.bookmarks.some(id=>typeof id!=='string'))throw Error('Reading kayıt listesi geçersiz.');
 return input;
}
export function gradeReading(set,answers){return set.questions.map((q,i)=>answers[i]===q.answer);}

