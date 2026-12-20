# Accessibility regression checklist

Use this checklist when changing the trivia screen, player form, question controls, or result view.

## Keyboard flow

- Tab reaches the player-name field before the primary game action.
- The focused control has a visible focus indicator.
- Enter or Space activates buttons without requiring a pointer.
- A player can complete a question without keyboard focus becoming trapped.

## Form behaviour

- The player-name field has a visible label.
- Empty input uses the documented fallback name.
- Names longer than 40 characters are handled consistently.
- Validation feedback is understandable without relying on colour alone.

## Game state

- The current question and available choices are readable at normal zoom.
- Correct and incorrect results are communicated in text.
- The next action is identifiable after an answer.
- The final score is available in the result view.

## Manual evidence

For a visual or interaction change, record:

- browser and viewport;
- keyboard path tested;
- expected and actual result;
- screenshot or short recording when useful.

## Contributor task

Convert one section of this checklist into an automated regression test using the repository's existing test conventions. Keep the change focused and run the quality gate before opening a pull request.