/* =========================================
   START BIRTHDAY SURPRISE
========================================= */

function startBirthday() {

    // Create cute heart burst
    createHearts();

    // Small delay so the animation can happen
    setTimeout(() => {

        window.location.href = "screen2.html";

    }, 700);

}


/* =========================================
   HEART BURST
========================================= */

function createHearts() {

    const hearts = [
        "💗",
        "💕",
        "💖",
        "💓",
        "💞",
        "✨",
        "🎀"
    ];


    for (let i = 0; i < 25; i++) {

        const heart =
            document.createElement("div");


        heart.innerHTML =
            hearts[
                Math.floor(
                    Math.random()
                    * hearts.length
                )
            ];


        heart.style.position = "fixed";

        heart.style.left =
            "50%";

        heart.style.top =
            "50%";

        heart.style.fontSize =
            (15 + Math.random() * 20)
            + "px";

        heart.style.pointerEvents =
            "none";

        heart.style.zIndex =
            "9999";


        const angle =
            Math.random()
            * Math.PI
            * 2;


        const distance =
            100 +
            Math.random() * 250;


        const x =
            Math.cos(angle)
            * distance;


        const y =
            Math.sin(angle)
            * distance;


        heart.animate(

            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0)",
                    opacity: 0
                },

                {
                    transform:
                        "translate(-50%, -50%) scale(1)",
                    opacity: 1,
                    offset: .2
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(.8)`,
                    opacity: 0
                }
            ],

            {
                duration:
                    700 +
                    Math.random() * 500,

                easing:
                    "cubic-bezier(.2,.8,.3,1)",

                fill: "forwards"
            }

        );


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 1300);

    }

}
/* =========================================
   SCREEN 2 — BLOW CANDLES
========================================= */

function blowCandles() {

    const flames =
        document.querySelectorAll(".flame");


    /* Turn off all 19 flames */

    flames.forEach((flame, index) => {

        setTimeout(() => {

            flame.classList.add("off");

        }, index * 45);

    });


    /* Create confetti */

    createBirthdayConfetti();


    /* Hide wish area */

    setTimeout(() => {

        const wishArea =
            document.getElementById(
                "wishArea"
            );

        wishArea.style.opacity = "0";

        wishArea.style.transform =
            "translateY(-10px)";


    }, 500);


    /* Show birthday message */

    setTimeout(() => {

        const reveal =
            document.getElementById(
                "birthdayReveal"
            );

        reveal.classList.add("show");

    }, 800);

}


/* =========================================
   CONFETTI
========================================= */

function createBirthdayConfetti() {

    const pieces = [
        "🎉",
        "🎊",
        "💗",
        "💕",
        "✨",
        "🎀",
        "🌸",
        "💖"
    ];


    for (
        let i = 0;
        i < 60;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.innerHTML =
            pieces[
                Math.floor(
                    Math.random()
                    * pieces.length
                )
            ];


        piece.style.position =
            "fixed";


        piece.style.left =
            Math.random() * 100 + "vw";


        piece.style.top =
            "-30px";


        piece.style.fontSize =
            (
                12 +
                Math.random() * 18
            ) + "px";


        piece.style.zIndex =
            "9999";


        piece.style.pointerEvents =
            "none";


        const duration =
            2000 +
            Math.random() * 2500;


        piece.animate(

            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",

                    opacity: 1
                },

                {
                    transform:
                        `translateY(
                            110vh
                        )
                        rotate(
                            ${360 + Math.random() * 720}deg
                        )`,

                    opacity: 0
                }
            ],

            {
                duration: duration,

                easing:
                    "cubic-bezier(.2,.8,.3,1)",

                fill: "forwards"
            }

        );


        document.body.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, duration + 100);

    }

}


/* =========================================
   GO TO SCREEN 3
========================================= */

function goToScreen3() {

    window.location.href =
        "screen3.html";

}
/* =========================================
   SCREEN 3 — 19 REASONS
========================================= */

let openedCards = 0;


/* =========================================
   FLIP CARD
========================================= */

function flipCard(card) {

    if (!card.classList.contains("flipped")) {

        card.classList.add("flipped");

        openedCards++;

        updateCardProgress();

        createTinyHearts(card);

    } else {

        card.classList.remove("flipped");

    }

}


/* =========================================
   UPDATE PROGRESS
========================================= */

function updateCardProgress() {

    const progress =
        document.getElementById(
            "cardProgress"
        );


    progress.textContent =
        `${openedCards} / 19 cards opened 💗`;


    if (openedCards >= 19) {

        const button =
            document.getElementById(
                "reasonsContinue"
            );


        button.classList.add(
            "ready"
        );


        progress.textContent =
            "You opened all 19! 🥹💗";

    }

}


/* =========================================
   TINY HEARTS
========================================= */

function createTinyHearts(card) {

    const hearts = [
        "💗",
        "💕",
        "✨",
        "💖"
    ];


    const rect =
        card.getBoundingClientRect();


    for (
        let i = 0;
        i < 5;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random()
                    * hearts.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            (
                rect.left +
                rect.width / 2
            ) + "px";


        heart.style.top =
            (
                rect.top +
                rect.height / 2
            ) + "px";


        heart.style.fontSize =
            "16px";


        heart.style.pointerEvents =
            "none";


        heart.style.zIndex =
            "9999";


        const x =
            (
                Math.random() - .5
            ) * 120;


        const y =
            (
                Math.random() - .5
            ) * 100;


        heart.animate(

            [
                {
                    transform:
                        "translate(-50%, -50%) scale(.5)",

                    opacity: 0
                },

                {
                    transform:
                        "translate(-50%, -50%) scale(1)",

                    opacity: 1,

                    offset: .25
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(.7)`,

                    opacity: 0
                }
            ],

            {
                duration: 900,

                easing:
                    "ease-out",

                fill:
                    "forwards"
            }

        );


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 1000);

    }

}


