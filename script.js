
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");
const startBtn = document.getElementById("startBtn");
const gameMode = document.getElementById("gameMode");
const playerXInput = document.getElementById("playerX");
const playerOInput = document.getElementById("playerO");
const gameArea = document.getElementById("gameArea");

let currentPlayer = "X";
let gameActive = false;
let board = ["", "", "", "", "", "", "", "", ""];
let mode = "two";

let players = {
    X: "Player X",
    O: "Player O"
};

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Change fields depending on selected mode
gameMode.addEventListener("change", function () {
    playerOInput.style.display =
        gameMode.value === "ai" ? "none" : "block";
});

// Start game
startBtn.addEventListener("click", function () {
    players.X = playerXInput.value.trim() || "Player X";
    players.O = gameMode.value === "ai"
        ? "Computer"
        : playerOInput.value.trim() || "Player O";

    mode = gameMode.value;
    gameArea.classList.remove("hidden");

    resetBoard();
});

// Handle player moves
cells.forEach((cell, index) => {
    cell.addEventListener("click", function () {
        if (!gameActive || board[index] !== "") {
            return;
        }

        if (mode === "ai" && currentPlayer === "O") {
            return;
        }

        makeMove(index, currentPlayer);

        if (!gameActive) return;

        if (mode === "ai" && currentPlayer === "O") {
            setTimeout(computerMove, 500);
        }
    });
});

// Make a move
function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;

    if (checkWinner(player)) {
        statusText.textContent = players[player] + " Wins!";
        gameActive = false;
        return;
    }

    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = player === "X" ? "O" : "X";
    statusText.textContent = players[currentPlayer] + "'s Turn";
}

// Check winner
function checkWinner(player) {
    return winningCombinations.some(combination =>
        combination.every(index => board[index] === player)
    );
}

// Computer's move
function computerMove() {
    if (!gameActive) return;

    let bestMove = findBestMove();

    if (bestMove !== -1) {
        makeMove(bestMove, "O");
    }
}

// Smart AI: try to win, block, take center, then corners
function findBestMove() {
    // First, check if computer can win
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";

            if (checkWinner("O")) {
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }

    // Then block the player's winning move
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "X";

            if (checkWinner("X")) {
                board[i] = "";
                return i;
            }

            board[i] = "";
        }
    }

    // Take center if available
    if (board[4] === "") return 4;

    // Take a corner if available
    const corners = [0, 2, 6, 8];

    for (let i of corners) {
        if (board[i] === "") return i;
    }

    // Take any remaining space
    return board.findIndex(cell => cell === "");
}

// Reset board
function resetBoard() {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => cell.textContent = "");

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = players.X + "'s Turn";
}

// Restart game
restartBtn.addEventListener("click", resetBoard);
