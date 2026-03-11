# Game Project Plan

## 1. Project Overview
This project is a browser-based two-player turn-based letter-pushing game.

At the start of each match, the system randomly generates 5 unique letters from a predefined letter pool.
These 5 letters are placed on the centre row of a 5-column by 7-row board.

Players take turns under a countdown timer.
During a turn, the current player verbally says a Chinese word or sentence offline.
The system does not validate the spoken content.
Instead, the player manually selects which letters were successfully used during that turn.

When the turn ends, each selected letter pushes its corresponding board piece one step toward the opponent’s side.
If no letters are selected before the timer ends, no pieces move.

The goal is to push all 5 letter pieces completely to one side of the board.

### Working Title
Letter Push Battle

### Genre
Turn-based word / score / board game

### Core Fantasy
The player should feel like:
- reacting quickly under time pressure
- manually claiming successful letters
- pushing the board state toward victory
- competing face-to-face in a simple but tense language battle

### Target Platform
- Desktop browser first

### Engine / Framework
- Next.js
- React
- TypeScript

---

## 2. MVP Definition
The first version should be small, playable, and visually clear.

### MVP must include
- Start screen
- Random generation of 5 unique letters
- 5x7 board display
- 5 letter pieces placed on the centre row at game start
- Two-player turn-based flow on one device
- Countdown timer per turn
- Manual checkbox/toggle selection for the 5 letters
- Turn submission or auto-confirm on timer end
- Piece movement by 1 step per selected letter
- No movement if no letters are selected
- Win condition detection
- Restart game

### MVP must NOT include yet
- AI validation
- Chinese input analysis
- Speech recognition
- Online multiplayer
- Accounts
- Save system
- Fancy animation

---

## 3. Core Gameplay Loop
1. Start the match
2. Generate 5 unique letters
3. Place all letter pieces on the centre row
4. Player 1 turn starts with countdown
5. Player 1 verbally says a valid Chinese word/sentence offline
6. Player 1 manually selects the letters they successfully used
7. Turn ends and selected pieces move 1 step toward Player 2 side
8. Player 2 takes a turn in reverse direction
9. Repeat until all pieces reach one side
10. Show winner and allow restart

### Core loop sentence
Players take turns under a timer, manually selecting which letters they used successfully in order to push letter pieces across the board and win control of the whole line.

---

## 4. Core Systems

### 4.1 Letter Generation System
- Maintain a predefined letter pool
- Randomly generate 5 unique letters each game
- No repeated letters in one match

### 4.2 Board System
- 5 columns x 7 rows
- Centre row is row 4
- Each column contains one letter piece
- Each piece tracks its current row position

### 4.3 Turn System
- Two players alternate turns
- Current player is clearly displayed
- Each turn has a countdown timer
- At turn end, selected letters are applied and movement happens

### 4.4 Manual Selection System
- Show the current 5 letters as selectable controls
- The current player can select any subset of the 5 letters
- Selected letters represent letters successfully used this turn
- The system does not check the spoken phrase itself

### 4.5 Piece Movement System
- Player 1 pushes downward
- Player 2 pushes upward
- Each selected letter moves its corresponding piece by 1 row
- Pieces cannot move beyond the board edges

### 4.6 Win Condition System
- If all 5 pieces reach row 7, Player 1 wins
- If all 5 pieces reach row 1, Player 2 wins

### 4.7 UI System
- Start screen
- Board display
- Current letters display
- Current player indicator
- Countdown timer
- Letter selection controls
- End turn button
- Winner display
- Restart button

---

## 5. Art Direction
Use a simple and clean visual style.

### Temporary Art Policy
- Use plain board cells
- Use clear text labels for letters
- Use minimal colours and borders

### Style Direction
- simple
- readable
- playful
- lightweight

---

## 6. Technical Scope

### Principles
- Keep the game playable at all times
- Prefer simple React state
- Avoid unnecessary libraries
- Focus on rules and clarity first
- Build fast, polish later

### Coding priorities
1. Playability
2. Correct movement logic
3. Stability
4. Readability
5. UI clarity

---

## 7. Milestones

### Milestone 1 — Project Setup
- Create app structure
- Create board layout
- Create sample piece positions

### Milestone 2 — Playable Core
- Random 5-letter generation
- Board rendering
- Timer
- Turn switching
- Manual letter selection
- Piece movement

### Milestone 3 — MVP Complete
- Win detection
- Start screen
- Restart flow
- Clear player feedback

### Milestone 4 — Polish
- Better visuals
- Better interaction feedback
- Better layout

### Milestone 5 — Future Expansion
- Turn history
- Spoken answer logging
- Automatic validation
- AI judge
- Voice input

---

## 8. Current Task

### Right now we are doing
Build the smallest playable version of the visual score and board movement system.

### Immediate next steps
1. Create the 5x7 board
2. Generate 5 unique letters
3. Place all pieces on the centre row
4. Add turn timer and player switching
5. Add manual letter selection
6. Apply movement after each turn
7. Detect winner and allow restart

---

## 9. Definition of Done
A task is done only if:
- it works in the browser
- the board updates correctly
- turn flow is clear
- no major feature is broken
- the code remains understandable
- the UI clearly shows the current game state

---

## 10. Out of Scope (for now)
- automatic Chinese validation
- AI language assistance
- speech recognition
- online play
- complex animation
- user data persistence

---

## 11. Notes for AI Coding
When helping with this project:
- always preserve a runnable build
- keep the implementation simple
- do not attempt language validation
- use manual letter selection as the source of truth
- build incrementally
- do not over-engineer