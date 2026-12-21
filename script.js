
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

const mainContainer = document.getElementById("mainContainer");
const letterContainer = document.getElementById("letterContainer");

let yesSize = 1;
let noClicks = 0;

noBtn.addEventListener("click", function() {

    noClicks++;

    yesSize += 0.3;

    yesBtn.style.transform = `scale(${yesSize})`;

    const messages = [
        "Are you sure? 🥺",
        "Please think again! 💗",
        "Don't break my heart! 😭",
        "Come on, click YES! ❤️",
        "You know you want to! 💕",
        "The YES button is waiting! 💖"
    ];

    message.textContent =
        messages[Math.min(noClicks - 1, messages.length - 1)];

});

yesBtn.addEventListener("click", function() {

    mainContainer.classList.add("hidden");

    letterContainer.classList.remove("hidden");

});
