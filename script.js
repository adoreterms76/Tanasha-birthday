
// TANASHA'S BIRTHDAY COUNTDOWN

let count = 5;

const countdownElement = document.getElementById("countdown");
const countdownScreen = document.getElementById("countdown-screen");
const birthdayScreen = document.getElementById("birthday-screen");
const messagesScreen = document.getElementById("messages-screen");

const exploreButton = document.getElementById("explore-button");
const notificationArea = document.getElementById("notification-area");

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


// BIRTHDAY NOTIFICATIONS

const birthdayMessages = [
    "You are someone worth celebrating.",
    "Never underestimate how special your presence is.",
    "May life always give you reasons to smile.",
    "You deserve every beautiful thing coming your way."
];

exploreButton.addEventListener("click", () => {

    birthdayScreen.classList.add("hidden");
    messagesScreen.classList.remove("hidden");

    birthdayMessages.forEach((message, index) => {

        setTimeout(() => {

            const notification = document.createElement("div");

            notification.classList.add("notification");

            notification.classList.add(
                index % 2 === 0 ? "left" : "right"
            );

            notification.textContent = message;

            notificationArea.appendChild(notification);

        }, index * 1400);

    });

});


