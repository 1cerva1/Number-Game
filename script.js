const startBtn = document.getElementById("startBtn");
const gameSection = document.getElementById("game");
const setupSection = document.getElementById("setup");

let secretNumber;

startBtn.addEventListener("click", () => {
    secretNumber = Math.floor(Math.random() * 100) + 1;

    setupSection.classList.add("hidden");
    gameSection.classList.remove("hidden");
});
