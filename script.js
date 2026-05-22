// TRIVIA QUESTION BANK (20 diverse, high-quality questions)
const QUESTION_BANK = [
  {
    question: "Which planet is known as the Red Planet?",
    choices: ["Mars", "Venus", "Jupiter", "Saturn"],
    correctAnswer: "Mars"
  },
  {
    question: "Which country has the most natural lakes in the world?",
    choices: ["Canada", "Russia", "Brazil", "United States"],
    correctAnswer: "Canada"
  },
  {
    question: "In which year did the Titanic sink in the North Atlantic Ocean?",
    choices: ["1912", "1905", "1918", "1923"],
    correctAnswer: "1912"
  },
  {
    question: "Which movie is currently the highest-grossing film of all time (unadjusted for inflation)?",
    choices: ["Avatar", "Avengers: Endgame", "Titanic", "Star Wars: The Force Awakens"],
    correctAnswer: "Avatar"
  },
  {
    question: "Who is widely considered the world's first computer programmer?",
    choices: ["Ada Lovelace", "Alan Turing", "Charles Babbage", "Grace Hopper"],
    correctAnswer: "Ada Lovelace"
  },
  {
    question: "What is the only mammal capable of true, sustained flight?",
    choices: ["Bat", "Flying Squirrel", "Pigeon", "Sugar Glider"],
    correctAnswer: "Bat"
  },
  {
    question: "What is the capital city of Australia?",
    choices: ["Canberra", "Sydney", "Melbourne", "Brisbane"],
    correctAnswer: "Canberra"
  },
  {
    question: "Who was the first emperor of the Roman Empire?",
    choices: ["Augustus", "Julius Caesar", "Nero", "Marcus Aurelius"],
    correctAnswer: "Augustus"
  },
  {
    question: "Who painted the famous artwork 'The Starry Night'?",
    choices: ["Vincent van Gogh", "Claude Monet", "Pablo Picasso", "Leonardo da Vinci"],
    correctAnswer: "Vincent van Gogh"
  },
  {
    question: "In computer networking, what does the 'HTTP' status code 404 represent?",
    choices: ["Page Not Found", "Unauthorized Access", "Internal Server Error", "Bad Request"],
    correctAnswer: "Page Not Found"
  },
  {
    question: "What is the powerhouse of the animal cell, responsible for producing ATP?",
    choices: ["Mitochondria", "Nucleus", "Ribosome", "Golgi Apparatus"],
    correctAnswer: "Mitochondria"
  },
  {
    question: "Which is the smallest ocean in the world by surface area?",
    choices: ["Arctic Ocean", "Indian Ocean", "Southern Ocean", "Atlantic Ocean"],
    correctAnswer: "Arctic Ocean"
  },
  {
    question: "Which ancient wonder of the world was located in Alexandria, Egypt?",
    choices: ["Pharos Lighthouse", "Hanging Gardens", "Colossus of Rhodes", "Temple of Artemis"],
    correctAnswer: "Pharos Lighthouse"
  },
  {
    question: "What is the approximate speed of light in a vacuum?",
    choices: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
    correctAnswer: "300,000 km/s"
  },
  {
    question: "What is the main ingredient in traditional Japanese guacamole-like paste, Wasabi?",
    choices: ["Japanese Horseradish", "Green Mustard", "Avocado", "Spinach extract"],
    correctAnswer: "Japanese Horseradish"
  },
  {
    question: "How many players are on the field for one team during a standard soccer match?",
    choices: ["11", "9", "10", "12"],
    correctAnswer: "11"
  },
  {
    question: "How many bones are there in an adult human body?",
    choices: ["206", "306", "106", "256"],
    correctAnswer: "206"
  },
  {
    question: "Which country gifted the Statue of Liberty to the United States?",
    choices: ["France", "United Kingdom", "Germany", "Italy"],
    correctAnswer: "France"
  },
  {
    question: "What is the hardest natural substance known on Earth?",
    choices: ["Diamond", "Graphene", "Quartz", "Titanium"],
    correctAnswer: "Diamond"
  },
  {
    question: "In the movie 'The Matrix', what color is the pill Neo takes to wake up to reality?",
    choices: ["Red", "Blue", "Green", "Yellow"],
    correctAnswer: "Red"
  }
];

// GAME SETTINGS
const SECONDS_PER_QUESTION = 15;
const TOTAL_QUESTIONS_PER_QUIZ = 10;