/* =========================================
   GO TO SCREEN 4
========================================= */

function goToScreen4() {

    window.location.href =
        "screen4.html";

}
/* =========================================
   SCREEN 4 — LETTER
========================================= */

function openLetter() {

    const envelope =
        document.getElementById(
            "envelope"
        );

    const hint =
        document.getElementById(
            "envelopeHint"
        );

    const letter =
        document.getElementById(
            "actualLetter"
        );


    /* Prevent opening twice */

    if (
        envelope.classList.contains(
            "open"
        )
    ) {

        return;

    }


    /* Open envelope */

    envelope.classList.add(
        "open"
    );


    /* Hide hint */

    hint.style.opacity = "0";


    /* Show letter */

    setTimeout(() => {

        letter.classList.add(
            "show"
        );

    }, 900);


    /* Hearts */

    createLetterHearts();

}


/* =========================================
   HEARTS
========================================= */

function createLetterHearts() {

    const hearts = [
        "💗",
        "💕",
        "💖",
        "✨",
        "🌸"
    ];


    for (
        let i = 0;
        i < 20;
        i++
    ) {

        setTimeout(() => {

            const heart =
                document.createElement(
                    "div"
                );


            heart.textContent =
                hearts[
                    Math.floor(
                        Math.random()
                        * hearts.length
                    )
                ];


            heart.style.position =
                "fixed";


            heart.style.left =
                Math.random() * 100 + "vw";


            heart.style.bottom =
                "-30px";


            heart.style.fontSize =
                (
                    14 +
                    Math.random() * 15
                ) + "px";


            heart.style.pointerEvents =
                "none";


            heart.style.zIndex =
                "9999";


            const duration =
                2500 +
                Math.random() * 2000;


            heart.animate(

                [
                    {
                        transform:
                            "translateY(0) rotate(0)",

                        opacity: 0
                    },

                    {
                        transform:
                            "translateY(-45vh) rotate(180deg)",

                        opacity: 1
                    },

                    {
                        transform:
                            "translateY(-110vh) rotate(360deg)",

                        opacity: 0
                    }
                ],

                {
                    duration:
                        duration,

                    easing:
                        "ease-out",

                    fill:
                        "forwards"
                }

            );


            document.body.appendChild(
                heart
            );


            setTimeout(() => {

                heart.remove();

            }, duration + 100);

        }, i * 100);

    }

}


