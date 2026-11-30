"""User-run opt-in installer; downloads software/model once, then synthesizes offline."""
import json, subprocess, sys, venv, wave
from pathlib import Path
root = Path(__file__).resolve().parent
env = root/'runtime'/'tts-venv'
py = env/'Scripts'/'python.exe'
pip_python = root/'runtime'/'speech-venv'/'Scripts'/'python.exe'
models = root/'runtime'/'tts-models'
previews = root/'data'/'speech'/'previews'
def run(args):
    subprocess.run([str(a) for a in args], check=True)
def main():
    print('Piper ve ABD Ingilizcesi ses modeli indiriliyor. Ucretli API kullanilmaz.', flush=True)
    print('Sonraki ses uretimi bu bilgisayarda, cevrimdisi calisir.', flush=True)
    venv.EnvBuilder(with_pip=False).create(env)
    run([pip_python,'-m','pip','--python',py,'install','piper-tts','--disable-pip-version-check'])
    models.mkdir(parents=True,exist_ok=True)
    run([py,'-m','piper.download_voices','en_US-lessac-high','--data-dir',models])
    previews.mkdir(parents=True,exist_ok=True)
    samples=['Welcome to our new student help desk.',
        'You can print your class schedule at the desk beside the door.',
        'Before you leave today, check that your contact details on the registration form are correct.']
    for i,text in enumerate(samples,1):
        input_file=previews/f'natural-{i}.txt';output_file=previews/f'natural-{i}.wav'
        input_file.write_text(text,encoding='utf-8')
        run([py,root/'speech-neural.py',input_file,output_file])
        with wave.open(str(output_file),'rb') as f:
            assert f.getnframes()>1000 and f.getframerate()>8000
            assert f.getnframes()/f.getframerate()<[8,10,12][i-1], 'Sample exceeds response window'
    # Activate only after the package, voice and actual output files all pass.
    target=root/'data'/'speech'/'tts-settings.json'
    temp=target.with_suffix('.tmp')
    temp.write_text(json.dumps({'engine':'piper','voice':'en_US-lessac-high','lengthScale':1.0}),encoding='utf-8')
    temp.replace(target)
    print('Kuruldu. Wordwise sayfasini yenile. Ses ornekleri: '+str(previews),flush=True)
if __name__=='__main__':
    try:main()
    except Exception as e:
        print('Kurulum tamamlanamadi; yeni ses etkinlestirilmedi. '+str(e),file=sys.stderr)
        sys.exit(1)
