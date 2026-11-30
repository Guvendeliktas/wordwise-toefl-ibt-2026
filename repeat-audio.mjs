import path from 'node:path';
import {existsSync} from 'node:fs';
import {writeFile,rename,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import {REPEAT_AUDIO_PROFILE} from './public/repeat-audio-profile.js';
export {REPEAT_AUDIO_PROFILE};
export function repeatAudioKey(voiceKey,item){
 return createHash('sha256').update(voiceKey+':'+REPEAT_AUDIO_PROFILE+':'+item.syllables+':'+item.text).digest('hex');
}
const locks=new Map();
export async function ensureRepeatAudio(root,base,item,voice,raw){
 if(item.kind!=='repeat'||item.audioProfile!==REPEAT_AUDIO_PROFILE)return null;
 if(voice.engine!=='piper')throw Error('Akıcı tekrar sesleri için yerel Piper kurulumu gerekli.');
 if(!Number.isInteger(item.syllables)||item.syllables<9||item.syllables>25)throw Error('Tekrar cümlesinin hece kaydı geçersiz.');
 const file=path.join(base,'prompts',repeatAudioKey(voice.key,item)+'.wav');
 if(existsSync(file))return file;
 if(locks.has(file))return locks.get(file);
 const work=(async()=>{
  const spec=file+'.spec.tmp.json',temp=file+'.flow.tmp.wav';
  try{
   const source=typeof raw==='function'?await raw():raw;
   await writeFile(spec,JSON.stringify({text:item.text,syllables:item.syllables}),'utf8');
   await new Promise((resolve,reject)=>{
    const child=spawn(path.join(root,'runtime','speech-venv','Scripts','python.exe'),[path.join(root,'speech-repeat-flow.py'),source,temp,spec],{windowsHide:true,env:{...process.env,HF_HUB_OFFLINE:'1',HF_HUB_DISABLE_TELEMETRY:'1',DO_NOT_TRACK:'1'},stdio:['ignore','ignore','ignore']});
    const timer=setTimeout(()=>{child.kill();reject(Error('Tekrar sesi düzenlenemedi; yeniden dene.'));},60000);
    child.on('error',()=>{clearTimeout(timer);reject(Error('Yerel tekrar ses işleyicisi başlatılamadı.'));});
    child.on('close',code=>{clearTimeout(timer);code===0?resolve():reject(Error('Tekrar sesi düzenlenemedi; eski ses korunuyor.'));});
   });
   await rename(temp,file);return file;
  }finally{await Promise.all([spec,temp].map(f=>rm(f,{force:true})));}
 })();locks.set(file,work);
 try{return await work;}finally{locks.delete(file);}
}
