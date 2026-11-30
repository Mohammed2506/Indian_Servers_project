const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.querySelector("#status");
const turnPill = document.querySelector("#turn-pill");
const newRoundButton = document.querySelector("#new-round");
const resetScoreButton = document.querySelector("#reset-score");
const scoreX = document.querySelector("#score-x");
const scoreO = document.querySelector("#score-o");
const scoreDraw = document.querySelector("#score-draw");

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = {
  X: 0,
  O: 0,
  draw: 0,
};

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;

  const winningLine = getWinningLine();

  if (winningLine) {
    finishGame(`${currentPlayer} wins this round!`, winningLine);
    scores[currentPlayer] += 1;
    updateScores();
    return;
  }

  if (board.every(Boolean)) {
    finishGame("It's a draw!", []);
    scores.draw += 1;
    updateScores();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateTurn();
}

function getWinningLine() {
  return winningLines.find((line) => {
    const [a, b, c] = line;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function finishGame(message, winningLine) {
  gameActive = false;
  statusText.textContent = message;
  turnPill.textContent = "Game over";

  winningLine.forEach((index) => {
    cells[index].classList.add("winner");
  });

  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function updateTurn() {
  statusText.textContent = `Player ${currentPlayer}, choose a square.`;
  turnPill.textContent = `${currentPlayer} turn`;
  turnPill.style.color = currentPlayer === "X" ? "var(--x)" : "var(--o)";
  turnPill.style.background = currentPlayer === "X" ? "#eefafb" : "#fff1ed";
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;
}

function startNewRound() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.className = "cell";
  });

  updateTurn();
}

function resetScore() {
  scores = {
    X: 0,
    O: 0,
    draw: 0,
  };
  updateScores();
  startNewRound();
}

cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

newRoundButton.addEventListener("click", startNewRound);
resetScoreButton.addEventListener("click", resetScore);

updateScores();
updateTurn();
