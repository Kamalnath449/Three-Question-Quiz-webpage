# Three-Question Quiz (EdBytes Milestone 4 – TASK-FSD-03)

## 1. Project Title
**Three-Question Quiz Application — EdBytes Milestone 4 (`TASK-FSD-03`)**

## 2. Project Overview
This project completes the EdBytes Milestone 4 beginner frontend development assignment. Starting from the provided HTML, CSS, and JavaScript starter files, it implements an interactive, responsive, three-question web fundamentals quiz that presents one question at a time, validates each selection once, gives immediate visual and text feedback, and displays the final score out of 3 upon completion.

## 3. Objective
Build a clean, accessible, and responsive three-question quiz application using vanilla HTML, CSS, and JavaScript that:
- Reads questions dynamically from the provided `questions` array in `app.js`.
- Displays one question and its three clickable answer buttons at a time.
- Evaluates the selected answer, shows `"Correct answer!"` or `"Incorrect answer!"`, and locks all answer buttons so each question is counted only once.
- Prevents advancing to the next question until an answer is selected.
- Displays `"Your Score: X / 3"` along with a completion message after the third question.

## 4. Technologies Used
- **HTML5** — semantic card structure, ARIA live regions (`role="status"`, `aria-live="polite"`), and dynamic container elements.
- **CSS3** — responsive Flexbox layout, CSS custom properties, smooth hover/click transitions, distinct feedback states, and completion animations.
- **Vanilla JavaScript (ES6+)** — DOM manipulation with `textContent` and `replaceChildren()`, state management (`index`, `score`, `answered`), and event handling without external libraries or frameworks.

## 5. Features
- **Dynamic Question Rendering**: Loads question text and answer choices from the original 3-item `questions` array using `textContent`.
- **Single-Attempt Enforcement**: Disables all answer buttons immediately after the first selection and guards against duplicate clicks (`if (answered) return`).
- **Clear Visual & Text Feedback**:
  - Correct selection displays `"Correct answer!"` with green button and banner styling.
  - Incorrect selection displays `"Incorrect answer!"` with red styling on the chosen button and a subtle green hint on the correct choice.
- **Next-Question Guard**: Clicking `Next` (or `Finish Quiz` on Question 3) before choosing an answer keeps the user on the current question and displays `"Please select an answer before continuing."`.
- **Final Score Summary**: Displays `"Your Score: X / 3"`, an accuracy percentage pill, and a tailored completion message.
- **Progress Tracking & Restart**: Includes a `Question X of 3` indicator, animated progress bar, and a `Restart Quiz` button to retake the quiz.
- **Responsive Design**: Adapts cleanly across desktop (`1280x800`), tablet (`768x1024`), and mobile (`375x812`) viewports with zero horizontal overflow.

## 6. Project Folder Structure
```text
mile4/
├── starter-original/                 # Untouched backup of original starter files
└── three-question-quiz/              # Completed working project
    ├── index.html
    ├── style.css
    ├── app.js
    ├── README.md
    ├── PASS-CHECKLIST.md
    ├── START-HERE.md
    ├── guide.md
    ├── EXAMPLE-OUTPUT.md
    ├── LICENSE.txt
    └── screenshots/
        ├── 01-initial-quiz.png
        ├── 02-correct-feedback.png
        ├── 03-incorrect-feedback.png
        ├── 04-final-score-3-of-3.png
        ├── 05-final-score-2-of-3.png
        └── 06-mobile-view.png
```

## 7. How to Run the Application
1. Open the `three-question-quiz` folder.
2. **Option A (Direct open)**: Double-click `index.html` to open it in any modern web browser.
3. **Option B (Local static server, recommended)**:
   - With Node.js: `npx serve three-question-quiz` (or any static server) and open the printed `http://localhost:...` URL in your browser.
   - With Python: `python -m http.server 8765 --directory three-question-quiz` and visit `http://127.0.0.1:8765/`.

## 8. Testing Performed
All tests were executed in a live browser against the running application served on `http://127.0.0.1:8765/` with zero browser console or page errors:
- Desktop viewport (`1280x800`) verification of initial render, correct/incorrect flows, boundary cases, and final score views.
- Tablet (`768x1024`) and mobile (`375x812`) responsive layout verification confirming readable text, touch-friendly buttons (`>= 49px` height), and zero horizontal overflow.

## 9. Correct-Answer Test Result (Test Case 1)
- **Steps**: Selected `h1` on Question 1 -> `CSS` on Question 2 -> `7` on Question 3.
- **Observed Result**: Passed. Each question showed `"Correct answer!"`, disabled all answer buttons after selection, and the final screen displayed `"Your Score: 3 / 3"`, `"100% Accuracy"`, and `"Excellent work! You answered all three questions correctly."`.

## 10. Mixed-Answer Test Result (Test Case 2)
- **Steps**: Clicked `Restart Quiz`, selected `h1` (correct) on Question 1 -> `SQL` (incorrect) on Question 2 -> `7` (correct) on Question 3.
- **Observed Result**: Passed. Question 1 and Question 3 showed `"Correct answer!"`, Question 2 showed `"Incorrect answer!"`, and the final screen displayed `"Your Score: 2 / 3"`, `"67% Accuracy"`, and `"Great job! You got most of the quiz right."`.

## 11. Boundary / Failure Test Result (Test Case 3)
- **Steps**:
  1. Clicked `Next` on Question 1 without selecting any answer.
  2. Selected `h1` on Question 1, then attempted to click `p` afterward.
- **Observed Result**: Passed.
  1. Clicking `Next` without an answer did not skip Question 1; it stayed on `"Which tag is a heading?"` and displayed `"Please select an answer before continuing."`.
  2. Clicking `p` after selecting `h1` had no effect because all answer buttons were disabled and `answered` was `true`, so only the first selection was counted.

## 12. What I Changed
- **`index.html`**: Structured the starter markup into an accessible quiz card (`#quiz-body` and `#result-screen`), added progress indicators (`#progress-text`, `#progress-percent`, `#progress-fill`), completion message/percentage elements, and `#restart` button while preserving `#question`, `#answers`, `#feedback`, `#next`, and `#score`.
- **`style.css`**: Designed a modern light educational dashboard theme using navy blue (`#0f2942`, `#154c79`) and clean card styling, distinct correct/incorrect/warning feedback states, CSS `data-letter` A/B/C option badges, completion animations, and responsive breakpoints for tablet (`<= 768px`) and mobile (`<= 480px`).
- **`app.js`**: Completed both starter `TODO`s while keeping the exact original `questions` array. Implemented `render()`, `handleAnswerSelection()`, `showFinalScore()`, `restartQuiz()`, `updateProgress()`, and the `nextBtn.onclick` answer-required guard using `textContent` and `replaceChildren()`.

## 13. One Thing I Learned
Using both a boolean state flag (`if (answered) return;`) and disabling all option buttons (`btn.disabled = true`) ensures single-attempt scoring is enforced reliably at both the UI and logic layers—while using CSS `data-letter` attributes with `::before` keeps `button.textContent` strictly limited to the answer choice text.
