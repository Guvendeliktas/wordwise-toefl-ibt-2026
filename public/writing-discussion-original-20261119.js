const rows=[
  [
    "Reading Aloud in Class",
    "In our education course, we have been discussing ways teachers can help students become more comfortable speaking in front of others. One suggestion is to have every student read a short passage aloud in class from time to time. Some teachers do this regularly, while others let students volunteer. Do you think teachers should require everyone to take a turn? Explain your view.",
    "Taking a turn can give quiet students experience they would otherwise avoid. I used to speak so softly that classmates could barely hear me. Reading a paragraph I had practiced beforehand made it easier to get used to speaking in front of the class.",
    "Reading aloud puts students on the spot, especially when the class is hearing the passage for the first time. Students could practice speaking in pairs and take on larger audiences when they feel ready. That would still give everyone a chance to improve."
  ],
  [
    "Paying to Reserve a Table",
    "Today we are looking at how small businesses deal with unexpected changes in demand. Some restaurants ask customers for a small payment when they reserve a table. They put it toward the bill if customers show up, and keep it if customers fail to arrive without canceling. Do you think this is a fair policy? Explain why or why not.",
    "I think it is fair if people can cancel with reasonable notice. When a group fails to show up, a small restaurant may have turned away other customers for that table. Knowing there is a payment at stake could encourage people to call and cancel.",
    "For a large group, a payment makes sense. If I were just booking dinner for two, though, I would probably choose another restaurant. A text reminder that lets customers cancel in one step could solve a lot of the same problems."
  ],
  [
    "Announcements in Shared Buildings",
    "We have been discussing how information reaches people in apartment buildings. Managers often post announcements near the entrance, but some now prefer to email residents, even for routine notices such as changes to rubbish collection. If a building manager could use only one of these methods for routine announcements, which would you recommend? Why?",
    "I would choose email. If the garage is going to close for repairs, knowing before I get home lets me park somewhere else. I also like being able to search my inbox later when I need to confirm the dates.",
    "The noticeboard is more visible to me than another email. My inbox is full of messages from shops and services I use, and I often skim past them. I notice a sign near the lift because I stand there waiting every morning."
  ],
  [
    "One-Week Loans for Popular Books",
    "In our class on public services, we are discussing how libraries can share books fairly when many people want the same title. One library is considering a one-week loan period for its most popular books. Other books could still be borrowed for three weeks. Should the library make this change, or would you suggest another way to reduce waiting times?",
    "I would keep the longer loan and buy extra copies of books with long waiting lists. A week is too short for someone who works long hours to finish a novel. A few more copies could help without taking reading time away from borrowers.",
    "A shorter loan makes sense for books people are eager to read. Popularity often fades after a few months, and then extra copies take up space. The library could let readers keep a book longer if nobody else is waiting for it."
  ],
  [
    "Cooking for One",
    "In our course on everyday decision-making, we have been discussing why people sometimes find it harder to cook for themselves than to cook for a group. We have talked about the time cooking takes, the way food is sold, and how enjoyable a meal feels. What do you think is the biggest reason someone who lives alone might cook less often?",
    "Most ingredients are packaged for several meals. If I buy a big bag of spinach for one dinner, I have to decide what to do with the rest before it goes bad. Planning around leftovers can be more trouble than making the meal itself.",
    "For me, the harder part is getting started after work. When friends are coming, I choose a time and start cooking. When I am alone, it is easy to put it off and eat whatever happens to be in the cupboard."
  ],
  [
    "A Quiet Hour at the Gym",
    "Today we are looking at how businesses serve customers with different preferences. A busy gym is considering turning its background music off for one hour each weekday. Members who enjoy the music could still come at other times, although some people have fixed work schedules. Is introducing a quiet hour a good idea? Explain your position.",
    "A quiet hour might bring in people who find the gym overwhelming. I know someone who avoids going because the music makes it hard to concentrate. If the gym publishes the times clearly, most members could plan a visit around their preferences.",
    "I can only go just before work, so I would be disappointed if that became the quiet hour every day. The gym could try different times first and ask members which ones work. Otherwise the same group would always have to adjust."
  ],
  [
    "Teaching Measurements in the Kitchen",
    "This week, our class is considering how teachers can make mathematics useful outside school. Imagine that a teacher is introducing fractions to a class. She can have students measure ingredients for a recipe, or she can show them several examples on the board and let them work independently. Which approach would you start with, and why?",
    "I would start with the recipe. When a measuring cup is marked in quarters, students can see how two quarters fill half a cup. The result is right in front of them, so the notation on the page has something concrete to refer to.",
    "I would show a few examples first. Students who are dividing ingredients might pay more attention to getting the recipe right than to how the fractions work. A short explanation first gives them a method they can then use in the kitchen."
  ],
  [
    "Replacing Lost Property Tags",
    "Our design class has been discussing how people can make it easier to recover items they lose. Some luggage tags show the owner’s name and phone number. Others show a code that lets a finder send a message through a service without seeing those details. Which kind would you recommend to someone who travels often? Explain what matters most in your decision.",
    "I would choose the code. A bag can pass through dozens of hands on a trip, and the owner has no control over who can read the outside tag. The message service would let somebody help without putting contact information on display.",
    "I would choose a phone number. An employee who finds a bag on a bus may have only a minute before the next trip. Calling a number is familiar and quick, and it still works if the service on the tag has shut down."
  ],
  [
    "Picking Up a Hobby Again",
    "In our psychology class, we are discussing why people return to activities they enjoyed as children. A person might pick up a musical instrument again, start making model airplanes, or join a sport after years away from it. What do you think makes returning to a childhood hobby worthwhile as an adult? Give a reason for your view.",
    "I like reconnecting with a skill that was once important to me. When I took up drawing again, I noticed that I was still good at things I had forgotten working on. That gave me confidence to try subjects I would never have attempted before.",
    "A familiar hobby can make it easier to meet people in a new place. When I joined a basketball group, I already knew how to play, so joining the conversation felt natural. The social part mattered more to me than getting better at the sport."
  ],
  [
    "Showing Prices at a Market",
    "Today we are discussing what makes shopping easier at outdoor markets. Some sellers put a price sign next to every item. Others answer questions about prices when a customer stops at the stall. Imagine that a market organizer wants to require clearly displayed prices. Would you support that decision? Explain why you think it would help or hurt the market.",
    "I would support it. When prices are visible, I can compare stalls and decide what I can afford without starting a conversation at every stop. I might also buy something I was simply curious about if I saw that it was within my budget.",
    "Most sellers could use signs, but some sell goods whose price depends on size or condition. A tray of secondhand tools might have items worth very different amounts. In those cases, I would let sellers post a price range and explain individual prices when asked."
  ]
];

export const originalDiscussionTasks=rows.map(([title,question,first,second],i)=>({
 id:'writing-discussion-original-20261119-'+String(i+1).padStart(3,'0'),
 title,professor:'Professor Morgan',question,
 posts:[{name:'Alex',text:first},{name:'Robin',text:second}],
 taskId:'writing.discussion',contentVersion:1,status:'published',timerSeconds:600,
 review:{reviewedAt:'2026-11-19',formatChecked:true,originalityChecked:true,method:'ETS ve TST Prep örneklerinin biçim ve uzunluk karşılaştırması.'},
}));
