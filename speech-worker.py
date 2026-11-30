"""Local-only ASR worker. Never supplies the target sentence to the recognizer."""
import sys, json, os
from pathlib import Path
os.environ['HF_HUB_DISABLE_SYMLINKS_WARNING'] = '1'
ROOT = Path(__file__).resolve().parent
MODEL_ROOT = ROOT / 'runtime' / 'models'

def main():
    import numpy as np
    from faster_whisper import WhisperModel
    from faster_whisper.audio import decode_audio
    from faster_whisper.vad import get_speech_timestamps, VadOptions
    model = None
    loaded_model = None
    for line in sys.stdin:
        request = json.loads(line)
        try:
            model_name = request.get('model', 'small.en')
            if model_name not in ('small.en', 'medium.en'):
                raise ValueError('Unsupported local ASR model')
            audio = decode_audio(request['file'], sampling_rate=16000)
            duration = len(audio) / 16000
            if duration > 65 or duration < .1:
                raise ValueError('Kayıt süresi 0.1–65 saniye olmalı.')
            frames = [float(np.sqrt(np.mean(audio[i:i+1600] ** 2))) for i in range(0, len(audio), 1600)]
            peak = float(np.max(np.abs(audio)))
            silent = peak < .004 or sum(v > .003 for v in frames) < 2
            segments, words = [], []
            if not silent:
                if model is None or loaded_model != model_name:
                    model = None
                    model = WhisperModel(str(MODEL_ROOT / model_name), device='cpu', compute_type='int8', local_files_only=True, cpu_threads=4)
                    loaded_model = model_name
                result, info = model.transcribe(audio, language='en', beam_size=5, vad_filter=True,
                    condition_on_previous_text=False, word_timestamps=True)
                for seg in result:
                    if seg.no_speech_prob > .8:
                        continue
                    segments.append({'start': round(seg.start, 2), 'end': round(seg.end, 2), 'text': seg.text.strip()})
                    for w in seg.words or []:
                        words.append({'start': round(w.start, 2), 'end': round(w.end, 2), 'word': w.word.strip(), 'probability': round(w.probability, 3)})
            transcript = ' '.join(s['text'] for s in segments).strip()
            if not silent and not transcript:
                raise ValueError('Ses mevcut fakat metin çıkarılamadı. Bu teknik belirsizlik 0 puan değildir; kaydı yeniden çözümle.')
            gaps = [max(0, b['start'] - a['end']) for a, b in zip(words, words[1:])]
            # Independent acoustic speech activity; ASR can normalize hesitations away.
            spans = [] if silent else get_speech_timestamps(audio, VadOptions(
                min_speech_duration_ms=100, min_silence_duration_ms=200, speech_pad_ms=0))
            activity = [{'start': round(s['start']/16000, 2), 'end': round(s['end']/16000, 2)} for s in spans]
            pauses = [{'start': a['end'], 'end': b['start'], 'seconds': round(b['start']-a['end'], 2)}
                for a, b in zip(activity, activity[1:]) if b['start']-a['end'] >= .5]
            speech_seconds = sum(s['end']-s['start'] for s in activity)
            value = {'text': transcript, 'duration': round(duration, 2), 'words': words, 'segments': segments,
                'metrics': {'wordsPerMinute': round(len(words) / duration * 60), 'pausesOverOneSecond': int(sum(g > 1 for g in gaps)),
                    'diagnosticsVersion': 'speech-activity-v1', 'speechActivity': activity, 'internalPauses': pauses,
                    'startDelaySeconds': activity[0]['start'] if activity else None,
                    'speechSeconds': round(speech_seconds, 2),
                    'activityWordsPerMinute': round(len(words)/speech_seconds*60) if speech_seconds else None,
                    'pauseThresholdSeconds': .5, 'fluencyAssessed': False,
                    'clippedFraction': round(float(np.mean(np.abs(audio) >= .99)), 4), 'silent': silent,
                    'lowConfidenceWords': int(sum(w['probability'] < .5 for w in words))},
                'model': 'faster-whisper ' + model_name + ' / CPU int8', 'pronunciationAssessed': False}
            print(json.dumps({'id': request['id'], 'result': value}, ensure_ascii=False), flush=True)
        except Exception as e:
            print(json.dumps({'id': request['id'], 'error': 'Ses çözümlenemedi. Yerel ses motorunu ve kayıt dosyasını kontrol et. ' + str(e)[:180]}, ensure_ascii=False), flush=True)

if __name__ == '__main__':
    main()
