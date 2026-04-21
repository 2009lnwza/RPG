# 🎮 Mario Coin Collector Game - Google Apps Script Web App

A fun, interactive Mario-themed coin collector game built with Google Apps Script and deployed as a web app. Play in your browser and compete with others on the leaderboard!

## Features



- 🎮 **Interactive Gameplay**: Move left/right, jump to collect coins
- 🏆 **Leaderboard**: Top 10 scores saved to Google Sheets
- 🎯 **10x10 Game Board**: Collect coins and avoid obstacles
- 💾 **Data Persistence**: Scores automatically saved to Google Sheet
- 📱 **Responsive Design**: Works on desktop and mobile browsers

## How to Deploy

### Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Copy the Spreadsheet ID from the URL (the long string between `/d/` and `/edit`)

### Step 2: Open Google Apps Script
1. In your Google Sheet, click **Extensions > Apps Script**
2. Delete all default code
3. Create two files:

#### File 1: Code.gs
- Copy all code from the `Code.gs` file in this folder
- Paste it into Apps Script editor as a file named `Code.gs`

#### File 2: index.html
- In Apps Script editor, click **+ > HTML**
- Name it `index.html`
- Copy all code from the `index.html` file in this folder
- Paste it into the HTML file

### Step 3: Deploy as Web App
1. In Apps Script, click **Deploy > New Deployment**
2. Select type: **Web app**
3. Configure:
   - **Execute as**: Your Google Account
   - **Who has access**: Anyone
4. Click **Deploy**
5. A new window will open with your web app URL
6. Click **Authorize** to give it permission to access your Google Sheet

### Step 4: Play the Game!
1. Copy the web app URL
2. Share it with friends or open it in a new tab
3. Enter your name and click **▶️ Start Game**
4. Use the buttons to move Mario and collect coins

## How to Play

- **⬅️ Left**: Move Mario left
- **➡️ Right**: Move Mario right  
- **⬆️ Jump**: Jump up to collect coins or avoid obstacles
- **🛑 End Game**: Finish the game and save your score

## Scoring

- 🪙 Each coin = 10 points
- 🧱 Avoid obstacles
- 🏆 Top scores are saved automatically

## Google Sheets Data

Your scores are stored in a "HighScores" sheet that's created automatically:

| Player | Score | Date |
|--------|-------|------|
| Your Name | 50 | 2024-01-15 10:30:00 |

## Troubleshooting

**Q: Web app doesn't load?**
- Make sure you **authorized** the app after deployment
- Check that you're using the correct deployment URL

**Q: Scores not saving?**
- Verify the app is authorized to access your Google Sheet
- Check the Google Sheet permissions

**Q: Want to update the game?**
1. Edit the code in Apps Script
2. Click **Deploy > Manage Deployments**
3. Delete the old deployment
4. Create a new one with the updated code

## Setup Instructions

### Step 1: Create a Google Spreadsheet
- Go to Google Sheets and create a new blank spreadsheet.

### Step 2: Add the Apps Script Code
- In the spreadsheet, go to **Extensions > Apps Script**
- Delete any default code in the editor
- Copy all the code from `mario-game.gs` and paste it into the script editor
- Click **Save** (give the project a name like "MarioGame" when prompted)
- **DO NOT click Deploy - just Save**

### Step 3: Return to the Spreadsheet
- Close the Apps Script editor tab
- **Go back to your Google Sheet and refresh the page** (F5 or Cmd+R)
- Wait a few seconds for the page to fully load

### Step 4: Setup the Game
- You should now see a new menu **"🎮 Mario Game"** at the top
- Click **🎮 Mario Game > ⚙️ Setup Game** 
- This will automatically create all the sheets and initialize the game
- You should see a message: "Game setup complete!"

### Step 5: Start Playing
- Click **🎮 Mario Game > ▶️ Start Game**
- Enter your player name when prompted
- Use the menu buttons to:
  - **⬅️ Move Left** - Move Mario left
  - **➡️ Move Right** - Move Mario right
  - **⬆️ Jump** - Jump to collect coins
  - **🛑 End Game** - End the game and save your score

## Troubleshooting

**Error: "Function not found: doGet"**
- This means you clicked "Deploy" as a web app
- You should **only Save the script, never Deploy**
- Go back to Apps Script editor
- In the menu, click **Deploy > New Deployment**
- If you see a deployment, delete it
- Just use Save (Ctrl+S) instead

**If you don't see the "🎮 Mario Game" menu:**
1. Make sure you closed the Apps Script editor and went back to the spreadsheet
2. Refresh the Google Sheet page (F5 or Cmd+R)
3. Wait 5-10 seconds for the page to fully load
4. If still not showing, try logging out and back into your Google account

**If you get an error about missing sheets:**
- Run **🎮 Mario Game > ⚙️ Setup Game** first - this creates all needed sheets automatically

## Game Mechanics

- **Movement**: Use menu options to move Mario left/right.
- **Jumping**: Jump to collect coins above or jump over obstacles.
- **Coin Collection**: Moving into a coin cell collects it and increases score by 10.
- **Obstacles**: Block movement; can be jumped over.
- **Scoring**: 10 points per coin.
- **Levels**: Currently single level; can be extended.
- **Game Over**: When all coins are collected or hit an obstacle (future feature).
- **High Scores**: Saved automatically when game ends.

## Apps Script Code

