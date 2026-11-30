"""Local authored-question pacing. No user recordings or network access.

Profile is based on eight ETS example questions, not an official ETS standard.
Sentence chunks come directly from Piper. VAD only locates existing audio gaps.
"""
import os
# This pipeline uses installed local models only; opt out before library imports.
os.environ['HF_HUB_OFFLINE']='1'
os.environ['HF_HUB_DISABLE_TELEMETRY']='1'
os.environ['DO_NOT_TRACK']='1'
import json,re,sys,wave,math
from pathlib import Path
from fractions import Fraction
import av,numpy as np
from faster_whisper.vad import get_speech_timestamps,VadOptions
from faster_whisper.audio import decode_audio

PROFILE='interview-ets-two-tests-v1'
# Edge pads and FFmpeg windows are included here; independent VAD QA measures
# the resulting first-to-last speech pace (~146 wpm), not just file duration.
TARGET_WPM=143.0
SENTENCE_PAUSE=.48

def stretch(audio,sr,rate):
 if abs(rate-1)<.002:return audio
 frame=av.AudioFrame.from_ndarray(audio.astype(np.float32).reshape(1,-1),format='fltp',layout='mono')
 frame.sample_rate=sr;frame.time_base=Fraction(1,sr);frame.pts=0
 graph=av.filter.Graph();src=graph.add_abuffer(sample_rate=sr,format='fltp',layout='mono',time_base=Fraction(1,sr))
 tempo=graph.add('atempo',str(rate));sink=graph.add('abuffersink')
 src.link_to(tempo);tempo.link_to(sink);graph.configure();src.push(frame);src.push(None)
 result=[]
 while True:
  try:result.append(sink.pull().to_ndarray().reshape(-1))
  except (av.error.BlockingIOError,av.error.EOFError):break
 if not result:raise ValueError('No atempo output')
 return np.concatenate(result)

def pace(text,raw,output,chunks):
 with wave.open(str(raw),'rb') as wav:
  sr=wav.getframerate();assert wav.getnchannels()==1 and wav.getsampwidth()==2
  a=np.frombuffer(wav.readframes(wav.getnframes()),dtype='<i2').astype(np.float32)/32768
 vad_audio=decode_audio(str(raw),sampling_rate=16000)
 parts=[];gaps=[]
 for chunk in chunks:
  start,end=chunk['startFrame'],chunk['endFrame']
  assert 0<=start<end<=len(a)
  va=vad_audio[round(start/sr*16000):round(end/sr*16000)]
  spans=get_speech_timestamps(va,VadOptions(min_speech_duration_ms=100,min_silence_duration_ms=200,speech_pad_ms=0))
  if not spans:raise ValueError('A synthesized sentence has no speech activity')
  # Edge pads preserve soft onsets and endings; VAD never rewrites words.
  padded=[(max(0,round(s['start']/16000*sr)-round(.04*sr)),min(end-start,round(s['end']/16000*sr)+round(.04*sr))) for s in spans]
  for j,(left,right) in enumerate(padded):
   if parts:
    if j==0:gaps.append(SENTENCE_PAUSE)
    else:
     original=(padded[j][0]-padded[j-1][1])/sr
     gaps.append(.24 if original<.42 else .48 if original<.8 else .64)
   parts.append(a[start+left:start+right])
 words=len(re.findall(r"[a-z]+(?:['’][a-z]+)*",text,re.I))
 desired=words/TARGET_WPM*60
 spoken=sum(len(p)/sr for p in parts)
 available=desired-sum(gaps)
 if available<=0:raise ValueError('Pause budget exceeds question duration')
 rate=spoken/available
 if not .5<=rate<=1.5:raise ValueError('Unexpected tempo correction')
 def assemble(speed):
  seq=[]
  for i,p in enumerate(parts):
   if i:seq.append(np.zeros(round(gaps[i-1]*sr),dtype=np.float32))
   seq.append(stretch(p,sr,speed))
  return np.concatenate(seq)
 result=assemble(rate)
 # FFmpeg overlap windows cause small duration differences; one bounded correction.
 corrected=(len(result)/sr-sum(gaps))/available
 if abs(corrected-1)>.006:
  rate*=corrected;result=assemble(rate)
 result=np.concatenate([np.zeros(round(.08*sr)),result,np.zeros(round(.10*sr))])
 with wave.open(str(output),'wb') as wav:
  wav.setparams((1,2,sr,0,'NONE','not compressed'))
  wav.writeframes(np.clip(result*32767,-32768,32767).astype('<i2').tobytes())
 return {'profile':PROFILE,'words':words,'duration':len(result)/sr,'targetWpm':TARGET_WPM,'tempoFactor':rate,'insertedPauses':gaps,'sentenceChunks':len(chunks)}

if __name__=='__main__':
 textfile,raw,out,chunksfile=sys.argv[1:5]
 report=pace(Path(textfile).read_text(encoding='utf-8-sig'),raw,out,json.loads(Path(chunksfile).read_text(encoding='utf-8')))
 print(json.dumps(report))
