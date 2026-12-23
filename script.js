const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
let currentPlayer = "X";

function handleClick(event) {
  const cell = event.target;
  cell.textContent = currentPlayer;
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

