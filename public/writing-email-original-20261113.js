// Five independently written situations; no retrieved questions or substitutions.
const rows=[
 ['A Different Routine for the Balcony Plants',
  'You agreed to look after your neighbor Elena’s balcony plants while she is away for a week. She left a note saying to water every pot each morning. After two days, you notice that some pots are still very wet while others dry out quickly. You have not changed the routine yet because you do not want to damage the plants. Elena said she would be happy to answer questions during her trip. Write an email to Elena.',
  'Elena, your neighbor','Checking the watering routine',
  ['Describe what you have noticed while looking after the plants.','Ask for guidance about adjusting the watering routine.','Explain how you can keep Elena informed while she is away.']],
 ['Two Versions of the Group Document',
  'Your project group is editing a shared report for a class. You have discovered that two members worked on separate copies yesterday, so the current document contains one person’s new examples but not the other person’s corrections. Simply replacing it with an older copy would lose some useful work. The group plans to submit the report tomorrow afternoon. You would like to help combine the changes without blaming either member or rewriting their contributions yourself. Write an email to your group.',
  'Your project group','Combining the changes to our report',
  ['Explain the problem with the current version of the report.','Propose a way to preserve and combine both members’ work.','Offer a specific contribution that will help the group finish on time.']],
 ['A Quieter Role at the Open Day',
  'Your friend Robin has been invited to help at a university open day. Robin is interested in meeting prospective students but is nervous about giving a ten-minute talk to a large audience. The organizers also need people to answer questions at small tables, and they have said volunteers may express a preference. Robin has asked whether accepting a smaller role would make a poor impression. You have helped at a similar event and want to give balanced advice. Write an email to Robin.',
  'Robin, your friend','Choosing a role for the open day',
  ['Recommend a role that fits Robin’s interests and explain why.','Address Robin’s concern about how the choice might be perceived.','Suggest how Robin could discuss the preference with the organizers.']],
 ['Keeping the Book Group Included',
  'You help organize a neighborhood book group. The group recently chose a novel for next month’s discussion, but several members have since discovered that the local library has only two copies and the inexpensive edition is sold out. Some members already own the book and are excited to discuss it. The group leader, Morgan, has asked for ideas before changing the selection. You want a plan that allows everyone to participate without asking people to share unauthorized copies. Write an email to Morgan.',
  'Morgan, book group leader','Access to next month’s book',
  ['Explain how the availability problem affects participation.','Suggest an arrangement that considers members who already have the book.','Offer to help check or organize the practical details of your suggestion.']],
 ['An Address on the Event Flyer',
  'Your classmate Casey is organizing a small clothing exchange. You offered to keep the donated clothes in your apartment until the event. Casey now wants to put your home address on a public flyer so that people can leave donations whenever it suits them. You are comfortable storing the clothes but do not want unexpected visitors at home. The flyer has not been printed, and a staffed campus desk might be available as a collection point. Write an email to Casey.',
  'Casey, your classmate','Donation arrangements for the clothing exchange',
  ['Clarify what help you offered and explain your concern about the flyer.','Suggest a different arrangement for collecting the donations.','Explain how you can continue helping with the exchange.']]
];
export const novemberEmails=rows.map(([title,scenario,recipient,subject,requirements],i)=>({id:'writing-email-original-20261113-'+String(i+1).padStart(3,'0'),title,scenario,recipient,subject,requirements,taskId:'writing.email',contentVersion:1,status:'published',timerSeconds:420,blindChoice:true,review:{reviewedAt:'2026-11-13',formatChecked:true,originalityChecked:true,method:'Bağımsız yazım ve editoryal inceleme; ETS kalibrasyonu değildir.'}}));
