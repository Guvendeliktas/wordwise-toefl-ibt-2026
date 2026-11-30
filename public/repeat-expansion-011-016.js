// Original scenarios; pronunciation counts are audited for these sentences only.
const sets=[
 ['Campus Bike Hire','You are learning to explain the bike hire service to new students.',[
 'The bike desk is next to the main gate.',
 'Please bring your card when you collect a bike.',
 'The staff will check the brakes and lights before you leave the desk.',
 'You must wear a helmet each time you ride one of our bikes.',
 'Lock the bike to a rack when you stop to go inside a shop.',
 'If a bike breaks down, call the number on the tag and tell the staff where you are.',
 'Bikes must be brought back to the main gate, where the staff will check them before closing.',
 'Students who keep a bike past the date on their form will pay a fee for each extra day that they use it.',
 'Before you set off, make sure the seat is at the right height and ask the staff to help you if it is not.',
 'If the lights stop working while you are out, do not ride in the dark; call the desk and wait in a safe place.'
 ]],
 ['Campus Print Room','You are learning to help students use a shared campus print room.',[
 'The print room is just across the hall.',
 'You need a card to use these machines.',
 'Choose the file you want to print, then check the size of each page.',
 'The screen will show the cost before you send the file to print.',
 'Please put waste paper in the box beneath the long work bench.',
 'If your card runs out of credit, you can add more funds through the student website.',
 'Staff can show you how to print on both sides of a page so that less paper is used.',
 'Before you leave the room, check that you have picked up all your work and that no sheets have been left in the tray.',
 'Students who need large prints should speak to the staff, since this machine may not have the size of paper they need.',
 'If a page gets stuck, do not pull it out; ask the staff to open the machine and remove it for you.'
 ]],
 ['Music Room Bookings','You are learning to show new club members how to book a campus music room.',[
 'Our music rooms are on the top floor.',
 'You can book a room for half an hour.',
 'Each room has a piano and enough chairs for a small group.',
 'Please close the door so that sound does not spread into the hall.',
 'Check the board outside the room before you bring your friends inside.',
 'Groups who need more time should ask the staff at the desk if the next session is still free.',
 'The keys must be returned to the main desk once you have finished using the room.',
 'Students who wish to record their work should ask the staff where the sound equipment is kept and how it works.',
 'Although you may bring your own small instruments, please leave all large bags on the shelf so that the floor stays clear.',
 'If you find a key on the piano does not work, tell the staff at once so that it can be repaired.'
 ]],
 ['Visitor Walking Tour','You are learning to guide visitors on a short walk around the university grounds.',[
 'Our tour starts here beside the clock tower.',
 'Please stay with the group throughout the walk.',
 'We will stop at the main hall before we walk down to the lake.',
 'You may take photos, but please do not block the paths or doors.',
 'The short path on the left leads back to the front of the hall.',
 'Anyone who needs a rest can take a seat while the guide explains the next stop.',
 'If the weather changes, the last part of the tour will take place inside the main hall.',
 'Visitors who want to see the display can stay at the end, when the guide will show how to find the room.',
 'Although the lake is close to the path, do not go to the bank because the ground is wet and hard to cross.',
 'Before we cross the road, please wait for the whole group to catch up and check that the cars have stopped on both sides.'
 ]],
 ['Student Parcel Desk','You are learning to help students collect parcels from a campus service desk.',[
 'The parcel desk is open until six.',
 'Please show your card to collect your parcel.',
 'We will send a text when your parcel is ready to be picked up.',
 'Check that your name is on the box before you take it away.',
 'Large boxes are kept on the shelf behind the service counter.',
 'If someone else will pick up your box, please tell the staff their full name in advance.',
 'Boxes that have not been picked up within a week may be moved to another store room.',
 'Students whose parcel has been lost should bring the code they received so that the staff can check where it was sent.',
 'If your box looks damaged, ask the desk staff to check it with you before you sign the form and take it home.',
 'Although the desk is closed at night, use the website to check when the box came in and when to collect it.'
 ]],
 ['Community Repair Desk','You are learning to welcome visitors to a community repair event on campus.',[
 'The repair desk is at the back of the hall.',
 'Please tell us what you brought in today.',
 'A member of staff will write your name on a tag for your item.',
 'You may watch the work, but please keep clear of the small hand tools.',
 'We can check most lamps, but we do not repair large machines.',
 'If a new part is needed, the staff will explain the cost before they start the work.',
 'Items that cannot be repaired today can be left here if you fill out a form.',
 'Those who leave an item should keep the tag they are given, since staff will need to see it when they come back.',
 'Before you pay for a new part, ask if it is worth fixing or if it would cost less to replace it.',
 'Although we try to fix each item today, some work takes time, and we may need to ask you to come back.'
 ]]
];
// Counts are filled after editorial US pronunciation audit (see accompanying review).
const counts=[[9,10,14,14,15,19,19,25,25,25],[9,9,14,14,14,19,20,25,25,25],[9,9,15,14,15,20,19,25,25,25],[10,9,15,14,14,19,20,25,25,25],[10,10,16,15,15,19,21,25,25,25],[11,9,16,14,14,20,20,25,25,25]];
export const repeatFurtherSets=sets.map(([title,context,texts],i)=>{
 const id='sp-repeat-balanced-'+String(i+11).padStart(3,'0');
 return {id,title:title+' · 7 + 3',scenario:context+' Listen to your trainer and repeat each sentence exactly, only once.',
  taskId:'speaking.repeat',status:'published',examLikeCount:7,challengeCount:3,automatic:true,
  review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true},
  items:texts.map((text,j)=>({id:id+'-'+(j+1),kind:'repeat',text,syllables:counts[i][j],seconds:j<2?8:j<5?10:12,part:j<7?'exam-like':'challenge',difficulty:j<7?'progressive':'challenge-plateau'}))};
});