// GAME STATE VARIABLES
let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = SECONDS_PER_QUESTION;
let timerInterval = null;
let isAnswered = false;

// DOM ELEMENT REFERENCES
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const choicesGrid = document.getElementById('choices-grid');
const progressText = document.getElementById('progress-text');
const scoreText = document.getElementById('score-text');

const timerBar = document.getElementById('timer-bar');
const timerText = document.getElementById('timer-text');

const finalPercentage = document.getElementById('final-percentage');
const radialProgressCircle = document.getElementById('radial-progress-circle');
const resultBadge = document.getElementById('result-badge');
const resultSummary = document.getElementById('result-summary');

// WEB AUDIO SYNTHESIZER (No external sound files required)
function playSound(type) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    if (type === 'start') {
      // Arpeggio going up
      const freqs = [261.63, 329.63, 392.00, 523.25];
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.08, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.25);
      });
    } else if (type === 'correct') {
      // High-pitched pleasant dual chime
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const gain2 = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now); // C5
      gain1.gain.setValueAtTime(0.08, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.2);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(659.25, now + 0.08); // E5
      gain2.gain.setValueAtTime(0.08, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.28);
    } else if (type === 'incorrect') {
      // Short sliding low tone (sad trombone vibe)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.35);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'timeout') {
      // Alarm flat synth buzz
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'complete') {
      // Triumph fan-fare
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.06, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.4);
      });
    }
  } catch (e) {
    console.warn("Web Audio API blocked or not supported on this browser.", e);
  }
}

// SHUFFLE HELPER (Fisher-Yates Algorithm)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// APP SCENE NAVIGATOR
function showScreen(screenToShow) {
  [startScreen, quizScreen, resultScreen].forEach(screen => {
    screen.classList.remove('active');
  });
  screenToShow.classList.add('active');
}

// 1. GAME START
function startGame() {
  score = 0;
  currentQuestionIndex = 0;
  
  // Pick 10 random questions from the main list
  const shuffledDb = shuffleArray(QUESTION_BANK);
  quizQuestions = shuffledDb.slice(0, TOTAL_QUESTIONS_PER_QUIZ);
  
  playSound('start');
  showScreen(quizScreen);
  loadQuestion();
}

