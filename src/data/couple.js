/*
 * Bride & Groom page. Everything here is a placeholder for now; the couple
 * will send their real answers before launch.
 */
export const profiles = [
  {
    id: 'bride',
    role: 'The Bride',
    roleHindi: 'वधू',
    name: 'Manubha',
    initial: 'M',
    intro:
      'A psychologist who loves understanding people as much as exploring the world. Thoughtful by nature, a little particular about the details and happiest around good food, meaningful conversations and new experiences.',
    photos: ['manubhaBlue', 'manubhaLights', 'manubhaStreet'],
    facts: [
      { label: 'Profession', value: 'Psychologist' },
      { label: 'Can’t live without', value: 'Matcha' },
      { label: 'Favourite food', value: 'Sushi and chilli garlic noodles' },
      { label: 'Most likely to', value: 'Find a café wherever she goes' },
    ],
  },
  {
    id: 'groom',
    role: 'The Groom',
    roleHindi: 'वर',
    name: 'Himanshu',
    initial: 'H',
    intro:
      'An entrepreneur by profession, a planner by nature and someone who believes every little detail deserves a plan. Loves bringing people together, celebrating every occasion and is always ready for a cup of masala chai or a spot on the dance floor.',
    photos: ['himanshuBoat', 'himanshuDhoti', 'himanshuSunset'],
    facts: [
      { label: 'Profession', value: 'Entrepreneur' },
      { label: 'Can’t live without', value: 'Masala chai' },
      { label: 'Favourite food', value: 'Chole kulche and pyaaz kachori' },
      { label: 'Most likely to', value: 'Turn any occasion into a celebration' },
    ],
  },
]

export const numbers = [
  { value: '1', label: 'school, where our paths never crossed' },
  { value: 'Since 2012', label: 'known each other' },
  { value: '5', label: 'years as best friends' },
  { value: '1,000+', label: 'cups of chai and matcha' },
]

// "Who is more likely to…" — tap a card to reveal the answer.
export const quiz = [
  { question: 'Who said “I love you” first?', answer: 'Himanshu' },
  { question: 'Who is the better dancer?', answer: 'Himanshu' },
  { question: 'Who cries at movies?', answer: 'Both of us' },
  { question: 'Who wins every argument?', answer: 'Manubha' },
  { question: 'Who is most likely to laugh at the wrong moment?', answer: 'Himanshu' },
  { question: 'Who is most likely to bargain while shopping?', answer: 'Himanshu' },
  { question: 'Who takes longer to pick a restaurant?', answer: 'Manubha' },
  { question: 'Who is most likely to try adventurous activities?', answer: 'Both of us' },
]
