// Provided three-question quiz dataset (kept intact)
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

const CHOICE_LETTERS = ['A', 'B', 'C'];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next');
const scoreEl = document.getElementById('score');
const scorePercentageEl = document.getElementById('score-percentage');
const completionMessageEl = document.getElementById('completion-message');
const quizBodyEl = document.getElementById('quiz-body');
const resultScreenEl = document.getElementById('result-screen');
const restartBtn = document.getElementById('restart');
const progressTextEl = document.getElementById('progress-text');
const progressPercentEl = document.getElementById('progress-percent');
const progressFillEl = document.getElementById('progress-fill');

/**
 * Update the progress label and progress bar width.
 */
function updateProgress(currentStep, isCompleted = false) {
  const total = questions.length;
  const percent = isCompleted
    ? 100
    : Math.round((currentStep / total) * 100);

  progressTextEl.textContent = isCompleted
    ? 'Quiz Completed'
    : `Question ${currentStep} of ${total}`;
  progressPercentEl.textContent = `${percent}%`;
  progressFillEl.style.width = `${percent}%`;
}

/**
 * Render the current question and reset per-question selection state.
 */
function render() {
  const currentQuestion = questions[index];

  // Reset state for the new question
  answered = false;
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback-message';
  answersEl.replaceChildren();

  updateProgress(index + 1, false);
  questionEl.textContent = currentQuestion.text;
  nextBtn.textContent =
    index === questions.length - 1 ? 'Finish Quiz' : 'Next';

  currentQuestion.choices.forEach((choiceText, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';
    button.dataset.letter = CHOICE_LETTERS[choiceIndex] || String(choiceIndex + 1);
    button.textContent = choiceText;

    button.addEventListener('click', () => {
      handleAnswerSelection(choiceIndex, button);
    });

    answersEl.appendChild(button);
  });
}

/**
 * Handle a single answer click, lock all buttons, and show feedback.
 */
function handleAnswerSelection(selectedIndex, selectedButton) {
  // Prevent multiple clicks from recounting the current question
  if (answered) {
    return;
  }

  answered = true;
  const currentQuestion = questions[index];
  const isCorrect = selectedIndex === currentQuestion.answer;
  const allButtons = answersEl.querySelectorAll('button');

  allButtons.forEach((btn, btnIndex) => {
    btn.disabled = true;
    if (!isCorrect && btnIndex === currentQuestion.answer) {
      btn.classList.add('is-correct-hint');
    }
  });

  if (isCorrect) {
    score += 1;
    selectedButton.classList.add('is-correct');
    feedbackEl.textContent = 'Correct answer!';
    feedbackEl.className = 'feedback-message is-correct';
  } else {
    selectedButton.classList.add('is-incorrect');
    feedbackEl.textContent = 'Incorrect answer!';
    feedbackEl.className = 'feedback-message is-incorrect';
  }
}

/**
 * Return a completion message suited to the user's score.
 */
function getCompletionMessage(finalScore, total) {
  if (finalScore === total) {
    return 'Excellent work! You answered all three questions correctly.';
  }
  if (finalScore === 2) {
    return 'Great job! You got most of the quiz right.';
  }
  if (finalScore === 1) {
    return 'Good effort! Review the missed questions and try again.';
  }
  return 'Keep practicing! Restart the quiz to strengthen your score.';
}

/**
 * Hide the question panel and show the final score summary.
 */
function showFinalScore() {
  const total = questions.length;
  const percentage = Math.round((score / total) * 100);

  quizBodyEl.hidden = true;
  resultScreenEl.hidden = false;
  updateProgress(total, true);

  scoreEl.textContent = `Your Score: ${score} / ${total}`;
  scorePercentageEl.textContent = `${percentage}% Accuracy`;
  completionMessageEl.textContent = getCompletionMessage(score, total);
}

/**
 * Reset quiz state to question 1 and score 0.
 */
function restartQuiz() {
  index = 0;
  score = 0;
  answered = false;
  resultScreenEl.hidden = true;
  quizBodyEl.hidden = false;
  render();
}

// Require an answer before advancing to the next question or final score
nextBtn.onclick = () => {
  if (!answered) {
    feedbackEl.textContent = 'Please select an answer before continuing.';
    feedbackEl.className = 'feedback-message is-warning';
    return;
  }

  index += 1;
  if (index < questions.length) {
    render();
  } else {
    showFinalScore();
  }
};

restartBtn.addEventListener('click', restartQuiz);

// Initialize the quiz on load
render();
