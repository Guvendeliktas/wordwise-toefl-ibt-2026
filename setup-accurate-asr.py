"""Explicitly selected offline medium.en upgrade. Never uploads recordings."""
import json, os, sys
from pathlib import Path

root=Path(__file__).resolve().parent

def main():
    from huggingface_hub import snapshot_download
    from faster_whisper import WhisperModel
    print('Ingilizce medium.en indiriliyor (~1.53 GB). Ucretli API yok.',flush=True)
    print('Ses kayitlari bilgisayarda kalir. Cozumleme small.en modelinden daha yavas olabilir.',flush=True)
    target=root/'runtime/models/medium.en'
    snapshot_download('Systran/faster-whisper-medium.en',local_dir=target,
        allow_patterns=['config.json','model.bin','tokenizer.json','vocabulary.txt'])
    assert all((target/f).is_file() for f in ['config.json','model.bin','tokenizer.json','vocabulary.txt'])
    print('Model CPU int8 ile yuklenerek dogrulaniyor...',flush=True)
    model=WhisperModel(str(target),device='cpu',compute_type='int8',local_files_only=True,cpu_threads=4)
    previews=sorted((root/'data/speech/previews').glob('natural-*.wav'))[:3]
    checks=[]
    for f in previews:
        segments,_=model.transcribe(str(f),language='en',beam_size=5,condition_on_previous_text=False,vad_filter=True)
        text=' '.join(s.text.strip() for s in segments)
        assert text.strip(),'Ornek ses cozumlenemedi; etkinlestirilmedi.'
        checks.append({'file':f.name,'text':text})
    assert len(checks)==3,'Uc yerel ornek ses bulunamadi; once dogal ses kurulumunu tamamla.'
    base=root/'data/speech';base.mkdir(parents=True,exist_ok=True)
    (base/'medium-asr-check.json').write_text(json.dumps({'model':'medium.en','previews':checks,'userAudioUploaded':False},indent=2),encoding='utf-8')
    temp=base/'asr-settings.json.tmp'
    temp.write_text(json.dumps({'model':'medium.en'}),encoding='utf-8')
    os.replace(temp,base/'asr-settings.json')
    print('medium.en dogrulandi ve secildi. Wordwise_Yeniden_Baslat.cmd calistir, sonra Ctrl+F5 yap.',flush=True)
    print('Eski kayitlar ve puanlar degistirilmedi. Daha buyuk model de hata yapabilir.',flush=True)

if __name__=='__main__':
    try: main()
    except Exception as e:
        print('Kurulum tamamlanamadi; mevcut model ayari korundu. '+str(e),flush=True)
        sys.exit(1)
