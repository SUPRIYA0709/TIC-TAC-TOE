var gameMode = "computer";
var currentPlayer = "X";
var gameActive = true;
var cellElements = [];
var boardElement = document.getElementById("board");
var statusElement = document.getElementById("status");
var computerButton = document.getElementById("computer-mode");
var twoPlayerButton = document.getElementById("two-player-mode");
var resetButton = document.getElementById("reset");
// 🔘 Mode selector
computerButton === null || computerButton === void 0 ? void 0 : computerButton.addEventListener("click", function () {
    gameMode = "computer";
    createBoard();
});
twoPlayerButton === null || twoPlayerButton === void 0 ? void 0 : twoPlayerButton.addEventListener("click", function () {
    gameMode = "two-player";
    createBoard();
});
resetButton === null || resetButton === void 0 ? void 0 : resetButton.addEventListener("click", function () {
    createBoard();
});
// 🧩 Create board
function createBoard() {
    var _a;
    boardElement.innerHTML = "";
    cellElements = [];
    var _loop_1 = function (i) {
        var cell = document.createElement("div");
        cell.classList.add("cell");
        cell.addEventListener("click", function () { return handleClick(i); });
        boardElement.appendChild(cell);
        cellElements.push(cell);
    };
    for (var i = 0; i < 9; i++) {
        _loop_1(i);
    }
    // 🔄 Reset heading glow
    (_a = document.getElementById("title")) === null || _a === void 0 ? void 0 : _a.classList.remove("x-glow", "o-glow");
    // 🧹 Reset status color
    statusElement.classList.remove("x-win", "o-win");
    currentPlayer = "X";
    gameActive = true;
    statusElement.textContent = "Your turn (X)";
}
// 🎯 Handle player click
function handleClick(index) {
    if (!gameActive || cellElements[index].textContent !== "")
        return;
    cellElements[index].textContent = currentPlayer;
    cellElements[index].classList.add(currentPlayer === "X" ? "x-cell" : "o-cell");
    var title = document.getElementById("title");
    title === null || title === void 0 ? void 0 : title.classList.remove("x-glow", "o-glow");
    title === null || title === void 0 ? void 0 : title.classList.add(currentPlayer === "X" ? "x-glow" : "o-glow");
    if (checkWin(currentPlayer)) {
        statusElement.textContent = "".concat(currentPlayer, " wins! \uD83C\uDF89");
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
    }
    else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusElement.textContent = "Player ".concat(currentPlayer, "'s turn");
    }
}
// 🤖 Computer move
function computerMove() {
    if (!gameActive)
        return;
    var emptyIndices = cellElements
        .map(function (cell, index) { return (cell.textContent === "" ? index : null); })
        .filter(function (index) { return index !== null; });
    if (emptyIndices.length === 0)
        return;
    var randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    cellElements[randomIndex].textContent = "O";
    cellElements[randomIndex].classList.add("o-cell");
    var title = document.getElementById("title");
    title === null || title === void 0 ? void 0 : title.classList.remove("x-glow");
    title === null || title === void 0 ? void 0 : title.classList.add("o-glow");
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
function checkWin(player) {
    var winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ];
    return winPatterns.some(function (pattern) {
        return pattern.every(function (index) { return cellElements[index].textContent === player; });
    });
}
// 🤝 Check draw
function isDraw() {
    return cellElements.every(function (cell) { return cell.textContent !== ""; });
}
// 🚀 Start game
createBoard();
