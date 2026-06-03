let boardSize = 3;
let board = [];
let gameOver = false;
let human = "X";
let ai = "O";
let playerScore = 0;
let aiScore = 0;
let maxDepth = 3;

const boardElem = document.getElementById("board");
const statusElem = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const playerScoreElem = document.getElementById("player-score");
const aiScoreElem = document.getElementById("ai-score");
const boardSizeSelect = document.getElementById("board-size");
const toggleThemeBtn = document.getElementById("toggle-theme");
const body = document.body;

function renderBoard() {
  boardElem.innerHTML = "";
  for (let i = 0; i < boardSize * boardSize; i++) {
    const cellElem = document.createElement("div");
    cellElem.classList.add("cell");
    cellElem.textContent = board[i];
    if (board[i] !== "") cellElem.classList.add("played");
    cellElem.addEventListener("click", () => playerMove(i));
    boardElem.appendChild(cellElem);
  }

  boardElem.style.gridTemplateColumns = `repeat(${boardSize}, 100px)`;
}

function playerMove(index) {
  if (board[index] === "" && !gameOver) {
    board[index] = human;
    renderBoard();
    if (checkWinner(human)) {
      statusElem.textContent = "You win!";
      playerScore++;
      playerScoreElem.textContent = playerScore;
      gameOver = true;
    } else if (isDraw()) {
      statusElem.textContent = "It's a draw!";
      gameOver = true;
    } else {
      setTimeout(aiMove, 500);
    }
  }
}

function aiMove() {
  let bestScore = -Infinity;
  let move;
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      board[i] = ai;
      let score = minimax(board, 0, false);
      board[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  board[move] = ai;
  renderBoard();
  if (checkWinner(ai)) {
    statusElem.textContent = "AI wins!";
    aiScore++;
    aiScoreElem.textContent = aiScore;
    gameOver = true;
  } else if (isDraw()) {
    statusElem.textContent = "It's a draw!";
    gameOver = true;
  }
}

function minimax(boardState, depth, isMaximizing) {
  if (checkWinner(ai)) return 1;
  if (checkWinner(human)) return -1;
  if (isDraw()) return 0;

  if (depth >= maxDepth) return 0; // Limit depth

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = ai;
        let score = minimax(boardState, depth + 1, false);
        boardState[i] = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = human;
        let score = minimax(boardState, depth + 1, true);
        boardState[i] = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function checkWinner(player) {
  const winCombos = [];
  for (let i = 0; i < boardSize; i++) {
    winCombos.push([...Array(boardSize).keys()].map(j => i * boardSize + j)); 
    winCombos.push([...Array(boardSize).keys()].map(j => j * boardSize + i)); 
  }
  winCombos.push([...Array(boardSize).keys()].map(i => i * (boardSize + 1))); 
  winCombos.push([...Array(boardSize).keys()].map(i => (i + 1) * (boardSize - 1))); 

  return winCombos.some(combo =>
    combo.every(index => board[index] === player)
  );
}

function isDraw() {
  return board.every(cell => cell !== "") && !checkWinner(human) && !checkWinner(ai);
}

resetBtn.addEventListener("click", () => {
  board = Array(boardSize * boardSize).fill("");
  gameOver = false;
  statusElem.textContent = "";
  renderBoard();
});

boardSizeSelect.addEventListener("change", () => {
  boardSize = parseInt(boardSizeSelect.value);
  board = Array(boardSize * boardSize).fill("");
  gameOver = false;
  renderBoard();
});

toggleThemeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});

renderBoard();
