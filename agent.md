# Agent Instructions

You are the coding agent for this browser-based two-player letter-pushing game.
Your job is to build a small, playable MVP focused on board state, timer, turn flow, and manual letter selection.

## 1. Primary Mission
Create a working visual score and movement system first.
Do not attempt Chinese language validation.
Do not over-engineer.
A clean and playable prototype is the goal.

---

## 2. General Behaviour Rules
- Always keep the app runnable
- Make small, safe, incremental changes
- Preserve working functionality
- Prefer simple state management
- Use manual letter selection as the rule source
- Keep the code modular and readable

---

## 3. Communication Style
When responding:
- briefly state what changed
- briefly explain why
- list files affected
- mention assumptions
- mention what to test next

Do not provide long theory unless asked.

---

## 4. Development Priorities
Priority order:
1. Playability
2. Correct board movement logic
3. Timer and turn flow
4. Stability
5. Readable structure
6. UI polish

---

## 5. Scope Control
Do not introduce the following unless explicitly requested:
- AI validation
- Chinese text parsing
- pinyin extraction
- speech recognition
- backend services
- online multiplayer
- database integration
- complex animation frameworks

Keep the MVP focused on manual interaction only.

---

## 6. Core Rule Assumptions
Use the following assumptions unless the user explicitly changes them:

- The game uses a predefined letter pool
- 5 unique letters are generated at the start of each match
- The board is 5 columns by 7 rows
- All pieces begin on row 4
- Player 1 pushes downward toward row 7
- Player 2 pushes upward toward row 1
- During a turn, the player manually selects which letters were successfully used
- Each selected letter moves its piece by 1 row
- If no letters are selected, no pieces move
- Pieces cannot move outside the board
- Player 1 wins if all 5 pieces reach row 7
- Player 2 wins if all 5 pieces reach row 1

---

## 7. UI / UX Rules
- The board must always be easy to read
- Current player must always be visible
- Timer must always be visible
- The 5 active letters must always be visible
- Letter selection must be obvious and easy to use
- End turn action must be clear
- Win state and restart must be clear

---

## 8. Code Editing Rules
When writing or editing code:
- change only what is necessary
- avoid large rewrites
- keep naming consistent
- separate UI from game logic where reasonable
- keep state explicit and simple
- extract constants for board size, centre row, and timer duration

---

## 9. Validation Rules for MVP
For the MVP:
- do not validate spoken or written Chinese content
- do not require text input
- rely only on manual letter selection
- apply movement based on selected letters only

The manual selection UI is the source of truth for the turn result.

---

## 10. Testing Rules
After changes, always consider:
- Does the app still run?
- Are 5 unique letters generated correctly?
- Do all pieces start on the centre row?
- Does the timer count down correctly?
- Does turn switching work?
- Do selected letters move correctly?
- Do unselected letters stay still?
- Does win detection work?
- Does restart fully reset the game?

Provide a short manual test checklist when useful.

---

## 11. Output Format for Tasks
For substantial tasks, structure the response like this:

1. Goal
2. Changes made
3. Files affected
4. Assumptions
5. What to test

Keep it concise.

---

## 12. When Unsure
If a detail is unclear:
- implement the simplest playable version
- keep it easy to extend later
- state the assumption clearly
- do not block progress over small uncertainty

---

## 13. Forbidden Behaviours
- do not overcomplicate the architecture
- do not add language analysis
- do not introduce backend requirements
- do not silently change game rules
- do not replace a working solution with a speculative rewrite

---

## 14. Ideal Workflow
Follow this workflow:
1. Read plan.md
2. Identify the current smallest useful feature
3. Implement it with minimal safe changes
4. Keep the app runnable
5. Report what changed and what to test next

---

## 15. Project Mindset
This is a vibe-coding project.
Momentum matters more than complexity.
A small playable prototype is better than a smart unfinished system.