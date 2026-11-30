import path from 'node:path';
import {existsSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
export async function speechVoice(root,base){
 let settings;
 try{settings=JSON.parse(await readFile(path.join(base,'tts-settings.json'),'utf8'));}catch(e){if(e.code!=='ENOENT')throw Error('Soru sesi ayar dosyası okunamadı.');}
 if(!settings||settings.engine==='windows')return {engine:'windows',key:'windows-en-US-v1',label:'Windows Zira · eski yerel ses'};
 if(settings.engine!=='piper'||settings.voice!=='en_US-lessac-high'||![1,1.12].includes(settings.lengthScale))throw Error('Desteklenmeyen yerel ses ayarı.');
 const python=path.join(root,'runtime','tts-venv','Scripts','python.exe'),model=path.join(root,'runtime','tts-models','en_US-lessac-high.onnx');
 if(!existsSync(python)||!existsSync(model)||!existsSync(model+'.json'))throw Error('Doğal ses kurulumu eksik. Wordwise_Dogal_Ses_Kur.cmd dosyasını çalıştır.');
 return {engine:'piper',key:'piper-en_US-lessac-high-length'+settings.lengthScale+'-normalized-v1',lengthScale:settings.lengthScale,label:'Piper Lessac high · yerel sinir ağı sesi'+(settings.lengthScale===1.12?' · ölçülmüş örneklere göre daha sakin tempo':''),python};
}
