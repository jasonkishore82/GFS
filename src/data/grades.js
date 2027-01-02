// The GFS School plan: 12 grades that follow the language levels, A1 to B2.
// Each grade ends with an assessment to move up. pictures: three drawings from its topics.
// Mark a grade open: true once it is built, and every language's School page opens it.
export const stages = [
  {
    id: 'primary',
    title: 'Primary',
    level: 'Beginner, A1',
    colour: 'green',
    grades: [
      { n: 1, open: true, pictures: ['hello', 'red', 'hand'], topics: ['Greetings', 'Letters and sounds', 'Numbers 1 to 20', 'About me', 'In class', 'Colours', 'Family', 'Body parts'] },
      { n: 2, pictures: ['bread', 'animal-cat', 'house'], topics: ['Food and drink', 'Animals', 'Clothes', 'Home', 'Numbers to 100', 'Prices and shopping', 'We, you and they'] },
      { n: 3, pictures: ['to-wake-up', 'clock', 'sunny'], topics: ['Daily routine', 'Time and days', 'Weather', 'Likes and dislikes', 'Simple antonyms', 'Making plans', 'Short messages'] },
      { n: 4, pictures: ['school-bag', 'city', 'to-ask'], topics: ['School and work', 'Places in town', 'Buses and trains', 'Forms and polite requests', 'Present tense of common verbs', 'A practice A1 exam'] },
    ],
  },
  {
    id: 'middle',
    title: 'Middle',
    level: 'Elementary, A2',
    colour: 'blue',
    grades: [
      { n: 5, pictures: ['cash', 'map', 'to-talk'], topics: ['Shops and services', 'Finding your way', 'Pronouns and possessives', 'Short dialogues'] },
      { n: 6, pictures: ['football', 'to-read', 'guitar'], topics: ['Past tense', 'Hobbies and sports', 'Describing people', 'Reading short stories'] },
      { n: 7, pictures: ['train', 'thermometer', 'message'], topics: ['Future plans', 'Longer journeys', 'Health and the doctor', 'Letters and emails'] },
      { n: 8, pictures: ['happy', 'heavy', 'phone'], topics: ['Feelings and opinions', 'Comparisons', 'Prepositions', 'Telephone and email phrases'] },
    ],
  },
  {
    id: 'senior',
    title: 'Senior',
    level: 'Intermediate, B1 to B2',
    colour: 'purple',
    grades: [
      { n: 9, pictures: ['office', 'job', 'headphones'], topics: ['Work life and jobs', 'All main tenses', 'Giving reasons', 'Listening to real audio'] },
      { n: 10, pictures: ['microphone', 'essay', 'internet'], topics: ['News and current events', 'Conditionals ("if I were")', 'Debates', 'Longer essays'] },
      { n: 11, pictures: ['music', 'campus', 'coffee'], topics: ['Culture', 'Idioms and slang', 'Formal vs. informal speech', 'College life'] },
      { n: 12, pictures: ['heart', 'exam', 'graduation'], topics: ['Romance and relationships', 'Exam practice', 'Presentations', 'A final "graduation" test'] },
    ],
  },
];
