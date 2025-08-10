const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("reset");
const themeToggle = document.getElementById("themeToggle");

let currentPlayer = "X";
let gameState = Array(9).fill("");
let isGameActive = true;

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// Create 9 cells
for (let i = 0; i < 9; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.dataset.index = i;
  board.appendChild(cell);
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (!gameState[index] && isGameActive) {
    gameState[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    checkWinner();
    if (isGameActive) {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }
  }
}

function checkWinner() {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    if (
      gameState[a] &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {
      document.querySelectorAll(".cell")[a].classList.add("winning");
      document.querySelectorAll(".cell")[b].classList.add("winning");
      document.querySelectorAll(".cell")[c].classList.add("winning");

      isGameActive = false;
      statusText.textContent = `Player ${gameState[a]} Wins!`;
      return;
    }
  }

  if (!gameState.includes("")) {
    isGameActive = false;
    statusText.textContent = "It's a Draw!";
  }
}

function resetGame() {
  gameState = Array(9).fill("");
  isGameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Player X's Turn";
  document.querySelectorAll(".cell").forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winning");
  });
}

function toggleTheme() {
  const isLight = document.body.classList.toggle("light");
  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
}

// Event Listeners
document.querySelectorAll(".cell").forEach(cell =>
  cell.addEventListener("click", handleCellClick)
);
resetButton.addEventListener("click", resetGame);
themeToggle.addEventListener("click", toggleTheme);
