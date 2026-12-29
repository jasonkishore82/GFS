// The GFS School plan: 12 grades that follow the language levels, A1 to B2.
// Each grade ends with an assessment to move up. Not built yet: the School page shows them as coming soon.
export const stages = [
  {
    id: 'primary',
    title: 'Primary',
    level: 'Beginner, A1',
    colour: 'green',
    grades: [
      { n: 1, topics: ['Greetings', 'Colours', 'Numbers 1 to 20', 'Family', 'Body parts', 'Alphabet sounds'] },
      { n: 2, topics: ['Food', 'Animals', 'Clothes', 'Home', 'Numbers to 100', '"I am / I have"'] },
      { n: 3, topics: ['Daily routine', 'Time and days', 'Weather', 'Likes and dislikes', 'Simple antonyms'] },
      { n: 4, topics: ['School life', 'Places in town', 'Present tense of common verbs', 'Asking questions'] },
    ],
  },
  {
    id: 'middle',
    title: 'Middle',
    level: 'Elementary, A2',
    colour: 'blue',
    grades: [
      { n: 5, topics: ['Shopping and money', 'Directions', 'Pronouns and possessives', 'Short dialogues'] },
      { n: 6, topics: ['Past tense', 'Hobbies and sports', 'Describing people', 'Reading short stories'] },
      { n: 7, topics: ['Future plans', 'Travel and transport', 'Health and the doctor', 'Writing short messages'] },
      { n: 8, topics: ['Feelings and opinions', 'Comparisons', 'Prepositions', 'Telephone and email phrases'] },
    ],
  },
  {
    id: 'senior',
    title: 'Senior',
    level: 'Intermediate, B1 to B2',
    colour: 'purple',
    grades: [
      { n: 9, topics: ['Work life and jobs', 'All main tenses', 'Giving reasons', 'Listening to real audio'] },
      { n: 10, topics: ['News and current events', 'Conditionals ("if I were")', 'Debates', 'Longer essays'] },
      { n: 11, topics: ['Culture', 'Idioms and slang', 'Formal vs. informal speech', 'College life'] },
      { n: 12, topics: ['Romance and relationships', 'Exam practice', 'Presentations', 'A final "graduation" test'] },
    ],
  },
];
