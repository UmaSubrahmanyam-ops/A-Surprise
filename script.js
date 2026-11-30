
/* =================================
   PERSONAL WEBSITE SETTINGS
================================= */

// Change this to your preferred four-digit password.
const SECRET_CODE = "1808";

// Website URL for QR code.
const WEBSITE_URL = window.location.href;

// Music playlist.
const songs = [
    {
        title: "Even Your Anger Is Cute (Kopam Ga Kopam Ga)",
        file: "assets/song1.mp3"
    },
    {
        title: "My Little Rangeli (Bujjima Bujjima)",
        file: "assets/song2.mp3"
    },
    {
        title: "Wonders of Love (Hai Re Hai Re Hai Rabba)",
        file: "assets/song3.mp3"
    }
];


/* =================================
   QR CODE GENERATION
================================= */

const qrContainer = document.getElementById("qrcode");

if (qrContainer && typeof QRCode !== "undefined") {
    new QRCode(qrContainer, {
        text: WEBSITE_URL,
        width: 210,
        height: 210,
        colorDark: "#c0396c",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}


/* =================================
   PASSWORD SYSTEM
================================= */

let enteredCode = "";

const passwordDots = document.querySelectorAll(
    "#passwordDots span"
);

const passwordMessage = document.getElementById(
    "passwordMessage"
);

const keypad = document.querySelector(".keypad");

function updatePasswordDots() {

    passwordDots.forEach((dot, index) => {
        dot.classList.toggle(
            "filled",
            index < enteredCode.length
        );
    });

}

function enterNumber(number) {

    if (enteredCode.length >= 4) return;

    enteredCode += number;

    updatePasswordDots();

}

function deleteNumber() {

    enteredCode = enteredCode.slice(0, -1);

    updatePasswordDots();

    passwordMessage.textContent = "";

}

function checkPassword() {

    if (enteredCode === SECRET_CODE) {

        passwordMessage.textContent = "";

        document.body.classList.add("unlocked");

        showScreen("giftsScreen");

    } else {

        passwordMessage.textContent =
            "Oops! Wrong password. Try again ❤️";

        enteredCode = "";

        updatePasswordDots();

    }

}

keypad.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {

        enterNumber(button.dataset.number);

        if (enteredCode.length === 4) {
            setTimeout(checkPassword, 350);
        }

    }

});

document.getElementById("deleteNumber")
    .addEventListener("click", deleteNumber);

document.getElementById("submitPassword")
    .addEventListener("click", checkPassword);


/* =================================
   PAGE NAVIGATION SYSTEM
================================= */

const navbar = document.getElementById("navbar");

function showScreen(screenId) {

    const selectedScreen = document.getElementById(screenId);

    if (!selectedScreen) return;

    // Hide all pages.
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    // Display selected page.
    selectedScreen.classList.add("active");

    // Show navigation only after unlocking.
    if (
        screenId === "qrScreen" ||
        screenId === "lockScreen"
    ) {

        navbar.classList.remove("show");

        document.body.classList.remove("unlocked");

    } else {

        navbar.classList.add("show");

        document.body.classList.add("unlocked");

    }

    // Close mobile navigation.
    document.getElementById("navLinks")
        .classList.remove("open");

    // Update active navigation button.
    document.querySelectorAll(".nav-links button")
        .forEach(button => {

            button.classList.toggle(
                "selected",
                button.dataset.screen === screenId
            );

        });

    // Scroll to top.
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// Navigation buttons.
document.querySelectorAll("[data-screen]").forEach(button => {

    button.addEventListener("click", function() {

        showScreen(this.dataset.screen);

    });

});


/* =================================
   MOBILE NAVIGATION
================================= */

document.getElementById("menuToggle")
    .addEventListener("click", function() {

        document.getElementById("navLinks")
            .classList.toggle("open");

    });


/* =================================
   MUSIC PLAYER
================================= */

const audioPlayer = document.getElementById("audioPlayer");

const songTitle = document.getElementById("songTitle");

const songList = document.getElementById("songList");


function loadSong(index, autoPlay = true) {

    const song = songs[index];

    if (!song) return;

    audioPlayer.src = song.file;

    audioPlayer.load();

    songTitle.textContent = song.title;

    document.querySelectorAll(".song-item")
        .forEach((item, itemIndex) => {

            item.classList.toggle(
                "playing",
                itemIndex === index
            );

        });

    if (autoPlay) {

        audioPlayer.play().catch(() => {

            songTitle.textContent =
                song.title + " - Press play to listen";

        });

    }

}


// Create playlist buttons.
songs.forEach((song, index) => {

    const button = document.createElement("button");

    button.className = "song-item";

    button.textContent = "♫  " + song.title;

    button.addEventListener("click", () => {

        loadSong(index);

    });

    songList.appendChild(button);

});


// Load first song without autoplay.
if (songs.length > 0) {

    loadSong(0, false);

}


/* =================================
   FLOATING HEART ANIMATION
================================= */

const heartContainer = document.getElementById(
    "floatingHearts"
);

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "heart";

    heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 6) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 12000);

}

// Create hearts periodically.
setInterval(createHeart, 900);


/* =================================
   FLOATING BUTTERFLY ANIMATION
================================= */

function createButterfly() {

    const butterfly = document.createElement("span");

    butterfly.className = "butterfly";

    butterfly.innerHTML = "🦋";

    butterfly.style.left = Math.random() * 100 + "%";

    butterfly.style.fontSize =
        (18 + Math.random() * 18) + "px";

    butterfly.style.animationDuration =
        (8 + Math.random() * 6) + "s";

    heartContainer.appendChild(butterfly);

    setTimeout(() => {

        butterfly.remove();

    }, 15000);

}

// Create butterflies periodically.
setInterval(createButterfly, 1800);
