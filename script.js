const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
let currentPlayer = "X";

function handleClick(event) {
  const cell = event.target;
  cell.textContent = currentPlayer;

  switchTurn();

  if (cell.textContent !== "") return;
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

function switchTurn() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}
