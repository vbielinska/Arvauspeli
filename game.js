
// VIOLETA'S GAME LOGIC

// Game state
let secretNumber;
let attemptsLeft = 3;
let wins = 0;
let losses = 0;
let gameOver = false;
let result = null;

// Get current game state
export function getGameState() {
    return {
        result,
        attemptsLeft,
        wins,
        losses,
        secretNumber
    };
}

// Start a new round
export function startGame() {
    secretNumber = Math.floor(Math.random() * 10) + 1;
    attemptsLeft = 3;
    gameOver = false;
    result = null;

    return getGameState();
}

// Check player's guess
export function checkGuess(number) {
    if (gameOver) {
        return getGameState();
    }

    if (number === secretNumber) {
        result = 'win';
        gameOver = true;
        wins++;
    } else {
        attemptsLeft--;

        if (attemptsLeft === 0) {
            result = 'lose';
            gameOver = true;
            losses++;
        } else {
            result = number > secretNumber ? 'lower' : 'higher';
        }
    }

    return getGameState();
}

// Restart the game and reset statistics
export function restartGame() {
    wins = 0;
    losses = 0;

    return startGame();
}
