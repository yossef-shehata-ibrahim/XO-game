const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
let currentPlayer = "X";
let gameOver = false;

function handleClick(event) {
  const cell = event.target;
  if (gameOver || cell.textContent !== "") return;
  cell.textContent = currentPlayer;

  const line = findWinningLine();
  if (line) {
    gameOver = true;
    statusText.textContent = `Player ${currentPlayer} wins!`;
    addPoint(currentPlayer);
    line.forEach(i => cells[i].classList.add("win"));
    return;
  }

    if ([...cells].every(cell => cell.textContent !== "")) {
    gameOver = true;
    statusText.textContent = "It's a draw!";
    addPoint("draw");
    return;
  }

  switchTurn();
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

function switchTurn() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function findWinningLine() {
  return winningLines.find(line =>
    line.every(i => cells[i].textContent === currentPlayer)
  );
}

const scores = { X: 0, O: 0, draw: 0 };

function addPoint(winner) {
  scores[winner]++;
  showScores();
}

function showScores() {
  document.getElementById("score-x").textContent = scores.X;
  document.getElementById("score-o").textContent = scores.O;
  document.getElementById("score-draw").textContent = scores.draw;
}

function restartGame() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "Player X's turn";
}

function resetScores() {
  scores.X = 0;
  scores.O = 0;
  scores.draw = 0;
  showScores();
  restartGame();
}

document.getElementById("restart").addEventListener("click", restartGame);
document.getElementById("reset").addEventListener("click", resetScores);