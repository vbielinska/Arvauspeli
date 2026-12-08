// SAMULIN TEKEMÄ UI JS



// VIOLETAN PELILOGIIKKA

import { startGame, checkGuess, restartGame } from "./game.js";



// HTML-ELEMENTIT

const hint = document.getElementById("hint");
const guesses = document.getElementById("guesses");
const wins = document.getElementById("wins");
const losses = document.getElementById("losses");
const restartButton = document.getElementById("restartButton");

const numberButtons = document.querySelectorAll(".number");

let roundTimer;



// LUKUJEN PÄIVITYS: arvaukset, voitot ja tappiot näytölle

function updateStats(state) {
    guesses.textContent = state.attemptsLeft;
    wins.textContent = state.wins;
    losses.textContent = state.losses;
}



// UUSI KIERROS: kaikki numerot näkyviin ja vihje tyhjäksi

function showNewRound(state) {
    numberButtons.forEach((button) => {
        button.style.visibility = "visible";
        button.disabled = false;
    });

    hint.textContent = "";
    updateStats(state);
}



// PIILOTUS: piilottaa numerot, jotka eivät voi enää olla oikein

function hideNumbers(guess, result) {
    numberButtons.forEach((button) => {
        const number = Number(button.dataset.number);

        // "lower" = oikea luku on pienempi, joten arvaus ja sitä suuremmat pois

        if (result === "lower" && number >= guess) {
            button.style.visibility = "hidden";
        }

        // "higher" = oikea luku on suurempi, joten arvaus ja sitä pienemmät pois

        if (result === "higher" && number <= guess) {
            button.style.visibility = "hidden";
        }
    });
}



// KIERROKSEN LOPPU: napit lukkoon, tulos näkyy 2 sekuntia, sitten uusi kierros

function endRound() {
    numberButtons.forEach((button) => {
        button.disabled = true;
    });

    roundTimer = setTimeout(() => {
        showNewRound(startGame());
    }, 2000);
}



// NUMERONAPIT

numberButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const buttonNumber = Number(button.dataset.number);
        const answer = checkGuess(buttonNumber);

        updateStats(answer);

        if (answer.result === "higher") {
            hint.textContent = "Suurempi!";
            hideNumbers(buttonNumber, answer.result);
        } else if (answer.result === "lower") {
            hint.textContent = "Pienempi!";
            hideNumbers(buttonNumber, answer.result);
        } else if (answer.result === "win") {
            hint.textContent = "Oikein! Voitit!";
            endRound();
        } else if (answer.result === "lose") {
            hint.textContent = "Hävisit! Luku oli " + answer.secretNumber;
            endRound();
        }

    });

});



// UUSI PELI -NAPPI: nollaa voitot ja tappiot ja aloittaa alusta

restartButton.addEventListener("click", () => {
    clearTimeout(roundTimer);
    showNewRound(restartGame());
});



// PELIN ALOITUS SIVUN LATAUTUESSA

showNewRound(startGame());
