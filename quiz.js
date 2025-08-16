const quizData = {
  planets: [
    {
      question: "Which planet has the most moons in the solar system?",
      options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
      answer: "Saturn",
      reason: "Saturn has over 80 moons, making it the planet with the most moons as of recent discoveries."
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Venus", "Earth", "Mars", "Mercury"],
      answer: "Mercury",
      reason: "Mercury is the closest planet to the Sun."
    },
    {
      question: "Which planet has the fastest rotation on its axis?",
      options: ["Earth", "Jupiter", "Mars", "Venus"],
      answer: "Jupiter",
      reason: "Jupiter rotates in about 10 hours, the fastest rotation in the solar system."
    },
    {
      question: "Which planet is known as the 'Gas Giant'?",
      options: ["Neptune", "Earth", "Jupiter", "Mars"],
      answer: "Jupiter",
      reason: "Jupiter is the largest gas giant in the solar system."
    },
    {
      question: "Which planet's day is longer than its year?",
      options: ["Venus", "Mars", "Neptune", "Earth"],
      answer: "Venus",
      reason: "Venus has a day (one rotation on its axis) that is longer than its year (its orbit around the Sun)."
    }
  ],
  asteroids: [
    {
      question: "How often do asteroids typically impact Earth?",
      options: ["Every day", "Once every 100 years", "Once every 1,000 years", "Once every 1,000,000 years"],
      answer: "Once every 100 years",
      reason: "Larger asteroid impacts capable of causing regional damage occur roughly once every century."
    },
    {
      question: "What is the primary composition of most Near-Earth Asteroids?",
      options: ["Ice", "Metal and rock", "Gas", "Liquid water"],
      answer: "Metal and rock",
      reason: "NEAs are composed primarily of metal (nickel and iron) and rock (silicate minerals)."
    }
  ],
  comets: [
    {
      question: "What happens when a comet approaches the Sun?",
      options: ["It melts completely", "Its tail forms", "It loses its orbital path", "It becomes an asteroid"],
      answer: "Its tail forms",
      reason: "The heat from the Sun causes the comet's ices to vaporize, forming a visible tail of gas and dust."
    },
    {
      question: "What is the nucleus of a comet mostly composed of?",
      options: ["Metal", "Gas", "Ice and dust", "Molten rock"],
      answer: "Ice and dust",
      reason: "Cometary nuclei are mostly composed of ices (like water, methane, and ammonia) mixed with dust and rocky material."
    },
  ],
  general: [
    {
      question: "What is the shape of most objects in the solar system?",
      options: ["Spherical", "Cubic", "Cylindrical", "Irregular"],
      answer: "Spherical",
      reason: "Due to gravity, most large objects in the solar system, like planets and moons, are spherical in shape."
    },
    {
      question: "What is the primary force governing the motion of objects in the solar system?",
      options: ["Magnetism", "Gravity", "Electromagnetic force", "Nuclear force"],
      answer: "Gravity",
      reason: "Gravity is the dominant force that dictates the orbits of planets, comets, and other celestial bodies."
    },
    {
      question: "What is the average distance between the Earth and the Sun?",
      options: ["1 AU", "0.5 AU", "2 AU", "0.1 AU"],
      answer: "1 AU",
      reason: "One Astronomical Unit (AU) is defined as the average distance between Earth and the Sun, about 93 million miles (150 million kilometers)."
    },
    {
      question: "What is the age of the solar system?",
      options: ["4.6 billion years", "1 million years", "10 billion years", "100,000 years"],
      answer: "4.6 billion years",
      reason: "The solar system is about 4.6 billion years old, based on radiometric age dating of meteorites and planetary material."
    },
    {
      question: "Which celestial body in our solar system has the strongest gravitational pull?",
      options: ["Jupiter", "Earth", "Saturn", "The Moon"],
      answer: "Jupiter",
      reason: "Jupiter, being the largest planet in the solar system, has the strongest gravitational pull."
    }
  ]
};
const allQuestions = Object.values(quizData).flat();
let selectedQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

const landingPage = document.getElementById("landing-page");
const quizBox = document.getElementById("quiz-box");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("results");
const resultText = document.getElementById("result-text");
const restartBtn = document.getElementById("restart-btn");
const endBtn = document.getElementById("end-btn");
endBtn.addEventListener("click", () => {
  quizBox.style.display = "none";
  landingPage.style.display = "block";
});

const percentageText = document.querySelector(".percentage");
const circle = document.querySelector(".circle");
const startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
  landingPage.style.display = "none";
  quizBox.style.display = "block";
  selectedQuestions = shuffleArray(allQuestions).slice(0, 10);
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  loadQuestion();
}

function loadQuestion() {
  const currentQuestion = selectedQuestions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.classList.add("option");
    button.textContent = option;
    button.addEventListener("click", () => selectOption(button, index));
    optionsEl.appendChild(button);
  });

  updateProgressBar();
  nextBtn.disabled = true;
  nextBtn.classList.add("disabled");

  updateCircleProgress()
}

function selectOption(button, optionIndex) {
  const allOptions = document.querySelectorAll(".option");
  allOptions.forEach(option => {
    option.classList.remove("selected");
    option.disabled = false;
  });

  button.classList.add("selected");
  userAnswers[currentQuestionIndex] = optionIndex;
  nextBtn.disabled = false;
  nextBtn.classList.remove("disabled");
}

function showResults() {
  quizBox.style.display = "none";
  resultContainer.style.display = "block";

  score = selectedQuestions.reduce((acc, question, index) => {
    return acc + (question.options[userAnswers[index]] === question.answer ? 1 : 0);
  }, 0);

  const percentage = (score / selectedQuestions.length) * 100;
  percentageText.textContent = `${percentage.toFixed(0)}%`;
  resultText.textContent = `You answered ${score} out of ${selectedQuestions.length} questions correctly!`;

  const circumference = 2 * Math.PI * 15.9155;
  const dashOffset = ((100 - percentage) / 100) * circumference;

  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  circle.style.strokeDashoffset = dashOffset;
  circle.style.transition = "stroke-dashoffset 1s ease-out";

  const reasoningContainer = document.querySelector(".reasoning-container");
  reasoningContainer.innerHTML = "";

  selectedQuestions.forEach((question, index) => {
    const reasoningItem = document.createElement("div");
    reasoningItem.classList.add("reasoning-item");
    const userAnswer = question.options[userAnswers[index]];
    const isCorrect = userAnswer === question.answer;

    reasoningItem.innerHTML = `
      <h3>Question ${index + 1}</h3>
      <p><strong>Your answer:</strong> ${userAnswer || "No answer"}</p>
      <p><strong>Correct answer:</strong> ${question.answer}</p>
      <p><strong>Explanation:</strong> ${question.reason}</p>
    `;
    reasoningItem.classList.add(isCorrect ? "correct" : "incorrect");
    reasoningContainer.appendChild(reasoningItem);
  });
}

function updateProgressBar() {
  const progress = (((currentQuestionIndex + 1) / selectedQuestions.length) * 100);
  document.getElementById("progress-bar").style.width = `${progress}%`;
}

function updateCircleProgress() {
  const progressPercent = ((currentQuestionIndex) / selectedQuestions.length) * 100;
  const circumference = 2 * Math.PI * 15.9155;
  const dashOffset = ((100 - progressPercent) / 100) * circumference;

  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  circle.style.strokeDashoffset = dashOffset;
}


nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < selectedQuestions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", () => {
  resultContainer.style.display = "none";
  landingPage.style.display = "block";
});

function shuffleArray(array) {
  const shuffled = array.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
