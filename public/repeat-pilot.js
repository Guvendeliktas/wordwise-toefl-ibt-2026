// Original practice, informed by ETS's seven-item task; not calibrated ETS items.
// Editorial US counts; ETS Pocket Guide pp226-227: 9-11 / 14-16 / 19-23.
const rows = [
 ['Welcome to our new student help desk.', 8, 9],
 ['Please keep your student card with you at all times.', 8, 11],
 ['You can print your class schedule at the desk beside the door.', 10, 14],
 ['The staff can help you find a quiet place to study upstairs.', 10, 15],
 ['If your card is lost, the staff can help you get a new one today.', 10, 16],
 ['Students who need to change their course can speak to an adviser after the morning session.', 12, 22],
 ['Before you leave today, check that your contact details on the registration form are correct.', 12, 23],
 ['If the workshop is full, ask the staff whether another session will be offered later in the week.', 12, 25],
 ['Students whose cards have stopped working should visit the help desk, where the staff will check their details before class.', 12, 25],
 ['Although you can submit the form online, bring your card when you collect all the documents from the desk.', 12, 25],
];
export const repeatPilot = {
 id:'sp-repeat-balanced-001', title:'Student Services · 7 + 3',
 scenario:'You are learning to welcome new students at the student services center. Listen to your trainer and repeat each sentence exactly, only once.',
 taskId:'speaking.repeat', status:'published',
 examLikeCount:7, challengeCount:3, automatic:true,
 review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true},
 items:rows.map(([text,seconds,syllables],i)=>({id:'sp-repeat-balanced-001-'+(i+1),kind:'repeat',text,seconds,syllables,part:i<7?'exam-like':'challenge',difficulty:i<7?'progressive':'challenge-plateau'}))
};
