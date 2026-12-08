
// TANASHA'S BIRTHDAY COUNTDOWN

let count = 5;

const countdownElement = document.getElementById("countdown");
const countdownScreen = document.getElementById("countdown-screen");
const birthdayScreen = document.getElementById("birthday-screen");

// Start countdown automatically
const countdownTimer = setInterval(() => {

    count--;

    if (count > 0) {
        countdownElement.textContent = count;
    } else {
        clearInterval(countdownTimer);

        countdownScreen.classList.add("hidden");
        birthdayScreen.classList.remove("hidden");
    }

}, 1000);
