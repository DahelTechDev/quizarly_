export const generalKnowledgeQuestions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    correct: 0,
    explanation: "Paris is the capital of France."
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: 1,
    explanation: "Mars is often called the Red Planet due to its reddish appearance."
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correct: 3,
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correct: 1,
    explanation: "William Shakespeare wrote the play 'Romeo and Juliet'."
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correct: 2,
    explanation: "The chemical symbol for gold is Au, from the Latin word 'aurum'."
  },
  {
    question: "Which is the longest river in the world?",
    options: ["Amazon River", "Nile River", "Mississippi River", "Yangtze River"],
    correct: 1,
    explanation: "The Nile River is historically considered the longest river in the world."
  },
  {
    question: "What is the largest mammal?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    correct: 1,
    explanation: "The Blue Whale is the largest mammal on Earth."
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Thailand", "Japan", "South Korea"],
    correct: 2,
    explanation: "Japan is known as the Land of the Rising Sun."
  },
  {
    question: "What is the tallest mountain in the world?",
    options: ["K2", "Mount Kilimanjaro", "Mount Everest", "Matterhorn"],
    correct: 2,
    explanation: "Mount Everest is the tallest mountain above sea level."
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
    correct: 1,
    explanation: "Oxygen has the chemical symbol 'O'."
  },
  {
    question: "What is the largest desert in the world?",
    options: ["Gobi Desert", "Sahara Desert", "Arabian Desert", "Antarctica"],
    correct: 3,
    explanation: "Antarctica is the largest desert in the world, as a desert is defined by precipitation, not temperature."
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correct: 2,
    explanation: "Leonardo da Vinci painted the Mona Lisa in the early 16th century."
  },
  {
    question: "What is the currency of Japan?",
    options: ["Yuan", "Won", "Yen", "Ringgit"],
    correct: 2,
    explanation: "The currency of Japan is the Yen."
  },
  {
    question: "How many bones are in the human body?",
    options: ["206", "200", "300", "250"],
    correct: 0,
    explanation: "An adult human body has 206 bones."
  },
  {
    question: "Which of these is NOT a primary color of light?",
    options: ["Red", "Green", "Blue", "Yellow"],
    correct: 3,
    explanation: "The primary colors of light are red, green, and blue. Yellow is a secondary color."
  },
  {
    question: "What is the largest internal organ in the human body?",
    options: ["Liver", "Heart", "Brain", "Skin"],
    correct: 3,
    explanation: "The skin is the largest organ of the human body."
  },
  {
    question: "Which language is spoken by the most people worldwide?",
    options: ["English", "Hindi", "Spanish", "Mandarin Chinese"],
    correct: 3,
    explanation: "Mandarin Chinese has the most native speakers worldwide."
  },
  {
    question: "What is the main ingredient in guacamole?",
    options: ["Banana", "Avocado", "Peas", "Cucumber"],
    correct: 1,
    explanation: "Guacamole is primarily made from avocados."
  },
  {
    question: "How many time zones are there in Russia?",
    options: ["5", "7", "11", "15"],
    correct: 2,
    explanation: "Russia has 11 time zones due to its vast size."
  },
  {
    question: "Which animal is known as the 'Ship of the Desert'?",
    options: ["Horse", "Camel", "Elephant", "Donkey"],
    correct: 1,
    explanation: "Camels are known as the 'Ships of the Desert' because of their ability to travel long distances in desert conditions."
  },
  {
    question: "What is the national animal of Scotland?",
    options: ["Lion", "Unicorn", "Eagle", "Stag"],
    correct: 1,
    explanation: "The unicorn is the national animal of Scotland."
  },
  {
    question: "Which planet has the most moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    correct: 1,
    explanation: "Saturn has the most moons in our solar system, with over 80 confirmed moons."
  },
  {
    question: "What is the smallest country in the world?",
    options: ["Monaco", "Maldives", "Vatican City", "San Marino"],
    correct: 2,
    explanation: "Vatican City is the smallest country in the world by both area and population."
  },
  {
    question: "Which organ produces insulin?",
    options: ["Liver", "Pancreas", "Kidney", "Stomach"],
    correct: 1,
    explanation: "The pancreas produces insulin, which regulates blood sugar levels."
  },
  {
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Platinum"],
    correct: 2,
    explanation: "Diamond is the hardest known natural material on Earth."
  }
];

// Function to get randomized questions
export const getRandomQuestions = (count = 10) => {
  const shuffled = [...generalKnowledgeQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Function to get multiple sets of randomized questions
export const getQuestionSets = (setCount = 5, questionsPerSet = 10) => {
  const sets = [];
  for (let i = 0; i < setCount; i++) {
    sets.push(getRandomQuestions(questionsPerSet));
  }
  return sets;
};