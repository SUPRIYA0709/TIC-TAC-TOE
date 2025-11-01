let gameMode: "computer" | "two-player" = "computer";
let currentPlayer: "X" | "O" = "X";
let gameActive = true;
let cellElements: HTMLDivElement[] = [];

const boardElement = document.getElementById("board")!;
const statusElement = document.getElementById("status")!;
const computerButton = document.getElementById("computer-mode");
const twoPlayerButton = document.getElementById("two-player-mode");
const resetButton = document.getElementById("reset");

// 🔘 Mode selector
computerButton?.addEventListener("click", () => {
  gameMode = "computer";
  createBoard();
});

twoPlayerButton?.addEventListener("click", () => {
  gameMode = "two-player";
  createBoard();
});

resetButton?.addEventListener("click", () => {
  createBoard();
});

// 🧩 Create board
function createBoard(): void {
  boardElement.innerHTML = "";
  cellElements = [];

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => handleClick(i));
    boardElement.appendChild(cell);
    cellElements.push(cell);
  }

  // 🔄 Reset heading glow
  document.getElementById("title")?.classList.remove("x-glow", "o-glow");

  // 🧹 Reset status color
  statusElement.classList.remove("x-win", "o-win");

  currentPlayer = "X";
  gameActive = true;
  statusElement.textContent = "Your turn (X)";
}

// 🎯 Handle player click
function handleClick(index: number): void {
  if (!gameActive || cellElements[index].textContent !== "") return;

  cellElements[index].textContent = currentPlayer;
  cellElements[index].classList.add(currentPlayer === "X" ? "x-cell" : "o-cell");

  const title = document.getElementById("title");
  title?.classList.remove("x-glow", "o-glow");
  title?.classList.add(currentPlayer === "X" ? "x-glow" : "o-glow");

  if (checkWin(currentPlayer)) {
    statusElement.textContent = `${currentPlayer} wins! 🎉`;
    statusElement.classList.remove("x-win", "o-win");
    statusElement.classList.add(currentPlayer === "X" ? "x-win" : "o-win");
    gameActive = false;
    return;
  }

  if (isDraw()) {
    statusElement.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  if (gameMode === "computer") {
    statusElement.textContent = "Computer's turn (O)";
    setTimeout(computerMove, 500);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusElement.textContent = `Player ${currentPlayer}'s turn`;
  }
}

// 🤖 Computer move
function computerMove(): void {
  if (!gameActive) return;

  const emptyIndices = cellElements
    .map((cell, index) => (cell.textContent === "" ? index : null))
    .filter((index): index is number => index !== null);

  if (emptyIndices.length === 0) return;

  const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  cellElements[randomIndex].textContent = "O";
  cellElements[randomIndex].classList.add("o-cell");

  const title = document.getElementById("title");
  title?.classList.remove("x-glow");
  title?.classList.add("o-glow");

  if (checkWin("O")) {
    statusElement.textContent = "O wins! 🎉";
    statusElement.classList.remove("x-win", "o-win");
    statusElement.classList.add("o-win");
    gameActive = false;
    return;
  }

  if (isDraw()) {
    statusElement.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = "X";
  statusElement.textContent = "Your turn (X)";
}

// 🏆 Check win
function checkWin(player: "X" | "O"): boolean {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];

  return winPatterns.some(pattern =>
    pattern.every(index => cellElements[index].textContent === player)
  );
}

// 🤝 Check draw
function isDraw(): boolean {
  return cellElements.every(cell => cell.textContent !== "");
}

// 🚀 Start game
createBoard();