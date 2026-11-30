const prompts = [
  [
    'A Second Chance to Submit', 'Professor Reed',
    'A history teacher lets students revise one essay after receiving comments. She must decide whether the revised grade should replace the first grade or whether the two grades should be averaged. If the purpose of the course is to develop writing skills over time, which policy would you choose?',
    'Maya', 'I would use the revised grade. A classmate of mine learned to support her claims only after seeing where her first essay had confused a reader. Her second essay showed a skill the first one could not have shown.',
    'Leo', 'I would average the grades. If only the second essay counts, a student could hand in a rough outline just to get the teacher to suggest a direction. Students who worked carefully on their first essay would get less useful feedback in return.'
  ],
  [
    'Keeping a Local Tradition Alive', 'Professor Chen',
    'Our sociology class is studying how traditions pass from one generation to the next. Imagine that a town still holds an annual lantern festival, but only a few older residents know how to make the lanterns. What would give younger residents a lasting reason to learn the craft?',
    'Elena', 'I would let young people design a section of the parade. If they could choose the colors and tell their own stories through the lanterns, learning the traditional techniques would help them make something they actually wanted to show.',
    'Sam', 'It takes several evenings to finish a lantern. I would pair each beginner with an experienced maker who lives nearby. It is easier to keep trying after a mistake when you know someone who can show you how to fix it.'
  ],
  [
    'One Vacancy at a Small Company', 'Professor Evans',
    'A small company has one opening for a team leader. It could promote an employee who understands the team but has never managed people, or hire an experienced manager who is unfamiliar with the company. Both candidates would cost the same. Which would you recommend for a team that has been missing deadlines?',
    'Jonah', 'I would promote the employee. Someone who has worked on those projects may already know which approvals slow things down. An outside manager might spend the first month changing things that were working perfectly well.',
    'Priya', 'I would hire the experienced manager. The team may know exactly where delays happen but find it uncomfortable to challenge a colleague. Someone who has led difficult conversations before could help the group act on what it already knows.'
  ],
  [
    'What Makes an Apology Count?', 'Professor Lewis',
    'In our communication course, we are looking at how people rebuild trust after letting someone down. Imagine that a member of a student group misses an important meeting and apologizes the next day. What makes an apology convincing enough for the other members to trust that person again?',
    'Nina', 'I want to know that the person understands what the absence meant for everyone else. Hearing that someone else had to present their part with ten minutes of notice would tell me more than a long explanation of why they were late.',
    'Omar', 'I would pay attention to what the person offers to do next. For example, sending their notes to a teammate before the next meeting would protect the group if something unexpected happened again.'
  ],
  [
    'Where a Play Should End', 'Professor Grant',
    'Our theater class has been discussing endings. A playwright can show the audience exactly what the main character decides, or end the play just before the decision and let the audience imagine it. Which ending would you recommend for a play about a difficult family choice?',
    'Ada', 'I would show the decision. I can accept a choice I disagree with if the play lets me see its effect on the family. Without that last scene, I might never find out whether I really understood the character.',
    'Ben', 'An open ending could lead to a better conversation afterward. Two people sitting next to each other might expect different choices because they noticed different details. I like leaving a theater with a question I still want to discuss.'
  ],
  [
    'When a Customer Has to Wait', 'Professor Silva',
    'People sometimes describe a ten-minute wait as reasonable on one occasion and frustrating on another. Think about a service such as a repair desk, where the staff cannot always work faster. What change would most improve the experience of waiting, and why?',
    'Iris', 'I would tell customers roughly when they will be served. If I know I have twenty minutes, I can make a phone call or get something to eat. Guessing whether I will be called in the next minute makes that time difficult to use.',
    'Noah', 'I care more about knowing that the order is fair. A simple number on a ticket reassures me that someone who arrived later will not get ahead just because they know which employee to approach.'
  ],
  [
    'What a Museum Label Should Say', 'Professor Malik',
    'A museum has room for a short label beside each object in a new exhibition about ordinary life a century ago. It can use most of that space for a personal story or for facts about how the object was made and used. Which approach would better serve first-time visitors?',
    'Tara', 'A personal story would make the object easier to remember. A lunch tin might look unremarkable until you learn that two sisters took turns carrying it to work because their shifts never overlapped.',
    'Felix', 'I would start with practical facts. If visitors mistake a hand-operated coffee grinder for a pencil sharpener, a story about its owner will mean very little. A label can help them notice the parts that reveal its purpose.'
  ],
  [
    'Learning a New Route', 'Professor Park',
    'Travelers can follow directions to a destination several times and still be unable to find it on their own. Our class is discussing how people learn their way around unfamiliar places. What do you think helps a newcomer remember a route well enough to repeat it independently?',
    'Ava', 'I remember a route when I connect each turn to something distinctive. A bakery with blue tiles is easier to picture later than the instruction to turn after three hundred meters, especially when several streets look similar.',
    'Diego', 'I learn by leading the way while someone else checks my decisions. When I follow a friend, I barely notice the turns. Having to decide where to go makes me pay attention even when I already recognize the buildings.'
  ],
  [
    'Getting Children Involved at Home', 'Professor Harris',
    'Some families give children a small weekly payment for doing household chores. Others expect everyone to help and teach children about money separately. Which approach do you think better prepares children to share responsibilities with other people as they grow older?',
    'Lena', 'A payment makes the agreement clear. If a child agrees to sort the recycling every Friday, an adult can discuss whether the job was done as promised. I think that can make the child feel trusted with a real responsibility.',
    'Max', 'I would keep money separate. If the dishes are still on the table and my brother has already finished his assigned job, I want him to notice that someone needs help without first asking how much the extra work pays.'
  ],
  [
    'Who Speaks at a Public Meeting?', 'Professor Rivera',
    'At a recent town meeting about a proposed park, several residents spoke repeatedly while many others left without sharing an opinion. The organizers want a wider range of views at their next meeting. What change would you suggest to help them hear from people who usually stay silent?',
    'Rosa', 'I would send the exact questions in advance. Someone who needs time to remember a relevant experience might have plenty to say if they can think at home. Otherwise the conversation may move on before they are ready.',
    'Eli', 'I would let residents submit short written comments during the meeting. A person might have a useful response to something they just heard but hesitate to stand up in front of neighbors who strongly disagree.'
  ]
];

export const november22Discussions = prompts.map(([title, professor, question, firstName, firstPost, secondName, secondPost], index) => ({
  id: 'writing-discussion-original-20261122-' + String(index + 1).padStart(3, '0'),
  taskId: 'writing.discussion', contentVersion: 1, status: 'published', timerSeconds: 600,
  title, professor, question,
  posts: [{name: firstName, text: firstPost}, {name: secondName, text: secondPost}]
}));
