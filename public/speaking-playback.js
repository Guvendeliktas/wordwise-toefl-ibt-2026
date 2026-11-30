import {REPEAT_AUDIO_PROFILE} from './repeat-audio-profile.js';
import {repeatPlaybackRates} from './repeat-playback-rates.js';
import {interviewPlaybackRates} from './interview-playback-rates.js';
// Fallback for older paced WAVs; current questions use individual measurements.
// Recording windows begin only after playback ends and remain unchanged.
export const INTERVIEW_PLAYBACK_RATE=145.715/146.485;
export function configurePromptPlayback(audio,item){
 audio.playbackRate=item.audioProfile===REPEAT_AUDIO_PROFILE?1:item.kind==='interview'?(interviewPlaybackRates[item.id]??(item.audioProfile==='interview-ets-two-tests-v1'?INTERVIEW_PLAYBACK_RATE:0.85)):(repeatPlaybackRates[item.id]??1);
 audio.preservesPitch=true;
}
export function assertPromptAudioProfile(status,item){
 if(item.audioProfile===REPEAT_AUDIO_PROFILE&&status.repeatAudioProfile!==REPEAT_AUDIO_PROFILE)throw Error('Akıcı tekrar seslerini yüklemek için Wordwise_Yeniden_Baslat.cmd dosyasını çalıştır, sonra Ctrl+F5 yap.');
 if(item.audioProfile==='interview-ets-two-tests-v1'&&status.interviewAudioProfile!==item.audioProfile){
  throw Error('Yeni mülakat seslerini yüklemek için Wordwise_Yeniden_Baslat.cmd dosyasını çalıştır, sonra Ctrl+F5 yap.');
 }
}
