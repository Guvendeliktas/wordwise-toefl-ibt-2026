// Keep disclosures open through a genuine result update; never across different attempts.
export function rememberSpeakingDetails(main,route,previousRoute){
 if(route!==previousRoute||!route.startsWith('speak-result/'))return null;
 return new Map([...main.querySelectorAll('details[data-speech-detail]')].map(d=>[d.dataset.speechDetail,d.open]));
}
export function restoreSpeakingDetails(main,state){
 if(!state)return;
 for(const d of main.querySelectorAll('details[data-speech-detail]'))if(state.has(d.dataset.speechDetail))d.open=state.get(d.dataset.speechDetail);
}
