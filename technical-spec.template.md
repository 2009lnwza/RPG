# Technical Spec: Mario Coin Collector Game - Google Apps Script Web App

## 1) Scope

### In Scope

- Browser-based Mario-themed game deployed as Google Apps Script web app
- 10x10 game board with interactive gameplay (left/right movement, jumping)
- Coin collection mechanic (10 points per coin)
- High scores leaderboard (top 10) stored in Google Sheets
- Player name entry before game start
- Automatic score persistence to Google Sheets
- Responsive design for desktop and mobile browsers
- Single-player gameplay with leaderboard tracking

### Out of Scope

- Multiplayer real-time gameplay
- Account authentication/login system
- In-game difficulty levels or progression
- Sound effects or music
- Mobile native apps
- Obstacle collision detection
- Detailed analytics/player statistics
- Multiplayer competitive modes

## 2) Success Criteria

- Functional criteria:
  - Game loads without errors in Chrome, Firefox, Safari browsers
  - Player can move Mario left/right and collect coins
  - Score updates correctly (10 points per coin)
  - High scores saved to Google Sheets automatically
  - Top 10 scores display on leaderboard
  - Player name field accepts input and displays on score entry

- Quality criteria:
  - Web app loads in <2 seconds
  - No JavaScript console errors
  - Responsive layout on screens 480px-1920px wide
  - Score calculation is accurate

- Demo criteria:
  - Successfully deploy as Google Apps Script web app
  - Play through game and verify score saves
  - Confirm leaderboard displays correctly
  - Demonstrate sharing URL with another player

## 3) Inputs/Outputs

- Inputs:
  - Player name (text input)
  - Button interactions (left, right, jump, end game)
  - Real-time player position and coin status during gameplay

- Outputs:
  - Rendered 10x10 game board with Mario sprite and coins
  - Current score display (updated in real-time)
  - High scores leaderboard (top 10 players with scores and timestamps)
  - Game over screen with final score

- Evidence expected:
  - Web app URL deployed and accessible
  - Google Sheet with HighScores sheet containing saved scores
  - Screenshots of gameplay and leaderboard
  - Proof of score persistence after page refresh

## 4) Constraints

- Technical constraints:
  - Limited to Google Apps Script platform (no external APIs for now)
  - Google Sheets storage limits (practical for this scale)
  - Browser-based only, no offline gameplay
  - Game board fixed at 10x10 size
  - No user authentication beyond name entry

- Time constraints:
  - Initial deployment target: before end of Day 2
  - Bug fixes: within 1 business day

- Team constraints:
  - Single developer (Pingu)
  - Limited QA resources
  - No dedicated designer (using existing UI)

## 5) Risks

| Risk | Likelihood | Impact | Plan |
|---|---|---|---|
| Google Apps Script authorization fails | Medium | High | Provide clear authorization steps in SETUP.md; test full deployment flow |
| High scores not persisting between sessions | Low | High | Implement error handling in saveScore(); verify Google Sheets permissions |
| Performance degradation with many scores | Low | Medium | Implement top 10 trimming logic; monitor sheet size |
| Mobile responsiveness issues | Medium | Medium | Test on multiple device sizes; adjust CSS media queries |
| Players attempt to cheat scores | Low | Low | Not in scope for MVP; can add validation in future |

## 6) Test Plan

| Test Case | Expected Result | Pass/Fail | Notes |
|---|---|---|---|
| Deploy web app from blank Google Sheet | Web app URL generated and accessible | | Follow SETUP.md exactly |
| Enter player name and start game | Game board appears with Mario and coins | | Player name should display on score save |
| Move Mario left/right | Mario moves within board boundaries | | Buttons respond immediately |
| Collect coin | Score increases by 10 points | | Visual coin should disappear |
| End game with score | Score saved to Google Sheet | | Verify HighScores sheet has entry |
| View leaderboard | Top 10 scores display correctly | | Sorted by score descending |
| Play second game | Previous score remains; new score added | | No data loss between sessions |
| Refresh page after game | Leaderboard persists | | Confirms data persistence |
| Test on mobile browser | Layout adjusts, game playable | | Test on iPhone and Android |
| Load web app multiple times | No performance degradation | | Verify consistent load times |

## 7) Human Approval Gate

- Who approves: Pingu (Developer/Project Lead)
- Approval checkpoint: After completing all test cases and confirming deployment
- Required evidence: 
  - Working web app URL
  - Google Sheet with populated HighScores sheet
  - Screenshots of gameplay, leaderboard, and score persistence
  - Successful deployment to multiple devices/browsers
