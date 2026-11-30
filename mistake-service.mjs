import {mkdir,readFile,writeFile,rename,readdir} from 'node:fs/promises';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {analyzeMistakes,validateAnalysis,MISTAKE_RUBRIC} from './mistake-analyzer.mjs';
import {GRADING_MODEL} from './grader.mjs';
export async function createMistakeService(dataDir,{evaluator=analyzeMistakes,getEvents}={}){
 const dir=path.join(dataDir,'learning','jobs');await mkdir(dir,{recursive:true});const jobs=new Map(),queue=[];let working=false;
 const save=async j=>{const f=path.join(dir,j.id+'.json'),tmp=f+'.tmp';await writeFile(tmp,JSON.stringify(j),'utf8');await rename(tmp,f);};
 for(const f of await readdir(dir))if(f.endsWith('.json')){try{const j=JSON.parse(await readFile(path.join(dir,f),'utf8'));if(['queued','running'].includes(j.status)){j.status='failed';j.error='Uygulama kapanırken analiz kesildi; yeniden deneyebilirsin.';await save(j);}jobs.set(j.id,j);}catch{}}
 async function drain(){if(working)return;working=true;try{while(queue.length){const j=queue.shift();j.status='running';await save(j);try{j.result=validateAnalysis(await evaluator(j.events,path.join(dir,j.id+'.result.tmp')),j.events);j.status='completed';}catch(e){j.status='failed';j.error=e.message;}await save(j);}}finally{working=false;}}
 return {async submit(ids){if(!Array.isArray(ids)||!ids.length||ids.length>12||ids.some(id=>typeof id!=='string'))throw Error('Bir seferde en fazla 12 somut örnek seç.');const events=ids.map(id=>getEvents().find(e=>e.id===id));if(events.some(e=>!e))throw Error('Hata örneği bulunamadı; önce kaydı tamamla.');
  const fingerprint=createHash('sha256').update(JSON.stringify({events:[...events].sort((a,b)=>a.id.localeCompare(b.id)),model:GRADING_MODEL,rubric:MISTAKE_RUBRIC})).digest('hex'),old=[...jobs.values()].find(j=>j.fingerprint===fingerprint&&j.status!=='failed');if(old)return {id:old.id,status:old.status,cached:true};if(queue.length>3)throw Error('Analiz kuyruğu dolu.');
  const modelEvents=events.filter(e=>e.code!=='response.blank'),j={id:randomUUID(),fingerprint,events:modelEvents,created:Date.now(),status:modelEvents.length?'queued':'completed'};
  if(!modelEvents.length)j.result={findings:[],source:'local-blank-rule',date:Date.now()};jobs.set(j.id,j);await save(j);if(modelEvents.length){queue.push(j);void drain();}return {id:j.id,status:j.status,cached:false};},get(id){const j=jobs.get(id);return j?{id:j.id,status:j.status,result:j.result,error:j.error}:null;}};
}
