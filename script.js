
// TANASHA'S BIRTHDAY COUNTDOWN

let count = 5;

const countdownElement = document.getElementById("countdown");
const countdownScreen = document.getElementById("countdown-screen");
const birthdayScreen = document.getElementById("birthday-screen");
const messagesScreen = document.getElementById("messages-screen");
const galleryScreen = document.getElementById("gallery-screen");

const exploreButton = document.getElementById("explore-button");
const notificationArea = document.getElementById("notification-area");
const continueButton = document.getElementById("continue-button");


// AUTOMATIC COUNTDOWN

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


// OPEN NOTIFICATIONS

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

    // Show the next button after all notifications
    setTimeout(() => {
        continueButton.classList.remove("hidden");
    }, birthdayMessages.length * 1400);

});


// OPEN PHOTO GALLERY

continueButton.addEventListener("click", () => {

    messagesScreen.classList.add("hidden");
    galleryScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// OPEN THE PERSONAL LETTER

const letterButton = document.getElementById("letter-button");
const letterScreen = document.getElementById("letter-screen");
const envelope = document.getElementById("envelope");
const openLetterButton = document.getElementById("open-letter-button");
const letterContent = document.getElementById("letter-content");

letterButton.addEventListener("click", () => {
    galleryScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// REVEAL THE LETTER

openLetterButton.addEventListener("click", () => {
    envelope.classList.add("hidden");
    letterContent.classList.remove("hidden");

    letterContent.innerHTML = `
        <h3>Dear Tanasha,</h3>

        <p>
        I hope that, today and on every other day, you get to see yourself
        through the eyes of the people who appreciate you. I hope you realise
        just how much there is to love about the person you are.
        </p>

        <p>
        As you step into another year of your life, I hope you give yourself
        permission to grow, to change, to make mistakes, to start over and to
        discover parts of yourself you haven't met yet. You don't have to have
        everything figured out. You don't have to rush into becoming the person
        you think you should be. There's beauty in simply being where you are
        and allowing life to unfold.
        </p>

        <p>
        I hope you never settle for a life that makes you feel small. I hope
        you pursue the things that excite you, walk away from the things that
        take away your peace and never apologise for wanting beautiful things
        for yourself.
        </p>

        <p>
        May you experience the kind of happiness that finds you in ordinary
        moments. May you be surrounded by people who celebrate you sincerely,
        opportunities that allow you to flourish and love that never makes
        you question your worth.
        </p>

        <p>
        And when life gets difficult, I hope you remember that a difficult
        chapter does not make it a difficult story. There are still so many
        beautiful things waiting to find you.
        </p>

        <p>
        Thank you for being you, Tanasha. Never lose sight of how much your
        existence is worth celebrating.
        </p>

        <p>
        Here's to another year of becoming, blooming and experiencing life
        in all its beautiful ways.
        </p>

        <p><strong>You deserve the world and so much more.</strong></p>

        <p>
        With so much love,<br>
        ♡
        </p>
    `;
});

