import path from 'node:path';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';

export async function speechAsr(root,base){
 let settings;
 try{settings=JSON.parse(await readFile(path.join(base,'asr-settings.json'),'utf8'));}catch(e){if(e.code!=='ENOENT')throw Error('Ses tanıma ayarı okunamadı.');}
 const model=settings?.model||'small.en';
 if(!['small.en','medium.en'].includes(model))throw Error('Desteklenmeyen yerel ses tanıma modeli.');
 const ready=existsSync(path.join(root,'runtime/speech-venv/Scripts/python.exe'))&&['model.bin','config.json','tokenizer.json','vocabulary.txt'].every(f=>existsSync(path.join(root,'runtime/models',model,f)));
 return {model,ready,label:'faster-whisper '+model+' · CPU int8 · yerel',timeoutMs:model==='medium.en'?600000:180000};
}
