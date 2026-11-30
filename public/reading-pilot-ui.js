// The pilot uses the ordinary practice routes and progress stores.
export function readingPilotPanel(state, words, sets, esc) {
 const retired=new Set(state.learning?.retired||[]);
 const rows=[...words.map(s=>({...s,route:'exercise/'+s.id,attempts:state.attempts||[],drafts:state.drafts||{}})),...sets.map(s=>({...s,route:'read/'+s.id,attempts:state.reading?.attempts||[],drafts:state.reading?.drafts||{}}))].filter(s=>s.id.startsWith('reading-pilot-')&&!retired.has(s.id));
 if(!rows.length)return '';
 const count=kind=>rows.filter(s=>kind==='words'?s.task==='complete-words':s.task===kind).length;
 return '<section class="panel wide-panel"><div class="section-head"><h2>Practice library · '+rows.length+' exercises</h2></div><p>Complete the Words: '+count('words')+' original passages. Try a passage without hints, then review the evidence for each answer. Difficulty labels are editorial estimates.</p><div class="test-catalog">'+rows.map(s=>{const done=s.attempts.some(a=>a.passageId===s.id),draft=s.drafts[s.id];return '<article><span class="status-line">'+(s.task==='academic'?'Academic Passage':s.task==='daily-life'?'Daily Life':'Complete the Words')+(s.practiceLevel?' · '+esc(s.practiceLevel):'')+' · '+(done?'Tamamlandı':draft?'Başlandı':'Yeni')+'</span><h3 lang="en">'+esc(s.title)+'</h3><a class="btn secondary small" href="#'+s.route+'">'+(draft?'Devam et':done?'Tekrar çalış':'Başla')+'</a></article>';}).join('')+'</div><p class="footnote">Aynı metni tekrar çözmek yeni içerikte başarı sayılmaz. <a href="#error-notebook">Somut hatalarımı incele</a></p></section>';
}
