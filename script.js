
// TANASHA'S BIRTHDAY COUNTDOWN

let count = 5;

const countdownElement = document.getElementById("countdown");
const countdownScreen = document.getElementById("countdown-screen");
const birthdayScreen = document.getElementById("birthday-screen");
const messagesScreen = document.getElementById("messages-screen");
const galleryScreen = document.getElementById("gallery-screen");
const letterScreen = document.getElementById("letter-screen");

const exploreButton = document.getElementById("explore-button");
const notificationArea = document.getElementById("notification-area");
const continueButton = document.getElementById("continue-button");
const letterButton = document.getElementById("letter-button");

// COUNTDOWN

countdownElement.textContent = count;

const countdown = setInterval(() => {
    count--;

    countdownElement.textContent = count;

    if (count <= 0) {
        clearInterval(countdown);

        countdownScreen.classList.add("hidden");
        birthdayScreen.classList.remove("hidden");
    }
}, 1000);


// BIRTHDAY MESSAGES

const birthdayMessages = [
    "You are someone worth celebrating. ❤️",
    "Never underestimate how special your presence is.",
    "May life always give you reasons to smile.",
    "You deserve every beautiful thing coming your way. 🌷"
];


// SHOW THE MESSAGES

exploreButton.addEventListener("click", () => {

    birthdayScreen.classList.add("hidden");
    messagesScreen.classList.remove("hidden");

    notificationArea.innerHTML = "";

    continueButton.classList.add("hidden");

    birthdayMessages.forEach((message, index) => {

        setTimeout(() => {

            const notification = document.createElement("div");

            notification.classList.add("notification");

            if (index % 2 === 0) {
                notification.classList.add("left");
            } else {
                notification.classList.add("right");
            }

            notification.textContent = message;

            notificationArea.appendChild(notification);

        }, index * 1400);

    });

    setTimeout(() => {
        continueButton.classList.remove("hidden");
    }, birthdayMessages.length * 1400);

});


// OPEN THE PHOTO GALLERY

continueButton.addEventListener("click", () => {

    messagesScreen.classList.add("hidden");
    galleryScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// OPEN THE POEM

letterButton.addEventListener("click", () => {

    galleryScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


