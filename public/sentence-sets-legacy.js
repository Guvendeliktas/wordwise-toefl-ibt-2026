// Original ten-item practice sets. Difficulty is an instructional sequence, not ETS calibration.
const settings=[
 ['Library Bookings','the library','the first year students','the library manager','the room reservation policy','reserve a study room','Monday'],
 ['Photography Workshop','the photography studio','the photography students','the workshop organizer','the camera loan policy','borrow a digital camera','Tuesday'],
 ['Garden Volunteers','the garden office','the garden volunteers','the volunteer coordinator','the planting schedule','join the planting session','Wednesday'],
 ['Museum Exhibition','the museum entrance','the exhibition guides','the museum director','the exhibition guide','attend the opening tour','Thursday'],
 ['Laboratory Access','the laboratory reception','the research assistants','the laboratory supervisor','the laboratory access policy','use the testing equipment','Friday'],
 ['Campus Concert','the concert hall','the student musicians','the concert organizer','the rehearsal timetable','book a rehearsal room','Saturday'],
 ['Career Appointments','the careers office','the graduating students','the careers adviser','the interview schedule','arrange a practice interview','Monday'],
 ['Student Housing','the housing office','the new residents','the housing manager','the residence handbook','request a room change','Tuesday'],
 ['Language Exchange','the language center','the language partners','the language tutor','the conversation schedule','attend a conversation session','Wednesday'],
 ['Community Sports','the sports reception','the tennis players','the sports coordinator','the court booking policy','reserve a tennis court','Thursday'],
 ['Fieldwork Planning','the geography department','the fieldwork students','the fieldwork supervisor','the field trip itinerary','collect a sample kit','Friday'],
 ['Theater Production','the theater entrance','the drama students','the stage manager','the production schedule','join the backstage tour','Saturday'],
 ['Writing Support','the writing center','the visiting students','the writing tutor','the appointment guide','book a writing consultation','Monday'],
 ['Engineering Projects','the engineering workshop','the design students','the engineering technician','the equipment safety guide','use the design software','Tuesday'],
 ['Student Newspaper','the newspaper office','the student reporters','the newspaper editor','the publication timetable','submit a news article','Wednesday'],
 ['Recycling Initiative','the recycling station','the environmental volunteers','the recycling coordinator','the collection timetable','join the recycling team','Thursday'],
 ['Public Lecture','the lecture theater','the guest speakers','the lecture organizer','the presentation schedule','attend the guest lecture','Friday'],
 ['Community Tutoring','the tutoring center','the volunteer tutors','the tutoring supervisor','the tutoring handbook','register for tutor training','Saturday'],
 ['Digital Learning','the computer room','the computing students','the support technician','the software installation guide','access the practice software','Monday'],
 ['Student Elections','the election office','the student candidates','the election officer','the campaign timetable','attend the candidate meeting','Tuesday'],
 ['Accessibility Support','the support office','the student representatives','the accessibility adviser','the accessibility guide','arrange a support meeting','Wednesday'],
 ['Ceramics Classes','the ceramics studio','the ceramics students','the ceramics instructor','the kiln booking policy','reserve a pottery wheel','Thursday'],
 ['International Orientation','the international office','the exchange students','the orientation coordinator','the arrival checklist','join the orientation tour','Friday'],
 ['Astronomy Evening','the observatory entrance','the astronomy students','the observation supervisor','the telescope booking guide','attend the observation session','Saturday'],
 ['Alumni Gathering','the alumni office','the visiting graduates','the reunion organizer','the reunion program','register for the campus tour','Monday'],
 ['Debate Preparation','the debate room','the debate participants','the debate chair','the debate timetable','attend the practice debate','Tuesday'],
 ['Research Archive','the archive reception','the history researchers','the archive manager','the document request policy','request an archival document','Wednesday'],
 ['Student Mentoring','the mentoring office','the student mentors','the mentoring coordinator','the mentoring handbook','attend the mentor training','Thursday'],
 ['Food Science','the teaching kitchen','the food science students','the kitchen supervisor','the food safety checklist','take part in the tasting session','Friday'],
 ['Community Innovation','the innovation center','the project participants','the enterprise adviser','the project submission guide','present a project proposal','Saturday']
];
const skills=[['Temel cümle','Özne → be fiili → yer tamlayıcısı sırasını izle.'],['Yardımcı fiille soru','Can → özne → fiilin yalın hâli → tamamlayıcı sırasını kur.'],['Geçmiş zamanda olumsuzluk','Did not ardından fiilin yalın hâli gelir; zaman ifadesi sona yerleşir.'],['Present perfect soru','Have → çoğul özne → already → fiilin üçüncü hâli sırasını kur.'],['Amaç bildirme','Asıl eylemden sonra amaç bildiren to + fiil grubunu yerleştir.'],['Gelecekte edilgen','Will be + fiilin üçüncü hâli edilgendir; alıcı ve zaman tamamlayıcıları ardından gelir.'],['İlgi cümlesi','Who ile başlayan ilgi cümlesi kişiyi açıklar; ana cümlenin yüklemi bu bölümden sonra gelir.'],['Dolaylı soru ve edilgen','Whether ardından düz cümle sırası kullanılır. Has been approved yapısının parçalarını ayırma.'],['Geçmişe aykırı koşul','If bölümünde had + üçüncü hâl, sonuçta would have + üçüncü hâl kullanılır.'],['İç içe yan cümleler','Although karşıtlık bildirir; what ile başlayan yan cümle nesnedir. İkinci bölümde which ilgi cümlesi planı açıklar.']];
const cap=s=>s[0].toUpperCase()+s.slice(1);
export const sentenceSets=settings.map(([title,place,people,agent,document,activity,day],n)=>{
 const id='writing-sentence-set-'+String(n+1).padStart(2,'0');
 const rows=[
  ['Where is the meeting point?',cap(place),'is|near|the main entrance','.'],
  ['Ask whether the activity is available this afternoon.','','Can|I|'+activity+'|this afternoon','?'],
  ['Did everyone get the document yesterday?',cap(people),'did not|receive|'+document+'|yesterday','.'],
  ['Ask whether the students have finished reviewing the document.','','Have|'+people+'|already|checked|'+document,'?'],
  ['Why did you contact the person in charge?','I','contacted|'+agent+'|to ask about|'+document,'.'],
  ['When will the students receive the document?',cap(document),'will be|sent to|'+people+'|before '+day,'.'],
  ['Who will answer our questions about the updated document?',cap(agent),'who|updated|'+document+'|will answer|our questions','.'],
  ['Ask politely whether the document has received approval.','Could you tell me','whether|'+document+'|has been|approved','?'],
  ['Explain how checking the document sooner could have helped.','','If|'+people+'|had checked|'+document+'|earlier,|they would have|noticed the change','.'],
  ['Explain the contrast between understanding the request and choosing a different plan.','','Although|'+people+'|understood|what '+agent+'|had requested,|they chose|a different plan|which required|further approval','.']
 ];
 return {id,title:'Sentence Practice '+String(n+1).padStart(2,'0')+' · '+title,topic:title,items:rows.map(([context,prefix,parts,suffix],i)=>{
  const chunks=parts.split('|'),answer=chunks.map((_,j)=>j),[skill,explanation]=skills[i];
  // Increasing syntactic embedding and, in the second half, a plausible unused form.
  if(i>=5)chunks.push(i===5?'will sent':i===6?'whom':i===7?'has approved been':i===8?'would checked':'had requesting');
  return {id:id+'-q'+String(i+1).padStart(2,'0'),context,prefix,chunks,answer,suffix,skill,difficulty:i+1,explanation:explanation+(i>=5?' Fazladan verilen öbek bu yapıda kullanılmaz.':'')};
 })};
});
