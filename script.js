const questions = [
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style System", "Creative Style Setup", "Colorful Style Syntax"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which company developed Java?",
    options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
    answer: "Sun Microsystems"
  },
  {
    question: "What is the capital of France?",
    options: ["Berlin", "London", "Paris", "Madrid"],
    answer: "Paris"
  }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progress-bar");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

let currentIndex = 0;
let score = 0;

function loadQuestion() {
  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  nextBtn.disabled = true;

  current.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(button, current.answer));
    optionsEl.appendChild(button);
  });

  progressBar.style.width = `${((currentIndex) / questions.length) * 100}%`;
}

function selectAnswer(button, correctAnswer) {
  const options = document.querySelectorAll(".option");
  options.forEach(opt => opt.disabled = true);

  if (button.textContent === correctAnswer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    options.forEach(opt => {
      if (opt.textContent === correctAnswer) opt.classList.add("correct");
    });
  }
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `You scored ${score} out of ${questions.length}! 🎉`;
  progressBar.style.width = "100%";
}

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  quizBox.classList.remove("hidden");
  resultBox.classList.add("hidden");
  loadQuestion();
});

loadQuestion();
