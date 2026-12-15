export const quizzes = [
  {
    id: "javascript",
    title: "JavaScript Essentials",
    category: "Development",
    description: "Check your understanding of modern JavaScript fundamentals.",
    questions: [
      {
        question: "Which keyword creates a block-scoped variable?",
        options: ["var", "let", "static", "define"],
        answer: "let",
      },
      {
        question: "What does Array.prototype.map return?",
        options: ["A new array", "A string", "Only the first item", "A boolean"],
        answer: "A new array",
      },
      {
        question: "Which value is the strict equality operator?",
        options: ["=", "==", "===", "=>"],
        answer: "===",
      },
    ],
  },
  {
    id: "science",
    title: "General Science",
    category: "Science",
    description: "Explore everyday facts about nature and the physical world.",
    questions: [
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Mercury"],
        answer: "Mars",
      },
      {
        question: "What gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"],
        answer: "Carbon dioxide",
      },
    ],
  },
  {
    id: "history",
    title: "World History",
    category: "History",
    description: "A short challenge about important people and places.",
    questions: [
      {
        question: "In which ancient civilization was the city of Alexandria founded?",
        options: ["Roman", "Egyptian Hellenistic", "Viking", "Mayan"],
        answer: "Egyptian Hellenistic",
      },
      {
        question: "Which writing system was used by ancient Mesopotamia?",
        options: ["Latin", "Cuneiform", "Kanji", "Runes"],
        answer: "Cuneiform",
      },
    ],
  },
];
