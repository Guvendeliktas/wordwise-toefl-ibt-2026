// Independently authored scenarios; instructions do not prescribe one correct solution.
const rows=[
 ['Permission Before Publication',
  'You recorded a short interview with a retired shop owner for a university oral-history project. You agreed that the recording would only be heard in class. Your instructor, Dr. Ellis, now wants to include selected recordings on a public project website. You like the idea of sharing the project, but you have not asked your interviewee about public access. The website is scheduled to launch next week, and your instructor has asked for your response before uploading anything. Write an email to Dr. Ellis.',
  'Dr. Ellis, your instructor','Permission for the oral-history recording',
  ['Explain the agreement you made with your interviewee and your concern about the proposed upload.','Propose how to handle your recording before the website launches.','Offer to help the instructor move the project forward.']],
 ['A Useful Workshop With Missing Equipment',
  'You attended a beginner bicycle-maintenance workshop at a community center yesterday. The instructor explained the repairs clearly, but several participants had to watch because there were not enough tools for everyone to practice. You found the session useful and would like to attend another one. The center coordinator, Alex, has asked participants for feedback before planning the next workshop. You want to describe the problem fairly and suggest an improvement that would not require buying a complete tool kit for every participant. Write an email to Alex.',
  'Alex, community center coordinator','Feedback on the bicycle workshop',
  ['Describe both a useful aspect of the workshop and the difficulty you experienced.','Suggest a practical way to give participants more opportunity to practice.','Explain what would encourage you to attend another workshop.']],
 ['A Delivery Arriving After You Leave',
  'You ordered a replacement part from a small electronics shop for a class project. The shop confirmed delivery by Thursday, but its latest message says the part will arrive on Monday. You leave town on Friday morning and will be away for ten days. The part will still be useful when you return, so canceling the order is not your preferred solution. The shop has asked whether you can accept the revised delivery date. Write an email to the shop manager, Jordan.',
  'Jordan, shop manager','Arrangements for my delayed order',
  ['Explain why the revised delivery date creates a problem for you.','Request a suitable alternative delivery or collection arrangement.','Explain how you would like the shop to confirm the arrangement.']],
 ['An Unexpected Charge for the Shared Room',
  'Your university photography society reserved a room for a free exhibition of student work. A confirmation email now includes an equipment charge that was not mentioned when you made the reservation. Your group has a limited budget, and you are not sure whether the charge applies to equipment you actually need. The room booking is still provisional, and the exhibition announcement has not been sent. Write an email to Priya, the university events officer who sent the confirmation.',
  'Priya, university events officer','Clarifying the exhibition booking charge',
  ['Explain your understanding of the booking and the issue with the new charge.','Ask for information that will help your group decide what to do.','Suggest how the booking could proceed within your group’s budget.']],
 ['A Practice Partner Who Gives Answers Too Soon',
  'You meet your classmate Sam twice a week to practice problems for a mathematics course. Sam often explains the solution before you have time to try the problem yourself. The explanations are helpful, and you appreciate the time Sam spends studying with you, but you are becoming unsure whether you could solve similar problems independently. You want to continue studying together and change the way the sessions work before next month’s exam. Write an email to Sam.',
  'Sam, your classmate','A change to our study sessions',
  ['Explain what you appreciate about studying with Sam.','Describe the difficulty with the current sessions and suggest a change.','Explain how you can contribute to making future sessions useful for both of you.']],
 ['The Demonstration Needs a Different Format',
  'You agreed to demonstrate a simple science experiment during a school visit organized by your university club. The teacher has now told you that the available classroom has no sink and that the students will remain seated at their desks. Your original demonstration used water and invited small groups to gather around your table. The visit is in four days, and the teacher, Ms. Chen, has asked whether your activity will still be suitable. Write an email to Ms. Chen.',
  'Ms. Chen, the class teacher','Adapting the science demonstration',
  ['Explain which parts of the original activity are affected by the classroom conditions.','Propose an adaptation or alternative activity suited to the class.','Ask for information or support that would help you prepare.']],
 ['Your Notes Have Been Credited to Someone Else',
  'You prepared a set of revision notes for your history study group and shared them with your classmate Lee. Lee has posted the notes in the course discussion forum, where the introduction makes it sound as though Lee wrote them. You are happy for other students to use the notes, but you want your contribution to be acknowledged. You also noticed that one date in the posted version is incorrect. You would prefer to resolve the issue directly with Lee. Write an email to Lee.',
  'Lee, your classmate','The revision notes in the course forum',
  ['Explain your contribution and your concern about how the notes were presented.','Request an appropriate correction to the forum post.','Explain how you would like the notes to be shared or updated in the future.']],
 ['A Walking Tour With an Inaccurate Access Description',
  'You are helping your visiting cousin choose a local history walking tour. The tour website describes the route as suitable for people who cannot climb stairs, but a recent route map shows a staircase near the final stop. Your cousin can walk comfortably on level ground but cannot use stairs. You have not bought tickets yet, and the tour is offered only once during the visit. Write an email to the organizer, Taylor, to clarify whether the tour would be suitable.',
  'Taylor, walking tour organizer','Checking access along the tour route',
  ['Explain the access information you found and why you need clarification.','Ask about a way for your cousin to participate comfortably.','Explain what information you need before making the booking.']],
 ['Keeping the Award a Surprise',
  'Your student newspaper team plans to thank its outgoing editor, Riley, at the final meeting of the term. Another team member, Devon, has drafted a public social-media post announcing the surprise award before the meeting takes place. You appreciate Devon’s effort to celebrate Riley, but publishing the post now would reveal the surprise. The post is scheduled for tomorrow morning and can still be changed. You have offered to help prepare the presentation at the meeting. Write an email to Devon.',
  'Devon, your newspaper teammate','Timing the post about Riley’s award',
  ['Acknowledge Devon’s contribution and explain the problem with the scheduled post.','Suggest how and when the team could share the news.','Explain what you can do to help with the celebration.']],
 ['A Reference Letter With an Earlier Deadline',
  'Your former internship supervisor, Avery, agreed to write a reference for your application to a university summer program. You originally told Avery that the deadline was the end of the month. You have now learned that references must arrive one week before the student application deadline. Avery has not submitted the letter yet, and the correct deadline is five days away. You want to explain the mistake respectfully and make it easier for Avery to decide whether the request is still manageable. Write an email to Avery.',
  'Avery, your former internship supervisor','Correction to the reference deadline',
  ['Explain the deadline mistake and apologize for the shorter notice.','Ask whether Avery can still provide the reference by the correct deadline.','Offer practical help and explain how you will proceed if the timing is not possible.']]
];
export const november17Emails=rows.map(([title,scenario,recipient,subject,requirements],i)=>({id:'writing-email-original-20261117-'+String(i+1).padStart(3,'0'),title,scenario,recipient,subject,requirements,taskId:'writing.email',contentVersion:1,status:'published',timerSeconds:420,blindChoice:true,review:{reviewedAt:'2026-11-17',formatChecked:true,originalityChecked:true,method:'Bağımsız yazım ve editoryal inceleme; ETS kalibrasyonu değildir.'}}));

// Includes finished evaluations not yet copied from their jobs into browser history.
export const retainedEmailIds=new Set([
 'writing-email-original-20261110-002','writing-email-original-20261110-003',
 'writing-email-original-20261110-004','writing-email-original-20261110-005',
 'writing-email-original-20261110-006','writing-email-original-20261110-008',
 'writing-email-original-20261113-002','writing-email-original-20261113-003',
 'writing-email-original-20261113-004','writing-email-original-20261113-005'
]);
