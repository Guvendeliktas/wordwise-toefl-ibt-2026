"""Offline processing of authored Repeat prompts, never user recordings.

Preserve native Piper timing within a broad editorial syllable-rate band.
Only demonstrably quiet long gaps are shortened. No fixed word-rate target.
"""
import os
os.environ.update(HF_HUB_OFFLINE='1',HF_HUB_DISABLE_TELEMETRY='1',DO_NOT_TRACK='1')
import json,sys,wave,re
from pathlib import Path
from fractions import Fraction
import numpy as np
import av
from faster_whisper.audio import decode_audio
from faster_whisper.vad import get_speech_timestamps,VadOptions

PROFILE='repeat-natural-flow-v1'
MIN_SPS,MAX_SPS=4.0,4.6
MIN_RATE,MAX_RATE=.90,1.20

def timestamps(audio,sr):
    if sr!=16000:
        # Deterministic linear resampling for VAD only, never the output audio.
        audio=np.interp(np.arange(round(len(audio)*16000/sr))*sr/16000,np.arange(len(audio)),audio).astype(np.float32)
    return get_speech_timestamps(audio,VadOptions(min_speech_duration_ms=100,min_silence_duration_ms=200,speech_pad_ms=0))

def measure(audio,sr,syllables,text):
    spans=timestamps(audio,sr)
    if not spans:raise ValueError('No speech in authored prompt')
    span=(spans[-1]['end']-spans[0]['start'])/16000
    return dict(speechSpan=span,syllablesPerSecond=syllables/span,
        wordsPerMinute=len(re.findall(r"[a-z]+(?:['’][a-z]+)*",text,re.I))/span*60,
        pauses=[(b['start']-a['end'])/16000 for a,b in zip(spans,spans[1:])])

def stretch(audio,sr,rate):
    if abs(rate-1)<.003:return audio.copy()
    frame=av.AudioFrame.from_ndarray(audio.astype(np.float32).reshape(1,-1),format='fltp',layout='mono')
    frame.sample_rate=sr;frame.time_base=Fraction(1,sr);frame.pts=0
    graph=av.filter.Graph();source=graph.add_abuffer(sample_rate=sr,format='fltp',layout='mono',time_base=Fraction(1,sr))
    tempo=graph.add('atempo',str(rate));sink=graph.add('abuffersink')
    source.link_to(tempo);tempo.link_to(sink);graph.configure();source.push(frame);source.push(None)
    parts=[]
    while True:
        try:parts.append(sink.pull().to_ndarray().reshape(-1))
        except (av.error.BlockingIOError,av.error.EOFError):break
    if not parts:raise ValueError('No tempo output')
    return np.concatenate(parts)

def process(raw,out,syllables,text):
    if not isinstance(syllables,int) or not 9<=syllables<=25:raise ValueError('Invalid editorial syllable count')
    with wave.open(str(raw),'rb') as w:
        if w.getnchannels()!=1 or w.getsampwidth()!=2:raise ValueError('Expected mono PCM16')
        sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768
    before=measure(a,sr,syllables,text);spans=timestamps(a,sr);cuts=[]
    # Keep 40ms of original audio at each VAD boundary, including soft onsets.
    for left,right in zip(spans,spans[1:]):
        start=round(left['end']/16000*sr)+round(.04*sr)
        end=round(right['start']/16000*sr)-round(.04*sr)
        quiet=a[start:end]
        # Do not cut a VAD gap containing low-level speech or other audio.
        if len(quiet)<=round(.28*sr) or np.sqrt(np.mean(quiet**2))>.004 or np.max(np.abs(quiet))>.025:continue
        keep=round(.20*sr) # Plus preserved 40ms at either side = ~280ms pause.
        extra=len(quiet)-keep;mid=(start+end)//2
        cuts.append((mid-extra//2,mid+(extra-extra//2)))
    parts=[];cursor=0
    for start,end in cuts:parts.append(a[cursor:start]);cursor=end
    parts.append(a[cursor:]);trimmed=np.concatenate(parts)
    native=measure(trimmed,sr,syllables,text)
    sps=native['syllablesPerSecond']
    rate=max(MIN_RATE,min(MAX_RATE,MIN_SPS/sps if sps<MIN_SPS else MAX_SPS/sps if sps>MAX_SPS else 1))
    output=stretch(trimmed,sr,rate)
    # Remove only excess file-edge silence; keep 80ms/100ms around speech.
    final_spans=timestamps(output,sr)
    if not final_spans:raise ValueError('Processed prompt has no speech')
    lo=max(0,round(final_spans[0]['start']/16000*sr)-round(.08*sr))
    hi=min(len(output),round(final_spans[-1]['end']/16000*sr)+round(.10*sr))
    output=output[lo:hi]
    if not np.isfinite(output).all():raise ValueError('Invalid PCM')
    with wave.open(str(out),'wb') as w:
        w.setparams((1,2,sr,0,'NONE','not compressed'));w.writeframes(np.clip(output*32767,-32768,32767).astype('<i2').tobytes())
    return dict(profile=PROFILE,syllables=syllables,tempoFactor=rate,quietGapsShortened=len(cuts),duration=len(output)/sr,
        before=before,after=measure(output,sr,syllables,text))

if __name__=='__main__':
    raw,out,spec=sys.argv[1:4];item=json.loads(Path(spec).read_text(encoding='utf-8-sig'))
    print(json.dumps(process(raw,out,item['syllables'],item['text'])))