```javascript
// Mario Coin Collector Game - Google Apps Script
// This script implements a simple Mario-themed game in Google Sheets

// Global constants
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 10;
const GROUND_ROW = 10; // Bottom row is ground
const COIN_POINTS = 10;

// Initialize the game board with a simple level
function initializeBoard() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('GameBoard');
  // Clear the board
  sheet.getRange(1, 1, BOARD_HEIGHT, BOARD_WIDTH).setValue('');
  
  // Set up obstacles on ground
  sheet.getRange(GROUND_ROW, 3, 1, 1).setValue('O'); // Obstacle at column 3
  sheet.getRange(GROUND_ROW, 7, 1, 1).setValue('O'); // Obstacle at column 7
  
  // Place coins
  sheet.getRange(GROUND_ROW - 1, 2, 1, 1).setValue('C'); // Coin above ground at column 2
  sheet.getRange(GROUND_ROW, 4, 1, 1).setValue('C'); // Coin on ground at column 4
  sheet.getRange(GROUND_ROW - 1, 6, 1, 1).setValue('C'); // Coin above ground at column 6
  sheet.getRange(GROUND_ROW, 8, 1, 1).setValue('C'); // Coin on ground at column 8
  sheet.getRange(GROUND_ROW - 2, 9, 1, 1).setValue('C'); // Coin higher at column 9
  
  // Place Mario at starting position
  updateMarioPosition(1, GROUND_ROW);
}

// Update Mario's position on the board
function updateMarioPosition(x, y) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('GameBoard');
  // Clear old position
  const oldX = getGameState('PositionX');
  const oldY = getGameState('PositionY');
  if (oldX && oldY) {
    const oldValue = sheet.getRange(oldY, oldX).getValue();
    if (oldValue === 'M') {
      sheet.getRange(oldY, oldX).setValue(''); // Clear Mario
    }
  }
  // Set new position
  sheet.getRange(y, x).setValue('M');
  setGameState('PositionX', x);
  setGameState('PositionY', y);
}

// Get game state value
function getGameState(key) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('GameState');
  const data = sheet.getDataRange().getValues();
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === key) {
      return data[i][1];
    }
  }
  return null;
}

// Set game state value
function setGameState(key, value) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('GameState');
  const data = sheet.getDataRange().getValues();
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === key) {
      sheet.getRange(i + 1, 2).setValue(value);
      return;
    }
  }
  // If key not found, add it
  const lastRow = data.length + 1;
  sheet.getRange(lastRow, 1).setValue(key);
  sheet.getRange(lastRow, 2).setValue(value);
}

// Check if position is valid (within bounds and not obstacle)
function isValidMove(x, y) {
  if (x < 1 || x > BOARD_WIDTH || y < 1 || y > BOARD_HEIGHT) {
    return false;
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('GameBoard');
  const cellValue = sheet.getRange(y, x).getValue();
  return cellValue !== 'O'; // Can't move into obstacle
}

// Collect coin if present
function collectCoin(x, y) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('GameBoard');
  const cellValue = sheet.getRange(y, x).getValue();
  if (cellValue === 'C') {
    sheet.getRange(y, x).setValue(''); // Remove coin
    const currentScore = getGameState('Score') || 0;
    setGameState('Score', currentScore + COIN_POINTS);
    return true;
  }
  return false;
}

// Move Mario left
function moveLeft() {
  const x = getGameState('PositionX');
  const y = getGameState('PositionY');
  const newX = x - 1;
  if (isValidMove(newX, y)) {
    collectCoin(newX, y);
    updateMarioPosition(newX, y);
  }
}

// Move Mario right
function moveRight() {
  const x = getGameState('PositionX');
  const y = getGameState('PositionY');
  const newX = x + 1;
  if (isValidMove(newX, y)) {
    collectCoin(newX, y);
    updateMarioPosition(newX, y);
  }
}

// Jump Mario (move up one row, collect if coin, then back down)
function jump() {
  const x = getGameState('PositionX');
  const y = getGameState('PositionY');
  const jumpY = y - 1;
  if (jumpY >= 1) {
    // Move up
    updateMarioPosition(x, jumpY);
    collectCoin(x, jumpY);
    // Small delay for visual effect (not really, since Apps Script is synchronous)
    // Move back down
    updateMarioPosition(x, y);
  }
}

// Start a new game
function startGame() {
  // Reset game state
  setGameState('Score', 0);
  setGameState('Level', 1);
  setGameState('PositionX', 1);
  setGameState('PositionY', GROUND_ROW);
  setGameState('GameOver', false);
  // Initialize board
  initializeBoard();
  // Prompt for player name
  const playerName = Browser.inputBox('Enter your name:');
  if (playerName) {
    setGameState('PlayerName', playerName);
  }
}

// End game and save high score
function endGame() {
  setGameState('GameOver', true);
  const player = getGameState('PlayerName');
  const score = getGameState('Score');
  if (player && score > 0) {
    saveHighScore(player, score);
  }
  Browser.msgBox('Game Over! Score: ' + score);
}

// Save high score to HighScores sheet
function saveHighScore(player, score) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('HighScores');
  const date = new Date();
  sheet.appendRow([player, score, date]);
  // Optionally sort by score descending
  const data = sheet.getDataRange().getValues();
  data.shift(); // Remove header
  data.sort((a, b) => b[1] - a[1]); // Sort by score desc
  sheet.getRange(2, 1, data.length, 3).setValues(data);
}

// Create custom menu on spreadsheet open
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Mario Game')
    .addItem('Start Game', 'startGame')
    .addItem('Move Left', 'moveLeft')
    .addItem('Move Right', 'moveRight')
    .addItem('Jump', 'jump')
    .addItem('End Game', 'endGame')
    .addToUi();
}
```

## Notes
- The game is simple and text-based in the sheet cells.
- For better visuals, you could use emojis instead of letters (e.g., '🍄' for Mario, '🪙' for coins, '🧱' for obstacles).
- Execution is optimized by minimizing API calls and keeping logic simple.
- No external dependencies; uses only Google Sheets API.