/* =========================================
   SCREEN 5
========================================= */

function goToScreen5() {

    window.location.href =
        "screen5.html";

}
/* =========================================
   SCREEN 5 — MEMORIES
========================================= */


/* =========================================
   MEMORY CARD
========================================= */

function openMemory(card) {

    card.classList.toggle(
        "memory-open"
    );


    createMemoryHearts(card);

}


/* =========================================
   MEMORY HEARTS
========================================= */

function createMemoryHearts(card) {

    const hearts = [
        "♡",
        "💗",
        "💕",
        "✨"
    ];


    const rect =
        card.getBoundingClientRect();


    for (
        let i = 0;
        i < 4;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random()
                    * hearts.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            (
                rect.left +
                rect.width / 2
            ) + "px";


        heart.style.top =
            (
                rect.top +
                rect.height / 2
            ) + "px";


        heart.style.fontSize =
            "18px";


        heart.style.pointerEvents =
            "none";


        heart.style.zIndex =
            "9999";


        const x =
            (
                Math.random() - .5
            ) * 130;


        const y =
            (
                Math.random() - .5
            ) * 120;


        heart.animate(

            [

                {
                    transform:
                        "translate(-50%, -50%) scale(.4)",

                    opacity: 0
                },

                {
                    transform:
                        "translate(-50%, -50%) scale(1)",

                    opacity: 1
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(.5)`,

                    opacity: 0
                }

            ],

            {

                duration: 900,

                easing:
                    "ease-out",

                fill:
                    "forwards"

            }

        );


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 1000);

    }

}


/* =========================================
   SECRET MESSAGE
========================================= */

function revealSecret() {

    const message =
        document.getElementById(
            "secretMessage"
        );


    const button =
        document.getElementById(
            "secretButton"
        );


    message.classList.add(
        "show"
    );


    button.style.display =
        "none";


    createFinalHearts();

}


/* =========================================
   FINAL HEARTS
========================================= */

function createFinalHearts() {

    const hearts = [
        "💗",
        "💕",
        "💖",
        "❤️",
        "✨",
        "🌸"
    ];


    for (
        let i = 0;
        i < 35;
        i++
    ) {

        setTimeout(() => {

            const heart =
                document.createElement(
                    "div"
                );


            heart.textContent =
                hearts[
                    Math.floor(
                        Math.random()
                        * hearts.length
                    )
                ];


            heart.style.position =
                "fixed";


            heart.style.left =
                Math.random() *
                100 +
                "vw";


            heart.style.bottom =
                "-30px";


            heart.style.fontSize =
                (
                    14 +
                    Math.random() * 18
                ) +
                "px";


            heart.style.pointerEvents =
                "none";


            heart.style.zIndex =
                "9999";


            const duration =
                2500 +
                Math.random() *
                2500;


            heart.animate(

                [

                    {
                        transform:
                            "translateY(0) rotate(0)",

                        opacity: 0
                    },

                    {
                        transform:
                            "translateY(-45vh) rotate(180deg)",

                        opacity: 1
                    },

                    {
                        transform:
                            "translateY(-110vh) rotate(360deg)",

                        opacity: 0
                    }

                ],

                {

                    duration:
                        duration,

                    easing:
                        "ease-out",

                    fill:
                        "forwards"

                }

            );


            document.body.appendChild(
                heart
            );


            setTimeout(() => {

                heart.remove();

            }, duration + 100);

        }, i * 80);

    }

}