import http from 'node:http';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {readFile,writeFile,mkdir,rename,readdir} from 'node:fs/promises';
import {randomUUID,createHash} from 'node:crypto';
import {codexStatus,gradeWriting,GRADING_MODEL,WRITING_RUBRIC_VERSION} from './grader.mjs';
import {createSpeechService} from './speech.mjs';
import {recoverableDiscussionAttempts} from './discussion-job-history.mjs';
import {findWritingEvaluationTask} from './writing-catalog.mjs';
import {createMistakeService} from './mistake-service.mjs';
import {collectMistakes,resetLearningState,validateLearning} from './public/learning-core.js';
export const ROOT=path.dirname(fileURLToPath(import.meta.url));
const PUBLIC=path.join(ROOT,'public'),DATA=path.join(ROOT,'data'),STATE=path.join(DATA,'progress.json');
export const PORT=Number(process.env.WORDWISE_PORT||4318);
const HOST='127.0.0.1';
export async function atomicJSON(file,value){const tmp=file+'.'+randomUUID()+'.tmp';await writeFile(tmp,JSON.stringify(value,null,2),'utf8');await rename(tmp,file);}
export async function createApp({dataDir=DATA,evaluator=gradeWriting,speechOptions={},learningEvaluator}={}){
 const stateFile=path.join(dataDir,'progress.json');await mkdir(path.join(dataDir,'backups'),{recursive:true});await mkdir(path.join(dataDir,'jobs'),{recursive:true});
 let current=null,revision=0,saveLock=Promise.resolve(),lastBackup=0;const jobs=new Map(),queue=[];let working=false;
 try{const v=JSON.parse(await readFile(stateFile,'utf8'));current=v.state;revision=v.revision||1;}catch(e){if(e.code!=='ENOENT')throw Error('Yerel kayıt okunamadı; dosyayı koruyarak yedekten geri yükle.');}
 for(const name of await readdir(path.join(dataDir,'jobs'))){if(!name.endsWith('.json'))continue;try{const j=JSON.parse(await readFile(path.join(dataDir,'jobs',name),'utf8'));if(['queued','running'].includes(j.status)){j.status='failed';j.error='Uygulama kapanırken değerlendirme kesildi. Cevabın kayıtlı; yeniden değerlendirebilirsin.';await atomicJSON(path.join(dataDir,'jobs',name),j);}jobs.set(j.id,j);}catch{}}
 const speech=await createSpeechService(dataDir,speechOptions);
 const mistakeService=await createMistakeService(dataDir,{evaluator:learningEvaluator,getEvents:()=>current?collectMistakes(current).events:[]});
 const storeJob=job=>atomicJSON(path.join(dataDir,'jobs',job.id+'.json'),job);
 async function drain(){if(working)return;working=true;try{while(queue.length){const j=queue.shift();j.status='running';await storeJob(j);try{j.result=await evaluator(j.type,j.task,j.text,path.join(dataDir,'jobs',j.id+'.result.tmp.json'));j.status='completed';}catch(e){j.status='failed';j.error=e.message;}j.updated=Date.now();await storeJob(j);}}finally{working=false;}}
 function json(res,status,value){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value));}
 async function body(req,limit=6*1024*1024){let bytes=0,chunks=[];for await(const c of req){bytes+=c.length;if(bytes>limit)throw Object.assign(Error('Dosya çok büyük.'),{status:413});chunks.push(c);}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw Object.assign(Error('Geçersiz JSON.'),{status:400});}}
 const server=http.createServer(async(req,res)=>{
  try{
   const host=req.headers.host,allowed=new Set([`127.0.0.1:${PORT}`,`localhost:${PORT}`]);
   if(!allowed.has(host))return json(res,403,{error:'Yalnızca yerel adres kullanılabilir.'});
   const url=new URL(req.url,'http://'+host);
   if(req.method!=='GET'&&req.method!=='HEAD'){
    if(req.headers['x-wordwise-local']!=='1'||(req.headers.origin&&req.headers.origin!=='http://'+host))return json(res,403,{error:'Yerel uygulamadan gönderilmeyen istek reddedildi.'});
   }
   if(await speech.handle(req,res,url))return;
   if(url.pathname==='/api/health')return json(res,200,{app:'wordwise-local-v2',local:true,port:PORT});
   if(url.pathname==='/api/status'&&req.method==='GET')return json(res,200,{...(await codexStatus()),local:true,model:GRADING_MODEL,reasoning:'low',rubricVersion:WRITING_RUBRIC_VERSION});
   if(url.pathname==='/api/state'&&req.method==='GET')return json(res,200,{state:current,revision});
   if(url.pathname==='/api/state'&&req.method==='PUT'){
    const b=await body(req,64*1024*1024);if(!b.state||b.state.version!==1||!Array.isArray(b.state.attempts)||!b.state.tests||!b.state.reading)return json(res,400,{error:'Wordwise kaydı geçersiz.'});
    try{validateLearning(b.state.learning);}catch(e){return json(res,400,{error:e.message});}
    const action=saveLock.then(async()=>{if(b.revision!==revision){json(res,409,{error:'Başka sekme kaydı değiştirdi. Bu sekmedeki yedeği indir, sonra sayfayı yenile ve birleştir.',revision});return;}
     if(current?.learning?.resetAt&&b.state.learning?.epoch!==current.learning.epoch){json(res,409,{error:'Çalışma alanı sıfırlandı. Eski sekmenin kaydı uygulanmadı; sayfayı yenile.',revision});return;}
     if(current&&Date.now()-lastBackup>60000){await atomicJSON(path.join(dataDir,'backups',`progress-${Date.now()}.json`),{state:current,revision});lastBackup=Date.now();}
     const next=revision+1;await atomicJSON(stateFile,{state:b.state,revision:next,updated:Date.now()});current=b.state;revision=next;json(res,200,{revision});
    });saveLock=action.catch(()=>{});await action;return;
   }
   if(url.pathname==='/api/workspace/reset'&&req.method==='POST'){
    const b=await body(req);const action=saveLock.then(async()=>{if(!current||b.revision!==revision)return json(res,409,{error:'Kayıt değişti; güncel kaydı kontrol et.'});
     const archive='before-workspace-reset-'+Date.now()+'.json';await atomicJSON(path.join(dataDir,'backups',archive),{state:current,revision,updated:Date.now()});
     const next=resetLearningState(current,randomUUID());next.learning.archive=archive;const nextRevision=revision+1;await atomicJSON(stateFile,{state:next,revision:nextRevision,updated:Date.now()});current=next;revision=nextRevision;
     json(res,200,{revision,archive,mistakeExamples:next.learning.events.length,retiredContents:next.learning.retired.length});});saveLock=action.catch(()=>{});await action;return;
   }
   if(url.pathname==='/api/mistakes/analyze'&&req.method==='POST'){const b=await body(req,10000);try{return json(res,202,await mistakeService.submit(b.ids));}catch(e){return json(res,400,{error:e.message});}}
   const mistakeJob=url.pathname.match(/^\/api\/mistakes\/jobs\/([a-f0-9-]{36})$/);if(mistakeJob&&req.method==='GET'){const j=mistakeService.get(mistakeJob[1]);return json(res,j?200:404,j||{error:'Analiz bulunamadı.'});}
   if(url.pathname==='/api/evaluate'&&req.method==='GET'){
    const task=await findWritingEvaluationTask(url.searchParams.get('type'),url.searchParams.get('taskId'));
    return task?json(res,200,{taskId:task.id}):json(res,404,{error:'Writing görevi bulunamadı.'});
   }
   if(url.pathname==='/api/evaluate'&&req.method==='POST'){
    const b=await body(req,100000);if(!['email','discussion'].includes(b.type)||typeof b.taskId!=='string'||typeof b.text!=='string'||b.text.length>20000)return json(res,400,{error:'Geçersiz yazı veya görev.'});
    const task=await findWritingEvaluationTask(b.type,b.taskId);if(!task)return json(res,400,{error:'Writing görevi bulunamadı.'});
    const key=typeof b.requestId==='string'&&b.requestId.length<150?b.requestId:null;
    const fingerprint=createHash('sha256').update(JSON.stringify({taskId:b.taskId,type:b.type,text:b.text,model:GRADING_MODEL,rubric:WRITING_RUBRIC_VERSION})).digest('hex');
    // Request IDs are retry keys, not permission to reuse a different rubric/text.
    const old=[...jobs.values()].find(j=>j.fingerprint===fingerprint&&j.status!=='failed');if(old)return json(res,202,{id:old.id,status:old.status,cached:true});
    if(queue.length>8)return json(res,429,{error:'Değerlendirme kuyruğu dolu. Biraz sonra tekrar dene.'});
    const attemptId=b.type==='discussion'&&typeof b.attemptId==='string'&&/^[a-f0-9-]{36}$/.test(b.attemptId)?b.attemptId:null;
    const j={id:randomUUID(),requestId:key,fingerprint,type:b.type,task,text:b.text,created:Date.now(),status:'queued',...(attemptId?{attemptId}:{})};jobs.set(j.id,j);await storeJob(j);queue.push(j);void drain();return json(res,202,{id:j.id,status:j.status});
   }
   if(url.pathname==='/api/writing/discussion-history'&&req.method==='GET'){
    return json(res,200,{attempts:recoverableDiscussionAttempts(jobs.values(),current?.learning?.resetAt||0)});
   }
   const jobMatch=url.pathname.match(/^\/api\/jobs\/([a-f0-9-]{36})$/);if(jobMatch&&req.method==='GET'){const j=jobs.get(jobMatch[1]);return j?json(res,200,{id:j.id,status:j.status,result:j.result,error:j.error}):json(res,404,{error:'Değerlendirme kaydı bulunamadı.'});}
   if(url.pathname.startsWith('/api/'))return json(res,404,{error:'Adres bulunamadı.'});
   if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'Yöntem desteklenmiyor.'});
   let pathname;try{pathname=decodeURIComponent(url.pathname);}catch{return json(res,400,{error:'Geçersiz adres.'});}
   const file=path.resolve(PUBLIC,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(PUBLIC+path.sep)||pathname.includes('\\'))return json(res,403,{error:'Geçersiz dosya adresi.'});
   const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};
   let bytes;try{bytes=await readFile(file);}catch{return json(res,404,{error:'Dosya bulunamadı.'});}
   res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'});res.end(req.method==='HEAD'?undefined:bytes);
  }catch(e){if(!res.headersSent)json(res,e.status||500,{error:e.status?e.message:'İşlem tamamlanamadı. Mevcut kayıtların korundu.'});else res.end();}
 });
 server.on('close',()=>speech.close());
 return {server,listen:()=>new Promise((resolve,reject)=>{server.once('error',reject);server.listen(PORT,HOST,()=>resolve(server));})};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const app=await createApp();await app.listen();await writeFile(path.join(DATA,'server.pid'),String(process.pid));console.log(`Wordwise: http://${HOST}:${PORT}/`);}
