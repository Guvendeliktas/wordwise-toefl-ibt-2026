import {q} from './sentence-authoring.js';
// Keep seven reviewed items in each form. Replace three over-repeated structures
// with individually authored items; existing versions remain in writing-data.js.
const revisions=[
[[0,3,8],[
q('The team keeps postponing the design decision.','we|cannot|afford|to spend|another week|discussing|the same options','Afford to','Cannot afford to spend zaman kaybını göze alamamayı anlatır; spend time discussing -ing alır.'),
q('Would a smaller room be suitable for the demonstration?','that|depends on|whether|there|is|enough space|to move around','Whether ve enough','Depends on whether yan cümle alır; enough space to move yeterliliği belirtir.'),
q('I wish we had tested the model before the meeting.','had|we|done that,|we|would have noticed|the loose part|much earlier','Devrik koşul','Had we done that geçmiş koşul devrikliğidir; would have noticed gerçekleşmeyen sonucu anlatır.')]],
[[1,4,9],[
q('The interviewee wants to read the transcript before we publish it.','we|should|give|her|an opportunity|to check|the quotations','Opportunity to','An opportunity to check fırsatın içeriğini anlatır; give her iki nesnelidir.'),
q('Why do you keep both the edited and original recordings?','so that|future researchers|can|see|what|has|been removed','So that edilgen','So that amaç belirtir; what has been removed edilgen isim cümlesidir.'),
q('Some names in the interview are difficult to recognize.','is|there|anyone|familiar with the area|who|could help|us identify them','Familiar with','Familiar with sıfat öbeği anyone sözcüğünü niteler; could help us identify yalın fiil alır.',{suffix:'?'})]],
[[2,5,8],[
q('The new bus route passes close to my workplace.','taking|that service|would|save|me|having to change|twice','Save nesne -ing','Taking that service öznedir; save me having to change aktarma zorunluluğunu ortadan kaldırmayı anlatır.'),
q('They have not announced when the temporary stop will close.','we|ought|to ask for|an update|rather than|rely on|the old notice','Rather than','Ought to ask rather than rely iki fiili bağlar; rely on edatı korunur.'),
q('The driver did not stop even though we were waiting.','he|may|not|have realized|that|anyone|wanted to board','Modal perfect','May not have realized geçmişe ilişkin olasılıktır; that yan cümlesi fark edilmeyen durumu anlatır.')]],
[[0,4,7],[
q('I find it hard to shape such a large piece.','would|working with|less clay|make|it|easier|to control','Gerund özne','Working with less clay öznedir; make it easier to control nesne-sıfat-mastar yapısıdır.',{suffix:'?'}),
q('The instructor wants us to keep our first attempts.','comparing|them|with later work|can|help|us|recognize our progress','Compare with','Comparing them with later work öznedir; help us recognize yalın fiil alır.'),
q('I put the bowl on the shelf before realizing it was still wet.','I|should|have waited|until|the surface|was|completely dry','Should have','Should have waited geçmişte yapılması gerekeni belirtir; until was dry zaman koşuludur.')]],
[[1,3,6],[
q('The review tells us very little about the writer’s argument.','it|focuses on|describing|the setting|instead of|explaining|the central idea','Edat sonrası -ing','Focuses on describing ve instead of explaining edatlardan sonra -ing kullanır.'),
q('Everyone seems to interpret the final paragraph differently.','that|is|what|makes|the passage|worth|discussing','Worth -ing','What makes bütün isim cümlesidir; worth discussing, discussing biçimini gerektirir.'),
q('I cannot remember the name of the student who recommended this book.','was|she|the person|whose|presentation|we|heard last week','Whose ilgi','Whose presentation sahiplik bağı kurar; was she ana sorudur.',{suffix:'?'})]],
[[0,4,8],[
q('Why are you asking contributors to list every ingredient?','we|want|to avoid|giving|visitors|incomplete information|about the food','Avoid -ing','Want to avoid mastar; avoid giving ise -ing yapısıdır.'),
q('The labels are clear, but there are not enough copies.','could|we|have|a few more|printed|before|the fair opens','Have nesne V3','Have a few more printed kopya bastırmayı anlatır; before opens zaman cümlesidir.',{suffix:'?'}),
q('The cake contains an ingredient that was not on the original list.','it|must|have been added|after|the recipe|was|submitted','Must perfect edilgen','Must have been added geçmişe yönelik edilgen çıkarımdır; was submitted daha önceki gönderimi belirtir.')]],
[[1,2,7],[
q('Some visitors could not read the captions from their seats.','the lettering|was|too small|for people|at the back|to see|clearly','Too ... to','Too small for people to see okunamayacak kadar küçük olmayı belirtir.'),
q('The curator wants an explanation of how the pieces were selected.','what|needs|to be clarified|is|which criteria|the panel|used','What özne','What needs to be clarified bütün öznedir; which criteria the panel used dolaylı nesnedir.'),
q('Could we leave the installation in place for another week?','the gallery|has|agreed|to consider|extending|the display period','Agree ve consider','Agreed to consider mastar alır; consider extending -ing gerektirir.')]],
[[0,4,9],[
q('The new volunteers have never planted seedlings before.','would|it|be worth|showing|them|how|to handle the roots','Worth -ing','Be worth showing, showing biçimini gerektirir; how to handle dolaylı mastardır.',{suffix:'?'}),
q('We planted more than we can use ourselves.','the surplus|could|be shared|with neighbors|rather than|left|to go to waste','Paralel edilgen','Could be shared rather than left iki edilgen fiili ortak be ile bağlar.'),
q('I wish we had checked the soil before choosing those plants.','knowing|how dry|it|was|would have helped|us|choose more suitable varieties','Gerund ve perfect sonuç','Knowing how dry it was öznedir; would have helped geçmişte gerçekleşmeyen yararı anlatır.')]],
[[2,3,6],[
q('The volunteer cannot repair the lamp without seeing the damaged part.','I|can|bring|it|as long as|someone|is available to examine it','As long as','As long as koşul bildirir; available to examine mastar tamamlayıcısıdır.'),
q('The replacement looks almost identical to the original.','are|you|sure|it|is strong enough|to support|the same weight','Enough to','Strong enough to support yeterli dayanıklılığı belirtir; are you sure ana sorudur.',{suffix:'?'}),
q('It would be a shame to discard a device with such a small fault.','having|it|repaired|might|cost|less|than replacing it','Gerund ettirgen','Having it repaired bir bütün öznedir; cost less than karşılaştırması replacing ile kurulur.')]],
[[0,5,8],[
q('The photograph has no date written on it.','we|may|be able|to estimate|when|it|was taken','Be able to','May be able to estimate olasılık ve yapabilme belirtir; when it was taken dolaylı edilgendir.'),
q('A resident has offered to lend us an old diary.','we|need|to make sure|we|have permission|to quote|from it','Permission to','Have permission to quote izin verilen eylemi açıklar; quote from edatı korunur.'),
q('The two accounts disagree about where the meeting took place.','that|does not|necessarily mean|that|either account|is|entirely unreliable','Necessarily olumsuzluk','Does not necessarily mean kesin bir sonuç çıkarılamayacağını anlatır; either account tekildir.')]],
[[1,3,9],[
q('The guest seems uncomfortable with the question about ticket sales.','perhaps|we|should|return to|the topic|we|originally agreed on','Agree on','The topic we agreed on nesne ilgi yapısıdır; on edatı topic ile ilişkilidir.',{alts:[[1,2,0,3,4,5,6]]}),
q('Why did you remove the background music?','it|was|preventing|listeners|from|hearing|the guest clearly','Prevent from -ing','Prevent someone from hearing kalıbında from sonrası -ing kullanılır.'),
q('We should have checked the microphone before the interview.','had|we|tested it,|the fault|might|have been discovered|in time','Devrik edilgen koşul','Had we tested geçmiş koşuldur; might have been discovered olası edilgen sonuçtur.')]],
[[0,4,7],[
q('I am not sure whether the small difference is important.','we|cannot|draw a conclusion|without|knowing|how reliable|the measurements are','Without -ing','Without knowing edat sonrası -ing alır; how reliable the measurements are düz sıralıdır.'),
q('The judges want to know why we repeated the experiment.','we|wanted|to find out|whether|the result|could|be reproduced','Whether modal edilgen','Whether the result could be reproduced tekrar üretilebilirliği dolaylı edilgen yapıyla anlatır.'),
q('The conference asks for an explanation suitable for a general audience.','using|fewer technical terms|would|make|our findings|easier|to understand','Gerund özne','Using fewer technical terms özne; make findings easier to understand nesne tamamlayıcısıdır.')]],
[[1,3,8],[
q('My partner would prefer to exchange written messages.','I|am|interested in|practicing|speaking|rather than|writing','Interested in','Interested in practicing edat sonrası -ing alır; speaking ve writing karşılaştırılır.'),
q('The conversation stopped whenever someone could not remember a word.','would|it|help|to agree on|a way|of|asking for clarification','Way of -ing','A way of asking yöntem belirtir; would it help kibar öneridir.',{suffix:'?'}),
q('We have very different levels, but the exchange has been useful.','what|matters most|is|whether|both partners|are willing|to be patient','What ve whether','What matters most öznedir; whether yan cümlesi yüklemi tamamlar; willing to mastar alır.')]],
[[0,4,7],[
q('The beginner class was more demanding than I expected.','I|would|have preferred|to start with|something|a little less|intensive','Would have preferred','Would have preferred geçmişteki karşılanmayan tercihi belirtir; to start mastardır.'),
q('The coach says I should focus on technique before speed.','getting|the movement right|will|make|it|easier|to improve later','Gerund ve make it','Getting the movement right öznedir; make it easier to improve yapısında it yer tutucudur.'),
q('Does the club provide all the equipment we will need?','the website|does not|say|whether|we|are expected|to bring our own','Expected to','Whether we are expected to bring dolaylı edilgen yapıdır; bring mastar olarak gelir.')]],
[[2,3,8],[
q('The group would like more time to explore independently.','could|we|leave|part of the afternoon|free|instead of|scheduling another visit','Instead of -ing','Leave part of the afternoon free nesne-sıfat yapısıdır; instead of scheduling -ing alır.',{suffix:'?'}),
q('I am worried that someone will miss the return bus.','we|should|make sure|everyone|knows|exactly where|to meet','Where to','Knows where to meet dolaylı mastar yapısıdır; exactly buluşma yerinin kesinliğini vurgular.'),
q('The guide has offered to adapt the route for our group.','that|would|allow|us|to include|the visitors|who cannot climb the steps','Allow to','Allow us to include nesne ve mastar alır; who cannot climb visitors ismini niteler.')]]
];
export function reviseWritingTest(form,index){const [positions,items]=revisions[index];const sentences=form.sentences.map((s,i)=>{const j=positions.indexOf(i);return j<0?s:{...items[j],id:form.id+'-v4-s'+String(i+1).padStart(2,'0')};});return {...form,sentenceRevision:4,sentences};}
