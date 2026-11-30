import path from 'node:path';
import {existsSync} from 'node:fs';
import {writeFile,rename,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
export const INTERVIEW_AUDIO_PROFILE='interview-ets-two-tests-v1';
export function interviewAudioKey(voiceKey,text){return createHash('sha256').update(voiceKey+':'+INTERVIEW_AUDIO_PROFILE+':'+text).digest('hex');}
const locks=new Map();
async function run(program,args){
 await new Promise((resolve,reject)=>{
  const child=spawn(program,args,{windowsHide:true,env:{...process.env,HF_HUB_OFFLINE:'1',HF_HUB_DISABLE_TELEMETRY:'1',DO_NOT_TRACK:'1'},stdio:['ignore','ignore','pipe']});
  const timer=setTimeout(()=>{child.kill();reject(Error('Mülakat soru sesi hazırlanamadı; yeniden dene.'));},60000);
  child.stderr.on('data',()=>{});
  child.on('error',()=>{clearTimeout(timer);reject(Error('Yerel mülakat ses motoru başlatılamadı.'));});
  child.on('close',code=>{clearTimeout(timer);code===0?resolve():reject(Error('Yerel mülakat sesini üretme işlemi tamamlanamadı.'));});
 });
}
export async function ensureInterviewAudio(root,base,item,voice){
 if(item.kind!=='interview'||item.audioProfile!==INTERVIEW_AUDIO_PROFILE)return null;
 if(voice.engine!=='piper')throw Error('Bu mülakat sesleri yerel Piper kurulumu gerektirir.');
 const id=interviewAudioKey(voice.key,item.text),file=path.join(base,'prompts',id+'.wav');
 if(existsSync(file))return file;
 if(locks.has(file))return locks.get(file);
 const work=(async()=>{
  const input=file+'.txt',raw=file+'.raw.tmp.wav',paced=file+'.paced.tmp.wav',chunks=raw+'.chunks.json';
  try{
   await writeFile(input,item.text,'utf8');
   await run(voice.python,[path.join(root,'speech-neural.py'),input,raw,String(voice.lengthScale),'sentence-chunks']);
   await run(path.join(root,'runtime','speech-venv','Scripts','python.exe'),[path.join(root,'speech-interview-pace.py'),input,raw,paced,chunks]);
   await rename(paced,file);return file;
  }finally{await Promise.all([input,raw,paced,chunks].map(f=>rm(f,{force:true})));}
 })();locks.set(file,work);
 try{return await work;}finally{locks.delete(file);}
}
