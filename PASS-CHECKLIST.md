# Required checks
- [x] Read the provided question array.
- [x] Show one question and its answer buttons.
- [x] Count each question only once and show correct/incorrect text.
- [x] Show the score out of three after the final answer.

Optional, not required for approval: A restart button, more questions and progress animation.

## Verification Notes
- Verified in browser at `http://127.0.0.1:8765` with zero console errors.
- Confirmed Test Case 1 (all correct -> `Your Score: 3 / 3`), Test Case 2 (mixed answers -> `Your Score: 2 / 3`), and Test Case 3 (boundary: clicking `Next` before answering stays on the same question; clicking disabled buttons after first answer does not recount or change feedback).
- Added optional enhancements: `Restart Quiz` button, question progress indicator (`Question X of 3`), animated progress bar, accuracy percentage badge, and completion entrance animation (while keeping the quiz at the exact 3 provided questions).