// 2. QUESTION LOADER
function loadQuestion() {
  isAnswered = false;
  nextBtn.style.display = 'none';
  
  // Get active question data
  const currentQuestion = quizQuestions[currentQuestionIndex];
  
  // Update progress elements
  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${TOTAL_QUESTIONS_PER_QUIZ}`;
  scoreText.textContent = `Score: ${score}`;
  
  // Render question text
  questionText.textContent = currentQuestion.question;
  
  // Populate choice buttons (shuffling the choices so answers are random orders)
  choicesGrid.innerHTML = '';
  const shuffledChoices = shuffleArray(currentQuestion.choices);
  
  shuffledChoices.forEach(choice => {
    const button = document.createElement('button');
    button.className = 'choice-btn';
    button.innerHTML = `
      <span>${choice}</span>
      <span class="status-icon"></span>
    `;
    button.addEventListener('click', () => handleAnswerSelection(button, choice, currentQuestion.correctAnswer));
    choicesGrid.appendChild(button);
  });
  
  // Reset countdown settings
  resetTimer();
  startTimer();
}

// 3. TIMER SYSTEM
function startTimer() {
  timeLeft = SECONDS_PER_QUESTION;
  updateTimerUI();
  
  // Clear any existing intervals
  if (timerInterval) clearInterval(timerInterval);
  
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function resetTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerBar.style.width = '100%';
  timerBar.className = 'timer-bar'; // Clear warnings
  timerText.textContent = `${SECONDS_PER_QUESTION}s remaining`;
  timerText.className = 'timer-text';
}

function updateTimerUI() {
  const percentage = (timeLeft / SECONDS_PER_QUESTION) * 100;
  
  // CSS Transition will animate smoothly
  timerBar.style.width = `${percentage}%`;
  timerText.textContent = `${timeLeft}s remaining`;
  
  // Low time visual warnings (last 5 seconds)
  if (timeLeft <= 5) {
    timerBar.classList.add('warning');
    timerText.classList.add('danger');
  } else {
    timerBar.classList.remove('warning');
    timerText.classList.remove('danger');
  }
}

// 4. TIMEOUT MECHANISM
function handleTimeout() {
  isAnswered = true;
  playSound('timeout');
  timerText.textContent = "Time's up!";
  
  const currentQuestion = quizQuestions[currentQuestionIndex];
  
  // Highlight the correct answer, dim others
  const choiceButtons = choicesGrid.querySelectorAll('.choice-btn');
  choiceButtons.forEach(btn => {
    btn.classList.add('disabled');
    const answerSpan = btn.querySelector('span:first-child');
    if (answerSpan.textContent === currentQuestion.correctAnswer) {
      btn.classList.add('correct');
      btn.querySelector('.status-icon').textContent = '✓';
    }
  });
  
  revealNextAction();
}

// 5. ANSWER SELECTION
function handleAnswerSelection(selectedButton, chosenAnswer, correctAnswer) {
  if (isAnswered) return;
  isAnswered = true;
  
  // Stop countdown
  clearInterval(timerInterval);
  
  const choiceButtons = choicesGrid.querySelectorAll('.choice-btn');
  
  // Disable all options
  choiceButtons.forEach(btn => btn.classList.add('disabled'));
  
  if (chosenAnswer === correctAnswer) {
    // Correct logic
    score++;
    scoreText.textContent = `Score: ${score}`;
    selectedButton.classList.add('correct');
    selectedButton.querySelector('.status-icon').textContent = '✓';
    playSound('correct');
  } else {
    // Incorrect logic
    selectedButton.classList.add('incorrect');
    selectedButton.querySelector('.status-icon').textContent = '✗';
    playSound('incorrect');
    
    // Highlight correct option in green
    choiceButtons.forEach(btn => {
      const answerSpan = btn.querySelector('span:first-child');
      if (answerSpan.textContent === correctAnswer) {
        btn.classList.add('correct');
        btn.querySelector('.status-icon').textContent = '✓';
      }
    });
  }
  
  revealNextAction();
}

// 6. NEXT QUESTION INTERFACES
function revealNextAction() {
  if (currentQuestionIndex === TOTAL_QUESTIONS_PER_QUIZ - 1) {
    nextBtn.innerHTML = `
      Finish Quest
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
    `;
  } else {
    nextBtn.innerHTML = `
      Next Question
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
    `;
  }
  nextBtn.style.display = 'inline-flex';
}

function handleNextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < TOTAL_QUESTIONS_PER_QUIZ) {
    loadQuestion();
  } else {
    showResults();
  }
}

// 7. SHOW RESULTS SCREEN
function showResults() {
  playSound('complete');
  showScreen(resultScreen);
  
  const percentage = Math.round((score / TOTAL_QUESTIONS_PER_QUIZ) * 100);
  
  // Set summary text
  resultSummary.textContent = `You answered ${score} out of ${TOTAL_QUESTIONS_PER_QUIZ} questions correctly.`;
  
  // Select badge based on performance score
  let badge = "Novice Explorer";
  if (score === 10) badge = "🏆 Perfect Score - Grandmaster!";
  else if (score >= 8) badge = "🌟 Genius - Scholar!";
  else if (score >= 6) badge = "🧠 Smart Thinker - Prodigy!";
  else if (score >= 4) badge = "📚 Apprentice - Explorer!";
  else badge = "🌱 Beginner - Keep Learning!";
  
  resultBadge.textContent = badge;
  
  // Trigger SVG Radial Ring animation
  // Circumference is 2 * pi * r = 2 * 3.14159 * 80 = ~502
  const maxDashOffset = 502;
  const offsetValue = maxDashOffset - (maxDashOffset * percentage) / 100;
  
  // Quick reset to zero state for animation re-triggering
  radialProgressCircle.style.strokeDashoffset = maxDashOffset;
  
  // Animate the counter text percentage count-up
  animatePercentageCount(percentage);
  
  // Offset animation timeout
  setTimeout(() => {
    radialProgressCircle.style.strokeDashoffset = offsetValue;
  }, 100);
}

// COUNTER COUNT-UP ANIMATION
function animatePercentageCount(targetVal) {
  let currentVal = 0;
  if (targetVal === 0) {
    finalPercentage.textContent = "0%";
    return;
  }
  
  // Timing variables
  const duration = 1200; // ms
  const stepTime = Math.max(Math.floor(duration / targetVal), 15);
  
  const timer = setInterval(() => {
    currentVal++;
    finalPercentage.textContent = `${currentVal}%`;
    
    if (currentVal >= targetVal) {
      clearInterval(timer);
    }
  }, stepTime);
}

// EVENT LISTENERS
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', handleNextQuestion);
restartBtn.addEventListener('click', startGame);
