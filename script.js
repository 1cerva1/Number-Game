const startBtn = document.getElementById("startBtn");
const gameSection = document.getElementById("game");
const setupSection = document.getElementById("setup");
const guessForm = document.getElementById("guessForm");
const guessInput = document.getElementById("guessInput");
const message = document.getElementById("message");


let secretNumber;

startBtn.addEventListener("click", () => {
    secretNumber = Math.floor(Math.random() * 100) + 1;

    setupSection.classList.add("hidden");
    gameSection.classList.remove("hidden");
});

guessForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const guess = Number(guessInput.value);

    if (guess < secretNumber) {
        message.textContent = "Moc nízko!";
    } else if (guess > secretNumber) {
        message.textContent = "Moc vysoko!";
    } else {
        message.textContent = "Gratulujeme! Uhodl jsi číslo.";
    }

    guessInput.value = "";
});

let attempts = 0;
attempts++;
attempts = 0;

