const questions = [
  { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], answer: 2 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
  { question: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"], answer: 2 },
  { question: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
  { question: "What is 7 × 8?", options: ["54", "56", "58", "60"], answer: 1 },
  { question: "Which language runs in browsers?", options: ["Python", "Java", "JavaScript", "C++"], answer: 2 },
  { question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: 2 },
  { question: "Smallest prime number?", options: ["0", "1", "2", "3"], answer: 2 }
];

let currentQuestion = 0;
let score = 0;
let timerInterval;

function startQuiz() {
  document.getElementById("startScreen").classList.remove("active");
  document.getElementById("quizScreen").classList.add("active");
  showQuestion();
  startTimer();
}

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").textContent = q.question;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = opt;
    div.onclick = () => selectOption(i, div);
    optionsDiv.appendChild(div);
  });

  document.getElementById("nextBtn").style.display = "none";
  updateProgress();
  resetTimer();
}

function selectOption(selectedIdx, element) {
  const correctIdx = questions[currentQuestion].answer;
  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach((opt, i) => {
    opt.style.pointerEvents = "none";
    if (i === correctIdx) opt.classList.add("correct");
    if (i === selectedIdx && i !== correctIdx) opt.classList.add("wrong");
  });

  if (selectedIdx === correctIdx) {
    score += 10;
    document.getElementById("score").textContent = score;
  }

  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

function updateProgress() {
  const progress = (currentQuestion / questions.length) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
}

function startTimer() {
  let time = 30;
  document.getElementById("timer").textContent = time;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    time--;
    document.getElementById("timer").textContent = time;
    if (time <= 0) {
      clearInterval(timerInterval);
      nextQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  startTimer();
}

function endQuiz() {
  clearInterval(timerInterval);
  document.getElementById("quizScreen").classList.remove("active");
  document.getElementById("resultScreen").classList.add("active");

  const total = questions.length * 10;
  document.getElementById("finalScore").textContent = `${score} / ${total}`;

  const percent = (score / total) * 100;
  let msg = "";
  if (percent === 100) msg = "Perfect Score! You're a Genius!";
  else if (percent >= 80) msg = "Outstanding Performance!";
  else if (percent >= 60) msg = "Great Job!";
  else if (percent >= 40) msg = "Not Bad — Keep Practicing!";
  else msg = "Better Luck Next Time!";

  document.getElementById("performance").textContent = msg;

  // Confetti party!
  confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("score").textContent = "0";
  document.getElementById("resultScreen").classList.remove("active");
  document.getElementById("startScreen").classList.add("active");
}