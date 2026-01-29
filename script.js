const startBtn = document.getElementById("startBtn");
const setupSection = document.getElementById("setup");
const gameSection = document.getElementById("game");

const guessForm = document.getElementById("guessForm");
const guessInput = document.getElementById("guessInput");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

const historyList = document.getElementById("historyList");


let secretNumber = null;
let attempts = 0;
let guesses = [];
let maxNumber = 100;


function getMaxNumber() {
    return Number(
        document.querySelector('input[name="difficulty"]:checked').value
    );
}

function generateSecretNumber() {
    secretNumber = Math.floor(Math.random() * maxNumber) + 1;
}

function saveGame() {
    const history = JSON.parse(localStorage.getItem("history")) || [];

    history.push({
        number: secretNumber,
        attempts: attempts,
        guesses: guesses,
        maxNumber: maxNumber
    });

    localStorage.setItem("history", JSON.stringify(history));
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem("history")) || [];
    historyList.innerHTML = "";

    history.forEach((game, index) => {
        const li = document.createElement("li");
        li.textContent = `#${index + 1} | Rozsah 1–${game.maxNumber} | Číslo: ${game.number} | Pokusy: ${game.attempts}`;
        historyList.appendChild(li);
    });
}


startBtn.addEventListener("click", () => {
    maxNumber = getMaxNumber();
    attempts = 0;
    guesses = [];

    generateSecretNumber();

    setupSection.classList.add("hidden");
    gameSection.classList.remove("hidden");

    message.textContent = "";
    restartBtn.classList.add("hidden");
    guessInput.value = "";
});


guessForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const guess = Number(guessInput.value);

    if (!guess) {
        message.textContent = "Zadej číslo!";
        return;
    }

    attempts++;
    guesses.push(guess);

    if (guess < secretNumber) {
        message.textContent = "Moc nízko!";
    } else if (guess > secretNumber) {
        message.textContent = "Moc vysoko!";
    } else {
        message.textContent = `Uhodl jsi číslo na ${attempts}. pokus!`;
        restartBtn.classList.remove("hidden");
        saveGame();
        renderHistory();
    }

    guessInput.value = "";
});


restartBtn.addEventListener("click", () => {
    setupSection.classList.remove("hidden");
    gameSection.classList.add("hidden");
});


renderHistory();
