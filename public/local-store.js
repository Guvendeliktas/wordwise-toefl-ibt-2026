import {mergeCompletedAttempts} from './completed-attempts.js';
import {sentenceResetSupersedes} from './sentence-reset-sync.js';

const key='wordwise-v1', marker='wordwise-pending', revKey='wordwise-revision';
let revision=0, pending=null, sending=false, timer, stopped=false;
let saveMessage='Bilgisayara kaydedilir', saveError=false;
export function showSaveStatus(){
  const el=document.querySelector('#local-save-status');
  if(el){el.textContent=saveMessage;el.classList.toggle('save-error',saveError);}
}
function status(message,bad=false){saveMessage=message;saveError=bad;showSaveStatus();}

export async function readBrowserState(){
  const raw=localStorage.getItem(key);
  if(!raw)return null;
  if(!raw.startsWith('gz:'))return JSON.parse(raw);
  const bytes=Uint8Array.from(atob(raw.slice(3)),ch=>ch.charCodeAt(0));
  return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}

// Only immutable history additions can resolve a revision conflict automatically.
const historyPaths=new Set(['speaking.attempts','speaking.resetDrafts','writing.attempts','reading.attempts','tests.attempts','attempts','learning.events']);
export function containsHistory(base,next,path=''){
  if(base===next)return true;
  if(!base||!next||typeof base!=='object'||typeof next!=='object')return false;
  if(Array.isArray(base)){
    if(!Array.isArray(next))return false;
    if(!historyPaths.has(path))return JSON.stringify(base)===JSON.stringify(next);
    const counts=new Map();
    for(const item of next){const s=JSON.stringify(item);counts.set(s,(counts.get(s)||0)+1);}
    return base.every(item=>{const s=JSON.stringify(item),n=counts.get(s)||0;counts.set(s,n-1);return n>0;});
  }
  const keys=Object.keys(base);
  return !Array.isArray(next)&&keys.length===Object.keys(next).length&&keys.every(k=>Object.hasOwn(next,k)&&containsHistory(base[k],next[k],path?path+'.'+k:k));
}

export async function loadLocalState(){
  const r=await fetch('/api/state',{cache:'no-store'});
  if(!r.ok)throw Error('Yerel kayıt okunamadı.');
  const v=await r.json();revision=v.revision;
  let prior;try{prior=await readBrowserState();}catch{}
  const dirty=localStorage.getItem(marker);
  if(v.state?.learning?.resetAt>(prior?.learning?.resetAt||0)||sentenceResetSupersedes(prior,v.state)){
    localStorage.removeItem(marker);return v.state;
  }
  if(dirty&&prior){
    if(Number(localStorage.getItem(revKey))===revision||containsHistory(v.state,prior))return mergeCompletedAttempts(prior,v.state);
    if(!containsHistory(prior,v.state)){
      stopped=true;status('Kayıtlar çakışıyor. Ayarlar’dan yedeğini indir.',true);
      return mergeCompletedAttempts(prior,v.state);
    }
  }
  const restored=mergeCompletedAttempts(v.state,prior);
  if(restored!==v.state)localStorage.setItem(marker,'1');
  else localStorage.removeItem(marker);
  return restored;
}

export async function resumeFromBackup(current,backup){
  if(!stopped)return false;
  const r=await fetch('/api/state',{cache:'no-store'});
  if(!r.ok)throw Error('Disk kaydı okunamadı.');
  const disk=await r.json();
  if(!containsHistory(disk.state,backup)||!containsHistory(current,backup))
    throw Error('Yedek, diskteki ve sekmedeki tüm kayıtları kapsamıyor.');
  revision=disk.revision;stopped=false;return true;
}

async function cacheState(snapshot){
  const json=JSON.stringify(snapshot);
  try{localStorage.setItem(key,json);}
  catch{
    const stream=new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    let binary='';
    for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
    localStorage.setItem(key,'gz:'+btoa(binary));
  }
  if(!stopped)localStorage.setItem(revKey,String(revision));
  localStorage.setItem(marker,'1');
}

async function send(){
  if(sending||!pending)return;
  sending=true;
  let snapshot;
  try{
    while(pending){
      snapshot=pending;pending=null;
      let cached=false;
      try{await cacheState(snapshot);cached=true;}catch{/* Disk saving remains available at browser quota. */}
      if(stopped){
        if(!cached)throw Error('Tarayıcı kaydı yazılamadı.');
        status('Tamamlanan çalışmalar bu tarayıcıda kaydedildi. Disk kaydı çakışıyor.',true);
        continue;
      }
      const r=await fetch('/api/state',{method:'PUT',headers:{'Content-Type':'application/json','X-Wordwise-Local':'1'},body:JSON.stringify({state:snapshot,revision})});
      const v=await r.json();
      if(!r.ok){
        if(r.status===409&&cached){
          stopped=true;
          status('Tamamlanan çalışmalar bu tarayıcıda kaydedildi. Disk kaydı çakışıyor.',true);
          continue;
        }
        if(r.status===409)stopped=true;
        throw Error(v.error||'Yerel dosya kaydedilemedi.');
      }
      revision=v.revision;
      localStorage.removeItem(marker);
    }
    if(!stopped)status('Bilgisayara kaydedildi');
  }catch(e){pending??=snapshot;status(e.message+' Ayarlar’dan güncel yedeği indirebilirsin.',true);}
  finally{sending=false;}
}
export function saveLocalState(state){
  pending=structuredClone(state);status('Kaydediliyor…');
  clearTimeout(timer);timer=setTimeout(send,250);
}
export async function flushLocalState(){clearTimeout(timer);await send();while(sending)await new Promise(r=>setTimeout(r,30));}
window.addEventListener('beforeunload',e=>{if(pending||sending){e.preventDefault();e.returnValue='';}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&pending)void flushLocalState();});
