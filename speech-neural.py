"""Offline Piper rendering. Only authored prompts are synthesized, no user recordings."""
import os
os.environ['HF_HUB_OFFLINE']='1'
os.environ['HF_HUB_DISABLE_TELEMETRY']='1'
os.environ['DO_NOT_TRACK']='1'
import sys, wave, json
from pathlib import Path
from piper import PiperVoice, SynthesisConfig
root = Path(__file__).resolve().parent
model = root/'runtime'/'tts-models'/'en_US-lessac-high.onnx'
length_scale = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
if length_scale not in (1.0, 1.12):
    raise ValueError('Unsupported synthesis tempo')
voice = PiperVoice.load(str(model), use_cuda=False)
with wave.open(sys.argv[2], 'wb') as output:
    text=Path(sys.argv[1]).read_text(encoding='utf-8-sig')
    config=SynthesisConfig(length_scale=length_scale, normalize_audio=True)
    if len(sys.argv)>4 and sys.argv[4]=='sentence-chunks':
        output.setparams((1,2,voice.config.sample_rate,0,'NONE','not compressed'))
        chunks=[];offset=0
        for chunk in voice.synthesize(text,config):
            output.writeframes(chunk.audio_int16_bytes)
            count=len(chunk.audio_int16_bytes)//2
            chunks.append({'startFrame':offset,'endFrame':offset+count});offset+=count
        Path(sys.argv[2]+'.chunks.json').write_text(json.dumps(chunks),encoding='utf-8')
    else:
        voice.synthesize_wav(text,output,syn_config=config)
