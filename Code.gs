// Mario Coin Collector Game - Google Apps Script Backend
// This script handles the web app and data storage

// Global constants
const SPREADSHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();

// Create and serve the HTML file
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setWidth(600)
    .setHeight(900);
}

// Save score to Google Sheet
function saveScore(playerName, score) {
  const sheet = getOrCreateSheet('HighScores');
  const timestamp = new Date();
  sheet.appendRow([playerName, score, timestamp]);
  
  // Sort by score descending (keep top 10)
  const data = sheet.getDataRange().getValues();
  const header = data.shift();
  data.sort((a, b) => b[1] - a[1]);
  
  // Keep only top 10
  const topScores = data.slice(0, 10);
  
  // Clear and rewrite
  sheet.clear();
  sheet.appendRow(header);
  topScores.forEach(row => sheet.appendRow(row));
}

// Get high scores from Google Sheet
function getHighScores() {
  const sheet = getOrCreateSheet('HighScores');
  const data = sheet.getDataRange().getValues();
  
  // Remove header and return
  if (data.length > 1) {
    return data.slice(1).slice(0, 10);
  }
  return [];
}

// Get or create a sheet by name
function getOrCreateSheet(sheetName) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
    
    // Add headers
    if (sheetName === 'HighScores') {
      sheet.appendRow(['Player', 'Score', 'Date']);
    }
  }
  
  return sheet;
}

// Initialize sheets on first load
function setupGameSheets() {
  getOrCreateSheet('HighScores');
}