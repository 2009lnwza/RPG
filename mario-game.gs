// Mario Coin Collector Game - Google Apps Script
// This script implements a simple Mario-themed game in Google Sheets

// Global constants
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 10;
const GROUND_ROW = 10; // Bottom row is ground
const COIN_POINTS = 10;

// Setup function to initialize the spreadsheet
function setupGame() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  
  // Create GameBoard sheet if it doesn't exist
  let gameboardSheet = spreadsheet.getSheetByName('GameBoard');
  if (!gameboardSheet) {
    gameboardSheet = spreadsheet.insertSheet('GameBoard');
  }
  
  // Create GameState sheet if it doesn't exist
  let gamestateSheet = spreadsheet.getSheetByName('GameState');
  if (!gamestateSheet) {
    gamestateSheet = spreadsheet.insertSheet('GameState');
    // Initialize GameState with default values
    gamestateSheet.getRange(1, 1).setValue('Score');
    gamestateSheet.getRange(1, 2).setValue(0);
    gamestateSheet.getRange(2, 1).setValue('Level');
    gamestateSheet.getRange(2, 2).setValue(1);
    gamestateSheet.getRange(3, 1).setValue('PlayerName');
    gamestateSheet.getRange(3, 2).setValue('');
    gamestateSheet.getRange(4, 1).setValue('PositionX');
    gamestateSheet.getRange(4, 2).setValue(1);
    gamestateSheet.getRange(5, 1).setValue('PositionY');
    gamestateSheet.getRange(5, 2).setValue(GROUND_ROW);
    gamestateSheet.getRange(6, 1).setValue('GameOver');
    gamestateSheet.getRange(6, 2).setValue(false);
  }
  
  // Create HighScores sheet if it doesn't exist
  let highscoresSheet = spreadsheet.getSheetByName('HighScores');
  if (!highscoresSheet) {
    highscoresSheet = spreadsheet.insertSheet('HighScores');
    // Initialize HighScores with headers
    highscoresSheet.getRange(1, 1).setValue('Player');
    highscoresSheet.getRange(1, 2).setValue('Score');
    highscoresSheet.getRange(1, 3).setValue('Date');
  }
  
  Browser.msgBox('Game setup complete! Now click "Start Game" to play.');
}

// Initialize the game board with a simple level
function initializeBoard() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName('GameBoard');
  if (!sheet) {
    Browser.msgBox('Error: GameBoard sheet not found. Please create a sheet named "GameBoard" in your spreadsheet.');
    return;
  }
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
  if (!sheet) return;
  
  // Clear old position
  const oldX = getGameState('PositionX');
  const oldY = getGameState('PositionY');
  if (oldX && oldY && oldX > 0 && oldY > 0) {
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
  if (!sheet) {
    Logger.log('Error: GameState sheet not found');
    return null;
  }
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
  if (!sheet) {
    Logger.log('Error: GameState sheet not found');
    return;
  }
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
  // Check if all required sheets exist
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const requiredSheets = ['GameBoard', 'GameState', 'HighScores'];
  for (const sheetName of requiredSheets) {
    if (!spreadsheet.getSheetByName(sheetName)) {
      Browser.msgBox('Error: Required sheet "' + sheetName + '" not found. Please create sheets named "GameBoard", "GameState", and "HighScores" in your spreadsheet.');
      return;
    }
  }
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
  if (!sheet) {
    Logger.log('Error: HighScores sheet not found');
    return;
  }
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
  ui.createMenu('🎮 Mario Game')
    .addItem('⚙️ Setup Game', 'setupGame')
    .addSeparator()
    .addItem('▶️ Start Game', 'startGame')
    .addItem('⬅️ Move Left', 'moveLeft')
    .addItem('➡️ Move Right', 'moveRight')
    .addItem('⬆️ Jump', 'jump')
    .addItem('🛑 End Game', 'endGame')
    .addToUi();
}

// Function for web app (do NOT deploy as web app)
function doGet() {
  return HtmlService.createHtmlOutput('<h1>Mario Game</h1><p>This script should be used in Google Sheets, not as a web app. Go back to your spreadsheet and use the Mario Game menu.</p>');
}